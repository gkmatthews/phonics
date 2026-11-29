/* =========================================================
   Sound It Out: recording page

   1. Voice profiles and saving in this browser
   2. Cleaning up audio (trim, volume) and making MP3 files
   3. Recording
   4. Trimming by hand
   5. Zip download and restore
   6. The page controls
   ========================================================= */

const $ = id => document.getElementById(id);
const GROUPS = ["Single sounds", "Word endings", "Other word parts"];
const MAX_SECONDS = 5;

const stored = new Map();     // everything saved: key -> value
const recordings = new Map(); // the current profile: file name -> MP3 data (Blob)
const undo = new Map();       // key -> recording as it was before the last trim
const MAIN = "My voice";      // the profile every browser starts with
let profile = MAIN;
// Tells the lesson page when recordings or profiles change
const news = window.BroadcastChannel ? new BroadcastChannel("sound-it-out") : null;
let shown = [];               // sounds in the chosen set
let position = 0;
let recorder = null;
let busy = false;             // true while recording or processing
let player = null;

function message(text, isError = false) {
  $("message").textContent = text;
  $("message").className = isError ? "msg bad" : "msg";
}


/* ---------- 1. Voice profiles and saving ---------- */

// Each profile has its own recordings. The first profile saves under the plain
// file name (so earlier recordings stay in it); others use "profile/file name".
const keyFor = id => (profile === MAIN ? id : `${profile}/${id}`);
const profileNames = () => [MAIN, ...(stored.get("__profiles") || [])];

function loadProfile(name) {
  profile = profileNames().includes(name) ? name : MAIN;
  recordings.clear();
  for (const [id] of REC_LIST) {
    if (stored.has(keyFor(id))) recordings.set(id, stored.get(keyFor(id)));
  }
  try { localStorage.setItem("recordingProfile", profile); } catch (error) { /* not essential */ }
}

function openDatabase() {
  return new Promise(resolve => {
    try {
      const request = indexedDB.open("sound-it-out-recordings", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("mp3");
      request.onerror = () => resolve(null);
      request.onsuccess = () => {
        const db = request.result;
        const cursor = db.transaction("mp3").objectStore("mp3").openCursor();
        cursor.onsuccess = () => {
          const row = cursor.result;
          if (!row) return resolve(db);
          stored.set(row.key, row.value);
          row.continue();
        };
        cursor.onerror = () => resolve(db);
      };
    } catch (error) {
      resolve(null);
    }
  });
}

// Writes one value to the database, or deletes it when "value" is null
function write(key, value) {
  if (value === null) stored.delete(key);
  else stored.set(key, value);
  const warn = () => message("This browser could not save. Download your recordings before closing the page.", true);
  if (!database) return warn();
  try {
    const change = database.transaction("mp3", "readwrite");
    if (value === null) change.objectStore("mp3").delete(key);
    else change.objectStore("mp3").put(value, key);
    change.oncomplete = () => { if (news) news.postMessage("changed"); };
    change.onerror = change.onabort = warn;
  } catch (error) {
    warn();
  }
}

// Saves a recording in the current profile, or deletes it when "blob" is null
function save(id, blob) {
  if (blob) recordings.set(id, blob);
  else recordings.delete(id);
  write(keyFor(id), blob);
}


/* ---------- 2. Cleaning up audio ---------- */

// Cuts the silence from both ends and evens out the volume.
// Returns null if nothing loud enough was recorded.
function cleanUp(samples, rate) {
  // Skip the very end, where the tap on "Stop" is often heard
  samples = samples.subarray(0, Math.max(0, samples.length - Math.round(rate * 0.12)));

  const size = Math.round(rate * 0.01); // 10 millisecond slices
  const levels = [];
  for (let start = 0; start + size <= samples.length; start += size) {
    let sum = 0;
    for (let i = start; i < start + size; i++) sum += samples[i] * samples[i];
    levels.push(Math.sqrt(sum / size));
  }
  const loudest = Math.max(0, ...levels);
  if (loudest < 0.008) return null;

  const threshold = Math.max(loudest * 0.06, 0.004);
  const first = levels.findIndex(level => level > threshold);
  let last = levels.length - 1;
  while (levels[last] <= threshold) last--;

  const margin = Math.round(rate * 0.04);
  const cut = samples.slice(Math.max(0, first * size - margin), Math.min(samples.length, (last + 1) * size + margin));

  // Raise everything to the same loudness, then gently limit the peaks
  let sum = 0;
  for (const value of cut) sum += value * value;
  const gain = Math.min(0.2 / Math.sqrt(sum / cut.length), 30);
  const fade = Math.round(rate * 0.008);

  return cut.map((value, i) => {
    let v = value * gain;
    if (Math.abs(v) > 0.65) v = Math.sign(v) * (0.65 + 0.22 * Math.tanh((Math.abs(v) - 0.65) / 0.22));
    return v * Math.min(1, i / fade, (cut.length - 1 - i) / fade);
  });
}

function toMp3(samples, rate) {
  const encoder = new lamejs.Mp3Encoder(1, rate, 96); // mono, 96 kbps
  const whole = Int16Array.from(samples, v => Math.max(-1, Math.min(1, v)) * 32767);
  const pieces = [];
  for (let i = 0; i < whole.length; i += 1152) pieces.push(encoder.encodeBuffer(whole.subarray(i, i + 1152)));
  pieces.push(encoder.flush());
  return new Blob(pieces, { type: "audio/mpeg" });
}


/* ---------- 3. Recording ---------- */

async function startRecording() {
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    return message("Recording is not available here. Open this page from its https:// address in an up-to-date browser.", true);
  }
  busy = true;
  update();
  const id = shown[position][0];
  let stream;
  try {
    // Phone "noise cleanup" can erase soft sounds such as s, f and sh, so it is turned off
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = event => chunks.push(event.data);
    recorder.onstop = () => finishRecording(id, new Blob(chunks, { type: recorder.mimeType }), stream);
    recorder.start();
  } catch (error) {
    if (stream) stream.getTracks().forEach(track => track.stop());
    busy = false;
    update();
    return message("The microphone could not start. Check that this page is allowed to use it.", true);
  }
  const current = recorder;
  setTimeout(() => { if (current.state === "recording") current.stop(); }, MAX_SECONDS * 1000);
  update();
  message("Recording... say the sound, then tap Stop.");
}

