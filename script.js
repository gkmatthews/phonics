// sounds: [spelling, example word, hint]. words: [parts joined by "-", sentence]
const L=[
{n:"Level K (Kindergarten)",c:"RF.K.3",d:"Single consonant sounds, short vowels, and first sight words. Starts to compare long and short vowels.",
s:[["m","map"],["s","sun"],["t","top"],["p","pig"],["n","net"],["b","bat"],["c","cat"],["d","dog"],["f","fan"],["g","gum"],["h","hat"],["j","jam"],["k","kid"],["l","leg"],["r","red"],["v","van"],["w","web"],["y","yes"],["z","zip"],["a","apple","short a"],["e","egg","short e"],["i","igloo","short i"],["o","octopus","short o"],["u","up","short u"]],
w:[["c-a-t","The cat naps."],["s-u-n","The sun is hot."],["p-i-g","The pig can dig."],["b-e-d","I go to bed."],["d-o-g","My dog can run."],["m-a-p","Look at the map."]]},
{n:"Level 1 (Grade 1)",c:"RF.1.3",d:"Letter pairs like sh and ch, silent e, vowel teams, word endings, and simple two-syllable words.",
s:[["sh","ship"],["ch","chin"],["th","thin"],["wh","whip"],["ck","duck"],["ng","ring"],["a_e","cake","long a"],["i_e","bike","long i"],["o_e","home","long o"],["ee","tree"],["ai","rain"],["oa","boat"]],
w:[["sh-i-p","The ship is big."],["d-u-ck","A duck can swim."],["r-ai-n","I like the rain."],["b-oa-t","I see a boat."],["c-a-k-e","She ate the cake."],["r-i-ng","He has a ring."]]},
{n:"Level 2 (Grade 2)",c:"RF.2.3",d:"More vowel teams, long and short vowels, two-syllable words, and common prefixes and suffixes.",
s:[["oi","coin"],["oy","toy"],["ou","cloud"],["ow","cow"],["aw","saw"],["ew","new"],["igh","night"],["ea","bread"],["un-","unlock","means not or the reverse"],["re-","redo","means again"],["-ful","helpful","means full of"],["-less","hopeless","means without"]],
w:[["c-oi-n","I found a coin."],["c-l-ou-d","A cloud hid the sun."],["n-igh-t","The night was dark."],["un-lock","Unlock the door."],["help-ful","You are very helpful."],["rain-bow","We saw a rainbow."]]},
{n:"Level 3 (Grade 3)",c:"RF.3.3",d:"Meanings of common prefixes and suffixes, Latin endings, and words with several syllables.",
s:[["pre-","preview","means before"],["dis-","dislike","means not or opposite"],["mis-","misread","means wrongly"],["-able","washable","means can be"],["-ness","kindness","means the state of being"],["-ment","payment","means the act or result"],["-tion","action","sounds like shun"],["-sion","vision","sounds like zhun"]],
w:[["pre-view","We saw a preview of the film."],["dis-a-gree","Friends can disagree."],["com-fort-a-ble","This chair is comfortable."],["in-for-ma-tion","The sign gives information."],["en-joy-ment","Reading brings enjoyment."],["fan-tas-tic","You did a fantastic job."]]},
{n:"Level 4 (Grade 4)",c:"RF.4.3",d:"Combines letter sounds, syllable patterns, and word parts to read longer unfamiliar words.",
s:[["inter-","international","means between"],["trans-","transport","means across"],["sub-","submarine","means under"],["tele-","telescope","means far"],["-ology","biology","means the study of"],["-ous","famous","means full of"],["-ive","active","means tending to"],["-ture","nature","sounds like chur"]],
w:[["trans-por-ta-tion","The city needs better transportation."],["tel-e-scope","She aimed the telescope at Mars."],["ad-ven-tur-ous","He is an adventurous cook."],["in-de-pend-ent","The puppy is very independent."],["un-der-ground","The tunnel runs underground."],["cu-ri-os-i-ty","Her curiosity led to a discovery."]]},
{n:"Level 5 (Grade 5)",c:"RF.5.3",d:"Same standard as Level 4, practiced with harder vocabulary and longer words.",
s:[["bio","biography","means life"],["geo","geography","means earth"],["photo","photograph","means light"],["micro-","microscope","means small"],["auto-","automatic","means self"],["-graph","paragraph","means written or drawn"],["-meter","thermometer","means measure"],["-ibility","flexibility","means the quality of being able"]],
w:[["pho-to-syn-the-sis","Plants make food by photosynthesis."],["re-spon-si-bil-i-ty","Feeding the fish is my responsibility."],["mi-cro-or-gan-ism","A microorganism is too small to see."],["au-to-bi-og-ra-phy","He wrote an autobiography."],["e-vap-o-ra-tion","Evaporation dried the puddle."],["char-ac-ter-is-tic","Stripes are a characteristic of zebras."]]}
];
const $=id=>document.getElementById(id);
const el=(tag,text,props={})=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;Object.assign(e,props);return e};
const btn=(text,fn,cls)=>el("button",text,{type:"button",onclick:fn,className:cls||""});
const bar=(...k)=>{const d=el("div",null,{className:"bar"});d.append(...k);return d};
let level=0,tab=0,each=false,run=0,clip=null,list=null;
try{const s=+localStorage.getItem("level");if(L[s])level=s}catch(e){}
const synth=window.speechSynthesis;
/* Lesson voice: plays a recording profile's sounds in place of the site's sounds.
   The recordings are made on the Record tab and saved in this browser. */
