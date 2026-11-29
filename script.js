// sounds: [spelling, example word, hint]. words: [parts joined by "-", sentence]
const L=[
{n:"Level K (Kindergarten)",c:"RF.K.3",d:"Single consonant sounds, short vowels, and first sight words. Starts to compare long and short vowels.",
s:[["m","map"],["s","sun"],["t","top"],["p","pig"],["n","net"],["b","bat"],["c","cat"],["d","dog"],["f","fan"],["g","gum"],["h","hat"],["j","jam"],["k","kid"],["l","leg"],["r","red"],["v","van"],["w","web"],["y","yes"],["z","zip"],["a","apple","short a"],["e","egg","short e"],["i","igloo","short i"],["o","octopus","short o"],["u","up","short u"]],
w:[["c-a-t","The cat naps."],["s-u-n","The sun is hot."],["p-i-g","The pig can dig."],["b-e-d","I go to bed."],["d-o-g","My dog can run."],["m-a-p","Look at the map."]],
t:["Pam and the Cat",["Pam has a cat.","The cat is Max.","Max sat on a mat.","Pam can pat Max.","Max had a nap."]]},
{n:"Level 1 (Grade 1)",c:"RF.1.3",d:"Letter pairs like sh and ch, silent e, vowel teams, word endings, and simple two-syllable words.",
s:[["sh","ship"],["ch","chin"],["th","thin"],["wh","whip"],["ck","duck"],["ng","ring"],["a_e","cake","long a"],["i_e","bike","long i"],["o_e","home","long o"],["ee","tree"],["ai","rain"],["oa","boat"]],
w:[["sh-i-p","The ship is big."],["d-u-ck","A duck can swim."],["r-ai-n","I like the rain."],["b-oa-t","I see a boat."],["c-a-k-e","She ate the cake."],["r-i-ng","He has a ring."]],
t:["The Boat Ride",["Jane and Mike got in a boat.","The boat can float on the lake.","Then the rain came.","Jane and Mike got home.","Then they ate cake."]]},
{n:"Level 2 (Grade 2)",c:"RF.2.3",d:"More vowel teams, long and short vowels, two-syllable words, and common prefixes and suffixes.",
s:[["oi","coin"],["oy","toy"],["ou","cloud"],["ow","cow"],["aw","saw"],["ew","new"],["igh","night"],["ea","bread"],["un-","unlock","means not or the reverse"],["re-","redo","means again"],["-ful","helpful","means full of"],["-less","hopeless","means without"]],
w:[["c-oi-n","I found a coin."],["c-l-ou-d","A cloud hid the sun."],["n-igh-t","The night was dark."],["un-lock","Unlock the door."],["help-ful","You are very helpful."],["rain-bow","We saw a rainbow."]],
t:["The Night Light",["Joy could not sleep one night.","She saw a bright light outside.","It was the moon peeking out from a cloud.","Joy felt peaceful and rested her head.","Soon she was sleeping."]]},
{n:"Level 3 (Grade 3)",c:"RF.3.3",d:"Meanings of common prefixes and suffixes, Latin endings, and words with several syllables.",
s:[["pre-","preview","means before"],["dis-","dislike","means not or opposite"],["mis-","misread","means wrongly"],["-able","washable","means can be"],["-ness","kindness","means the state of being"],["-ment","payment","means the act or result"],["-tion","action","sounds like shun"],["-sion","vision","sounds like zhun"]],
w:[["pre-view","We saw a preview of the film."],["dis-a-gree","Friends can disagree."],["com-fort-a-ble","This chair is comfortable."],["in-for-ma-tion","The sign gives information."],["en-joy-ment","Reading brings enjoyment."],["fan-tas-tic","You did a fantastic job."]],
t:["The Science Project",["Marcus made a prediction about his bean plants.","He placed one plant in a sunny location.","He put the other in a dark closet.","After some disappointment and much patience, the information was clear.","The plant in sunlight grew remarkably taller."]]},
{n:"Level 4 (Grade 4)",c:"RF.4.3",d:"Combines letter sounds, syllable patterns, and word parts to read longer unfamiliar words.",
s:[["inter-","international","means between"],["trans-","transport","means across"],["sub-","submarine","means under"],["tele-","telescope","means far"],["-ology","biology","means the study of"],["-ous","famous","means full of"],["-ive","active","means tending to"],["-ture","nature","sounds like chur"]],
w:[["trans-por-ta-tion","The city needs better transportation."],["tel-e-scope","She aimed the telescope at Mars."],["ad-ven-tur-ous","He is an adventurous cook."],["in-de-pend-ent","The puppy is very independent."],["un-der-ground","The tunnel runs underground."],["cu-ri-os-i-ty","Her curiosity led to a discovery."]],
t:["Under the Surface",["Oceanographers investigate environments that most people never encounter.","Using submersible vehicles, they descend into extraordinary darkness.","Many creatures there produce their own illumination.","Each expedition contributes valuable observations.","Curiosity continues to motivate further exploration."]]},
{n:"Level 5 (Grade 5)",c:"RF.5.3",d:"Same standard as Level 4, practiced with harder vocabulary and longer words.",
s:[["bio","biography","means life"],["geo","geography","means earth"],["photo","photograph","means light"],["micro-","microscope","means small"],["auto-","automatic","means self"],["-graph","paragraph","means written or drawn"],["-meter","thermometer","means measure"],["-ibility","flexibility","means the quality of being able"]],
w:[["pho-to-syn-the-sis","Plants make food by photosynthesis."],["re-spon-si-bil-i-ty","Feeding the fish is my responsibility."],["mi-cro-or-gan-ism","A microorganism is too small to see."],["au-to-bi-og-ra-phy","He wrote an autobiography."],["e-vap-o-ra-tion","Evaporation dried the puddle."],["char-ac-ter-is-tic","Stripes are a characteristic of zebras."]],
t:["The Water Cycle",["Water circulates continuously throughout our atmosphere.","Solar energy accelerates evaporation from oceans and reservoirs.","As vapor rises and cools, condensation produces clouds.","Eventually, precipitation returns moisture to the landscape.","This remarkable process sustains agriculture and ecosystems."]]}
];
const $=id=>document.getElementById(id);
const el=(tag,text,props={})=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;Object.assign(e,props);return e};
const btn=(text,fn,cls)=>el("button",text,{type:"button",onclick:fn,className:cls||""});
const bar=(...k)=>{const d=el("div",null,{className:"bar"});d.append(...k);return d};
let level=0,tab=0,idx=0,each=false,run=0,clip=null;
try{const s=+localStorage.getItem("level");if(L[s])level=s}catch(e){}
const synth=window.speechSynthesis;
function stop(){run++;if(clip){clip.pause();clip=null}if(synth)synth.cancel()}
// Plays one recorded sound; resolves when it finishes.
function sound(id){
  if(clip)clip.pause();if(synth)synth.cancel();
  $("voice").textContent="";
  return new Promise(done=>{
    const a=clip=new Audio(`audio/${id}.mp3`);a.onended=done;a.onpause=done;
    const fail=e=>{if(e&&e.name==="AbortError")return;$("voice").textContent=`The sound "${id}" did not play.`;done()};
    a.onerror=()=>fail();a.play().catch(fail);
  });
}
function say(text){
  if(clip)clip.pause();
  if(!synth){$("voice").textContent="This browser has no voice. A grown-up can read the words aloud.";return}
  synth.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.8;
  const v=synth.getVoices().find(v=>v.lang.replace("_","-")==="en-US"&&v.localService);if(v)u.voice=v;
  u.onerror=e=>{if(!["canceled","interrupted"].includes(e.error))$("voice").textContent="The voice did not play. Check the volume or try another browser."};
  synth.speak(u);
}
const parts=()=>L[level].w[idx][0].split("-");
const full=()=>parts().join("");
const entry=()=>SOUND_DATA.words[full()];
const next=()=>{stop();idx=(idx+1)%L[level].w.length;render()};
const count=()=>el("p",`Word ${idx+1} of ${L[level].w.length}`,{className:"soft"});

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
  const e=entry(),list=each&&e.each?e.each:e.chunks;
  v.append(el("h2","Sound it out"),el("p","Tap each part to hear it. Say it, then slide the parts together.",{className:"soft"}),count());
  if(e.each){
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
    light(null);say(full());m.textContent=full()};
  v.append(w,m,bar(btn("Play each part",all,"primary"),btn("Hear the word",()=>{run++;say(full());m.textContent=full()}),btn("Next word",next)));
}],
["Build",v=>{
  v.className="center";
  v.append(el("h2","Build the word"),el("p","Listen, then tap the tiles in order.",{className:"soft"}),count());
  const p=parts(),hear=()=>say(`${full()}. ${L[level].w[idx][1]} ${full()}.`);
  const slots=el("div",null,{className:"word"}),tiles=el("div",null,{className:"word"}),m=el("p","",{className:"msg"});
  const e=entry(),known=[...e.chunks,...(e.each||[])];
  const order=p.map((x,i)=>i);
  do{for(let i=order.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}}while(order.map(i=>p[i]).join("")===full());
  let n=0;p.forEach(()=>slots.append(el("span","",{className:"slot"})));
  order.forEach(i=>{const b=btn(p[i],()=>{
    run++;const hit=known.find(k=>k[0]===p[i]),id=hit?hit[1]:SOUND_DATA.tiles[p[i]]||p[i];
    if(p[i]===p[n]){if(id&&n<p.length-1)sound(id);slots.children[n].textContent=p[i];b.disabled=true;n++;m.className="msg";
      m.textContent=n===p.length?`You built "${full()}"!`:"";if(n===p.length)say(full())}
    else{m.className="msg bad";m.textContent="Not that one yet. Listen and try again."}});tiles.append(b)});
  v.append(bar(btn("Hear the word",hear,"primary")),slots,tiles,m,bar(btn("Start over",()=>{stop();render()}),btn("Next word",next)));
}],
["Story",v=>{
  const [title,lines]=L[level].t;v.className="story";
  v.append(el("h2",title),el("p","Try reading it yourself. Tap a word if you need help.",{className:"soft"}));
  lines.forEach(line=>{const p=el("p");line.split(" ").forEach(word=>{const b=btn(word,()=>{
    v.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));b.classList.add("on");say(word.replace(/[^A-Za-z'-]/g,""))});p.append(b," ")});v.append(p)});
  v.append(bar(btn("Read it to me",()=>say(lines.join(" ")),"primary"),btn("Stop",stop)));
}]
];
function render(){
  const v=$("view");v.replaceChildren();v.className="";
  $("about").textContent=`${L[level].d} (${L[level].c})`;
  [...$("tabs").children].forEach((b,i)=>b.setAttribute("aria-selected",i===tab));
  views[tab][1](v);
}
L.forEach((x,i)=>$("level").append(el("option",x.n,{value:i})));
$("level").value=level;
$("level").onchange=e=>{level=+e.target.value;idx=0;stop();try{localStorage.setItem("level",level)}catch(x){}render()};
views.forEach(([name],i)=>{const b=btn(name,()=>{tab=i;stop();render()});b.setAttribute("role","tab");$("tabs").append(b)});
render();