async function finishRecording(id, blob, stream) {
  stream.getTracks().forEach(track => track.stop());
  recorder = null;
  $("record").disabled = true;
  message("Working...");
  let context;
  try {
    context = new AudioContext({ sampleRate: 44100 });
    const audio = await context.decodeAudioData(await blob.arrayBuffer());
    const samples = cleanUp(audio.getChannelData(0), audio.sampleRate);
    if (!samples) {
      message("That was too quiet. Move closer to the microphone and try again.", true);
    } else {
      message("Saved. Play it back to check it.");
      undo.delete(keyFor(id));
      save(id, toMp3(samples, audio.sampleRate));
    }
  } catch (error) {
    message("That recording could not be processed. Please try again.", true);
  }
  if (context) context.close();
  busy = false;
  update();
}


/* ---------- 4. Trimming by hand ---------- */

let trim = null;   // the recording shown in the trimmer: { blob, samples, rate }
let source = null; // the selection that is playing

async function decode(blob) {
  const context = new AudioContext({ sampleRate: 44100 });
  try {
    const audio = await context.decodeAudioData(await blob.arrayBuffer());
    return { samples: audio.getChannelData(0).slice(), rate: audio.sampleRate };
  } finally {
    context.close();
  }
}

// Loads the current recording into the trimmer (only when it has changed)
async function showTrim(blob) {
  if (trim && trim.blob === blob) return;
  stopSelection();
  trim = blob ? { blob, samples: null } : null;
  $("trimmer").hidden = !blob;
  if (!blob) return;
  const wanted = trim;
  $("trim-play").disabled = $("trim-save").disabled = true;
  drawWave();
  try {
    Object.assign(wanted, await decode(blob));
  } catch (error) {
    return message("This recording could not be opened for trimming.", true);
  }
  if (trim !== wanted) return; // the user has moved to another sound
  $("trim-start").value = 0;
  $("trim-end").value = 1000;
  update();
  drawWave();
}

