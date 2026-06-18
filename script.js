/* =========================================================
   GALLERY DATA
   ========================================================= */
const GALLERY = [
  { src: "assets/image23.jpg", cap: "Douglas paddock at dusk" },
  { src: "assets/image6.jpg",  cap: "Himalayans, Connemara coast" },
  { src: "assets/image13.jpg", cap: "Pull-off by the Atlantic" },
  { src: "assets/image5.jpg",  cap: "Loading up, Irish high street" },
  { src: "assets/image7.JPG",  cap: "The TT Mountain Course, on paper" },
  { src: "assets/image16.jpg", cap: "Belfast murals" },
  { src: "assets/image10.JPG", cap: "Dublin reset: first pints" },
  { src: "assets/image11.JPG", cap: "Dunlewey story trail, Donegal" },
  { src: "assets/image12_fix.jpg",cap: "Three riders, Donegal Castle" },
  { src: "assets/image14.JPG", cap: "Gaelic football from the sideline" },
  { src: "assets/image24.jpg", cap: "Belfast harbour, night" },
  { src: "assets/image25.jpg", cap: "Coast road, the wild west" },
  { src: "assets/image20.jpg", cap: "Waiting on the verge" },
  { src: "assets/image22.jpg", cap: "Empty road, Manx hills" },
  { src: "assets/image1.jpg",  cap: "On the road, Ireland" },
  { src: "assets/image2.jpg",  cap: "On the road, Ireland" },
  { src: "assets/image3_flip.jpg",  cap: "St James's Gate, Dublin" },
  { src: "assets/image4.jpg",  cap: "On the road, Ireland" },
  { src: "assets/image9.jpeg", cap: "Trip detail" },
  { src: "assets/image15.jpg", cap: "Trip detail" },
  { src: "assets/image17.jpg", cap: "Trip detail" },
  { src: "assets/image18.jpg", cap: "Trip detail" },
  { src: "assets/image21.jpg", cap: "Trip detail" },
];

const grid = document.getElementById("grid");
if (grid) GALLERY.forEach((g, i) => {
  const fig = document.createElement("figure");
  fig.innerHTML = `<img src="${g.src}" alt="${g.cap}" loading="lazy" data-i="${i}"><figcaption>${g.cap}</figcaption>`;
  grid.appendChild(fig);
});

/* ---------- slide 16: 4-frame crossfading collage ---------- */
const collage = document.getElementById("collage");
let collageTimers = [];
let daysBoxTimer = null;
function stopCollage(){ collageTimers.forEach(t => { clearInterval(t); clearTimeout(t); }); collageTimers = []; }
function startCollage(){
  stopCollage();
  if (!collage) return;
  const frames = [...collage.querySelectorAll(".frame")];
  const span = Math.max(1, Math.floor(GALLERY.length / frames.length));
  frames.forEach((f, fi) => {
    const imgs = f.querySelectorAll("img");
    let idx = (fi * span) % GALLERY.length;
    let front = 0;
    imgs[0].src = GALLERY[idx].src; imgs[0].classList.add("on"); imgs[1].classList.remove("on");
    const step = () => {
      idx = (idx + frames.length) % GALLERY.length;       // each frame walks the whole set over time
      const back = front ^ 1, bimg = imgs[back];
      bimg.onload = () => { bimg.classList.add("on"); imgs[front].classList.remove("on"); front = back; };
      bimg.src = GALLERY[idx].src;
    };
    collageTimers.push(setTimeout(() => { step(); collageTimers.push(setInterval(step, 7500)); }, fi * 1700));
  });
}

/* =========================================================
   SPEAKER / PRESENTER NOTES  (from the .pptx notes)
   keyed by each slide's data-stage
   ========================================================= */
