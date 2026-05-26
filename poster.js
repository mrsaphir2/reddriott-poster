/* ════════════════════════════════════════════════════════════
   REDD RIOTT POSTER — poster.js
   Slideshow + lecteur audio avec fade in / out
════════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────
   CONFIG — modifier ici si besoin
────────────────────────────────────────────────────────── */
const CONFIG = {
  /* Durée du fondu entre deux slides (ms) */
  transitionMs: 1500,

  /* Durée du fade in / fade out de la musique (ms) */
  musicFadeMs: 3000,

  /* Volume max de la musique (0 → 1) */
  musicVolume: 1,

  /* ──────────────────────────────────────────────────────
     Pistes Good Kid — renommer vos fichiers MP3 en
     track-01.mp3 … track-35.mp3 dans assets/music/
     OU remplacer les noms ci-dessous par les noms réels.
  ────────────────────────────────────────────────────── */
  tracks: [
    'assets/music/Good Kid - Alchemist (Official Audio) [2HYFEtfR5HE].mp3',
    'assets/music/Good Kid - Aloe Lite (Official Audio) [mBr6t4Li5aw].mp3',
    'assets/music/Good Kid - Alone With Me (Official Visualizer) [tDY_j6k1omw].mp3',
    'assets/music/Good Kid - Atlas (Official Audio) [KDq99gw22Mw].mp3',
    'assets/music/Good Kid - Break (Official Visualizer) [oA0KyhGzT1Q].mp3',
    'assets/music/Good Kid - Bubbly (Official Visualizer) [iLW92Xl68qA].mp3',
    'assets/music/Good Kid - Cicada (Official Visualizer) [4zrdxCDlGiw].mp3',
    'assets/music/Good Kid - Coffee (Official Visualizer) [pBWeDAfF0f0].mp3',
    'assets/music/Good Kid - Dance Class (Official Audio) [UV738U9rZVQ].mp3',
    'assets/music/Good Kid - Down With The King (Official Audio) [QwrI-DkXiWQ].mp3',
    'assets/music/Good Kid - Drifting (Official Audio) [8ZA376KNVX4].mp3',
    'assets/music/Good Kid - Eastside (Official Audio) [1IoMANVW8h8].mp3',
    'assets/music/Good Kid - Everything Everything (Official Audio) [E8abdJk6BVw].mp3',
    'assets/music/Good Kid - Faster (Official Audio) [Xyhs0YTKsms].mp3',
    'assets/music/Good Kid - First Rate Town (Official Audio) [R4VvNn1NS7Y].mp3',
    'assets/music/Good Kid - From The Start (Laufey Cover) [kq2BCYAKDNc].mp3',
    'assets/music/Good Kid - Ghost Keeper (Official Visualizer) [dIU1WRMqwMI].mp3',
    'assets/music/Good Kid - Ginger Lemonade (Official Visualizer) [Nti5P9CtUoc].mp3',
    'assets/music/Good Kid - Ground (Official Visualizer) [1PL_2YQXquU].mp3',
    'assets/music/Good Kid - Madeleine (Official Audio) [CPnLx0Diwaw].mp3',
    "assets/music/Good Kid - Mimi's Delivery Service (Official Audio) [JwcBpxg5O6Y].mp3",
    'assets/music/Good Kid - No Time To Explain (Official Audio) [lFUDk5G_1s8].mp3',
    'assets/music/Good Kid - Nomu (Official Audio) [cJvJOsSfVcg].mp3',
    'assets/music/Good Kid - Orbit (Official Audio) [2yLtnwfIzIY].mp3',
    'assets/music/Good Kid - Osmosis (Official Audio) [x37jdlGP-ik].mp3',
    'assets/music/Good Kid - Pox (Official Audio) [X829b29PiNk].mp3',
    'assets/music/Good Kid - Premier Inn (Official Visualizer) [mxK4TJW5s_4].mp3',
    'assets/music/Good Kid - Rift (Official Visualizer) [wf-YRv3F1L4].mp3',
    'assets/music/Good Kid - Slingshot (Official Audio) [O0cRlhqaV1k].mp3',
    'assets/music/Good Kid - Summer (Official Audio) [QCuA_hiMdGQ].mp3',
    'assets/music/Good Kid - Tea Leaves (Official Visualizer) [wGDE8Wq5HbQ].mp3',
    'assets/music/Good Kid - Tell Me You Know (Official Audio) [vITzcY1KMOk].mp3',
    'assets/music/Good Kid - Tornado (Official Visualizer) [0yhVSzlE0rk].mp3',
    'assets/music/Good Kid - Wall (Official Audio) [ZIAdOK3FUzY].mp3',
    'assets/music/Good Kid - Witches (Official Audio) [CIFTPU3Ex2g].mp3',
  ],
};