// The first and last sample inside the two sliders
function selection() {
  return [$("trim-start"), $("trim-end")].map(slider => Math.round(slider.value / 1000 * trim.samples.length));
}

// Draws the sound wave. The shaded parts will be cut off.
function drawWave() {
  const canvas = $("wave"), pen = canvas.getContext("2d");
  const { width, height } = canvas;
  pen.clearRect(0, 0, width, height);
  if (!trim || !trim.samples) return;
  const step = trim.samples.length / width;
  const peak = trim.samples.reduce((top, v) => Math.max(top, Math.abs(v)), 0.01);
  pen.fillStyle = "#2456c9";
  for (let x = 0; x < width; x++) {
    let top = 0;
    for (let i = Math.floor(x * step); i < (x + 1) * step && i < trim.samples.length; i++) top = Math.max(top, Math.abs(trim.samples[i]));
    const tall = Math.max(1, top / peak * (height - 8));
    pen.fillRect(x, (height - tall) / 2, 1, tall);
  }
  const [start, end] = selection().map(n => n / trim.samples.length * width);
  pen.fillStyle = "rgba(23, 35, 59, 0.35)";
  pen.fillRect(0, 0, start, height);
  pen.fillRect(end, 0, width - end, height);
  pen.fillStyle = "#a3301f";
  pen.fillRect(start - 1, 0, 3, height);
  pen.fillRect(end - 2, 0, 3, height);
}

function moveSlider(changed) {
  const start = $("trim-start"), end = $("trim-end");
  const gap = 20; // the sliders cannot cross
  if (Number(end.value) - Number(start.value) < gap) {
    if (changed === start) start.value = Number(end.value) - gap;
    else end.value = Number(start.value) + gap;
  }
  stopSelection();
  update();
  drawWave();
}

// The selected audio, with a very short fade so the cut does not click
function selectedSamples() {
  const cut = trim.samples.slice(...selection());
  const fade = Math.round(trim.rate * 0.005);
  return cut.map((v, i) => v * Math.min(1, i / fade, (cut.length - 1 - i) / fade));
}

function stopSelection() {
  if (source) source.context.close();
  source = null;
}

function playSelection() {
  if (player) player.pause();
  stopSelection();
  const context = new AudioContext();
  const samples = selectedSamples();
  const buffer = context.createBuffer(1, samples.length, trim.rate);
  buffer.copyToChannel(samples, 0);
  const current = source = context.createBufferSource();
  current.buffer = buffer;
  current.connect(context.destination);
  current.onended = () => { if (source === current) stopSelection(); };
  current.start();
}

function saveTrim() {
  const id = shown[position][0];
  const samples = selectedSamples();
  if (samples.length < trim.rate * 0.05) return message("That selection is too short.", true);
  undo.set(keyFor(id), trim.blob);
  save(id, toMp3(samples, trim.rate));
  message("Trim saved.");
  update();
}


/* ---------- 5. Zip download and restore ---------- */


function crc32(bytes) {
  let crc = ~0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return ~crc >>> 0;
}

// Builds a .zip file without compression (MP3 files are already compressed)
async function makeZip(files) {
  const parts = [], directory = [];
  let offset = 0;
  const record = fields => {
    const view = new DataView(new ArrayBuffer(fields.reduce((n, f) => n + f[0], 0)));
    let at = 0;
    for (const [size, value] of fields) {
      if (size === 2) view.setUint16(at, value, true);
      else view.setUint32(at, value, true);
      at += size;
    }
    return new Uint8Array(view.buffer);
  };
  for (const [name, blob] of files) {
    const title = new TextEncoder().encode(name);
    const data = new Uint8Array(await blob.arrayBuffer());
    // Shared by both headers: version, flags, method, time, date, checksum, sizes, name length
    const common = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, crc32(data)], [4, data.length], [4, data.length], [2, title.length], [2, 0]];
    parts.push(record([[4, 0x04034b50], ...common]), title, data);
    directory.push(record([[4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, offset]]), title);
    offset += 30 + title.length + data.length;
  }
  const size = directory.reduce((n, part) => n + part.length, 0);
  const end = record([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, size], [4, offset], [2, 0]]);
  return new Blob([...parts, ...directory, end], { type: "application/zip" });
}