const NOTES = {
  "The riders": `<p>Quick intros while this is up. <b>Don</b> (left) — Seattle adventure rider, Boeing engineer, ski patroller, search &amp; rescue; Cuba, the Arctic, the Yukon, Baja, the BDRs. <b>Justin</b> (right) — tech entrepreneur who rides for the experience, not the itinerary.</p><p>Keep it short — the talk is the real intro.</p>`,
  "The math": `<p>Open cold, no slides talk. <b>"You get about 82 years to live. Maybe 50 of them you can ride. And realistically, one <i>great</i> trip a year."</b></p><p>Let the numbers land. The point: there aren't many of these. Make the audience feel the scarcity before you sell the destination.</p>`,
  "The question": `<p>Audience participation moment. <b>"If you could ride anywhere on Earth, once a year — where would it be?"</b></p><p>Let the reel cycle through the usual bucket-list answers (Alps, Patagonia, Himalayas...). Pause. Then advance to the reveal.</p>`,
  "The trip starts": `<p>The transition — the trip is starting. Set the structure for the whole talk: <b>"Three riders, two islands, three Royal Enfield Himalayans."</b></p><ul><li><b>Left — Ireland:</b> the ride. Rhythm, weather, friction.</li><li><b>Right — Isle of Man:</b> the race. The payoff.</li></ul><p>The riders come first, but the Royal Enfields set the pace — simple rental bikes (450 / 452cc / 40hp), enough to keep moving, not enough to make it easy. Touratech angle: the slow, soggy start makes the speed at the end feel <i>earned</i>.</p>`,
  "The process": `<p>Talk about how the trip got built. <b>"Once you know the destination, the real game is: what else can we pack in?"</b></p><p>We had <b>ten days</b> — enough to ride the Isle of Man TT <i>and</i> experience Ireland and Northern Ireland in one run. The price of admission: an overnight ferry across the North Atlantic, both ways. Three currencies (Euro, Pound, Manx Pound) along the way.</p>`,
  "Act I — Ireland": `<p>Chapter break. <b>"Act One: a ride around Ireland."</b></p><p>Frame it as the road rhythm — rain, fuel, food, road, repeat. Dublin down to the west coast, up through the north, to Belfast and the ferry.</p>`,
  "The route": `<p>Walk the map left-to-right. The full waypoint chain from the notes:</p><p><b>Dublin → Tullamore → Galway → Carna → Clifden → Sligo → Donegal → Dunlewey → Bushmills → Giant's Causeway → Carnlough → Carrickfergus → Belfast → ferry → Isle of Man.</b></p><p>Every leg pointed at the Mountain Course.</p>`,
  "The days": `<p>Hit the beats, don't read the list. Emphasize the friction: wet gear that never dried, little sleep, ferry timing, keeping three riders moving.</p><p class="nlabel">Watch for</p><p>The Dark Hedges (Game of Thrones) was the final quiet mile before the ferry — good place to pause.</p>`,
  "Ireland highlights": `<p>Three frames that sum up Ireland: the Dublin reset (Guinness, Temple Bar, jet-lag), the Connemara coast in the rain, and the Belfast pause.</p><p>Belfast note: murals, peace walls, painted curbs — a reminder the route passes through history that's still unresolved. After Belfast, the trip changed gears.</p>`,
  "Gaelic Football": `<p class="nlabel">Narrative hook — the roadside shelter</p><p>"Riding westbound through Galway under a relentless downpour, looking to dry our gear, we ended up at a local stadium watching what looked like an organized riot on grass. It was Gaelic Football."</p><p class="nlabel">Explain it for the moto crowd</p><p>Round ball, but <b>not</b> soccer. You can carry it, but must bounce or "solo" every four steps. Over the bar = 1 point; into the net = 3.</p><p class="nlabel">Tie back to the thesis</p><p>The speed and intensity of these amateur players was the perfect mental prelude to the impossible speeds we'd see on the Isle of Man a few days later.</p>`,
  "Act II — Isle of Man": `<p>Chapter break and tonal shift. <b>"Act Two: the Isle of Man TT."</b></p><p>The ferry was the hinge — loaded bikes strapped below deck, riders everywhere, race-week energy before landfall. It stopped feeling like an Ireland loop and started feeling like a pilgrimage.</p>`,
  "Why it matters": `<p>The core sell. <b>"The most dangerous race on Earth runs on roads you could drive to lunch on."</b></p><p>No circuit, no grandstands — closed public roads with stone walls and houses. You watch from the verge. Wind, silence, then the bike turns the road into sound and is gone.</p>`,
  "The history": `<p>Give the TT a lineage. Started 1907 because mainland road racing was banned; moved to the Mountain Course in 1911 and has run there since.</p><p>Drop a legend name or two (Hailwood, Joey Dunlop — 26 wins). Today the lap record averages 136+ mph on public road. <i>(Double-check the exact record figure before presenting.)</i></p>`,
  "The Mountain Course": `<p>It's a time trial, not wheel-to-wheel — riders leave 10 seconds apart and race the clock.</p><p>One lap = 37.73 miles of public road, sea level over the mountain and back, ~200 corners, ~17 min for a record lap, ~200 mph on the Sulby straight.</p>`,
  "The bikes": `<p>The contrast IS the story. Keep coming back to it.</p><ul><li><b>Himalayan 450:</b> 452cc, 40hp. Simple, loaded, never overpowered. Honest.</li><li><b>TT machines:</b> 1000cc, 230+hp, 200 mph.</li></ul><p>After ten days at Himalayan pace in the rain, the TT bikes didn't look fast — they looked impossible.</p>`,
  "The reel": `<p>Only play with audio if the room setup supports it. <b>"You wait on the verge. Then it's just sound."</b></p><p>Let a clip run without narration — the woosh sells itself. Two short clips; don't over-talk them.</p>`,
  "The gallery": `<p>Optional browse / breather. Click any photo to enlarge; arrow keys move through. Use this while taking questions or pointing out specific moments.</p>`,
  "Thank you": `<p>Close on the thesis. <b>"The lesson isn't just where we went — it's how the trip changed when ordinary roads became motorcycle myth."</b></p><p>Two trips, one island. Thank the room, open for questions.</p>`,
};