/* ══════════════════════════════════════════════════════════
   SLIDESHOW
   PLAYLIST maps positions → DOM slide indices so the concert
   slide (index 0) can repeat without duplicating HTML.
══════════════════════════════════════════════════════════ */
const PLAYLIST  = [0, 1, 0, 10, 0, 17, 0, 2, 0, 18, 0, 12, 0, 19, 0, 3, 0, 4, 0, 13, 0, 5, 0, 11, 0, 14, 0, 20, 0, 6, 0, 16, 0, 15, 0, 8, 0, 9, 0, 7];

const slideEls  = Array.from(document.querySelectorAll('.slide'));
let   playIdx    = 0;   /* cursor into PLAYLIST */
let   slideTimer  = null;
let   leavingTimer = null;

function getDuration(el) {
  return parseInt(el.dataset.duration, 10) || 15000;
}

/* ── Typewriter "READY FOR THE RIOTT?" ── */
const TITLE_CHARS  = ['R','E','A','D','Y',' ','F','O','R','\n','T','H','E',' ','R','I','O','T','T','?'];
const TITLE_DELAY  = 3400;   /* ms après activation du slide */
const CHAR_SPEED   = 45;     /* ms entre chaque caractère */

let twTimer    = null;
let twInterval = null;

function startTypewriter() {
  clearTimeout(twTimer);
  clearInterval(twInterval);

  const el = document.querySelector('.concert-title');
  if (!el) return;
  el.innerHTML = '';
  el.style.opacity = '1';

  let i = 0;
  twTimer = setTimeout(() => {
    twInterval = setInterval(() => {
      if (i < TITLE_CHARS.length) {
        el.innerHTML += TITLE_CHARS[i] === '\n' ? '<br>' : TITLE_CHARS[i];
        i++;
      } else {
        clearInterval(twInterval);
      }
    }, CHAR_SPEED);
  }, TITLE_DELAY);
}

function stopTypewriter() {
  clearTimeout(twTimer);
  clearInterval(twInterval);
  const el = document.querySelector('.concert-title');
  if (el) { el.innerHTML = ''; el.style.opacity = '0'; }
}

function activateSlide(nextPlayIdx) {
  const prevDomIdx = PLAYLIST[playIdx];
  const nextDomIdx = PLAYLIST[nextPlayIdx];
  const prevEl = slideEls[prevDomIdx];
  const nextEl = slideEls[nextDomIdx];

  /* Retire is-leaving sur le prochain slide au cas où il serait encore en cours */
  nextEl.classList.remove('is-leaving');

  /* Marque le slide sortant is-leaving (z-index:3) pour qu'il reste visible
     au-dessus pendant toute la durée du fondu */
  prevEl.classList.add('is-leaving');
  prevEl.classList.remove('is-active');
  clearTimeout(leavingTimer);
  leavingTimer = setTimeout(() => prevEl.classList.remove('is-leaving'), 2500);

  if (prevDomIdx === 0) stopTypewriter();
  else               stopFunFact();

  nextEl.classList.add('is-active');
  if (nextDomIdx === 0)                            startTypewriter();
  else if (nextEl.classList.contains('slide--funfact')) initFunFact(nextEl);

  playIdx = nextPlayIdx;
  scheduleNext();
}

function scheduleNext() {
  clearTimeout(slideTimer);
  const domIdx = PLAYLIST[playIdx];
  const wait   = getDuration(slideEls[domIdx]);
  slideTimer = setTimeout(() => {
    activateSlide((playIdx + 1) % PLAYLIST.length);
  }, wait);
}

function initSlideshow() {
  slideEls[PLAYLIST[0]].classList.add('is-active');
  if (PLAYLIST[0] === 0) startTypewriter();
  scheduleNext();
}