async function download() {
  const files = [...recordings].map(([id, blob]) => [id + ".mp3", blob]);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(await makeZip(files));
  const safeName = profile.replace(/[^A-Za-z0-9]+/g, "-");
  link.download = `recordings-${safeName}.zip`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}


// Reads the files inside a .zip: returns a list of [name, Blob]
async function readZip(file) {
  const buffer = await file.arrayBuffer();
  const view = new DataView(buffer);
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a zip file");
  const files = [];
  let at = view.getUint32(end + 16, true);
  for (let n = view.getUint16(end + 10, true); n > 0; n--) {
    const method = view.getUint16(at + 10, true), size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true), local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength));
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    let data = new Blob([buffer.slice(start, start + size)]);
    // Zips made by a computer are usually compressed (method 8)
    if (method === 8) data = await new Response(data.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob();
    files.push([name, new Blob([data], { type: "audio/mpeg" })]);
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  return files;
}

// Loads a downloaded .zip (or separate MP3 files) into the current profile
async function restore(chosen) {
  busy = true;
  update();
  const known = new Set(REC_LIST.map(sound => sound[0]));
  let count = 0, failed = false;
  for (const file of chosen) {
    try {
      const files = file.name.toLowerCase().endsWith(".zip") ? await readZip(file) : [[file.name, file]];
      for (const [name, blob] of files) {
        const base = name.split("/").pop();
        const id = base.slice(0, -4);
        if (!base.toLowerCase().endsWith(".mp3") || !known.has(id)) continue;
        undo.delete(keyFor(id));
        save(id, blob);
        count++;
      }
    } catch (error) {
      failed = true;
    }
  }
  busy = false;
  update();
  if (failed) message(`Added ${count} recordings. A file could not be read.`, true);
  else if (count) message(`Added ${count} recordings to "${profile}".`);
  else message("No matching sound files were found. File names must match the site's sound names.", true);
}


/* ---------- 6. Page controls ---------- */

const optionText = ([id, letters, example]) => `${recordings.has(id) ? "✓ " : ""}${letters} (${example})`;

function update() {
  const [id, letters, example, group] = shown[position];
  const have = recordings.has(id);
  const recording = recorder !== null && recorder.state === "recording";

  $("letters").textContent = letters;
  $("prompt").textContent = group === 0
    ? `Say only the sound for "${letters}", as heard in: ${example}`
    : `Say only the "${letters}" part, as it sounds in "${example}"`;
  $("file").textContent = `File: ${id}.mp3`;
  $("progress").textContent = `${position + 1} of ${shown.length}. Recorded in this set: ${shown.filter(s => recordings.has(s[0])).length}`;
  [...$("item").options].forEach((option, i) => option.textContent = optionText(shown[i]));
  $("item").value = position;

  $("record").textContent = recording ? "Stop" : have ? "Record again" : "Record";
  $("record").disabled = busy && !recording;
  $("play").disabled = busy || !have;
  $("remove").disabled = busy || !have;
  $("old").disabled = busy;
  $("back").disabled = busy || position === 0;
  $("next").disabled = busy || position === shown.length - 1;
  $("group").disabled = $("item").disabled = busy;
  $("download").disabled = busy || recordings.size === 0;
  $("download").textContent = `Download my recordings (${recordings.size})`;

  $("profile").disabled = $("new-name").disabled = $("add-profile").disabled = $("restore").disabled = busy;
  $("delete-profile").disabled = busy || profile === MAIN;
  $("trim-undo").disabled = busy || !undo.has(keyFor(id));
  const ready = trim !== null && trim.samples !== null && trim.blob === recordings.get(id);
  $("trim-play").disabled = $("trim-save").disabled = busy || !ready;
  $("trim-start").disabled = $("trim-end").disabled = busy || !ready;
  showTrim(busy ? null : recordings.get(id) || null);
}