/* =========================================================
   LIGHTBOX
   ========================================================= */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
let lbIndex = 0;
function lbOpenState(){ return lb.classList.contains("open"); }
function openLb(i){
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  lbImg.src = GALLERY[lbIndex].src; lbImg.alt = GALLERY[lbIndex].cap;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
}
function closeLb(){ lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
if (grid) grid.addEventListener("click", e => { const img = e.target.closest("img"); if (img) openLb(+img.dataset.i); });
document.getElementById("lbClose").onclick = closeLb;
document.getElementById("lbPrev").onclick = () => openLb(lbIndex - 1);
document.getElementById("lbNext").onclick = () => openLb(lbIndex + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

/* =========================================================
   DESTINATION REEL (intro)
   ========================================================= */
// 4 dream destinations, then the 5th locks to Isle of Man and plays the clip
const DESTINATIONS = ["Patagonia", "The Alps", "The Himalayas", "Morocco"];
const FINAL_DEST = "Isle of Man";
const reel = document.getElementById("destReel");
const whereVideo = document.getElementById("whereVideo");
const whereText = document.getElementById("whereText");
let reelTimer = null;

function setDest(name){
  if (name === "Morocco") reel.innerHTML = 'Morocco<span class="dest-soon">&hellip;coming soon</span>';
  else reel.textContent = name;
}

function resetWhere(){
  clearTimeout(reelTimer); reelTimer = null;
  if (!reel) return;
  setDest(DESTINATIONS[0]);
  reel.style.color = "var(--accent2)";
  reel.classList.remove("swap");
  if (whereVideo){ try { whereVideo.pause(); whereVideo.currentTime = 0; } catch(e){} whereVideo.classList.remove("show"); }
  if (whereText) whereText.classList.remove("gone");
}

function runWhere(){
  if (!reel) return;
  resetWhere();
  let i = 0;
  const step = () => {
    reel.classList.add("swap");
    reelTimer = setTimeout(() => {
      i++;
      if (i < DESTINATIONS.length) {                 // destinations 2..4
        setDest(DESTINATIONS[i]);
        reel.classList.remove("swap");
        reelTimer = setTimeout(step, 1500);
      } else if (i === DESTINATIONS.length) {         // the 5th: Isle of Man
        reel.textContent = FINAL_DEST;
        reel.style.color = "var(--accent)";
        reel.classList.remove("swap");
        reelTimer = setTimeout(playReveal, 1700);     // hold, then roll video
      }
    }, 320);
  };
  reelTimer = setTimeout(step, 1600);
}

function playReveal(){
  if (!whereVideo) return;
  if (whereText) whereText.classList.add("gone");
  whereVideo.classList.add("show");
  whereVideo.muted = false;
  const p = whereVideo.play();
  if (p && p.catch) p.catch(() => { whereVideo.muted = true; whereVideo.play().catch(()=>{}); });
}

/* =========================================================
   PANEL BACKGROUNDS
   ========================================================= */
document.querySelectorAll("[data-bg]").forEach(el => { el.style.backgroundImage = `url('${el.dataset.bg}')`; });

/* =========================================================
   COUNT-UP
   ========================================================= */
function animateCount(el){
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const target = parseFloat(el.dataset.count);
  const decimals = (el.dataset.count.split(".")[1] || "").length;
  const dur = 1100, start = performance.now();
  function tick(now){
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   DECK CONTROLLER
   ========================================================= */
const slides = [...document.querySelectorAll(".slide")];
const total = slides.length;
let idx = 0;
const speakerStorageKey = "iom-speaker-assignments";
const speakers = ["Don", "Justin"];
let speakerAssignments = loadSpeakerAssignments();

const progress  = document.getElementById("progress");
const curNum    = document.getElementById("curNum");
const totalNum  = document.getElementById("totalNum");
const stageLbl  = document.getElementById("stageLabel");
const dotsWrap  = document.getElementById("deckDots");
const hint      = document.getElementById("deckHint");

totalNum.textContent = total;

function loadSpeakerAssignments(){
  try {
    const stored = window.localStorage?.getItem(speakerStorageKey) || "[]";
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) return parsed;
  } catch(e) {
    // Ignore corrupt local state and fall back to the default speaker.
  }
  return [];
}

function saveSpeakerAssignments(){
  try {
    window.localStorage?.setItem(speakerStorageKey, JSON.stringify(speakerAssignments));
  } catch(e) {
    // Speaker labels still work for the current session if storage is unavailable.
  }
}

function getSpeaker(index){
  return speakers.includes(speakerAssignments[index]) ? speakerAssignments[index] : speakers[0];
}

function setSpeakerButtonState(button, index){
  const speaker = getSpeaker(index);
  button.textContent = speaker;
  button.title = `Speaker for slide ${index + 1}: ${speaker}`;
  button.setAttribute("aria-label", `Speaker for slide ${index + 1}: ${speaker}. Click to switch.`);
  button.dataset.speaker = speaker;
}

function toggleSpeaker(index, button){
  const currentSpeaker = getSpeaker(index);
  speakerAssignments[index] = currentSpeaker === speakers[0] ? speakers[1] : speakers[0];
  setSpeakerButtonState(button, index);
  saveSpeakerAssignments();
}

function buildSpeakerToggles(){
  slides.forEach((slide, index) => {
    const button = document.createElement("button");
    button.className = "speaker-toggle";
    button.type = "button";
    button.addEventListener("click", event => {
      event.stopPropagation();
      toggleSpeaker(index, button);
    });
    setSpeakerButtonState(button, index);
    slide.appendChild(button);
  });
}

// build dots
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.title = s.dataset.stage || ("Slide " + (i + 1));
  b.addEventListener("click", () => show(i));
  dotsWrap.appendChild(b);
});
const dots = [...dotsWrap.children];

function show(n){
  n = Math.max(0, Math.min(total - 1, n));
  if (slides[idx]) slides[idx].classList.remove("active");
  idx = n;
  const cur = slides[idx];
  cur.classList.add("active");
  cur.scrollTop = 0;

  // reveal + count-up for this slide
  cur.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
  cur.querySelectorAll(".num[data-count]").forEach(animateCount);

  // videos: pause everything not on this slide, play hero loop if present
  document.querySelectorAll("video").forEach(v => {
    if (!cur.contains(v)) { try { v.pause(); } catch(e){} }
  });
  const bgV = cur.querySelector("video.bg-video");
  if (bgV) { try { bgV.currentTime = 0; bgV.play(); } catch(e){} }

  // chrome
  curNum.textContent = idx + 1;
  stageLbl.textContent = cur.dataset.stage || "";
  progress.style.width = ((idx + 1) / total * 100) + "%";
  dots.forEach((d, i) => d.classList.toggle("on", i === idx));

  // slide-2 destination reel + reveal video
  if (cur.classList.contains("beat-where")) runWhere();
  else resetWhere();

  // reel slide: autoplay clips in sequence
  if (cur.classList.contains("reel-section")) playReelInOrder(cur);

  // gallery slide: run the crossfading collage
  if (cur.classList.contains("gallery-slide")) startCollage();
  else stopCollage();

  // route slide: hold on the map, reveal the details box after ~5s
  clearTimeout(daysBoxTimer);
  document.querySelectorAll(".days-slide").forEach(s => s.classList.remove("box-in"));
  if (cur.classList.contains("days-slide")) daysBoxTimer = setTimeout(() => cur.classList.add("box-in"), 5000);

  // notes follow the slide
  setNotes(cur.dataset.stage);
}
function next(){ show(idx + 1); }
function prev(){ show(idx - 1); }

// reel: play the left clip, then the right one automatically
function playReelInOrder(slide){
  const vids = [...slide.querySelectorAll(".reel-video video")];
  if (!vids.length) return;
  const figs = vids.map(v => v.closest(".reel-video"));
  const clearPlaying = () => figs.forEach(f => f && f.classList.remove("playing"));
  const playV = v => {
    if (!v) return;
    const p = v.play();
    if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(()=>{}); });
  };
  vids.forEach((v, i) => {
    try { v.pause(); v.currentTime = 0; } catch(e){}
    v.onplay  = () => { clearPlaying(); if (figs[i]) figs[i].classList.add("playing"); };   // grow while playing
    v.onpause = () => { if (figs[i]) figs[i].classList.remove("playing"); };                 // back to size
    v.onended = () => { if (figs[i]) figs[i].classList.remove("playing"); playV(vids[i + 1]); };
  });
  clearPlaying();
  playV(vids[0]);
}