/* ══════════════════════════════════════════════════════════
   FUN FACT — entrée séquencée avec typewriter
══════════════════════════════════════════════════════════ */
const ffOriginals = new Map(); /* Element → innerHTML original */
let   ffTimers    = [];        /* IDs setTimeout/setInterval actifs */

/* Mémorise le contenu HTML original de chaque élément texte des fun facts
   (appelé une seule fois au démarrage, avant toute modification) */
function saveFunFactOriginals() {
  document.querySelectorAll('.slide--funfact').forEach(slide => {
    const els = [
      slide.querySelector('.ff-title'),
      ...slide.querySelectorAll('.ff-line, .follow-tagline'),
    ].filter(Boolean);
    els.forEach(el => { if (!ffOriginals.has(el)) ffOriginals.set(el, el.innerHTML); });
  });
}

function clearFfTimers() {
  ffTimers.forEach(t => { clearTimeout(t); clearInterval(t); });
  ffTimers = [];
}

/* Tape le HTML d'un élément caractère par caractère.
   Les balises (<br>, etc.) sont insérées instantanément. */
function typeHTML(el, html, speed, done) {
  el.style.opacity = '1';
  el.innerHTML     = '';
  let i = 0;
  const id = setInterval(() => {
    if (i >= html.length) {
      clearInterval(id);
      ffTimers = ffTimers.filter(t => t !== id);
      if (done) done();
      return;
    }
    if (html[i] === '<') {
      const end = html.indexOf('>', i);
      if (end !== -1) { el.innerHTML += html.slice(i, end + 1); i = end + 1; return; }
    }
    el.innerHTML += html[i++];
  }, speed);
  ffTimers.push(id);
}

/* Tape une liste d'éléments à la suite, l'un après l'autre */
function typeSequence(els, speed, done) {
  if (!els.length) { if (done) done(); return; }
  const [head, ...tail] = els;
  typeHTML(head, ffOriginals.get(head) || '', speed, () => typeSequence(tail, speed, done));
}

/* Démarre l'animation d'entrée d'un slide fun fact :
   1 s de silence → titre → lignes de texte → images en fade */
function initFunFact(slideEl) {
  clearFfTimers();

  const SPEED       = 20;   /* ms par caractère */
  const ENTRY_DELAY = 1000; /* pause initiale (laisse le fade-out précédent respirer) */

  const title   = slideEl.querySelector('.ff-title');
  const textEls = Array.from(slideEl.querySelectorAll('.ff-line, .follow-tagline'));
  const imgEls  = Array.from(slideEl.querySelectorAll('.raiders-qr, .qr-card, .follow-qr'));

  /* Cacher tout immédiatement */
  [title, ...textEls, ...imgEls].filter(Boolean).forEach(el => {
    el.style.transition = '';
    el.style.opacity    = '0';
  });
  if (title)             title.innerHTML = '';
  textEls.forEach(el => { el.innerHTML = ''; });

  const t0 = setTimeout(() => {
    ffTimers = ffTimers.filter(x => x !== t0);
    /* Étape 1 : titre */
    typeHTML(title, ffOriginals.get(title) || 'FUN FACT :', SPEED, () => {
      /* Étape 2 : lignes de texte */
      typeSequence(textEls, SPEED, () => {
        /* Étape 3 : images en fondu */
        imgEls.forEach(el => {
          el.style.transition = 'opacity 0.9s ease';
          el.style.opacity    = '1';
        });
      });
    });
  }, ENTRY_DELAY);
  ffTimers.push(t0);
}

/* Arrête l'animation en cours (le fondu parent gère la sortie visuelle) */
function stopFunFact() {
  clearFfTimers();
}

/* ══════════════════════════════════════════════════════════
   LECTEUR AUDIO — fade animé via requestAnimationFrame
══════════════════════════════════════════════════════════ */
let currentAudio  = null;
let shuffledTracks = [];
let trackIdx      = 0;
let musicStarted  = false;

/* Mélange tableau Fisher-Yates */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Anime le volume d'un élément Audio de sa valeur actuelle vers `target`
   sur `durationMs` millisecondes. Retourne une Promise. */