// Shows the list of profiles and switches to one
function chooseProfile(name) {
  loadProfile(name);
  $("profile").replaceChildren(...profileNames().map(n => new Option(n, n)));
  $("profile").value = profile;
  askedToDelete = false;
  $("delete-profile").textContent = "Delete profile";
  chooseGroup(Number($("group").value));
}

function addProfile() {
  const name = $("new-name").value.trim();
  if (!name) return message("Type a name for the new profile first.", true);
  if (name.includes("/") || name.startsWith("__")) return message("Please use a name without slashes or leading underscores.", true);
  if (profileNames().some(n => n.toLowerCase() === name.toLowerCase())) return message("There is already a profile with that name.", true);
  write("__profiles", [...profileNames().slice(1), name]);
  $("new-name").value = "";
  chooseProfile(name);
  message(`Profile "${name}" added.`);
}

// Deleting needs two taps, so it does not happen by accident
let askedToDelete = false;
function deleteProfile() {
  if (!askedToDelete) {
    askedToDelete = true;
    $("delete-profile").textContent = "Tap again to delete";
    return message(`This erases "${profile}" and its ${recordings.size} recordings.`, true);
  }
  const old = profile;
  for (const id of [...recordings.keys()]) save(id, null);
  write("__profiles", profileNames().slice(1).filter(n => n !== old));
  chooseProfile(MAIN);
  message(`Profile "${old}" deleted.`);
}

function play(source) {
  if (player) player.pause();
  player = new Audio(source);
  player.play().catch(error => {
    if (error.name !== "AbortError") message("That sound did not play.", true);
  });
}

function go(newPosition) {
  if (player) player.pause();
  stopSelection();
  position = newPosition;
  message("");
  update();
}

function chooseGroup(group) {
  shown = REC_LIST.filter(sound => sound[3] === group);
  $("item").replaceChildren(...shown.map((sound, i) => new Option(optionText(sound), i)));
  // Start at the first sound that still needs recording
  go(Math.max(0, shown.findIndex(sound => !recordings.has(sound[0]))));
}

$("group").replaceChildren(...GROUPS.map((name, i) =>
  new Option(`${name} (${REC_LIST.filter(sound => sound[3] === i).length})`, i)));
$("group").onchange = event => chooseGroup(Number(event.target.value));
$("item").onchange = event => go(Number(event.target.value));
$("back").onclick = () => go(position - 1);
$("next").onclick = () => go(position + 1);
$("record").onclick = () => {
  if (player) player.pause();
  if (recorder && recorder.state === "recording") recorder.stop();
  else if (!busy) startRecording();
};
$("play").onclick = () => play(URL.createObjectURL(recordings.get(shown[position][0])));
$("old").onclick = () => play(`audio/${shown[position][0]}.mp3?t=${Date.now()}`);
$("remove").onclick = () => {
  message("Deleted.");
  undo.delete(keyFor(shown[position][0]));
  save(shown[position][0], null);
  update();
};
$("download").onclick = download;
$("profile").onchange = event => { chooseProfile(event.target.value); message(""); };
$("add-profile").onclick = addProfile;
$("delete-profile").onclick = deleteProfile;
$("restore").onchange = async event => {
  await restore([...event.target.files]);
  event.target.value = "";
};
$("trim-start").oninput = event => moveSlider(event.target);
$("trim-end").oninput = event => moveSlider(event.target);
$("trim-play").onclick = playSelection;
$("trim-save").onclick = saveTrim;
$("trim-undo").onclick = () => {
  const id = shown[position][0];
  save(id, undo.get(keyFor(id)));
  undo.delete(keyFor(id));
  message("Trim undone.");
  update();
};

// When shown inside the Record tab: use a tighter layout and report the page height
if (location.hash === "#tab" && window.parent !== window) {
  document.body.classList.add("in-tab");
  new ResizeObserver(() => {
    window.parent.postMessage({ recorderHeight: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
  }).observe(document.body);
}

openDatabase().then(db => {
  database = db;
  // Ask the browser not to clear saved recordings when space runs low
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  let last = MAIN;
  try { last = localStorage.getItem("recordingProfile") || MAIN; } catch (error) { /* start with the first */ }
  chooseProfile(last);
});