document.getElementById("navNext").addEventListener("click", e => { e.stopPropagation(); next(); });
document.getElementById("navPrev").addEventListener("click", e => { e.stopPropagation(); prev(); });

/* ---- click anywhere to advance (ignore interactive bits) ---- */
const IGNORE = "a,button,video,input,label,select,textarea,.grid figure,.deck-ui,.topnav,.notes-panel,.lightbox,[data-noadvance]";
document.getElementById("deck").addEventListener("click", e => {
  if (lbOpenState()) return;
  if (e.target.closest(IGNORE)) return;
  if (window.getSelection && String(window.getSelection())) return; // don't advance mid text-select
  next();
});

/* ---- keyboard ---- */
document.addEventListener("keydown", e => {
  // lightbox owns arrows when open
  if (lbOpenState()) {
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") openLb(lbIndex + 1);
    if (e.key === "ArrowLeft") openLb(lbIndex - 1);
    return;
  }
  switch (e.key) {
    case "ArrowRight": case "ArrowDown": case "PageDown": case " ": case "Enter":
      e.preventDefault(); next(); break;
    case "ArrowLeft": case "ArrowUp": case "PageUp":
      e.preventDefault(); prev(); break;
    case "Home": e.preventDefault(); show(0); break;
    case "End":  e.preventDefault(); show(total - 1); break;
    case "n": case "N": toggleNotes(); break;
    case "f": case "F": toggleFs(); break;
    case "Escape": if (notesPanel.classList.contains("open")) toggleNotes(); break;
  }
});

