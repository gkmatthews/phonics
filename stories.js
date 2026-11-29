/* =========================================================
   Sound It Out: story and picture generator

   1. STORY_SETS  the words and sentences for each level
   2. makeStory   picks words at random and fills the sentences
   3. drawPicture draws a picture from the same picks

   In a sentence, {name}, {pet}, {animal}, {item}, {place}
   and so on are replaced with the words that were picked.
   Each slot in a sentence group offers several choices.

   If you add an animal, item, or place, also add its
   drawing in section 3.
   ========================================================= */


/* ---------- 1. Words and sentences ---------- */

const words = text => text.split(" ");

// Each story uses one title, then one sentence from each group, in order.
const STORY_SETS = [
  // Kindergarten: short vowel words and sight words
  {
    picks: {
      name: words("Sam Pam Tim Meg Ben Nan Jon Kim"),
      pet: words("Max Bud Pip Gus Mim Tab Rex Dot"),
      animal: words("cat dog pig chicken bug"),
      item: words("hat cup bag"),
      place: words("hill log rug bed"),
      sky: ["sun"]
    },
    titles: ["{name} and {pet}", "{pet} the {animal}"],
    lines: [
      ["{name} has a {animal}.", "{name} can see a {animal}."],
      ["The {animal} is {pet}.", "It is {pet} the {animal}."],
      ["{pet} can run to the {place}.", "{pet} ran to the {place}.", "{pet} is at the {place}."],
      ["{name} has a red {item}.", "{name} got a big {item}."],
      ["{pet} can see the {item}.", "{pet} and {name} look at the {item}."],
      ["It is fun!", "{name} and {pet} had fun.", "I like {pet}!"]
    ]
  },
  // Grade 1: digraphs, silent e, vowel teams
  {
    picks: {
      name: words("Jane Mike Jake Rose Dean Kate"),
      pet: words("Chip Duke Pete Nell Midge Shane"),
      animal: words("duck sheep goat snail frog"),
      item: words("cake kite bone shell"),
      place: words("lake tree barn"),
      sky: words("sun rain")
    },
    titles: ["{name} and the {animal}", "A Day by the {place}"],
    lines: [
      ["{name} went to the {place}.", "{name} rode a bike to the {place}."],
      ["{name} met a {animal} named {pet}.", "A {animal} named {pet} was there."],
      ["Then {name} saw the {sky}.", "They felt the {sky} on that day."],
      ["{pet} found a {item}.", "{name} gave {pet} a {item}."],
      ["{pet} did like the {item}.", "They sat with the {item} by the {place}."],
      ["Then they went home.", "It was a fine day.", "{name} will see {pet} again."]
    ]
  },
  // Grade 2: more vowel teams, two-syllable words, prefixes and suffixes
  {
    picks: {
      name: words("Joy Troy Maya Owen Paige Dawn"),
      pet: words("Sprout Biscuit Clover Pepper Snowball Twig"),
      animal: words("owl cow mouse rabbit turtle"),
      item: words("flower coin ball kite"),
      place: words("garden park barn"),
      sky: words("sun rain night snow"),
      feeling: words("joyful hopeful thankful cheerful playful")
    },
    titles: ["The {feeling} {animal}", "{name} Finds a Friend"],
    lines: [
      ["{name} walked slowly around the {place}.", "One day, {name} explored the {place}."],
      ["A little {animal} peeked out.", "Suddenly, a {animal} came into view."],
      ["{name} decided to call it {pet}.", "The {animal} wore a tag that said {pet}."],
      ["{pet} was looking for a lost {item}.", "{pet} had misplaced a special {item}."],
      ["They searched high and low until {name} found it.", "{name} helped, and soon they discovered it under a leaf."],
      ["{pet} felt {feeling} all the way home.", "Now {name} and {pet} are {feeling} friends."]
    ]
  },
  // Grade 3
  {
    picks: {
      name: words("Marcus Elena Priya Mateo Hannah Andre"),
      animal: words("fox owl rabbit turtle frog"),
      item: words("notebook camera map lantern"),
      place: words("forest garden mountain desert"),
      sky: words("sun rain night snow"),
      mood: words("curious patient careful excited")
    },
    titles: ["The {mood} Explorer", "{name} in the {place}"],
    lines: [
      ["{name} prepared for an expedition to the {place}.", "On Saturday, {name} decided to investigate the {place}."],
      ["Before leaving, {name} carefully packed a {item}.", "A trusty {item} was the most important piece of equipment."],
      ["After a while, {name} noticed a {animal} resting quietly.", "Without warning, a {animal} appeared beside the path."],
      ["Feeling {mood}, {name} kept a respectful distance.", "{name} was {mood} and tried not to disturb it."],
      ["With help from the {item}, {name} studied the scene.", "The {item} proved remarkably useful during the adventure."],
      ["Later, {name} shared the information with the whole class.", "It was an unforgettable adventure."]
    ]
  },
  // Grade 4
  {
    picks: {
      name: words("Amara Julian Sofia Desmond Naomi Rafael"),
      animal: words("fox owl turtle goat rabbit"),
      item: words("telescope camera compass notebook"),
      place: words("forest mountain desert ocean"),
      sky: words("sun rain night snow"),
      quality: words("determination curiosity concentration imagination")
    },
    titles: ["An Expedition to the {place}", "{name}'s Observation"],
    lines: [
      ["{name} volunteered to participate in a scientific expedition near the {place}.", "The environment surrounding the {place} had always fascinated {name}."],
      ["Equipped with a {item}, {name} began documenting every interesting detail.", "{name} depended on a {item} to collect accurate information."],
      ["Eventually, an extraordinary {animal} wandered into the area.", "Unexpectedly, {name} encountered a cautious {animal}."],
      ["The {animal} investigated its surroundings before continuing its journey.", "For several minutes, the {animal} remained completely motionless."],
      ["With tremendous {quality}, {name} recorded its unusual behavior.", "The experience required patience, preparation, and {quality}."],
      ["That evening, {name} organized the observations into a detailed report.", "The discovery inspired {name} to continue exploring."]
    ]
  },
  // Grade 5
  {
    picks: {
      name: words("Imani Theodore Valentina Harrison Anika Sebastian"),
      animal: words("fox owl turtle frog goat"),
      item: words("telescope camera compass notebook"),
      place: words("forest mountain desert ocean"),
      sky: words("sun rain night snow"),
      field: words("biology ecology geography photography")
    },
    titles: ["Investigating the {place}", "A Lesson in {field}"],
    lines: [
      ["{name}'s fascination with {field} led to an ambitious investigation of the {place}.", "As part of a {field} project, {name} traveled to the {place}."],
      ["A dependable {item} was indispensable for gathering evidence.", "Before beginning, {name} carefully inspected the {item}."],
      ["Atmospheric conditions gradually transformed the appearance of the landscape.", "The environment presented several unpredictable challenges."],
      ["Remarkably, a solitary {animal} emerged and surveyed the territory.", "Persistence was rewarded when a magnificent {animal} appeared."],
      ["{name} documented its characteristics without interrupting its natural behavior.", "Respecting the {animal}, {name} observed from an appropriate distance."],
      ["The investigation demonstrated that meaningful discoveries require extraordinary patience.", "{name} concluded that careful observation strengthens scientific understanding."]
    ]
  }
];