const SITE_VOICE="";
let voice=SITE_VOICE;
let ownSounds=new Map(); // sound name -> address of the recording in the chosen profile
try{voice=localStorage.getItem("lessonVoice")||SITE_VOICE}catch(e){}

// Reads everything the recording page has saved.
function readRecordings(){
  return new Promise(resolve=>{
    const saved=new Map();
    try{
      const request=indexedDB.open("sound-it-out-recordings",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("mp3");
      request.onerror=()=>resolve(saved);
      request.onsuccess=()=>{
        const db=request.result,cursor=db.transaction("mp3").objectStore("mp3").openCursor();
        const finish=()=>{db.close();resolve(saved)};
        cursor.onerror=finish;
        cursor.onsuccess=()=>{const row=cursor.result;if(!row)return finish();saved.set(row.key,row.value);row.continue()};
      };
    }catch(e){resolve(saved)}
  });
}
// Fills the "Sound voice" list and loads the chosen profile's recordings.
let latestLoad=0;
async function loadVoice(){
  const mine=++latestLoad,saved=await readRecordings();
  if(mine!==latestLoad)return;
  const names=["My voice",...(saved.get("__profiles")||[])];
  if(voice&&!names.includes(voice))voice=SITE_VOICE; // the profile was deleted
  const profiles=new Map(names.map(name=>[name,new Map()]));
  for(const [key,blob] of saved){
    if(key==="__profiles")continue;
    const slash=key.indexOf("/");
    const own=profiles.get(slash<0?"My voice":key.slice(0,slash));
    if(own)own.set(key.slice(slash+1),blob);
  }
  ownSounds.forEach(url=>URL.revokeObjectURL(url));
  ownSounds=new Map([...(profiles.get(voice)||[])].map(([id,blob])=>[id,URL.createObjectURL(blob)]));
  const choose=$("voice-choice");
  choose.replaceChildren(el("option","Site sounds",{value:SITE_VOICE}),
    ...names.map(name=>{const n=profiles.get(name).size;return el("option",`${name} (${n} recorded)`,{value:name})}));
  choose.value=voice;
}
$("voice-choice").onchange=e=>{
  stop();voice=e.target.value;
  try{localStorage.setItem("lessonVoice",voice)}catch(x){}
  loadVoice();
};
// The recording page announces every change, from the Record tab or another browser tab.
if(window.BroadcastChannel)new BroadcastChannel("sound-it-out").onmessage=loadVoice;
window.addEventListener("focus",loadVoice);
loadVoice();

function stop(){run++;if(clip){clip.pause();clip=null}if(synth)synth.cancel()}
// Plays one recorded sound; resolves when it finishes.
function sound(id){
  if(clip)clip.pause();if(synth)synth.cancel();
  $("voice").textContent="";
  return new Promise(done=>{
    // Use the chosen profile's recording if it has one, otherwise the site's sound
    const a=clip=ownSounds.has(id)?new Audio(ownSounds.get(id)):new Audio(`audio/${id}.mp3?v=5`);a.onended=done;a.onpause=done;
    const fail=e=>{if(e&&e.name==="AbortError")return;$("voice").textContent=`The sound "${id}" did not play.`;done()};
    a.onerror=()=>fail();a.play().catch(fail);
  });
}
// "rate" is the speaking speed (1 is normal). "done" runs when the voice finishes.
let utterance=null; // kept so the browser does not discard it before it finishes
function say(text,rate=.8,done){
  if(clip)clip.pause();
  if(!synth){$("voice").textContent="This browser has no voice. A grown-up can read the words aloud.";return}
  synth.cancel();
  const u=utterance=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate;u.onend=()=>done&&done();
  const v=synth.getVoices().find(v=>v.lang.replace("_","-")==="en-US"&&v.localService);if(v)u.voice=v;
  u.onerror=e=>{if(done)done();if(!["canceled","interrupted"].includes(e.error))$("voice").textContent="The voice did not play. Check the volume or try another browser."};
  synth.speak(u);
}

// Dolch sight word lists. HINTS adds a spoken sentence for words that sound like other words.
const DOLCH=[
 ["Pre-K","a, and, away, big, blue, can, come, down, find, for, funny, go, help, here, I, in, is, it, jump, little, look, make, me, my, not, one, play, red, run, said, see, the, three, to, two, up, we, where, yellow, you"],
 ["Kindergarten","all, am, are, at, ate, be, black, brown, but, came, did, do, eat, four, get, good, have, he, into, like, must, new, no, now, on, our, out, please, pretty, ran, ride, saw, say, she, so, soon, that, there, they, this, too, under, want, was, well, went, what, white, who, will, with, yes"],
 ["First Grade","after, again, an, any, as, ask, by, could, every, fly, from, give, going, had, has, her, him, his, how, just, know, let, live, may, of, old, once, open, over, put, round, some, stop, take, thank, them, then, think, walk, were, when"],
 ["Second Grade","always, around, because, been, before, best, both, buy, call, cold, does, don’t, fast, first, five, found, gave, goes, green, its, made, many, off, or, pull, read, right, sing, sit, sleep, tell, their, these, those, upon, us, use, very, wash, which, why, wish, work, would, write, your"],
 ["Third Grade","about, better, bring, carry, clean, cut, done, draw, drink, eight, fall, far, full, got, grow, hold, hot, hurt, if, keep, kind, laugh, light, long, much, myself, never, only, own, pick, seven, shall, show, six, small, start, ten, today, together, try, warm"],
 ["Nouns","apple, baby, back, ball, bear, bed, bell, bird, birthday, boat, box, boy, bread, brother, cake, car, cat, chair, chicken, children, Christmas, coat, corn, cow, day, dog, doll, door, duck, egg, eye, farm, farmer, father, feet, fire, fish, floor, flower, game, garden, girl, goodbye, grass, ground, hand, head, hill, home, horse, house, kitty, leg, letter, man, men, milk, money, morning, mother, name, nest, night, paper, party, picture, pig, rabbit, rain, ring, robin, Santa Claus, school, seed, sheep, shoe, sister, snow, song, squirrel, stick, street, sun, table, thing, time, top, toy, tree, watch, water, way, wind, window, wood"],
];
const HINTS={to:"I go to school.",two:"The number two.",too:"Me too.",by:"Stand by me.",buy:"I will buy milk.",right:"Turn right.",write:"I write my name.",read:"I like to read.",red:"The color red.",for:"This is for you.",four:"The number four.",there:"Sit over there.",their:"It is their dog.",ate:"I ate lunch.",eight:"The number eight.",new:"My shoes are new.",no:"No, thank you.",know:"I know the answer.",its:"The dog wags its tail.",would:"Would you help?",wood:"The table is made of wood."};
// A view with a third value only shows at that level.
// Blend draws from every word for the level, in random order, and reshuffles when all have been seen.
let deck=[],deckLevel=-1,pos=0,lastWord="";
function allWords(){
  const seen=new Map();
  L[level].w.forEach(([w])=>{const k=w.replace(/-/g,""),d=SOUND_DATA.words[k];seen.set(k,[k,d.chunks,d.each])});
  BANK[level].forEach(x=>{if(!seen.has(x[0]))seen.set(x[0],x)});
  return [...seen.values()];
}
function shuffle(){
  deck=allWords();
  for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
  if(deck[0][0]===lastWord)deck.push(deck.shift());
  deckLevel=level;pos=0;
}
const nextBlend=()=>{stop();lastWord=deck[pos][0];if(++pos===deck.length)shuffle();render()};
// Puts word boxes in a wrapper and tells the CSS how long the word is, so it fits on one row.
function fitRow(row,pieces){
  // Estimated width of the letters in "em". Each box is at least 1.6em wide.
  row.style.setProperty("--width",pieces.reduce((sum,x)=>sum+Math.max(x.length*.8,1.6),0).toFixed(2));
  row.style.setProperty("--boxes",pieces.length);
  const area=el("div",null,{className:"word-area"});area.append(row);return area;
}
// Reading speeds: voice rate, and the pause after each word and sentence (milliseconds)
const SPEEDS={
  slower:{label:"Very slow",rate:.5,pause:600},
  slow:{label:"Slow",rate:.65,pause:350},
  normal:{label:"Faster",rate:.85,pause:100}
};
let speed="slow";
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const clean=text=>text.replace(/[^A-Za-z'’-]/g,"");
// Highlights one story word and clears the others.
function lightWord(button){
  $("view").querySelectorAll(".on").forEach(x=>x.classList.remove("on"));
  if(button)button.classList.add("on");
}
// Speaks one word and waits until it is finished.
function speakAndWait(text,rate){
  return new Promise(done=>{
    // Backup timer, in case a browser never reports that the voice finished
    const timer=setTimeout(done,2000+text.length*250);
    say(text,rate,()=>{clearTimeout(timer);done()});
  });
}
// Karaoke reading: says the story one word at a time, lighting up each word.
// Anything that calls stop() (tapping a word, changing tabs) ends the reading.
async function readStory(buttons){
  stop();
  const mine=run,{rate,pause}=SPEEDS[speed];
  for(const button of buttons){
    lightWord(button);
    button.scrollIntoView({block:"nearest",behavior:"smooth"});
    const text=button.textContent;
    await speakAndWait(clean(text),rate);
    if(mine!==run)return;
    await wait(/[.!?]$/.test(text)?pause*2:pause);
    if(mine!==run)return;
  }
  lightWord(null);
}
let story=null;
// Makes a story that differs from the one on screen, and draws its picture once.
function newStory(){
  const old=story&&story.lines.join();
  let next;do{next=makeStory(level)}while(next.lines.join()===old);
  story={...next,level,picture:drawPicture(next.picked)};
}
// Build has its own random order of the same words.
let buildDeck=[],buildLevel=-1,buildPos=0;
function shuffleBuild(){
  const last=buildDeck[buildPos]&&buildDeck[buildPos][0];
  buildDeck=allWords();
  for(let i=buildDeck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[buildDeck[i],buildDeck[j]]=[buildDeck[j],buildDeck[i]]}
  if(buildDeck[0][0]===last)buildDeck.push(buildDeck.shift());
  buildLevel=level;buildPos=0;
}
const nextBuild=()=>{stop();if(buildPos+1<buildDeck.length)buildPos++;else shuffleBuild();render()};
const views=[
["Sounds",v=>{
  v.append(el("h2","Tap a sound"),el("p","Tap a tile to hear its sound, then say it. You can also hear an example word.",{className:"soft"}));
  const g=el("div",null,{className:"grid"}),m=el("p","",{className:"msg center"}),ex_=btn("",null);
  ex_.hidden=true;
  L[level].s.forEach(([sp,ex,hint])=>{const b=btn(null,()=>{
    g.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
    m.textContent=`${sp} as in "${ex}"${hint?" ("+hint+")":""}`;
    ex_.hidden=false;ex_.textContent=`Hear "${ex}"`;ex_.onclick=()=>say(ex);sound(SOUND_DATA.tiles[sp]||sp)});
    b.append(el("div",sp,{className:"big"}),el("div",ex,{className:"soft"}));g.append(b)});
  v.append(g,m,bar(ex_));
}],
["Blend",v=>{
  v.className="center";
  if(deckLevel!==level)shuffle();
  const [word,chunks,every]=deck[pos],list=each&&every?every:chunks;
  v.append(el("h2","Sound it out"),el("p","Tap each part to hear it. Say it, then slide the parts together.",{className:"soft"}),el("p",`Word ${pos+1} of ${deck.length} in this round`,{className:"soft"}));
  if(every){
    const mode=(label,val)=>{const b=btn(label,()=>{stop();each=val;render()});b.setAttribute("aria-pressed",each===val);return b};
    v.append(bar(mode("Chunks",false),mode("Every sound",true)));
  }
  const w=el("div",null,{className:"word"}),m=el("p","",{className:"msg"});
  const light=b=>{w.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
  const tiles=list.map(([text,id])=>{const b=btn(text,()=>{run++;light(b);
    m.textContent=id?"":"This e is silent. It makes the earlier vowel say its name.";if(id)sound(id)},id?"":"silent");w.append(b);return b});
  const all=async()=>{stop();const mine=run;m.textContent="";
    for(let i=0;i<list.length;i++){if(!list[i][1])continue;light(tiles[i]);await sound(list[i][1]);
      await new Promise(r=>setTimeout(r,350));if(mine!==run)return}
    light(null);say(word);m.textContent=word};
  v.append(fitRow(w,list.map(x=>x[0])),m,bar(btn("Play each part",all,"primary"),btn("Hear the word",()=>{run++;say(word);m.textContent=word}),btn("Next word",nextBlend)));
}],
["Build",v=>{
  v.className="center";
  if(buildLevel!==level)shuffleBuild();
  // Each tile is [letters, sound]. Short words split into sounds; longer words into parts.
  const [word,chunks,every]=buildDeck[buildPos],pieces=every||chunks,p=pieces.map(x=>x[0]);
  v.append(el("h2","Build the word"),el("p","Listen, then tap the tiles in order.",{className:"soft"}),
    el("p",`Word ${buildPos+1} of ${buildDeck.length} in this round`,{className:"soft"}));
  // Some words come with a sentence that helps the reader know which word is meant.
  const lesson=L[level].w.find(x=>x[0].replace(/-/g,"")===word);
  const sentence=lesson?lesson[1]:HINTS[word];
  const hear=()=>say(sentence?`${word}. ${sentence} ${word}.`:`${word}. ${word}.`);
  const slots=el("div",null,{className:"word"}),tiles=el("div",null,{className:"word"}),m=el("p","",{className:"msg"});
  const order=p.map((x,i)=>i);
  do{for(let i=order.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}}while(order.map(i=>p[i]).join("")===word);
  let n=0;p.forEach(()=>slots.append(el("span","",{className:"slot"})));
  order.forEach(i=>{const b=btn(p[i],()=>{
    run++;
    if(p[i]===p[n]){
      // Play the sound for this position (a silent letter has none)
      const id=pieces[n][1];if(id&&n<p.length-1)sound(id);
      slots.children[n].textContent=p[i];b.disabled=true;n++;m.className="msg";
      m.textContent=n===p.length?`You built "${word}"!`:"";if(n===p.length)say(word)}
    else{m.className="msg bad";m.textContent="Not that one yet. Listen and try again."}});tiles.append(b)});
  v.append(bar(btn("Hear the word",hear,"primary")),fitRow(slots,p),fitRow(tiles,p),m,bar(btn("Start over",()=>{stop();render()}),btn("Next word",nextBuild)));
}],
["Sight Words",v=>{
  v.className="center";
  v.append(el("h2","Sight words"),el("p","These are words to know on sight. Tap one to hear it, then say it. Or play Find the word.",{className:"soft"}));
  const g=el("div",null,{className:"grid"}),m=el("p","",{className:"msg"});
  // Until the reader picks a list, show the one that matches the level.
  const shown=list??Math.min(level+1,4),words=DOLCH[shown][1].split(", ");
  const speak=x=>say(HINTS[x]?`${x}. ${HINTS[x]} ${x}.`:x);
  const choose=el("select",null,{id:"list",onchange:e=>{stop();list=+e.target.value;render()}});
  DOLCH.forEach(([name,all],i)=>choose.append(el("option",`${name} (${all.split(", ").length} words)`,{value:i})));
  choose.value=shown;
  v.append(bar(el("label","Dolch list",{htmlFor:"list"}),choose));
  let target=null;
  const pick=()=>{const rest=words.filter(x=>x!==target);target=rest[Math.random()*rest.length|0];
    m.className="msg";m.textContent="Listen, then tap the word you hear.";speak(target)};
  const again=btn("Hear it again",()=>speak(target));again.hidden=true;
  words.forEach(word=>{const b=btn(word,()=>{
    g.querySelectorAll("button").forEach(x=>x.classList.remove("on"));
    if(!target){b.classList.add("on");speak(word);return}
    if(word===target){b.classList.add("on");m.className="msg";m.textContent=`Yes, that is "${word}"!`;speak(word);target=null;again.hidden=true}
    else{m.className="msg bad";m.textContent="Not that one. Try again."}},word.includes(" ")?"sight wide":"sight");g.append(b)});
  v.append(bar(btn("Find the word",()=>{g.querySelectorAll("button").forEach(x=>x.classList.remove("on"));again.hidden=false;pick()},"primary"),again),m,g);
}],
["Story",v=>{
  // A story stays on screen until "New story" is pressed or the level changes.
  if(!story||story.level!==level)newStory();
  v.className="story";
  const picture=el("div",null,{className:"picture"});picture.innerHTML=story.picture;
  v.append(picture,el("h2",story.title));
  story.lines.forEach(line=>{const p=el("p");line.split(" ").forEach(word=>{const b=btn(word,()=>{
    stop();lightWord(b);say(clean(word))},"story-word");p.append(b," ")});v.append(p)});
  const choose=el("select",null,{id:"speed",onchange:e=>{speed=e.target.value}});
  Object.entries(SPEEDS).forEach(([key,s])=>choose.append(el("option",s.label,{value:key})));
  choose.value=speed;
  v.append(bar(el("label","Reading speed",{htmlFor:"speed"}),choose));
  v.append(bar(btn("Read it to me",()=>readStory([...v.querySelectorAll(".story-word")]),"primary"),
    btn("New story",()=>{stop();newStory();render();$("view").scrollIntoView()},"new-story")));
}],
// Shows the recording page (record.html) inside this tab.
["Record",v=>{
  v.append(el("iframe",null,{id:"recorder",title:"Recording page",src:"record.html?v=8#tab",allow:"microphone"}));
}]
];
// The recording page reports its height, so the frame can grow to fit it.
window.addEventListener("message",event=>{
  const frame=$("recorder");
  if(frame&&event.source===frame.contentWindow&&event.data&&event.data.recorderHeight)frame.style.height=event.data.recorderHeight+"px";
});
function render(){
  const v=$("view");v.replaceChildren();v.className="";
  $("about").textContent=`${L[level].d} (${L[level].c})`;
  if(views[tab][2]!==undefined&&views[tab][2]!==level)tab=0;
  [...$("tabs").children].forEach((b,i)=>{b.setAttribute("aria-selected",i===tab);b.hidden=views[i][2]!==undefined&&views[i][2]!==level});
  views[tab][1](v);
}
L.forEach((x,i)=>$("level").append(el("option",x.n,{value:i})));
$("level").value=level;
$("level").onchange=e=>{level=+e.target.value;list=null;stop();try{localStorage.setItem("level",level)}catch(x){}render()};
views.forEach(([name],i)=>{const b=btn(name,()=>{tab=i;stop();render()});b.setAttribute("role","tab");$("tabs").append(b)});
render();