/* ---- fullscreen ---- */
function toggleFs(){
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}
document.getElementById("fsBtn").addEventListener("click", e => { e.stopPropagation(); toggleFs(); });

/* ---- presenter notes panel ---- */
const notesPanel = document.getElementById("notesPanel");
const notesBody  = document.getElementById("notesBody");
const notesStage = document.getElementById("notesStage");
function setNotes(stage){
  notesStage.textContent = stage || "Notes";
  notesBody.innerHTML = NOTES[stage] || "<p>No notes for this slide.</p>";
}
function toggleNotes(){
  const open = notesPanel.classList.toggle("open");
  notesPanel.setAttribute("aria-hidden", open ? "false" : "true");
}
document.getElementById("notesClose").addEventListener("click", e => { e.stopPropagation(); toggleNotes(); });

/* ---- fade the hint after first advance ---- */
let advanced = false;
function fadeHintOnce(){ if (!advanced){ advanced = true; setTimeout(() => hint.classList.add("fade"), 400); } }
["navNext","navPrev"].forEach(id => document.getElementById(id).addEventListener("click", fadeHintOnce));
document.addEventListener("keydown", fadeHintOnce, { once: true });
document.getElementById("deck").addEventListener("click", fadeHintOnce, { once: true });

/* ---- boot ---- */
buildSpeakerToggles();
show(0);