function animateVolume(audio, target, durationMs) {
  return new Promise(resolve => {
    const origin    = audio.volume;
    const startTime = performance.now();

    function step(now) {
      const t    = Math.min((now - startTime) / durationMs, 1);
      /* Courbe ease-in-out */
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      audio.volume = Math.max(0, Math.min(1, origin + (target - origin) * ease));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        audio.volume = target;
        resolve();
      }
    }

    requestAnimationFrame(step);
  });
}

/* Extrait le titre propre depuis le nom de fichier
   "Good Kid - Song Title (Official Audio) [id].mp3" → "Song Title" */
function getTrackDisplayName(url) {
  const filename = decodeURIComponent(url.split('/').pop().replace('.mp3', ''));
  return filename
    .replace(/\s*\(Official[^)]*\)/, '')
    .replace(/\s*\[.*?\]$/, '')
    .trim();
}

function updateNowPlaying(url) {
  const el = document.getElementById('now-playing');
  if (!el) return;
  el.querySelector('.np-title').textContent = getTrackDisplayName(url);
}

async function playTrack(url) {
  updateNowPlaying(url);
  const newAudio = new Audio(url);
  newAudio.volume = 0;
  newAudio.preload = 'auto';

  /* Lancer le fade-out de l'ancienne piste ET le fade-in de la nouvelle
     en parallèle (crossfade réel) */
  const prev = currentAudio;
  currentAudio = newAudio;

  try {
    await newAudio.play();
  } catch {
    /* Autoplay bloqué sur ce navigateur — l'overlay gère le retry */
    currentAudio = prev;
    return;
  }

  const fadeOut = prev
    ? animateVolume(prev, 0, CONFIG.musicFadeMs).then(() => { prev.pause(); prev.src = ''; })
    : Promise.resolve();

  const fadeIn = animateVolume(newAudio, CONFIG.musicVolume, CONFIG.musicFadeMs);

  await Promise.all([fadeOut, fadeIn]);

  /* Enchaîner la piste suivante quand celle-ci se termine */
  newAudio.addEventListener('ended', playNextTrack, { once: true });
}

function playNextTrack() {
  /* Recharger + remélanger la liste quand on a tout écouté */
  if (trackIdx >= shuffledTracks.length) {
    shuffledTracks = shuffle(CONFIG.tracks);
    trackIdx = 0;
  }
  playTrack(shuffledTracks[trackIdx++]);
}

function initMusic() {
  if (musicStarted) return;
  musicStarted   = true;
  shuffledTracks = shuffle(CONFIG.tracks);
  trackIdx       = 0;
  playNextTrack();
}

/* ══════════════════════════════════════════════════════════
   BACKDOOR CLAVIER — F = slide précédent, J = slide suivant
══════════════════════════════════════════════════════════ */
function initKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
      activateSlide((playIdx - 1 + PLAYLIST.length) % PLAYLIST.length);
    } else if (e.key === 'j' || e.key === 'J') {
      activateSlide((playIdx + 1) % PLAYLIST.length);
    }
  });
}

/* ══════════════════════════════════════════════════════════
   FULLSCREEN — demandé dès le chargement
══════════════════════════════════════════════════════════ */
function requestFullscreen() {
  const el = document.documentElement;
  const fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
  if (fn) fn.call(el).catch(() => {});
}

/* ══════════════════════════════════════════════════════════
   DÉMARRAGE — immédiat, sans overlay
══════════════════════════════════════════════════════════ */
async function boot() {
  requestFullscreen();
  saveFunFactOriginals(); /* doit précéder initSlideshow */
  initSlideshow();
  initKeyboardNav();

  try {
    /* Probe silencieuse pour tester l'autoplay */
    const probe = new Audio(CONFIG.tracks[0]);
    probe.volume = 0;
    await probe.play();
    probe.pause();
    probe.src = '';
    /* Autoplay OK (Samsung TV) → musique immédiate */
    initMusic();
  } catch {
    /* Autoplay bloqué (navigateur desktop) ou fichier probe indisponible
       → démarre au premier geste utilisateur, sans UI visible.
       La télécommande Samsung génère keydown ; les autres cas sont couverts
       par click / touchstart / pointerdown. */
    const resume = () => initMusic();
    ['click', 'keydown', 'touchstart', 'pointerdown'].forEach(ev =>
      document.addEventListener(ev, resume, { once: true })
    );
  }
}

document.addEventListener('DOMContentLoaded', boot);