/* ---------- 2. Making a story ---------- */

const pickOne = list => list[Math.floor(Math.random() * list.length)];

function makeStory(level) {
  const set = STORY_SETS[level];
  const picked = {};
  for (const key in set.picks) picked[key] = pickOne(set.picks[key]);

  // Fills the slots (and changes "a owl" to "an owl")
  const fill = text => text.replace(/\{(\w+)\}/g, (match, key) => picked[key])
    .replace(/\b([Aa]) (?=[aeiou])/g, "$1n ");
  // Capitalizes title words
  const capital = text => text.replace(/\b(?!and\b|the\b|in\b|to\b|at\b|by\b|a\b)(?<!')[a-z]/g, c => c.toUpperCase());

  return {
    picked,
    title: capital(fill(pickOne(set.titles))),
    lines: set.lines.map(group => fill(pickOne(group)))
  };
}


/* ---------- 3. Drawing the picture ----------
   Pictures are built from simple SVG shapes. */

// Short helpers for shapes
const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const oval = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const box = (x, y, w, h, color, round = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${color}"/>`;
const shape = (points, color) => `<polygon points="${points}" fill="${color}"/>`;
const line = (path, color, width = 4) => `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const eyes = (x, y, gap) => circle(x - gap, y, 3, "#17233b") + circle(x + gap, y, 3, "#17233b");

// Four legs under an animal's body
const legs = color => [-32, -14, 8, 26].map(x => box(x, 10, 8, 30, color, 4)).join("");

// A four-legged animal. "ears" is drawn behind the head.
const beast = (body, ears, face = "") =>
  legs(body) + oval(0, 5, 44, 26, body) + ears + circle(34, -20, 23, body) + eyes(36, -24, 8) + face;

// Animals are drawn around the point (0, 0), standing on y = 40
const ANIMALS = {
  cat: () => line("M-40 0 Q-70 -10 -58 -38", "#e8892f", 9) +
    beast("#e8892f", shape("14,-30 18,-56 34,-40", "#e8892f") + shape("36,-40 52,-56 55,-28", "#e8892f"),
      circle(37, -14, 3, "#b4475a") + line("M45 -14 H66 M28 -14 H8", "#17233b", 1)),
  dog: () => line("M-40 -2 L-60 -22", "#9a6840", 9) +
    beast("#b98355", oval(14, -18, 9, 20, "#7a4f30") + oval(56, -18, 9, 20, "#7a4f30"), oval(37, -12, 6, 4, "#17233b")),
  pig: () => line("M-43 2 q-16 -4 -10 -14 q8 -6 6 6", "#e98aa0", 4) +
    beast("#f3a6b8", shape("14,-34 18,-52 32,-40", "#e98aa0") + shape("40,-40 54,-52 54,-30", "#e98aa0"),
      oval(38, -11, 11, 8, "#e98aa0") + eyes(38, -11, 4)),
  cow: () => beast("#f7f4ee", line("M20 -40 L12 -54 M48 -40 L56 -54", "#c9a66b", 6),
      oval(38, -9, 14, 9, "#f3a6b8")) + oval(-14, -2, 14, 11, "#3b3b3b") + oval(16, 14, 9, 7, "#3b3b3b"),
  sheep: () => legs("#4a4a4a") +
    [[-28, 0], [-8, -12], [14, -8], [-12, 12], [18, 12]].map(p => circle(p[0], p[1], 22, "#f4f1ea")).join("") +
    circle(36, -20, 19, "#5a5a5a") + circle(36, -38, 10, "#f4f1ea") + circle(29, -22, 4, "#fff") + circle(43, -22, 4, "#fff") + eyes(36, -22, 7),
  goat: () => beast("#d8cdb8", line("M24 -40 Q14 -62 2 -52 M44 -40 Q54 -62 66 -52", "#8a7355", 6),
      shape("30,-2 38,22 46,-2", "#a89a80")),
  fox: () => shape("-38,0 -80,-24 -66,16", "#d9622b") + shape("-80,-24 -68,-17 -76,-6", "#fff") +
    beast("#d9622b", shape("14,-30 16,-60 34,-40", "#d9622b") + shape("36,-40 54,-60 56,-28", "#d9622b"),
      shape("20,-14 54,-14 37,4", "#fff") + circle(37, -2, 4, "#17233b")),
  rabbit: () => circle(-42, 0, 11, "#fff") +
    beast("#c9c2bd", oval(24, -52, 7, 24, "#c9c2bd") + oval(46, -52, 7, 24, "#c9c2bd"), circle(37, -13, 3, "#b4475a")),
  mouse: () => line("M-40 14 Q-75 24 -66 -8", "#b4838c", 4) +
    beast("#a7a7b0", circle(16, -40, 14, "#d3a3ac") + circle(54, -40, 14, "#d3a3ac"), circle(38, -12, 4, "#b4475a")),
  chicken: () => line("M-8 18 V40 M12 18 V40", "#d99a1e", 5) + shape("-30,-5 -58,-30 -48,12", "#b5612f") +
    oval(-2, 0, 36, 28, "#c97a40") + circle(28, -26, 18, "#c97a40") + circle(24, -45, 6, "#c0392b") + circle(34, -45, 6, "#c0392b") +
    shape("43,-28 60,-23 43,-17", "#e9a820") + circle(32, -30, 3, "#17233b") + oval(-8, 2, 18, 11, "#a9602c"),
  duck: () => line("M-8 18 V40 M12 18 V40", "#e58a1f", 5) + shape("-30,-5 -54,-24 -44,10", "#f5c828") +
    oval(-2, 2, 36, 25, "#f9d63c") + circle(26, -26, 19, "#f9d63c") + shape("41,-27 62,-21 41,-15", "#e58a1f") + circle(30, -31, 3, "#17233b"),
  owl: () => line("M-12 28 V40 M12 28 V40", "#d99a1e", 6) + shape("-28,-40 -22,-66 -6,-46", "#7d5a3c") + shape("6,-46 22,-66 28,-40", "#7d5a3c") +
    oval(0, -10, 32, 42, "#8d6644") + oval(0, 4, 20, 24, "#d9bd93") + circle(-13, -29, 12, "#fff") + circle(13, -29, 12, "#fff") +
    eyes(0, -29, 13) + shape("-6,-18 6,-18 0,-8", "#e9a820"),
  frog: () => oval(-30, 28, 20, 10, "#3e8e41") + oval(30, 28, 20, 10, "#3e8e41") + oval(0, 10, 38, 28, "#55ad4a") +
    circle(-18, -18, 13, "#55ad4a") + circle(18, -18, 13, "#55ad4a") + circle(-18, -20, 7, "#fff") + circle(18, -20, 7, "#fff") +
    eyes(0, -20, 18) + line("M-18 6 Q0 20 18 6", "#17233b", 3),
  bug: () => line("M-24 20 L-34 40 M0 26 V40 M24 20 L34 40 M20 -22 L28 -44 M32 -16 L50 -34", "#17233b", 4) +
    circle(26, -4, 18, "#17233b") + circle(-4, 6, 32, "#d63a2f") + line("M-4 -26 V38", "#17233b", 3) +
    [[-19, -4], [-14, 21], [11, -8], [12, 19]].map(p => circle(p[0], p[1], 5, "#17233b")).join("") + circle(32, -9, 3, "#fff"),
  snail: () => box(-38, 24, 82, 16, "#d6b36a", 8) + oval(38, 14, 12, 24, "#d6b36a") + line("M34 -6 L28 -26 M44 -6 L52 -26", "#d6b36a", 5) +
    circle(28, -28, 4, "#17233b") + circle(52, -28, 4, "#17233b") + circle(-8, 2, 30, "#a4572f") + line("M-8 2 q10 0 8 10 q-4 12 -18 4 q-12 -14 4 -26 q22 -10 30 12", "#f0c58f", 4),
  turtle: () => oval(-28, 32, 12, 9, "#6fa84f") + oval(24, 32, 12, 9, "#6fa84f") + circle(46, 8, 17, "#6fa84f") + circle(51, 3, 3, "#17233b") +
    `<path d="M-45 28 Q-42 -30 0 -30 Q42 -30 42 28 Z" fill="#3f6f3a"/>` + line("M-18 -22 L-10 26 M18 -22 L10 26 M-38 4 H36", "#9cc47a", 3)
};

// Items are drawn around the point (0, 0), resting on y = 25
const ITEMS = {
  hat: () => box(-20, -20, 40, 40, "#d63a2f", 8) + box(-34, 14, 68, 11, "#a82a22", 5),
  cup: () => line("M16 -8 q22 6 0 22", "#d63a2f", 7) + box(-18, -18, 36, 43, "#d63a2f", 6),
  bag: () => line("M-12 -12 q12 -28 24 0", "#8a5a2b", 5) + box(-26, -14, 52, 39, "#d63a2f", 8),
  cake: () => box(-30, -4, 60, 29, "#c9895a", 4) + box(-30, -10, 60, 12, "#f6c1d0", 6) + box(-3, -28, 6, 18, "#2456c9") + oval(0, -34, 4, 7, "#f5a623"),
  kite: () => line("M0 20 q-14 14 0 22 q14 8 4 18", "#17233b", 2) + shape("0,-45 24,-15 0,22 -24,-15", "#7a43b6") + line("M0 -45 V22 M-24 -15 H24", "#fff", 2),
  bone: () => box(-24, 8, 48, 12, "#fffdf2") + [[-26, 8], [-26, 20], [26, 8], [26, 20]].map(p => circle(p[0], p[1], 8, "#fffdf2")).join(""),
  shell: () => `<path d="M0 25 L-30 0 Q-24 -26 0 -26 Q24 -26 30 0 Z" fill="#f2a98f"/>` + line("M0 22 V-22 M0 22 L-18 -14 M0 22 L18 -14", "#c9705a", 2),
  ball: () => circle(0, 0, 25, "#2456c9") + line("M-24 -6 Q0 10 24 -6", "#fff", 5),
  coin: () => circle(0, 3, 22, "#d99a1e") + circle(0, 3, 15, "#f6cd4c"),
  flower: () => line("M0 25 V-10", "#2f7d3a", 5) + [[0, -34], [15, -22], [9, -5], [-9, -5], [-15, -22]].map(p => circle(p[0], p[1], 11, "#e0559b")).join("") + circle(0, -18, 9, "#f9d63c"),
  map: () => shape("-34,-22 -11,-14 11,-22 34,-14 34,25 11,17 -11,25 -34,17", "#f1ddaa") + line("M-24 8 q16 -22 26 -6 t20 -4", "#a3301f", 3),
  telescope: () => line("M0 0 L-18 25 M0 0 L18 25 M0 0 V25", "#5b4636", 4) + `<g transform="rotate(-28)">` + box(-30, -12, 50, 18, "#34507d", 4) + box(18, -16, 16, 26, "#22375c", 3) + `</g>`,
  compass: () => circle(0, 0, 25, "#8a6a2f") + circle(0, 0, 20, "#fffdf2") + shape("0,-17 6,0 -6,0", "#d63a2f") + shape("0,17 6,0 -6,0", "#34507d"),
  notebook: () => box(-22, -26, 44, 51, "#2f7d6a", 4) + box(-14, -16, 28, 10, "#fffdf2", 2) + line("M-16 -26 V25", "#17453a", 3),
  camera: () => box(-14, -22, 26, 12, "#333c4d", 3) + box(-30, -14, 60, 39, "#333c4d", 7) + circle(0, 5, 14, "#c9d6ea") + circle(0, 5, 8, "#22375c"),
  lantern: () => line("M-12 -22 q12 -20 24 0", "#333c4d", 4) + box(-18, -24, 36, 8, "#333c4d", 3) + box(-14, -16, 28, 34, "#ffd54a", 6) + box(-18, 17, 36, 8, "#333c4d", 3)
};

const tree = (x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})">` +
  box(-9, -10, 18, 60, "#8a5a2b") + circle(0, -35, 34, "#3f8c47") + circle(-24, -14, 24, "#3f8c47") + circle(24, -14, 24, "#3f8c47") + "</g>";

// Background scenery. The picture is 600 wide and 340 tall; the ground starts near y = 220.
const grass = box(0, 220, 600, 120, "#7cc065");
const PLACES = {
  hill: () => grass + oval(450, 280, 220, 130, "#63a94f"),
  log: () => grass + box(360, 220, 180, 44, "#8a5a2b", 22) + oval(535, 242, 14, 22, "#d6a66b"),
  rug: () => box(0, 0, 600, 230, "#f3dfc1") + box(0, 230, 600, 110, "#b98a5a") + box(60, 60, 110, 90, "#bfe0f5", 6) + oval(300, 290, 240, 38, "#7a5ab5"),
  bed: () => box(0, 0, 600, 230, "#d9e6f5") + box(0, 230, 600, 110, "#b98a5a") + box(380, 130, 18, 130, "#7a4f30", 5) + box(390, 190, 190, 55, "#d63a2f", 12) + box(400, 175, 55, 28, "#fff", 10),
  lake: () => grass + oval(440, 275, 190, 55, "#4aa3d8") + line("M350 270 q20 -8 40 0 M470 292 q20 -8 40 0", "#cdeeff", 3),
  tree: () => grass + tree(480, 180, 1.8),
  barn: () => grass + box(390, 120, 160, 120, "#b83b32") + shape("375,125 470,55 565,125", "#7d2a24") + box(440, 165, 60, 75, "#f1ddaa") + line("M440 165 L500 240 M500 165 L440 240", "#7d2a24", 4),
  garden: () => grass + [60, 130, 440, 500, 560].map((x, i) => line(`M${x} 250 V215`, "#2f7d3a") + circle(x, 210, 14, ["#e0559b", "#f9d63c", "#7a43b6"][i % 3]) + circle(x, 210, 5, "#fff")).join(""),
  park: () => grass + tree(90, 185, 1.2) + box(400, 205, 150, 14, "#8a5a2b", 4) + box(400, 175, 150, 14, "#8a5a2b", 4) + line("M415 175 V255 M535 175 V255", "#333c4d", 7),
  forest: () => grass + [40, 120, 420, 500, 575].map((x, i) => tree(x, 175 + (i % 2) * 15, 1.3)).join(""),
  mountain: () => shape("230,230 390,50 560,230", "#7f8798") + shape("350,95 390,50 432,95 410,88 390,102 370,86", "#fff") + shape("40,230 170,100 300,230", "#99a1b0") + grass,
  desert: () => box(0, 220, 600, 120, "#e8c27a") + oval(470, 245, 180, 45, "#d9ac60") + box(500, 130, 24, 120, "#3f8c47", 12) + line("M500 190 h-28 v-35 M524 170 h28 v-30", "#3f8c47", 17),
  ocean: () => box(0, 180, 600, 160, "#3d8fc4") + line("M30 205 q25 -10 50 0 M380 200 q25 -10 50 0 M500 225 q25 -10 50 0", "#cdeeff", 3) + `<path d="M0 255 Q300 215 600 265 V340 H0 Z" fill="#f0d79c"/>`
};

// The sky, plus any weather
function drawSky(weather) {
  if (weather === "night") {
    return box(0, 0, 600, 340, "#26335e") + circle(510, 65, 34, "#f6f1c7") + circle(527, 55, 30, "#26335e") +
      [[60, 40], [150, 90], [250, 35], [340, 80], [420, 30], [570, 140]].map(p => circle(p[0], p[1], 3, "#fff")).join("");
  }
  if (weather === "rain" || weather === "snow") return box(0, 0, 600, 340, "#b8c6d6");
  return box(0, 0, 600, 340, "#bfe6fb") + circle(520, 65, 36, "#ffd54a");
}

function drawWeather(weather) {
  if (weather !== "rain" && weather !== "snow") return "";
  let drops = "";
  for (let i = 0; i < 36; i++) {
    const x = (i * 97) % 590 + 5, y = (i * 53) % 250 + 40;
    drops += weather === "rain" ? line(`M${x} ${y} l-5 14`, "#2f6fb0", 3) : circle(x, y, 4, "#fff");
  }
  const cloud = x => circle(x, 55, 28, "#8d9bb0") + circle(x + 35, 45, 35, "#8d9bb0") + circle(x + 72, 58, 26, "#8d9bb0");
  return cloud(90) + cloud(390) + drops;
}

// The reader's friend in the story
function drawPerson() {
  const shirt = pickOne(["#2456c9", "#7a43b6", "#d9622b", "#1f8a70"]);
  const skin = pickOne(["#f1c7a5", "#d9a074", "#a9714b", "#704529"]);
  return line("M-12 20 V62 M12 20 V62", "#333c4d", 11) + line("M-22 -22 L-42 8 M22 -22 L42 8", skin, 9) +
    box(-24, -32, 48, 58, shirt, 16) + circle(0, -56, 26, "#3b2a20") + circle(0, -50, 22, skin) + eyes(0, -52, 8) + line("M-8 -42 q8 8 16 0", "#17233b", 2);
}

// Returns a finished picture as SVG text
function drawPicture(picked) {
  const place = (art, x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
  const label = [picked.name, picked.animal, picked.item, picked.place].join(", ");
  return `<svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Picture of ${label}">` +
    drawSky(picked.sky) + PLACES[picked.place]() +
    place(drawPerson(), 150, 235, 1.35) +
    place(ANIMALS[picked.animal](), 320, 250, 1.2) +
    place(ITEMS[picked.item](), 462, 285, 1.15) +
    drawWeather(picked.sky) + "</svg>";
}
