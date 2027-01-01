(function () {
'use strict';

if (typeof THREE === 'undefined') {
  var f = document.getElementById('fatal');
  f.style.display = 'flex';
  f.innerHTML = '<div><h2>Could not load the 3D engine</h2><p>Make sure the file <b>libs/three.min.js</b> is next to <b>index.html</b> in the MTU Life folder.</p></div>';
  return;
}

/* ================= Config ================= */
var UNIVERSAL = [
  { id: 'GST111', name: 'GST 111 · Communication in English' },
  { id: 'ESM101', name: 'ESM 101 · Every Student a Musician' },
  { id: 'PIF101', name: 'PIF 101 · Proficiency in French' }
];
var SDN_COURSE = { id: 'SDN101', name: 'SDN 101 · Success Dynamics' };
var COLLEGES = {
  CBAS: { name: 'College of Basic & Applied Sciences', depts: [
    { id: 'csc', name: 'Computer Science', programs: ['B.Sc. Computer Science', 'B.Sc. Software Engineering', 'B.Sc. Cyber Security'] },
    { id: 'mth', name: 'Mathematics', programs: ['B.Sc. Mathematics'] },
    { id: 'phy', name: 'Physics', programs: ['B.Sc. Physics', 'B.Sc. Physics With Electronics'] },
    { id: 'geo', name: 'Geology', programs: ['B.Sc. Geology'] },
    { id: 'ggp', name: 'Geophysics', programs: ['B.Sc. Geophysics'] },
    { id: 'mcu', name: 'Microbiology', programs: ['B.Sc. Microbiology'] },
    { id: 'bch', name: 'Biochemistry', programs: ['B.Sc. Biochemistry'] },
    { id: 'chm', name: 'Chemistry', programs: ['B.Sc. Chemistry', 'B.Sc. Industrial Chemistry'] },
  ]},
  CHMS: { name: 'College of Humanities, Management & Social Sciences', depts: [
    { id: 'acc', name: 'Accounting', programs: ['B.Sc. Accounting', 'B.Sc. Finance'] },
    { id: 'bus', name: 'Business Administration', programs: ['B.Sc. Business Administration', 'B.Sc. Marketing'] },
    { id: 'pad', name: 'Public Administration', programs: ['B.Sc. Public Administration', 'B.Sc. Local Government Studies'] },
    { id: 'ir', name: 'International Relations', programs: ['B.Sc. International Relations'] },
    { id: 'mac', name: 'Mass Communication', programs: ['B.Sc. Mass Communication'] },
    { id: 'mus', name: 'Music', programs: ['B.A. Music'] },
    { id: 'eco', name: 'Economics', programs: ['B.Sc. Economics'] }
  ]},
  CAHS: { name: 'College of Allied Health Sciences', depts: [
    { id: 'nur', name: 'Nursing Science', programs: ['B.Nsc. Nursing Science'] },
    { id: 'pub', name: 'Public Health', programs: ['B.Sc. Public Health'] },
    { id: 'mls', name: 'Medical Laboratory Science', programs: ['B.MLS Medical Laboratory Science'] },
    { id: 'nad', name: 'Nutrition & Dietetics', programs: ['B.Sc. Nutrition & Dietetics'] },
    { id: 'fst', name: 'Food Science & Technology', programs: ['B.Sc. Food Science & Technology'] }
  ]}
};
var DEPT_COURSES = {
  csc: [['CSC101', 'CSC 101 · Computer Programming'], ['MTH101', 'MTH 101 · Elementary Maths'], ['PHY101', 'PHY 101 · General Physics']],
  mth: [['MTH101', 'MTH 101 · Elementary Maths'], ['STA121', 'STA 121 · Basic Probability'], ['PHY102', 'PHY 102 · General Physics']],
  phy: [['PHY101', 'PHY 101 · General Physics'], ['PHY111', 'PHY 111 · Classical Mechanics'], ['MTH101', 'MTH 101 · Elementary Maths']],
  geo: [['GEL101', 'GEL 101 · Physical Geology'], ['GEL111', 'GEL 111 · Mineralogy'], ['CHM101', 'CHM 101 · General Chemistry']],
  ggp: [['GPH101', 'GPH 101 · Intro to Geophysics'], ['GPH111', 'GPH 111 · Field Geophysics'], ['PHY101', 'PHY 101 · General Physics']],
  mcu: [['BIO101', 'BIO 101 · General Biology'], ['CHM101', 'CHM 101 · General Chemistry'], ['MTH101', 'MTH 101 · Elementary Maths']],
  bch: [['BCH101', 'BCH 101 · Intro to Biochemistry'], ['CHM201', 'CHM 201 · Organic Chemistry'], ['BIO101', 'BIO 101 · General Biology']],
  chm: [['CHM101', 'CHM 101 · General Chemistry'], ['CHM201', 'CHM 201 · Organic Chemistry'], ['BIO101', 'BIO 101 · General Biology']],
  acc: [['ACC101', 'ACC 101 · Principles of Accounting'], ['ECN101', 'ECN 101 · Economics'], ['BUS101', 'BUS 101 · Business Statistics']],
  bus: [['BUS101', 'BUS 101 · Principles of Management'], ['ECN101', 'ECN 101 · Economics'], ['ENT101', 'ENT 101 · Entrepreneurship']],
  pad: [['PAD101', 'PAD 101 · Intro to Public Administration'], ['PAD111', 'PAD 111 · Local Government System'], ['POL101', 'POL 101 · Nigerian Government']],
  ir: [['IRL101', 'IRL 101 · Intro to International Relations'], ['IRL111', 'IRL 111 · Diplomatic Practice'], ['POL101', 'POL 101 · Nigerian Government']],
  eco: [['ECN101', 'ECN 101 · Economics'], ['ECN111', 'ECN 111 · Microeconomics'], ['ECN121', 'ECN 121 · Macroeconomics']],
  mac: [['MAC101', 'MAC 101 · Intro to Mass Communication'], ['POL101', 'POL 101 · Nigerian Government'], ['PSY101', 'PSY 101 · General Psychology']],
  mus: [['MUS101', 'MUS 101 · Music Theory'], ['MUS111', 'MUS 111 · African Music'], ['MUS112', 'MUS 112 · Choral Practice']],
  nur: [['NUR101', 'NUR 101 · Human Anatomy'], ['BIO101', 'BIO 101 · General Biology'], ['CHM101', 'CHM 101 · General Chemistry']],
  pub: [['PUB101', 'PUB 101 · Intro to Public Health'], ['BIO101', 'BIO 101 · General Biology'], ['STA111', 'STA 111 · Basic Probability']],
  mls: [['MLS101', 'MLS 101 · Lab Techniques'], ['BIO101', 'BIO 101 · General Biology'], ['CHM101', 'CHM 101 · General Chemistry']],
  nad: [['NAD101', 'NAD 101 · Nutrition Science'], ['BIO101', 'BIO 101 · General Biology'], ['CHM101', 'CHM 101 · General Chemistry']],
  fst: [['FST101', 'FST 101 · Intro to Food Science'], ['FST111', 'FST 111 · Food Chemistry'], ['BIO101', 'BIO 101 · General Biology']]
};
var COURSES = UNIVERSAL.slice().concat([SDN_COURSE]);
var CLASS_DAYS = 10;            // number of LECTURE days, not calendar days — see buildCalendar()
var EXAM_ORDER = [];
var TOTAL_DAYS = CLASS_DAYS + 5;
var REST_DOW = 6;               // Sunday: chapel and rest — no lectures, no exams
var LECTURE_DAYS = [], EXAM_DAYS = [], REST_DAYS = [], LAST_LECTURE_DAY = 0;
var LECTURE_SEQ = {}, EXAM_IDX = {};
var SLOTS = ['Morning', 'Afternoon', 'Evening', 'Night'];
var CHAPEL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
var MIN_PER_SEC = 0.15;         // 1 real minute = 9 game minutes (6 AM → midnight ≈ 120 real min)
var DAY_START = 6 * 60;         // wake at 6:00 AM
var EVENING_RESUME = 19 * 60;   // evening chapel hands the night back at 7 PM, not at the end of the service
var DAY_END = 24 * 60;          // midnight curfew — the day only moves on if you sleep
var GATE_CLOSE = 21 * 60 + 15;  // 9:15 PM — the girls' hostel (NEH) bolts its gate
var VIGIL_FROM = 23 * 60, VIGIL_TO = 25 * 60;   // Night Vigil at the Chapel: 11 PM – 1 AM on the last lecture night
var SHIRTS = ['#1e7d32', '#fafafa', '#c62828', '#1565c0', '#f9a825'];
/* Two hostel blocks, like the real campus: NDH for the boys, NEH further along the
   same road for the girls. You wake up outside your own door. */
var HOSTEL_DOOR = { ndh: { x: -32, z: 0, rot: Math.PI / 2 }, neh: { x: -32, z: 30, rot: Math.PI / 2 } };
var SPAWN = { x: -28, z: 4 };
var SPAWN_G = { x: -28, z: 34 };
/* The campus fence — everything you can walk to lives inside this rectangle.
   Built as a fence, enforced twice over by the wall colliders and the clamp in movePlayer. */
var CAMPUS = { minX: -94, maxX: 94, minZ: -90, maxZ: 134 };
var CAMPUS_EDGE = { minX: CAMPUS.minX + 1.4, maxX: CAMPUS.maxX - 1.4,
  minZ: CAMPUS.minZ + 1.4, maxZ: CAMPUS.maxZ - 1.4 };
/* Camera rig. The view orbits the player instead of being nailed to world north:
   yaw turns with right-drag (or , / .), distance comes from the wheel or a vertical
   drag, and the height is tied to distance so the dollhouse angle stays readable. */
/* Height is tied to distance so the angle stays readable, but it used to sit high
   enough that the horizon fell outside the frame — which made the whole sky, the sun
   and the clouds dead weight. Lower rig, eye-line a little above his head. */
var CAM = { yaw: 0, dist: 13, min: 7, max: 27, hBase: 3.0, hRate: 0.34, indoor: 13, trail: 2.2, hold: 0 };
/* how long a hand on the mouse/`,` `.` owns the view before it swings back behind him */
var CAM_HOLD = 2.2;
function camHeight(d) { return CAM.hBase + d * CAM.hRate; }
var SAVE_KEY = 'mtulife-save-v3';
var SAVE_VERSION = 7;      // bump when the save shape changes, and migrate in loadSave()
var NEVER_CALLED = -99;   // "you have never called home" — 0 would make day 1-2 claim you called recently

function buildCourseTables() {
  var majors = DEPT_COURSES[state.dept] || DEPT_COURSES.csc;
  COURSES = UNIVERSAL.slice().concat(majors.map(function (m) {
    return { id: m[0], name: m[1] };
  })).concat([SDN_COURSE]);
  EXAM_ORDER = COURSES.map(function (c) { return c.id; });
  buildCalendar();
}
/* Lay CLASS_DAYS lectures and one exam per EXAM_ORDER entry onto calendar days,
   skipping Sundays. Day 1 is a Monday and every 7th day is a Sunday, so a 17-day
   semester used to put lectures and exams on the Lord's own day. */
function buildCalendar() {
  LECTURE_DAYS = []; EXAM_DAYS = []; REST_DAYS = [];
  LECTURE_SEQ = {}; EXAM_IDX = {};
  var d = 1;
  while (LECTURE_DAYS.length < CLASS_DAYS) {
    if (dayOfWeek(d) === REST_DOW) REST_DAYS.push(d);
    else { LECTURE_DAYS.push(d); LECTURE_SEQ[d] = LECTURE_DAYS.length; }
    d++;
  }
  LAST_LECTURE_DAY = LECTURE_DAYS[LECTURE_DAYS.length - 1];
  for (var i = 0; i < EXAM_ORDER.length; i++) {
    while (dayOfWeek(d) === REST_DOW) { REST_DAYS.push(d); d++; }
    EXAM_DAYS.push(d); EXAM_IDX[d] = i; d++;
  }
  TOTAL_DAYS = EXAM_DAYS[EXAM_DAYS.length - 1];
}
function isRestDay(d) { return dayOfWeek(d) === REST_DOW; }
function lectureSeq(d) { return LECTURE_SEQ[d] || 0; }           // 1-based; 0 = not a lecture day
function examIdxForDay(d) { var i = EXAM_IDX[d]; return i === undefined ? -1 : i; }
function courseCollege(id) {
  if (id === 'GST111' || id === 'ESM101' || id === 'PIF101' || id === 'SDN101') return 'CHMS';
  return state.college || 'CBAS';
}

function makeMatric(college) {
  var yr = String(new Date().getFullYear()).slice(2);
  var cc = college === 'CHMS' ? '02' : college === 'CAHS' ? '03' : '01';
  var rnd = String(Math.floor(Math.random() * 1000000));
  while (rnd.length < 6) rnd = '0' + rnd;
  return yr + '/' + cc + '/' + rnd;
}

var state = {
  phase: 'title',
  name: 'Freshman', shirt: 0, gender: 'm',
  college: 'CBAS', dept: 'csc', program: 'B.Sc. Computer Science', matric: null,
  day: 1, clock: DAY_START,
  energy: 100, money: 8000,
  hunger: 100, bladder: 100, motivation: 60, fun: 45, hygiene: 100,
  ciscoUp: true, power: 'nepa',
  gistDay: 0, plazaDay: 0, begNight: 0, homeTonight: false,
  knowledge: {}, chapelLog: {}, lectureLog: {}, missedLectureToasted: {},
  gistCount: {},
  seed: 0, hustleDay: 0, hustleCount: 0, umbrella: false, ach: {}, rainWalk: 0,
  lastCallDay: NEVER_CALLED, vigilNight: 0,
  visitDay: {}, interior: null,
  examIndex: 0, examResults: [],
  px: SPAWN.x, pz: SPAWN.z, rot: 0
};

/* The girls' hostel is NEH, the boys' is NDH — one tag drives the door labels,
   the gate and the flavour text; homeHostel() drives where you actually live. */
function isGirl() { return state.gender === 'f'; }
function hostelTag() { return isGirl() ? 'NEH' : 'NDH'; }
function homeHostel() { return isGirl() ? 'neh' : 'ndh'; }
function spawnPt() { return isGirl() ? SPAWN_G : SPAWN; }
function fill(s, tag) { return String(s).replace(/\{W\}/g, tag || hostelTag()); }
function gateClosed() { return isGirl() && !state.interior && !state.homeTonight && state.clock >= GATE_CLOSE; }

function resetState(name, shirt, college, dept, program, gender) {
  state.name = name || 'Freshman';
  state.shirt = shirt || 0;
  state.gender = gender === 'f' ? 'f' : 'm';
  state.begNight = 0;
  state.homeTonight = false;
  state.college = college || 'CBAS';
  state.dept = dept || 'csc';
  state.program = program || COLLEGES[state.college].depts[0].programs[0];
  state.matric = makeMatric(state.college);
  buildCourseTables();
  state.day = 1; state.clock = DAY_START;
  state.energy = 100; state.money = 8000;
  state.hunger = 100; state.bladder = 100; state.motivation = 60; state.fun = 45; state.hygiene = 100;
  state.ciscoUp = true; state.power = 'nepa'; state.gistDay = 0; state.plazaDay = 0;
  state.knowledge = {};
  COURSES.forEach(function (c) { state.knowledge[c.id] = 0; });
  state.chapelLog = {};
  state.lectureLog = {};
  state.missedLectureToasted = {};
  state.gistCount = {};
  state.seed = Math.floor(Math.random() * 100000) + 1;
  state.hustleDay = 0; state.hustleCount = 0;
  state.umbrella = false; state.rainWalk = 0; state.ach = {};
  state.lastCallDay = NEVER_CALLED; state.vigilNight = 0;
  state.visitDay = {}; state.interior = null;
  state.examIndex = 0; state.examResults = [];
  missedToasted = {};
  var sp = spawnPt();
  state.px = sp.x; state.pz = sp.z; state.rot = Math.PI / 2;
}
var saveWarned = false;
function save() {
  if (state.phase !== 'play') return;
  try {
    var s = Object.assign({}, state);
    s.version = SAVE_VERSION;
    delete s.interior;
    if (state.interior) { var o = INTERIORS[state.interior].out; s.px = o.x; s.pz = o.z; }
    localStorage.setItem(SAVE_KEY, JSON.stringify(s));
    saveWarned = false;   // a good save re-arms the warning for a later failure
  } catch (e) {
    /* a full or blocked storage used to fail silently, so the player kept playing
       and lost the whole day at the next pause — say it once instead */
    if (!saveWarned) {
      saveWarned = true;
      toast('Could not save the game on this device. Free some space or allow storage, or your progress will be lost.', 'warn', 8000);
    }
  }
}
function loadSave() {
  try {
    var s = localStorage.getItem(SAVE_KEY);
    if (s) {
      var loaded = JSON.parse(s);
      /* the water-point gist cooldown used to be called d1GistDay after the old hostel name */
      if (typeof loaded.d1GistDay === 'number') {
        if (!(typeof loaded.gistDay === 'number' && loaded.gistDay > loaded.d1GistDay)) loaded.gistDay = loaded.d1GistDay;
        delete loaded.d1GistDay;
      }
      Object.assign(state, loaded);
      if (typeof state.dept === 'string') state.dept = state.dept.toLowerCase();   // old saves used 'CSC'
      if (!state.college || !COLLEGES[state.college] || !DEPT_COURSES[state.dept]) return false;
      state.phase = 'play';
      buildCourseTables();
      if (typeof state.clock !== 'number') state.clock = DAY_START;
      if (!state.matric) state.matric = makeMatric(state.college);
      if (typeof state.hunger !== 'number') state.hunger = 100;
      if (typeof state.bladder !== 'number') state.bladder = 100;
      if (typeof state.motivation !== 'number') state.motivation = 60;
      if (typeof state.fun !== 'number') state.fun = 45;
      if (typeof state.hygiene !== 'number') state.hygiene = 100;
      if (typeof state.plazaDay !== 'number') state.plazaDay = 0;
      if (state.gender !== 'f' && state.gender !== 'm') state.gender = 'm';
      if (typeof state.begNight !== 'number') state.begNight = 0;
      if (typeof state.homeTonight !== 'boolean') state.homeTonight = false;
      if (state.lastCallDay === 0) state.lastCallDay = NEVER_CALLED;   // older saves used 0 for "never called"
      if (typeof state.vigilNight !== 'number') state.vigilNight = 0;   // v0.23 — night vigil before exams
      if (typeof state.ciscoUp !== 'boolean') state.ciscoUp = true;
      if (typeof state.power !== 'string') state.power = 'nepa';
      if (!state.visitDay || typeof state.visitDay !== 'object') state.visitDay = {};
      if (!state.chapelLog || typeof state.chapelLog !== 'object') state.chapelLog = {};
      if (!state.lectureLog || typeof state.lectureLog !== 'object') state.lectureLog = {};
      if (!state.missedLectureToasted || typeof state.missedLectureToasted !== 'object') state.missedLectureToasted = {};
      if (!state.gistCount || typeof state.gistCount !== 'object') state.gistCount = {};
      /* v0.22 — old saves have no run seed, no hustle ledger and no records. The seed
         is what keeps a day's events stable across reloads, so a save from before it
         gets a fresh one instead of rerolling the whole semester to nothing. */
      if (typeof state.seed !== 'number' || !state.seed) state.seed = Math.floor(Math.random() * 100000) + 1;
      if (typeof state.hustleDay !== 'number') state.hustleDay = 0;
      if (typeof state.hustleCount !== 'number') state.hustleCount = 0;
      if (typeof state.umbrella !== 'boolean') state.umbrella = false;
      if (typeof state.rainWalk !== 'number') state.rainWalk = 0;
      if (!state.ach || typeof state.ach !== 'object') state.ach = {};
      COURSES.forEach(function (c) { if (typeof state.knowledge[c.id] !== 'number') state.knowledge[c.id] = 0; });
      state.interior = null;
      return true;
    }
  } catch (e) {}
  return false;
}

/* ================= Helpers ================= */
function el(id) { return document.getElementById(id); }
function show(node) { node.classList.remove('hidden'); }
function hide(node) { node.classList.add('hidden'); }
function money(n) { return '\u20A6' + n.toLocaleString('en-NG'); }
function courseName(id) {
  for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i].name;
  return id;
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function grade(score) {
  if (score >= 70) return { letter: 'A', points: 5, cls: 'gr-A' };
  if (score >= 60) return { letter: 'B', points: 4, cls: 'gr-B' };
  if (score >= 50) return { letter: 'C', points: 3, cls: 'gr-C' };
  if (score >= 45) return { letter: 'D', points: 2, cls: 'gr-D' };
  if (score >= 40) return { letter: 'E', points: 1, cls: 'gr-E' };
  return { letter: 'F', points: 0, cls: 'gr-F' };
}
function degreeClass(gpa) {
  if (gpa >= 4.5) return 'First Class';
  if (gpa >= 3.5) return 'Second Class Upper';
  if (gpa >= 2.4) return 'Second Class Lower';
  if (gpa >= 1.5) return 'Third Class';
  if (gpa >= 1.0) return 'Pass';
  return 'Probation';
}

/* ================= Flavour text ================= */
var FL = {
  hustle: [
    'You delivered the work and the man counted the money in front of you, which is rarer than rain in Ibadan.',
    'Small money, real money. Your POS balance is no longer a rumour.',
    'You did the job, collected your own, and did not allow them discount you. Sharp.',
    'The person paid and said "next time I will call you." Campus people. They never call.'
  ],
  rain: [
    'Rain is falling on Prayer City. Even the goats look concerned.',
    'Overnight, the sky opened. Your slippers will be swimming to class.',
    'Rain rain, playing in the sky — except you have an 8 AM lecture at CBAS.',
    'The whole campus is grey and wet and someone is still selling pure water in it.'
  ],
  soaked: [
    'You arrived wet from shoe to waist. People greeted the water, not you.',
    'Rain caught you on the walk. You are now 60% water.',
    'Your notes are soaked. Your shoes are talking. Your dignity is quiet.'
  ],
  umbrella: [
    'You bought the umbrella. It is the size of a table cloth and you love it.',
    'Umbrella in hand, you are now the most powerful person on the hostel road.',
    'MTU-branded umbrella, ₦1,500. You will deny buying it in public.'
  ],
  strike: [
    'ASUU is striking somewhere and somehow your own school is the one that closed.',
    'Academic activity suspended. The lecturers sent one WhatsApp and the whole campus dispersed.',
    'No lecture today. Nobody is happy like a student who was told to go back to his room.'
  ],
  quizOk: 'The lecturer announced a surprise test and you were the only one who had read past the definition. Marks collected.',
  quizBad: 'The surprise test was written in a language your memory does not speak. The marks have gone to rest.',
  market: 'Cafeteria prices went up with no notification. The jollof is now a financial decision.',
  dataGold: 'CISCO is behaving today — full bars, no buffering, past questions downloading like light.',
  football: 'The departmental final is tonight at the arena. Even the chapel kids are talking about it.',
  cleanup: 'Environmental cleaning is holding. Anyone who skips it will be named at assembly.',
  buddyStudy: [
    'You and your friend took turns explaining until the course made sense. It took two hours and it worked.',
    'Reading with somebody who also does not understand is the fastest way to understand.',
    'Your friend showed you the trick question the lecturer always asks. Marks are basically in your pocket.',
    'You gisted for twenty minutes and read for forty. Still a net gain.'
  ],
  classDone: [
    'You attended and stayed awake. The lecturer said "eh hen!" 14 times. You counted.',
    'You copied notes like your CGPA depends on it. Because it does. It really does.',
    'You answered one question correctly and the class shouted "Sharp Guyyy!!" You have peaked for today.',
    'The lecturer said "this is very simple" and then wrote four boards of what cannot be simple.',
    'Front seat today. Big moves. The lecturer nodded at you. You shrunk.',
    'Someone\'s phone rang a gospel ringtone in class. The silence that followed was illegal. This guy go too explain tire for SDC',
    'You understood 30% of the lecture. The remaining 70% is praying for you.'
  ],
  sleep: [
    'You slept like there was no Chapel.',
    'Sleep was sweet. NEPA even cooperated. Suspicious, but sweet.',
    'You dreamed of first class. It felt so real you woke up and checked your notes.'
  ],
  call: [
    'Mummy sent ₦5k with a 45.3-minute lecture attached. Balanced diet.',
    'Dad grumbled and sent ₦5k. "Read your books," he said. Twice. Loudly.',
    'Your uncle sent ₦5k and reminded you that he\'s watching your results. No pressure.',
    ' Your elder sister said "No be me born you nah." She sent ₦5k anyway. Family is love.',
    'Your elder brother said "No dey disturb me nah" and sent 5k '
  ],
  ambient: [
    'Somewhere in the hostel, somebody is arguing about football. The match was 3 days ago.',
    'You can smell suya from here. Your legs are considering it.',
    'Two guys nearby are debating Davido vs Wizkid. It has been 40 minutes. No survivors.',
    'The generator is humming steadily today. Small wins.',
    'A cat crossed the path near the library like it owns the school. Honestly? It might.',
    'Somebody\'s speaker is playing the same song for the third time. It was never a good song.',
    'The POS machine is "processing". It has been processing since last week.',
    'You saw your crush near the plaza. Your legs forgot how legs work.',
    'CSO on the loose. Tuck in, soldiers.',
    'Somebody said the CISCO issue is spiritual. The whole hall agreed instantly.',
    'A "did you read?" just went up. Everybody lied. Everybody knows everybody lied.',
    'NEPA just took light, CISCO, water and civilization followed as well',
    'A downloaded PDF labeled "confirmed 2026 expo (real) (no scam)" is circulating. The gang is studying it.',
    'A danfo horn sounds from the expressway beyond the fence. For one second you miss Lagos.',
    'A friend from Lagos sent a voice note: "So you don join church people now?" You replied with a hymn emoji.',
    'Somebody is showing a video of a beach in Lagos on their phone. The whole room is quiet with jealousy.'
  ],
  ciscoUp: [
    'CISCO is up! Drop everything and update your apps. EVERYTHING.',
    'CISCO has returned like the prodigal son. Download your series NOW — this is not a drill.',
    'Full bars on CISCO. The whole hostel is celebrating like NEPA brought light.',
  ],
  ciscoDown: [
    'CISCO has gone down. It was never really here. It was a rumour with full bars.',
    'CISCO says "connected, no internet." CISCO is a liar and a coward.',
    'CISCO is doing one bar today. One. Bar.',
    'Somebody tried to download a whole series. CISCO has filed for divorce.',
    'Is this daily limit or CISCO has abandoned us?',
    'CISCOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO!!!!!!!!!!!!!'
  ],
  nepaOn: [
    'UP NEPA!!! The whole block screamed. Even the cat looked up.',
    'Light is back! Charge everything that has a battery. And some things that don\'t.',
    'NEPA don bring light. GET IN JOOR!!'
  ],
  gen: [
    'The gen has come. Say goodbye to peace and quiet, say hello to vibration.',
    'Gen is on. The whole campus is humming the same tune.'
  ],
  zero: [
    'No NEPA, no gen. Torchlight squad, assemble.',
    'Total darkness. The stars are nice sha. Small consolation.',
    'There is no light!! Prepare yourselves...'
    
  ],
  bath: [
    'Cold bucket bath at {W}. You are now a new creature in Christ and in hygiene.',
    'The bucket bath hit different. Your skin has sent a thank-you letter.',
    'You bathed like someone preparing for Thanksgiving service. Spotless.'
  ],
  bathRoom: [
    'Sponge bath inside {W} — door shut, bucket warm-ish, nobody watching. New person.',
    'You bathed in the hostel bathroom like it is a hotel. Only in your head, but still.',
    'Soap, bucket, two rounds. The bathroom floor is now your problem and nobody else’s.'
  ],
  bladderUrgent: [
    'Your bladder has started sending warning shots. It is not joking.',
    'You are now doing the small-small walk. Everybody knows what that walk means.',
    'Your bladder just asked to speak with the manager.'
  ],
  hungry: [
    'Your stomach made an announcement in three languages. Loud ones.',
    'Hunger is doing you strong thing. The cafeteria is calling your name.',
    'You have started calculating how far ₦300 can go. It cannot go far. It never could.',
    'Your stomach just growled so loud a passerby said "amen".'
  ],
  funLow: [
    'Life is hitting you. You need gist ASAP.',
    'You have not laughed in days. Even the memes are looking unfunny.',
    'You are one boring evening away from writing an essay titled "Why Me?".'
  ],
  hygieneLow: [
    'Your seatmates are shifting 2cm away from you per hour. Water exists for a reason.',
    'You can smell yourself. That is never a good sign. Never.',
    'Even the mosquito that landed on you wiped its feet and left.'
  ],
  plazaGist: [
    'You gisted at the plaza till the security man coughed twice. Twice.',
    'Plaza gist session: topics ranged from NEPA to somebody\'s crush to why the caf\'s rice is now ₦1,600.',
    'The gist was so sweet you forgot you were hungry. It came back with interest.'
  ],
  waterQueue: [
    'You gisted in the {W} queue for 30 minutes. Time well spent, bucket half full.',
    'The {W} queue was longer than the chapel offering line, but you people managed.',
    'Queue gist: two people argued about Arsenal for 20 minutes. Nobody won. Nobody ever wins.'
  ],
  pqOk: [
    'You found past questions on the portal. CISCO actually worked today! Frame this moment.',
    'Downloaded every past question PDF. Tomorrow is looking like a testimony.'
  ],
  pqFail: [
    'CISCO refused. The page loaded the logo and gave up. Even the logo looked tired.',
    'You stared at a spinning loader until the period finished. CISCO won again.'
  ],
  devotion: [
    'Morning devotion done. You raised both hands during worship — small elbows, big faith.',
    'Devotion message today: "Excellence is spiritual." Your notebook felt personally attacked.',
    'You dozed for 0.5 seconds during devotion and caught yourself. Heaven saw the recovery.',
    'Devotion was fire today. Even the fan was on your side.'
  ],
  sundayService: [
    'Sunday service: 3 songs, 1 dance step you invented, and full peace.',
    'The choir did a remix of your favourite hymn. Sunday well spent.',
    'You danced during offering. Your pocket is lighter but your spirit is thicker.'
  ],
  bibleStudy: [
    'Bible study: you asked one deep question and the whole hall went "hmmmm". Theologian vibes.',
    'You followed every scripture reference like a lawyer. The Chaplain is proud. Case closed.'
  ],
  mannaWater: [
    'Manna Water service: the testimonies were 20% God, 80% "I passed my exams".',
    'Manna Water hit different. You are spiritually full and slightly hungry. Worth it.',
    'At Manna Water they prayed for you so specifically you looked around for CCTV.'
  ],
  houseFellowship: [
    'House fellowship was sweet. Somebody\'s mum sent meat through you. You delivered. Barely.',
    'House fellowship: 8 people, 12 assessments of everybody\'s outfit, 1 powerful prayer.'
  ],
  missEvent: [
    'You missed {name}. The attendance register noticed. It always notices.',
    '{name} came and went without you. Chapel attendance is now {pct}%. Do better, soldier.',
    'While you were away, {name} happened. Your percentage felt it.'
  ],
  chaplainChat: [
    '"Read your books AND pray. In that order. Actually both orders." — The Chaplain',
    'The chaplain asked about your family, your grades, and your enemies. In that order.',
    '"You look like someone who sleeps at 2 AM." — The Chaplain, Psychic Division.',
    'The chaplain prayed for you so fast you suspect he had a queue.',
    '"First class is possible. Even Bumblebee was once an ordinary car." — motivational, somehow.',
    'The chaplain told you a story from 1997. The moral: sleep early. You will not sleep early.'
  ],
  parentsCall: [
    'Mummy was JUST about to call you. Mothers have radar.',
    'Dad picked on the first ring. Suspicious. Beautiful.',
    'You called home and ₦3,000 arrived before the call ended. Technology is blessed.'
  ],
  bookBuy: [
    'Textbook acquired. It smells like first class.',
    'The bookshop man gave you a discount for "always coming". Character development.',
    'You bought the recommended text. The PDF gang will never understand this feeling.'
  ],
  materials: [
    'Bible & hymn book secured. You are now 100% chaplaincy compliant.',
    'Chapel materials bought. The usher smiled at you differently.'
  ],
  piano: [
    'You played Heart and Soul on the Organ House piano. The real musicians winced politely.',
    'One chord. Then silence. The piano respects your honesty.',
    'You played the piano. Someone outside slowed down to listen. Then sped up.'
  ],
  pianoMusic: [
    'You played the piano and people stopped walking outside. THAT is talent.',
    'The Organ House is basically your second hostel. It shows. Beautifully.',
    'Your fingers did things the piano did not expect. Standing ovation from the chairs.'
  ],
  drums: [
    'You played the drums. The neighbourhood heard the gospel of noise.',
    'Drum practice complete. Your arms filed a complaint but your soul is happy.',
    'You found the rhythm eventually. The drums were patient with you.'
  ],
  choir: [
    'Choir practice: you hit a high note you didn\'t know you had. So did the window.',
    'Choir practice done. You are now 30% angel.',
    'The choir master said "again" 9 times. The 10th was worth it.'
  ],
  sports: {
    football: [
      'You played like Mikel — calm, slow, effective. Your team lost 1-0 but vibes won.',
      'One goal! You pointed to the sky. The chapel approved.',
      'Ninety minutes? More like twenty. But you played with your full chest.',
      'The keeper saved your shot with his FACE. Football is not for the weak.'
    ],
    basketball: [
      'You airballed twice, scored once, and called game. Confidence: 100.',
      'Someone crossed you over. You now understand gravity personally.',
      'You hit a three and didn\'t run back on defence. Fundamental disrespect.'
    ],
    volleyball: [
      'Volleyball: you spiked once and ducked the rest. Champion of avoidance.',
      'The ball found your face twice. The sand broke your fall, and your pride.',
      'You served underhand all game. The seniors let you have your moment.'
    ],
    tennis: [
      'Tennis: 60% ball, 40% air. The racket survived. Your dignity did not.',
      'You served an ace by accident and pretended it was on purpose. Convincing.',
      'You lost 6-1 but called it "training". The scoreboard disagrees.'
    ],
    pingpong: [
      'Ping pong: the smallest ball, the biggest rivalry. You won 11-9.',
      'You lost 11-2 but demanded a rematch. The table respects ambition.',
      'You smashed one so hard it landed in the volleyball court. Point awarded. Respect earned.'
    ]
  },
  tdbTorch: 'No light — you read by torchlight. Respect, but your eyes saw things.',
  tdbGen: 'Gen noise everywhere, but you read sha. Dedication.',
  sleepNoBath: 'You slept without bathing. Your body registered a formal complaint.',
  accident: 'GOD FORBID. You had AN ACCIDENT. The walk of shame back to the hostel was the longest walk of your life. Even the floor felt sorry for you.',
  pos: 'POS said "processing…" for two full minutes. It sha went through. Eventually. Maybe.',
  examIntro: 'The hall is silent except for pens and one person breathing like they ran here. Because they did.',
  exam75: 'You finished, checked twice, still left early. Confidence looks good on you.',
  exam60: 'Solid paper. Two questions tried you, but you stood your ground. Mostly.',
  exam50: 'You managed. Some of the questions were speaking a language you have never studied.',
  exam40: 'You recognised the course code and your name. The rest was vibes and prayers.',
  exam40less: 'My brother… it\'s looking like a carryover situation. Start practising "I go carry am next semester".',
  barredBeg: 'The chaplain shook his head slowly. "Seventy percent. Bring my seventy percent."',
  vigil: [
    'The vigil held till 1 AM. You prayed for your exams, read your notes by phone torch, and somebody’s "amen" shook the ceiling.',
    'The vigil held till 1 AM. The keyboard player never rested. You left with a headache, a full notebook and a strange peace.',
    'The vigil held till 1 AM. You knelt, you read, you dozed for 30 seconds and woke up with a fresh fear of failure.'
  ],
  verdicts: {
    first: 'FIRST CLASS! Your village people have lost. Mummy is already printing aso ebi for the thanksgiving.',
    upper: 'Second Class Upper — very respectable. Masters anywhere in the world. Even the chaplain will testify.',
    lower: 'Second Class Lower. You survived the semester, and that alone deserves small chops.',
    third: 'Third Class. The semester was… a lot. Regroup. Refill. Return.',
    pass: 'Pass — barely. Celebrate quietly, then open your books next semester. Quietly.',
    fail: 'Probation. Carryovers have entered the chat. Even the chat is full. Try again!'
  }
};

/* ================= Three.js setup ================= */
var scene, camera, renderer, clock, dirLight, hemiLight;
var campusRoot, interiorRoot, buildTarget;
var colliders = [];
var campusColliders = [];
var buildings = [];
var lampMats = [];
var playerG, pParts = {};
var gateMesh = null;  // the bolted NEH gate, shown only while a girl is locked out
var mirrorMesh = null, mirrorPlane = null;
var promptTarget = null;
var ui = { dialog: false, card: false, id: false, tt: false };
var keys = {};
/* one place sets the run flag and the RUN light, so keyboard and touch agree */
function setRun(on) {
  keys.shift = !!on;
  el('runBtn').classList.toggle('on', keys.shift);
}
/* pause or focus loss drops every held key, so a key released outside the page
   (Shift included) does not stay stuck */
function releaseKeys() {
  for (var k in keys) keys[k] = false;
  setRun(false);
}
var joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
var skyCur, skyTarget;

/* Each slot carries two sky colours (zenith and horizon), the sun it wants up there,
   where that sun sits, and how much cloud to show. bg/fog stay the fog pairing so
   distance still melts into the horizon rather than cutting across it. */
/* alt/az place the sun and moon on the dome. The play camera looks ~19 degrees down
   with a 55 degree vertical FOV, so the sky it can see stops at about 8 degrees of
   elevation — anything higher was off the top of the frame, which is why the sun,
   the moon and the old cloud deck never appeared during play. */
var SKIES = [
  { bg: 0xffd9a3, fog: 0xffd9a3, far: 250, hemi: 0.8, dir: 0.95, dirC: 0xfff1d0,
    sky: { top: 0x2c5a94, haze: 0xffc98a, sun: 0xffd2a1, alt: 0.115, az: -1.15, cloud: 0.55, moon: false } },
  { bg: 0x8ecff0, fog: 0x8ecff0, far: 270, hemi: 0.95, dir: 1.15, dirC: 0xffffff,
    sky: { top: 0x1f7ad1, haze: 0xcfe9f8, sun: 0xfff6e0, alt: 0.78, az: 0.35, cloud: 0.62, moon: false } },
  { bg: 0xff9e5e, fog: 0xff9e5e, far: 220, hemi: 0.65, dir: 0.7, dirC: 0xffb37a,
    sky: { top: 0x2e3f7a, haze: 0xff8a52, sun: 0xff8340, alt: 0.075, az: 1.55, cloud: 0.5, moon: false } },
  { bg: 0x131a30, fog: 0x131a30, far: 150, hemi: 0.38, dir: 0.22, dirC: 0x9db8ff,
    sky: { top: 0x060b1c, haze: 0x16223f, sun: 0xc9d8ff, alt: 0.13, az: 2.2, cloud: 0.2, moon: true } }
];

function initThree() {
  scene = new THREE.Scene();
  skyCur = { bg: new THREE.Color(0x8ecff0), fog: new THREE.Color(0x8ecff0), far: 270, hemi: 0.95, dir: 1.15, dirC: new THREE.Color(0xffffff) };
  skyTarget = { bg: new THREE.Color(0x8ecff0), fog: new THREE.Color(0x8ecff0), far: 270, hemi: 0.95, dir: 1.15, dirC: new THREE.Color(0xffffff) };
  scene.background = skyCur.bg;
  scene.fog = new THREE.Fog(skyCur.fog, 60, skyCur.far);

  camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 600);
  camera.position.set(SPAWN.x, camHeight(CAM.dist), SPAWN.z + CAM.dist);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.physicallyCorrectLights = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el('game').appendChild(renderer.domElement);
  /* Colour grading is done with a CSS filter on the canvas on purpose: it needs no
     extra render pass or EffectComposer (not bundled in libs/three.min.js), so the
     game keeps its frame rate. A full shader-based grade would cost a pass per frame. */
  renderer.domElement.style.filter = 'contrast(1.06) saturate(1.12) brightness(1.02)';

  clock = new THREE.Clock();

  hemiLight = new THREE.HemisphereLight(0xbfd9ff, 0x8a9a5b, 0.95);
  scene.add(hemiLight);
  dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
  dirLight.position.set(45, 70, 25);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  var sc = dirLight.shadow.camera;
  sc.left = -85; sc.right = 85; sc.top = 85; sc.bottom = -85; sc.far = 220;
  scene.add(dirLight);
  scene.add(dirLight.target);

  buildSky();
  initDust();
  /* cheap puddle: a semi-transparent ground plane that suggests water,
     without a planar reflection pass or camera math. */
  try {
    mirrorPlane = new THREE.PlaneGeometry(8, 8);
    var puddleMat = new THREE.MeshStandardMaterial({
      color: 0x6fa8c9, transparent: true, opacity: 0.35,
      roughness: 0.15, metalness: 0.05,
      depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    mirrorMesh = new THREE.Mesh(mirrorPlane, puddleMat);
    mirrorMesh.renderOrder = 2;
    mirrorMesh.rotation.x = -Math.PI / 2;
    mirrorMesh.position.set(6, 0.02, 6);
    mirrorMesh.receiveShadow = false;
    scene.add(mirrorMesh);
  } catch (e) { mirrorMesh = null; }
  campusRoot = new THREE.Group();
  interiorRoot = new THREE.Group();
  interiorRoot.visible = false;
  scene.add(campusRoot);
  scene.add(interiorRoot);
  buildTarget = campusRoot;

  window.addEventListener('resize', function () {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
}

function mat(color, roughness, metalness) {
  return new THREE.MeshStandardMaterial({ color: color, roughness: roughness != null ? roughness : 0.72, metalness: metalness != null ? metalness : 0.05 });
}
function paintMat(color) { /* clear-coat paint for vehicles / glassy panels */
  return new THREE.MeshPhysicalMaterial({ color: color, roughness: 0.25, metalness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.12, reflectivity: 0.5 });
}
function glassMat(color) {
  return new THREE.MeshPhysicalMaterial({ color: color, roughness: 0.05, metalness: 0.0, transmission: 0.6, thickness: 0.6, transparent: true, opacity: 0.75 });
}

/* ---- procedural canvas textures (no external files, file:// safe) ----
   Each texture is drawn in greys around ~0.9 brightness; three multiplies
   map x material color, so every building keeps its own hue but gains detail. */
var TEX_SRC = {};
var TEX_DRAW = {
  grass: function (ctx, s) {
    ctx.fillStyle = '#e2e2e2'; ctx.fillRect(0, 0, s, s);
    for (var i = 0; i < 2600; i++) {
      var g = (175 + Math.random() * 65) | 0;
      ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 1 + ((Math.random() * 2) | 0), 1 + ((Math.random() * 2) | 0));
    }
    ctx.strokeStyle = 'rgba(158,158,158,0.55)'; ctx.lineWidth = 1;
    for (var k = 0; k < 320; k++) {
      var x = Math.random() * s, y = Math.random() * s;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() * 5 - 2.5), y - 3 - Math.random() * 4); ctx.stroke();
    }
    for (var p = 0; p < 26; p++) {
      ctx.fillStyle = 'rgba(150,150,150,0.09)';
      ctx.beginPath(); ctx.arc(Math.random() * s, Math.random() * s, 3 + Math.random() * 7, 0, 7); ctx.fill();
    }
  },
  paving: function (ctx, s) {
    ctx.fillStyle = '#a8a8a8'; ctx.fillRect(0, 0, s, s);
    var pw = s / 4, ph = s / 8;
    for (var r = 0; r < 8; r++) {
      var off = (r % 2) * pw / 2;
      for (var c = -1; c < 5; c++) {
        var v = (216 + (Math.random() * 28 - 14)) | 0;
        ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
        ctx.fillRect(c * pw + off + 2, r * ph + 2, pw - 4, ph - 4);
      }
    }
  },
  tile: function (ctx, s) {
    ctx.fillStyle = '#bcbcbc'; ctx.fillRect(0, 0, s, s);
    var t = s / 2;
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
      var v = (228 + ((Math.random() * 24 - 12) | 0)) | 0;
      ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
      ctx.fillRect(i * t + 3, j * t + 3, t - 6, t - 6);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(i * t + 3, j * t + 3, t - 6, 7);
    }
    for (var d = 0; d < 500; d++) {
      var v2 = (210 + Math.random() * 40) | 0;
      ctx.fillStyle = 'rgba(' + v2 + ',' + v2 + ',' + v2 + ',0.35)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
  },
  block: function (ctx, s) {
    ctx.fillStyle = '#cfcfcf'; ctx.fillRect(0, 0, s, s);
    var bh = s / 8, bw = s / 4;
    for (var r = 0; r < 8; r++) {
      var off = (r % 2) ? bw / 2 : 0;
      for (var c = -1; c < 4; c++) {
        var v = (238 + ((Math.random() * 22 - 11) | 0)) | 0;
        ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
        ctx.fillRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }
  },
  plaster: function (ctx, s) {
    ctx.fillStyle = '#f1f1f1'; ctx.fillRect(0, 0, s, s);
    for (var i = 0; i < 1400; i++) {
      var v = (224 + Math.random() * 31) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.5)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
    for (var k = 0; k < 7; k++) {
      ctx.fillStyle = 'rgba(188,188,188,0.13)';
      ctx.fillRect(Math.random() * s, 0, 3 + Math.random() * 5, s);
    }
    ctx.fillStyle = 'rgba(150,150,150,0.16)';
    ctx.fillRect(0, s - 14, s, 14);
  },
  roof: function (ctx, s) {
    for (var x = 0; x < s; x += 16) {
      var grad = ctx.createLinearGradient(x, 0, x + 16, 0);
      grad.addColorStop(0, '#d2d2d2'); grad.addColorStop(0.5, '#f8f8f8'); grad.addColorStop(1, '#cccccc');
      ctx.fillStyle = grad; ctx.fillRect(x, 0, 16, s);
    }
    for (var yy = 12; yy < s; yy += 64) for (var xx = 8; xx < s; xx += 32) {
      ctx.fillStyle = '#a2a2a2'; ctx.beginPath(); ctx.arc(xx, yy, 2, 0, 7); ctx.fill();
    }
    for (var i = 0; i < 130; i++) {
      ctx.fillStyle = 'rgba(158,158,158,0.25)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2 + Math.random() * 4, 1);
    }
  },
  wood: function (ctx, s) {
    ctx.fillStyle = '#e6e6e6'; ctx.fillRect(0, 0, s, s);
    var ph = s / 8;
    for (var r = 0; r < 8; r++) {
      var v = (205 + ((Math.random() * 40 - 20) | 0)) | 0;
      ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
      ctx.fillRect(0, r * ph + 1, s, ph - 2);
      ctx.fillStyle = 'rgba(118,118,118,0.55)'; ctx.fillRect(0, r * ph, s, 1.5);
      ctx.fillRect((Math.random() * s) | 0, r * ph, 2, ph);
      ctx.strokeStyle = 'rgba(148,148,148,0.35)';
      for (var g = 0; g < 5; g++) {
        var gy = r * ph + 3 + Math.random() * (ph - 6);
        ctx.beginPath(); ctx.moveTo(0, gy);
        ctx.bezierCurveTo(s * 0.3, gy + 2 * (Math.random() - 0.5), s * 0.6, gy + 2 * (Math.random() - 0.5), s, gy);
        ctx.stroke();
      }
    }
  },
  pitch: function (ctx, s) {
    for (var y = 0; y < s; y += 64) {
      ctx.fillStyle = (y / 64) % 2 ? '#f5f5f5' : '#e0e0e0';
      ctx.fillRect(0, y, s, 64);
    }
    for (var i = 0; i < 3200; i++) {
      var v = (198 + Math.random() * 57) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.6)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
  },
  court: function (ctx, s) {
    ctx.fillStyle = '#f2f2f2'; ctx.fillRect(0, 0, s, s);
    for (var i = 0; i < 2200; i++) {
      var v = (214 + Math.random() * 41) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.45)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (var k = 0; k < 300; k++) ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 1, 1);
  },
  bark: function (ctx, s) {
    ctx.fillStyle = '#dbdbdb'; ctx.fillRect(0, 0, s, s);
    for (var x = 0; x < s; x += 6 + Math.random() * 6) {
      var v = (150 + Math.random() * 80) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.7)';
      ctx.fillRect(x, 0, 3 + Math.random() * 4, s);
    }
    for (var i = 0; i < 400; i++) {
      ctx.fillStyle = 'rgba(122,122,122,0.3)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 4);
    }
  },
  skin: function (ctx, s) {
    ctx.fillStyle = '#f0f0f0'; ctx.fillRect(0, 0, s, s);
    for (var i = 0; i < 1800; i++) {
      var v = (216 + Math.random() * 40) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.5)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
    for (var p = 0; p < 8; p++) {
      ctx.fillStyle = 'rgba(205,205,205,0.12)';
      ctx.beginPath(); ctx.arc(Math.random() * s, Math.random() * s, 14 + Math.random() * 26, 0, 7); ctx.fill();
    }
  },
  fabric: function (ctx, s) {
    ctx.fillStyle = '#ededed'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(198,198,198,0.5)'; ctx.lineWidth = 1;
    for (var x = 0; x < s; x += 4) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, s); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    for (var y = 0; y < s; y += 4) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y); ctx.stroke(); }
    for (var i = 0; i < 900; i++) {
      var v = (206 + Math.random() * 49) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.35)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
    for (var f = 0; f < 6; f++) {
      ctx.fillStyle = 'rgba(185,185,185,0.18)';
      ctx.fillRect(Math.random() * s, Math.random() * s, 1.5, 12 + Math.random() * 18);
    }
  },
  denim: function (ctx, s) {
    ctx.fillStyle = '#ececec'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(192,192,192,0.55)'; ctx.lineWidth = 2;
    for (var d = -s; d < s * 2; d += 7) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + s, s); ctx.stroke(); }
    for (var i = 0; i < 1100; i++) {
      var v = (208 + Math.random() * 44) | 0;
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.4)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
  },
  leather: function (ctx, s) {
    ctx.fillStyle = '#ededed'; ctx.fillRect(0, 0, s, s);
    for (var i = 0; i < 260; i++) {
      var x = Math.random() * s, y = Math.random() * s, r = 4 + Math.random() * 9;
      var v = (205 + Math.random() * 45) | 0;
      ctx.strokeStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    }
    for (var k = 0; k < 700; k++) {
      var v2 = (196 + Math.random() * 55) | 0;
      ctx.fillStyle = 'rgba(' + v2 + ',' + v2 + ',' + v2 + ',0.35)';
      ctx.fillRect((Math.random() * s) | 0, (Math.random() * s) | 0, 2, 2);
    }
  }
};
function getTex(name, rx, ry) {
  if (!TEX_SRC[name]) {
    var c = document.createElement('canvas');
    c.width = c.height = 256;
    TEX_DRAW[name](c.getContext('2d'), 256);
    var base = new THREE.CanvasTexture(c);
    base.encoding = THREE.sRGBEncoding;
    base.wrapS = base.wrapT = THREE.RepeatWrapping;
    TEX_SRC[name] = base;
  }
  var t = TEX_SRC[name].clone();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx || 1, ry || rx || 1);
  return t;
}
function texMat(color, name, rx, ry, roughness, metalness) {
  var m = new THREE.MeshStandardMaterial({ color: color, roughness: roughness != null ? roughness : 0.78, metalness: metalness != null ? metalness : 0.04 });
  m.map = getTex(name, rx, ry);
  /* procedural roughness map derived from the same canvas texture (inverted-ish) */
  m.roughnessMap = getTex(name, rx, ry);
  return m;
}

function box(w, h, d, color, x, y, z, opts) {
  opts = opts || {};
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), opts.tex
    ? texMat(color, opts.tex[0], opts.tex[1], opts.tex[2])
    : mat(color));
  m.position.set(x, y, z);
  m.castShadow = opts.cast !== false;
  m.receiveShadow = opts.receive !== false;
  buildTarget.add(m);
  return m;
}
function addCollider(x, z, w, d) {
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function paintLabel(spr, text) {
  var h = spr.userData.h;
  var c = spr.material.map.image;
  var ctx = c.getContext('2d');
  var font = '700 52px "Segoe UI", Arial, sans-serif';
  ctx.font = font;
  var tw = ctx.measureText(text).width;
  c.width = Math.ceil(tw + 92); c.height = 96;
  ctx = c.getContext('2d');
  ctx.font = font;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(10,36,20,0.9)';
  roundRect(ctx, 4, 12, c.width - 8, 72, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, c.width / 2, 50);
  spr.material.map.needsUpdate = true;
  spr.scale.set(c.width / 96 * h, h, 1);
}
function makeLabel(text, x, y, z, h, parent) {
  h = h || 2.3;
  var c = document.createElement('canvas');
  c.height = 96;
  var spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), fog: false }));
  spr.userData.h = h;
  spr.position.set(x, y, z);
  (parent || buildTarget).add(spr);
  paintLabel(spr, text);
  return spr;
}
function windowStrip(x, y, z, n, gap, axis, color, w, h) {
  w = w || 1.6; h = h || 1.8;
  for (var i = 0; i < n; i++) {
    var off = (i - (n - 1) / 2) * gap;
    var gm = glassMat(color);
    var m;
    if (axis === 'x') m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.15), gm);
    else m = new THREE.Mesh(new THREE.BoxGeometry(0.15, w, h), gm);
    if (axis === 'x') m.position.set(x + off, y, z);
    else m.position.set(x, y, z + off);
    m.castShadow = false; m.receiveShadow = true;
    buildTarget.add(m);
  }
}
function addPath(x1, z1, x2, z2, w) {
  var dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
  var g = new THREE.PlaneGeometry(len, w);
  g.rotateX(-Math.PI / 2);
  g.rotateY(Math.atan2(-dz, dx));
  var m = new THREE.Mesh(g, texMat(0xe3d3a3, 'paving', Math.max(2, Math.round(len / 2.2)), Math.max(1, Math.round(w / 2))));
  m.position.set((x1 + x2) / 2, 0.02, (z1 + z2) / 2);
  m.receiveShadow = true;
  buildTarget.add(m);
}
function addColliderCircle(x, z, r) {
  colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r });
}

/* ================= Campus ================= */
function buildCollege(abbr, wallC, roofC, cx, cz) {
  box(20, 9, 13, wallC, cx, 4.5, cz, { tex: ['block', 6, 3] });
  box(21, 0.6, 14, roofC, cx, 9.3, cz, { tex: ['roof', 8, 6] });
  box(0.35, 3.6, 3, 0x5d4037, cx, 1.8, cz - 6.6);
  windowStrip(cx, 2.6, cz - 6.55, 6, 2.9, 'x', 0x9fd8ef, 2, 1.7);
  windowStrip(cx, 6.4, cz - 6.55, 6, 2.9, 'x', 0x9fd8ef, 2, 1.7);
  makeLabel(abbr, cx, 11.2, cz, 2.6);
  addCollider(cx, cz, 20, 13);
  buildings.push({ id: abbr.toLowerCase(), label: abbr, ix: cx, iz: cz - 8.5, r: 6.5 });
}
/* One hostel block, door facing the plaza road (+x). Built twice: NDH and NEH. */
function buildHostelBlock(tag, cx, cz, wallC, roofC) {
  box(16, 10, 10, wallC, cx, 5, cz, { tex: ['block', 5, 3.5] });
  box(17, 0.6, 11, roofC, cx, 10.3, cz, { tex: ['roof', 7, 5] });
  box(0.35, 3.6, 3.2, 0x5d4037, cx + 8.1, 1.8, cz);
  windowStrip(cx + 8.1, 2.6, cz, 4, 2.1, 'z', 0x9fd8ef);
  windowStrip(cx + 8.1, 6.9, cz, 4, 2.1, 'z', 0x9fd8ef);
  box(16, 0.35, 1.3, 0xcdb892, cx, 4.4, cz + 5.3);
  box(16, 0.35, 1.3, 0xcdb892, cx, 8.6, cz + 5.3);
  var tank = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2.1, 12), paintMat(0x1e88e5));
  tank.position.set(cx - 4, 11.6, cz - 2.5); tank.castShadow = true; buildTarget.add(tank);
  makeLabel(tag + ' HOSTEL', cx, 12.4, cz);
  makeLabel(tag === 'NEH' ? 'GIRLS’ HOSTEL' : 'BOYS’ HOSTEL', cx + 8.3, 4.6, cz, 1.2);
  addCollider(cx, cz, 16, 10);
}
/* Bolted gate across a doorway — only ever shown while a girl is locked out. */
function buildGate(cx, cz) {
  gateMesh = new THREE.Group();
  gateMesh.position.set(cx + 8.7, 0, cz);
  var gateM = mat(0x455a64);
  [-1.35, -0.45, 0.45, 1.35].forEach(function (gz) {
    var post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.4, 0.18), gateM);
    post.position.set(0, 1.7, gz); post.castShadow = true;
    gateMesh.add(post);
  });
  [0.9, 1.9, 2.9].forEach(function (gy) {
    var rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 3.1), gateM);
    rail.position.set(0, gy, 0); rail.castShadow = true;
    gateMesh.add(rail);
  });
  makeLabel('GATE LOCKED · 9:15 PM', 0, 4.1, 0, 1.1, gateMesh);
  gateMesh.visible = false;
  buildTarget.add(gateMesh);
}
/* Stand pipes, one tank and two buckets — the queue forms here every evening. */
function buildWaterPoint(tag, x, z) {
  box(6, 0.9, 4, 0xb0bec5, x, 0.45, z);
  box(0.7, 2.6, 0.7, 0x78909c, x, 2.7, z - 1.5);
  var t = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 2.2, 12), paintMat(0x1e88e5));
  t.position.set(x, 5.1, z - 1.5); t.castShadow = true; buildTarget.add(t);
  box(0.35, 0.7, 0.35, 0x455a64, x, 1.55, z + 1.4);
  [x - 1.6, x + 1.5].forEach(function (bx) {
    var bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 0.75, 10), paintMat(0xe64a19));
    bucket.position.set(bx, 1.2, z + 0.9); bucket.castShadow = true; buildTarget.add(bucket);
  });
  makeLabel(tag + ' · WATER POINT', x, 7.6, z, 1.9);
  addCollider(x, z - 1.5, 2.2, 2.2);
  addCollider(x, z + 1, 5, 1.6);
}
/* One straight run of perimeter fence: block base, steel posts on a grid, two rails.
   The base is also the wall collider, so the campus has exactly one edge. */
function fenceRun(x1, z1, x2, z2) {
  var horiz = Math.abs(x2 - x1) >= Math.abs(z2 - z1);
  var len = Math.hypot(x2 - x1, z2 - z1);
  var cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  var n = Math.max(1, Math.round(len / 6));
  if (horiz) {
    box(len, 0.8, 0.7, 0xb0a894, cx, 0.4, cz, { tex: ['block', n * 1.1, 0.5], cast: false });
    addCollider(cx, cz, len, 0.7);
  } else {
    box(0.7, 0.8, len, 0xb0a894, cx, 0.4, cz, { tex: ['block', 0.5, n * 1.1], cast: false });
    addCollider(cx, cz, 0.7, len);
  }
  var postG = new THREE.BoxGeometry(0.32, 2.5, 0.32);
  var posts = new THREE.InstancedMesh(postG, mat(0x8d8577), n + 1);
  var m4 = new THREE.Matrix4();
  for (var i = 0; i <= n; i++) {
    var off = -len / 2 + (len / n) * i;
    m4.makeTranslation(horiz ? cx + off : cx, 1.65, horiz ? cz : cz + off);
    posts.setMatrixAt(i, m4);
  }
  posts.instanceMatrix.needsUpdate = true;
  buildTarget.add(posts);
  [1.35, 2.35].forEach(function (ry) {
    if (horiz) box(len, 0.13, 0.13, 0x6d6458, cx, ry, cz, { cast: false });
    else box(0.13, 0.13, len, 0x6d6458, cx, ry, cz, { cast: false });
  });
}
/* The edge of student life: fence all round, with a Main Gate in the east wall that
   is a photo location, not a door. */
function buildFence() {
  var b = CAMPUS;
  fenceRun(b.minX, b.minZ, b.maxX, b.minZ);
  fenceRun(b.minX, b.maxZ, b.maxX, b.maxZ);
  fenceRun(b.minX, b.minZ, b.minX, b.maxZ);
  /* the east wall leaves a gap between the gate pillars */
  fenceRun(b.maxX, b.minZ, b.maxX, -5.4);
  fenceRun(b.maxX, 5.4, b.maxX, b.maxZ);

  var gx = b.maxX;
  [8.4, 10.8].forEach(function (y) {
    box(1.5, 0.9, 9.4, 0xefebe9, gx, y, 0, { tex: ['plaster', 3, 1], cast: false });
  });
  [-4.2, 4.2].forEach(function (gz) {
    box(1.4, 9.9, 1.4, 0xd7ccc8, gx, 4.95, gz, { tex: ['plaster', 1, 6], cast: false });
  });
  makeLabel('MOUNTAIN TOP UNIVERSITY', gx, 12.5, 0, 1.9);
  makeLabel('MAIN GATE · VISITORS SIGN IN', gx, 9.1, 0, 1.1);

  var barG = new THREE.BoxGeometry(0.14, 2.4, 0.14);
  var bars = new THREE.InstancedMesh(barG, mat(0x455a64), 13);
  var m4 = new THREE.Matrix4();
  for (var i = 0; i < 13; i++) {
    m4.makeTranslation(gx, 1.2, -4.8 + i * 0.8);
    bars.setMatrixAt(i, m4);
  }
  bars.instanceMatrix.needsUpdate = true;
  buildTarget.add(bars);
  [0.2, 2.35].forEach(function (gy) {
    box(0.18, 0.16, 10, 0x455a64, gx, gy, 0, { cast: false });
  });
  box(0.26, 0.26, 7.8, 0xd84315, gx, 2.75, 0, { cast: false });
  box(0.5, 2.9, 0.5, 0x4e342e, gx, 1.45, 0, { cast: false });
  addCollider(gx, 0, 1.4, 8.6);
  box(3.2, 3, 3.2, 0xa1887f, gx - 3.4, 1.5, -6.6, { tex: ['block', 2, 1.5] });
  box(3.6, 0.3, 3.6, 0x5d4037, gx - 3.4, 3.15, -6.6, { cast: false });
  makeLabel('SECURITY', gx - 3.4, 4.2, -6.6, 1.0);
  addCollider(gx - 3.4, -6.6, 3.2, 3.2);
  addPath(gx - 2, 0, 52, 0, 4.2);
  buildings.push({
    id: 'maingate', label: 'Main Gate', ix: gx - 6.5, iz: 0, r: 7, open: openMainGate
  });
}

/* The freshman's friend: a board by the cafeteria road with the real address and
   the directions this campus actually uses. */
function buildInfoBoard() {
  var x = 6, z = -16;
  box(0.3, 2.7, 0.3, 0x5d4037, x - 2.6, 1.35, z);
  box(0.3, 2.7, 0.3, 0x5d4037, x + 2.6, 1.35, z);
  box(5.8, 3, 0.25, 0xfafafa, x, 3.2, z, { tex: ['plaster', 2, 1] });
  box(6.2, 0.35, 0.5, 0x827717, x, 4.85, z);
  makeLabel('CAMPUS INFORMATION BOARD', x, 6, z, 1.5);
  addCollider(x, z, 5.8, 0.6);
  buildings.push({ id: 'board', label: 'Campus Information Board', ix: x, iz: z - 4, r: 5.5, open: openBoard });
}
function buildCampus() {
  var ground = new THREE.Mesh(new THREE.PlaneGeometry(440, 440), texMat(0x5c9a3f, 'grass', 58, 58));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  buildTarget.add(ground);

  var plaza = new THREE.Mesh(new THREE.CircleGeometry(11, 42), texMat(0xd7ccc8, 'tile', 7, 7));
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.03;
  plaza.receiveShadow = true;
  buildTarget.add(plaza);

  addPath(0, 0, 0, -32, 4.2);
  addPath(0, 0, 32, 0, 4.2);
  addPath(0, 0, -27, 37, 4);
  addPath(0, 0, 0, 38, 4.6);
  addPath(0, 0, 27, 37, 4);
  addPath(-32, 0, 0, 0, 4.2);
  addPath(0, 0, 29, -33, 3.6);
  addPath(-44, -5, -46, -13.5, 2.4);
  addPath(34, 4, 50, 12, 2.2);
  addPath(-32, 4, -32, 34, 3.2);
  addPath(-46, 42, -32, 36, 2.4);

  // --- Hostel road (west): NDH for the boys, NEH further down for the girls ---
  buildHostelBlock('NDH', -45, 0, 0xf5e6c8, 0x8d5b44);
  buildHostelBlock('NEH', -45, 30, 0xf3e5f5, 0x6a1b9a);
  buildGate(-45, 30);
  buildings.push({
    id: 'ndh', label: 'NDH Hostel · Boys', ix: HOSTEL_DOOR.ndh.x, iz: HOSTEL_DOOR.ndh.z, r: 7,
    open: function () { useHostelDoor('ndh', 'NDH'); },
    labelFn: function () { return 'NDH Hostel · Boys' + (isGirl() ? '' : ' · yours'); }
  });
  buildings.push({
    id: 'neh', label: 'NEH Hostel · Girls', ix: HOSTEL_DOOR.neh.x, iz: HOSTEL_DOOR.neh.z, r: 7,
    open: function () { useHostelDoor('neh', 'NEH'); },
    labelFn: function () {
      if (!isGirl()) return 'NEH Hostel · Girls';
      return gateClosed() ? 'NEH Hostel · Girls — GATE CLOSED' : 'NEH Hostel · Girls · yours';
    }
  });

  // --- Cafeteria (north) ---
  box(18, 7, 10, 0xffcc80, 0, 3.5, -42, { tex: ['block', 6, 2.6] });
  box(19, 0.5, 11, 0xb3541e, 0, 7.25, -42, { tex: ['roof', 7, 5] });
  box(0.35, 3.4, 3, 0x5d4037, 0, 1.7, -36.9);
  windowStrip(0, 2.8, -36.9, 5, 3, 'x', 0x9fd8ef, 2.1, 2.1);
  box(18, 0.28, 4.6, 0xe65100, 0, 3.9, -34.6, { cast: false });
  var poleM = mat(0x6d4c41);
  [-7, 0, 7].forEach(function (px) {
    var p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.9, 8), poleM);
    p.position.set(px, 1.95, -33); p.castShadow = true; buildTarget.add(p);
  });
  makeLabel('CAFETERIA', 0, 9.4, -42);
  addCollider(0, -42, 18, 10);
  buildings.push({ id: 'cafeteria', label: 'Cafeteria', ix: 0, iz: -32, r: 7 });

  // --- Library (east) ---
  box(14, 8, 12, 0xbcaaa4, 45, 4, 0, { tex: ['block', 5, 3] });
  box(15, 0.55, 13, 0x546e7a, 45, 8.3, 0, { tex: ['roof', 6, 5] });
  box(0.35, 3.6, 3.2, 0x37474f, 37.9, 1.8, 0);
  windowStrip(37.9, 2.6, 0, 4, 2.7, 'z', 0xb3e5fc, 2.2, 2.6);
  windowStrip(37.9, 5.9, 0, 4, 2.7, 'z', 0xb3e5fc, 2.2, 2.6);
  makeLabel('LIBRARY', 45, 10.4, 0);
  addCollider(45, 0, 14, 12);
  buildings.push({ id: 'library', label: 'Library', ix: 32, iz: 0, r: 7 });

  // --- Colleges (south): CBAS, CHMS, CAHS ---
  buildCollege('CBAS', 0xf0f4c3, 0x827717, -27, 46);
  buildCollege('CHMS', 0xffe0b2, 0xe65100, 0, 47);
  buildCollege('CAHS', 0xb2ebf2, 0x00695c, 27, 46);

  // --- Chapel (north-east) ---
  box(12, 7, 9, 0xfafafa, 38, 3.5, -38, { tex: ['plaster', 4, 2.5] });
  var roofG = new THREE.ConeGeometry(9, 3.4, 4);
  roofG.rotateY(Math.PI / 4);
  var roof = new THREE.Mesh(roofG, texMat(0x37474f, 'roof', 3, 1));
  roof.scale.set(1.0, 1, 0.82);
  roof.position.set(38, 8.6, -38);
  roof.castShadow = true;
  buildTarget.add(roof);
  box(0.3, 2.1, 0.3, 0xffd54f, 38, 11.4, -38);
  box(0.9, 0.3, 0.3, 0xffd54f, 38, 11.7, -38);
  box(0.35, 3.4, 2.8, 0x8d6e63, 31.9, 1.7, -38);
  windowStrip(31.9, 4.4, -38, 3, 2.6, 'z', 0xb3e5fc, 1.4, 1.8);
  makeLabel('CHAPEL', 38, 12, -38);
  addCollider(38, -38, 12, 9);
  buildings.push({ id: 'chapel', label: 'Chapel', ix: 29, iz: -33, r: 7 });

  // --- Flag pole at plaza ---
  var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 10, 8), mat(0xeeeeee));
  pole.position.set(0, 5, 0); pole.castShadow = true; buildTarget.add(pole);
  box(0.9, 1.4, 0.08, 0x1b5e20, 0.55, 9, 0);
  box(0.9, 1.4, 0.08, 0xffffff, 0.55, 9, 0.09);
  box(0.9, 1.4, 0.08, 0x1b5e20, 0.55, 9, 0.18);
  addColliderCircle(0, 0, 0.5);

  // --- Water points: every hostel block queues at its own taps ---
  buildWaterPoint('NDH', -46, -18);
  buildWaterPoint('NEH', -46, 42);
  buildings.push({
    id: 'ndw', label: 'NDH · Water Point', ix: -46, iz: -13.5, r: 6,
    open: function () { openWater('NDH'); }
  });
  buildings.push({
    id: 'nhw', label: 'NEH · Water Point', ix: -46, iz: 37.5, r: 6,
    open: function () { openWater('NEH'); }
  });

  // --- CISCO mast (near library) ---
  var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 13, 8), mat(0xcfd8dc));
  mast.position.set(54, 6.5, 13); mast.castShadow = true; buildTarget.add(mast);
  box(2.2, 0.35, 0.35, 0x546e7a, 54, 12.8, 13);
  box(0.35, 0.35, 2.2, 0x546e7a, 54, 11.9, 13);
  box(1.5, 1.0, 0.25, 0x78909c, 54, 10.4, 13);
  makeLabel('CISCO MAST', 54, 15, 13, 1.8);
  addColliderCircle(54, 13, 0.9);
  buildings.push({ id: 'mast', label: 'Cisco Mast', ix: 50, iz: 12, r: 5.5 });

  /* --- Business Centre (between the plaza and the colleges): the place that pays you --- */
  box(6, 3.2, 3.6, 0xfff176, 22, 1.6, 18, { tex: ['plaster', 3, 1.6] });
  box(6.6, 0.35, 4.2, 0xc62828, 22, 3.5, 18, { tex: ['roof', 3, 2] });
  box(2.6, 1.1, 1.2, 0x546e7a, 21, 0.55, 15.6);          // counter
  box(0.7, 0.5, 0.6, 0x37474f, 23.4, 1.35, 15.7);        // the printer that jams
  box(0.35, 2.6, 0.35, 0x8d6e63, 18.9, 1.3, 16.1);
  box(0.35, 2.6, 0.35, 0x8d6e63, 25.1, 1.3, 16.1);
  box(4.4, 1.1, 0.12, 0x1b5e20, 22, 4.4, 16.1);
  makeLabel('BUSINESS CENTRE', 22, 5.9, 16.1, 1.05);
  addCollider(22, 18, 6, 3.6);
  buildings.push({
    id: 'biz', label: 'Business Centre', ix: 22, iz: 15.2, r: 5.5,
    open: openBizCentre,
    labelFn: function () {
      return 'Business Centre · work (' + hustleLeft() + ' left today)' +
        (state.umbrella ? ' · umbrella owned' : '');
    }
  });

  buildings.push({ id: 'plaza', label: 'Plaza', ix: 9, iz: 9, r: 9 });

  buildTrees();
  buildLamps();
  buildSportsField();
  buildOrganHouse();
  buildInfoBoard();
  buildFence();
  buildCrowd();
  initRain();
}

/* ================= Sports arena ================= */
function openSport(id, title, sub, energy, fun, mins) {
  openDialog(title, sub, [
    {
      label: id === 'football' ? 'Play a match' : 'Play', note: '−' + energy + ' energy · +' + fun + ' fun · ' + (mins >= 60 ? (mins / 60) + ' hr' + (mins > 60 ? 's' : '') : mins + ' min'),
      disabled: state.energy < energy + 5,
      fn: function () {
        closeDialog();
        var gold = hasEvent('football');
        state.energy = clamp(state.energy - energy, 0, 100);
        state.fun = clamp(state.fun + fun + (gold ? 15 : 0), 0, 100);
        state.motivation = clamp(state.motivation + 4 + (gold ? 3 : 0), 0, 100);
        state.hygiene = clamp(state.hygiene - 8, 0, 100);
        advanceTime(mins);
        toast((gold ? 'The whole department is on the sideline, so the match carries. ' : '') + pick(FL.sports[id]), null, 6000);
      }
    },
    {
      label: 'Just watch', note: '+4 fun · free',
      fn: function () {
        closeDialog();
        state.fun = clamp(state.fun + 4, 0, 100);
        advanceTime(20);
        toast('You watched and commented like a pundit. Somebody called you "coach". Sarcastically.');
      }
    }
  ]);
}
function buildSportsField() {
  addPath(0, 38, 0, 62, 3.6);
  addPath(0, 62, -30, 62, 3);
  addPath(0, 62, 34, 62, 3);
  addPath(-30, 62, -32, 70, 2.6);
  addPath(34, 62, 34, 70, 2.6);

  // Football pitch
  box(36, 0.1, 20, 0x3f8f3a, 2, 0.06, 78, { cast: false, tex: ['pitch', 6, 3] });
  var L = 0xf5f5f5;
  box(36.6, 0.04, 0.4, L, 2, 0.14, 68.2, { cast: false });
  box(36.6, 0.04, 0.4, L, 2, 0.14, 87.8, { cast: false });
  box(0.4, 0.04, 20, L, -15.8, 0.14, 78, { cast: false });
  box(0.4, 0.04, 20, L, 19.8, 0.14, 78, { cast: false });
  box(36.6, 0.04, 0.35, L, 2, 0.14, 78, { cast: false });
  var circ = new THREE.Mesh(new THREE.RingGeometry(3, 3.35, 36), mat(L));
  circ.rotation.x = -Math.PI / 2;
  circ.position.set(2, 0.14, 78);
  buildTarget.add(circ);
  [-15.8, 19.8].forEach(function (gx) {
    box(0.25, 2.4, 0.25, L, gx, 1.2, 76.4);
    box(0.25, 2.4, 0.25, L, gx, 1.2, 79.6);
    box(0.25, 0.25, 3.5, L, gx, 2.5, 78);
  });
  makeLabel('FOOTBALL FIELD', 2, 4.4, 90, 2.4);

  // Basketball court
  box(16, 0.1, 10, 0xc96f3b, -32, 0.06, 74, { cast: false, tex: ['court', 4, 3] });
  box(16.4, 0.04, 0.3, L, -32, 0.14, 69.2, { cast: false });
  box(16.4, 0.04, 0.3, L, -32, 0.14, 78.8, { cast: false });
  box(0.3, 0.04, 10, L, -32, 0.14, 74, { cast: false });
  [-39, -25].forEach(function (bx) {
    box(0.3, 4.2, 0.3, 0x455a64, bx, 2.1, 74);
    box(0.15, 1.6, 3, L, bx + (bx < -32 ? 0.25 : -0.25), 3.6, 74, { cast: false });
    box(0.4, 0.12, 1.1, 0xe53935, bx + (bx < -32 ? 0.55 : -0.55), 3.1, 74, { cast: false });
    addCollider(bx, 74, 0.6, 0.6);
  });
  makeLabel('BASKETBALL', -32, 4.4, 68, 1.9);

  // Volleyball court
  box(13, 0.12, 7, 0xe0d3a8, 34, 0.07, 74, { cast: false, tex: ['court', 3, 2] });
  [27.6, 40.4].forEach(function (vx) {
    box(0.22, 2.6, 0.22, 0x5d4037, vx, 1.3, 74);
    addCollider(vx, 74, 0.5, 0.5);
  });
  box(12.6, 1.7, 0.08, 0xd7ccc8, 34, 1.5, 74, { cast: false });
  makeLabel('VOLLEYBALL', 34, 4, 69, 1.9);

  // Tennis court
  box(16, 0.1, 9, 0x3f7f4f, -32, 0.06, 91, { cast: false, tex: ['court', 4, 3] });
  box(16.4, 0.04, 0.3, L, -32, 0.14, 86.7, { cast: false });
  box(16.4, 0.04, 0.3, L, -32, 0.14, 95.3, { cast: false });
  box(0.3, 0.04, 9, L, -32, 0.14, 91, { cast: false });
  box(0.3, 0.04, 9, L, -37, 0.14, 91, { cast: false });
  box(0.3, 0.04, 9, L, -27, 0.14, 91, { cast: false });
  [-36.9, -27.1].forEach(function (tx) {
    box(0.2, 2.3, 0.2, 0x37474f, tx, 1.15, 91);
    addCollider(tx, 91, 0.5, 0.5);
  });
  box(9.4, 1.1, 0.07, 0xeceff1, -32, 1.2, 91, { cast: false });
  makeLabel('TENNIS', -32, 3.8, 97, 1.9);

  // Ping pong
  box(5, 0.25, 4, 0x558b2f, 34, 0.8, 91);
  box(2.6, 0.1, 0.12, L, 34, 0.98, 91, { cast: false });
  [[33, 90.2], [35, 90.2], [33, 91.8], [35, 91.8]].forEach(function (p) {
    box(0.15, 0.8, 0.15, 0x33691e, p[0], 0.4, p[1]);
  });
  box(0.18, 2.6, 0.18, 0x455a64, 32.2, 1.3, 89.2);
  box(0.18, 2.6, 0.18, 0x455a64, 35.8, 1.3, 89.2);
  box(0.18, 2.6, 0.18, 0x455a64, 32.2, 1.3, 92.8);
  box(0.18, 2.6, 0.18, 0x455a64, 35.8, 1.3, 92.8);
  box(4.4, 0.2, 4.4, 0x90a4ae, 34, 2.7, 91, { cast: false });
  addCollider(34, 91, 2.6, 1.8);
  makeLabel('PING PONG', 34, 4.4, 97, 1.9);

  buildings.push(
    { id: 'football', label: 'Play football', ix: 2, iz: 63, r: 6.5 },
    { id: 'basketball', label: 'Basketball court', ix: -32, iz: 66, r: 6 },
    { id: 'volleyball', label: 'Volleyball court', ix: 34, iz: 66, r: 6 },
    { id: 'tennis', label: 'Tennis court', ix: -32, iz: 84, r: 5.5 },
    { id: 'pingpong', label: 'Ping pong table', ix: 34, iz: 85, r: 5.5 }
  );
}

/* ================= Organ House ================= */
function buildOrganHouse() {
  addPath(31.9, -38, 52, -38, 2.6);
  box(11, 8, 9, 0xe8eaf6, 58, 4, -38, { tex: ['block', 4, 3] });
  box(12, 0.6, 10, 0x5c6bc0, 58, 8.3, -38, { tex: ['roof', 6, 5] });
  box(0.35, 3.6, 3, 0x5d4037, 52.4, 1.8, -38);
  windowStrip(52.4, 2.6, -38, 3, 2.4, 'z', 0xb3e5fc, 1.6, 1.9);
  windowStrip(58, 2.6, -42.55, 3, 2.4, 'x', 0xb3e5fc, 1.6, 1.9);
  makeLabel('ORGAN HOUSE', 58, 10.5, -38);
  addCollider(58, -38, 11, 9);
  buildings.push({ id: 'organ', label: 'Organ House', ix: 52, iz: -38, r: 6 });
}
function buildOrganInterior(g, def) {
  buildRoomShell(g, def);
  def.spots = [];
  box(3, 0.9, 1.5, 0x1a1a1a, -7, 1.15, -4.5);
  box(2.6, 0.12, 1.4, 0x212121, -7, 1.65, -4.1);
  [[-8.2, -5.1], [-5.8, -5.1], [-8.2, -3.9], [-5.8, -3.9]].forEach(function (p) {
    box(0.18, 0.8, 0.18, 0x1a1a1a, p[0], 0.4, p[1]);
  });
  box(1.2, 0.75, 0.55, 0x2e2e2e, -7, 0.6, -3.4);
  addCollider(-7, -4.5, 3.2, 2);
  makeLabel('GRAND PIANO', -7, 3.4, -4.5, 1.1);
  var kickM = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 14), mat(0x8e24aa));
  kickM.rotation.x = Math.PI / 2;
  kickM.position.set(6.5, 0.9, -4.6);
  kickM.castShadow = true;
  g.add(kickM);
  var snare = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.35, 12), mat(0xce93d8));
  snare.position.set(7.6, 1.05, -3.6); snare.castShadow = true; g.add(snare);
  var cym = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 14), mat(0xffd54f));
  cym.position.set(5.6, 1.9, -3.4); g.add(cym);
  addCollider(6.5, -4.2, 2.6, 2);
  makeLabel('DRUM SET', 6.9, 3.3, -4.2, 1.0);
  [1, 3.4].forEach(function (z) {
    box(5, 0.8, 0.9, 0x795548, -1, 0.4, z + 2);
    addCollider(-1, z + 2, 5, 0.9);
  });
  makeLabel('CHOIR CORNER', -1, 2.8, 6, 1.0);
  def.spots.push(
    { id: 'piano', label: 'Grand Piano', ix: -7, iz: -2.6, r: 3.2, open: playPiano },
    { id: 'drums', label: 'Drum Set', ix: 6.9, iz: -2.4, r: 3.2, open: playDrums },
    { id: 'choir', label: 'Join choir practice', ix: -1, iz: 4.6, r: 3.4, open: joinChoir }
  );
  def.spots.push(exitSpot(def));
}
function playPiano() {
  if (oncePerDay('piano')) { toast('The piano needs rest. So do your neighbours.', 'warn'); return; }
  markDay('piano');
  var music = state.dept === 'mus';
  state.fun = clamp(state.fun + (music ? 20 : 14), 0, 100);
  state.energy = clamp(state.energy - 6, 0, 100);
  gainKnowledge('SDN101', music ? 6 : 3);
  gainKnowledge('ESM101', music ? 8 : 5);
  advanceTime(40);
  toast(pick(music ? FL.pianoMusic : FL.piano), null, 6000);
}
function playDrums() {
  if (oncePerDay('drums')) { toast('Your arms are still negotiating the last session.', 'warn'); return; }
  markDay('drums');
  state.fun = clamp(state.fun + 10, 0, 100);
  state.energy = clamp(state.energy - 8, 0, 100);
  gainKnowledge('ESM101', 4);
  advanceTime(30);
  toast(pick(FL.drums));
}
function joinChoir() {
  if (oncePerDay('choir')) { toast('Choir master says your voice needs "recharging". His words.', 'warn'); return; }
  markDay('choir');
  state.fun = clamp(state.fun + 12, 0, 100);
  state.energy = clamp(state.energy - 4, 0, 100);
  gainKnowledge('SDN101', 5);
  gainKnowledge('ESM101', 6);
  advanceTime(45);
  toast(pick(FL.choir));
}

var swayList = [], swayT = 0;
var blobTrunkData = [], palmTrunkData = [];
function makeBlobTree(x, z, s) {
  s = s || 1;
  /* trunk is collected and built as one InstancedMesh at the end of buildTrees */
  blobTrunkData.push({ x: x, y: 1.5 * s, z: z });
  /* the canopy lives in its own group so one rotation moves the whole crown —
     a still tree in a moving world reads as a photograph pasted over the ground */
  var g = new THREE.Group();
  g.position.set(x, 0, z);
  [[0, 0, 0, 2.2], [1.1, 0.9, 0.5, 1.5], [-0.9, 1.2, -0.6, 1.3], [0.2, 2.1, 0.2, 1.2]].forEach(function (b) {
    var leaf = new THREE.Mesh(new THREE.SphereGeometry(b[3] * s, 8, 7), mat(Math.random() > 0.5 ? 0x2e7d32 : 0x388e3c));
    leaf.position.set(b[0] * s, (3 + b[1]) * s, b[2] * s);
    leaf.castShadow = true;
    g.add(leaf);
  });
  g.userData.sw = { ph: Math.random() * 6.28, rate: 0.5 + Math.random() * 0.35, amp: 0.018 + Math.random() * 0.016 };
  buildTarget.add(g);
  swayList.push(g);
  addColliderCircle(x, z, 0.9);
}
function makePalm(x, z) {
  var rotZ = (Math.random() - 0.5) * 0.12;
  /* trunk is collected and built as one InstancedMesh at the end of buildTrees */
  palmTrunkData.push({ x: x, y: 3.25, z: z, rotZ: rotZ });
  var g = new THREE.Group();
  g.position.set(x, 0, z);
  for (var i = 0; i < 6; i++) {
    var frond = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.4, 4), mat(0x43a047));
    frond.position.set(Math.cos(i * Math.PI / 3) * 1.35, 6.7, Math.sin(i * Math.PI / 3) * 1.35);
    frond.rotation.z = Math.PI / 2 + 0.25;
    frond.rotation.y = -i * Math.PI / 3;
    frond.scale.set(1, 1, 0.35);
    frond.castShadow = true;
    g.add(frond);
  }
  g.userData.sw = { ph: Math.random() * 6.28, rate: 0.4 + Math.random() * 0.3, amp: 0.03 + Math.random() * 0.02 };
  buildTarget.add(g);
  swayList.push(g);
  addColliderCircle(x, z, 0.7);
}
function swayTrees(dt) {
  swayT += dt;
  for (var i = 0; i < swayList.length; i++) {
    var u = swayList[i].userData.sw;
    var a = Math.sin(swayT * u.rate + u.ph);
    swayList[i].rotation.z = a * u.amp;
    swayList[i].rotation.x = Math.cos(swayT * u.rate * 0.77 + u.ph) * u.amp * 0.55;
  }
}
function buildTrees() {
  var blobs = [[8, -9], [-9, 8], [22, 24], [-22, -24], [-45, -26], [-45, 26], [46, -22], [46, 22], [0, -58], [-38, -40], [60, -12], [-60, 12], [58, 40], [0, 105], [-20, 105], [20, 105]];
  blobs.forEach(function (p) { makeBlobTree(p[0], p[1], 0.8 + Math.random() * 0.6); });
  var palms = [[15, -13], [-13, -15], [18, 12], [-18, 14], [-12, 30], [14, 28], [26, -22], [-26, -22], [55, -15], [-55, -15], [-8, 68], [12, 68]];
  palms.forEach(function (p) { makePalm(p[0], p[1]); });
  /* The campus got wider, so the empty ground beyond the old fence line is planted —
     a wall of bush reads as campus, bare grass reads as the edge of a texture. */
  var placed = 0, guard = 0;
  while (placed < 34 && guard++ < 600) {
    var x = CAMPUS.minX + 5 + Math.random() * (CAMPUS.maxX - CAMPUS.minX - 10);
    var z = CAMPUS.minZ + 5 + Math.random() * (CAMPUS.maxZ - CAMPUS.minZ - 10);
    var dEdge = Math.min(x - CAMPUS.minX, CAMPUS.maxX - x, z - CAMPUS.minZ, CAMPUS.maxZ - z);
    if (dEdge > 30 || dEdge < 4.5) continue;
    if (blockedAt(x, z, 3)) continue;
    if (x > 40 && Math.abs(z) < 6) continue;          /* the main-gate road stays clear */
    if (Math.abs(x) < 7 && z > 30 && z < 66) continue; /* the spine path to the arena */
    placed++;
    if (Math.random() < 0.3) makePalm(x, z);
    else makeBlobTree(x, z, 0.7 + Math.random() * 0.65);
  }
  /* Trunks are repeated props, so build them as InstancedMesh. Canopies stay as
     individual groups so each tree can sway on its own. */
  if (blobTrunkData.length) {
    var blobTrunkGeo = new THREE.CylinderGeometry(0.35, 0.5, 3, 7);
    var blobTrunkMat = texMat(0x795548, 'bark', 2, 1);
    var blobTrunkMesh = new THREE.InstancedMesh(blobTrunkGeo, blobTrunkMat, blobTrunkData.length);
    blobTrunkMesh.castShadow = true;
    var d = new THREE.Object3D();
    blobTrunkData.forEach(function (t, i) {
      d.position.set(t.x, t.y, t.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix();
      blobTrunkMesh.setMatrixAt(i, d.matrix);
    });
    blobTrunkMesh.instanceMatrix.needsUpdate = true;
    buildTarget.add(blobTrunkMesh);
  }
  if (palmTrunkData.length) {
    var palmTrunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 6.5, 7);
    var palmTrunkMat = texMat(0x8d6e63, 'bark', 2, 2);
    var palmTrunkMesh = new THREE.InstancedMesh(palmTrunkGeo, palmTrunkMat, palmTrunkData.length);
    palmTrunkMesh.castShadow = true;
    var d2 = new THREE.Object3D();
    palmTrunkData.forEach(function (t, i) {
      d2.position.set(t.x, t.y, t.z); d2.rotation.set(0, 0, t.rotZ); d2.scale.set(1, 1, 1); d2.updateMatrix();
      palmTrunkMesh.setMatrixAt(i, d2.matrix);
    });
    palmTrunkMesh.instanceMatrix.needsUpdate = true;
    buildTarget.add(palmTrunkMesh);
  }
}
function buildLamps() {
  if (!lampPoolMat) {
    lampPoolMat = new THREE.MeshBasicMaterial({
      map: radialTex(128, [[0, 'rgba(255,238,178,0.9)'], [0.42, 'rgba(255,214,120,0.34)'],
        [1, 'rgba(255,198,96,0)']]),
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0 });
    lampPoolGeo = new THREE.PlaneGeometry(9, 9);
  }
  var pts = [[18, 0], [-18, 0], [0, -18], [0, 18], [15, -15],
   [-30, -16], [-30, 44], [0, -26], [32, -24], [-24, 52], [24, 52],
   [0, 66], [58, -4], [-58, 20], [52, 62], [-40, 84]];
  /* shared materials so every lamp bulb shares one emissive material */
  var poleGeo = new THREE.CylinderGeometry(0.12, 0.16, 5, 8);
  var poleMat = mat(0x455a64);
  var poleMesh = new THREE.InstancedMesh(poleGeo, poleMat, pts.length);
  poleMesh.castShadow = true;
  var bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff59d, emissive: 0xffee58, emissiveIntensity: 0.75, roughness: 0.3, metalness: 0.0 });
  var bulbGeo = new THREE.SphereGeometry(0.45, 10, 8);
  var bulbMesh = new THREE.InstancedMesh(bulbGeo, bulbMat, pts.length);
  bulbMesh.castShadow = true;
  var shaftMat = new THREE.MeshBasicMaterial({ color: 0xfff1c1, transparent: true, opacity: 0.08,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  var shaftGeo = new THREE.ConeGeometry(2.6, 5.2, 16, 1, true);
  var shaftMesh = new THREE.InstancedMesh(shaftGeo, shaftMat, pts.length);
  /* one shared glow material for all bloom sprites */
  var glowMat = new THREE.SpriteMaterial({ map: radialTex(64, [[0, 'rgba(255,245,200,0.9)'], [0.5, 'rgba(255,220,120,0.25)'], [1, 'rgba(255,200,80,0)']]),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  var dummy = new THREE.Object3D();
  pts.forEach(function (p, i) {
    dummy.position.set(p[0], 2.5, p[1]); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    poleMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(p[0], 5.2, p[1]); dummy.updateMatrix();
    bulbMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(p[0], 2.6, p[1]); dummy.rotation.set(Math.PI, 0, 0); dummy.updateMatrix();
    shaftMesh.setMatrixAt(i, dummy.matrix);
    dummy.rotation.set(0, 0, 0);
    /* Emissive bloom is an additive sprite on purpose: a real bloom pass would need
       EffectComposer + UnrealBloomPass (not bundled in libs/three.min.js) and an
       extra render pass per lamp cluster. The sprite gives the same glow cheaply. */
    /* emissive bloom sprite around the bulb */
    var glow = new THREE.Sprite(glowMat);
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(p[0], 5.2, p[1]);
    buildTarget.add(glow);
    /* a bulb with no light on the ground reads as a decorative sphere; the pool is
       what makes night look like the lamps are actually doing their job */
    var pool = new THREE.Mesh(lampPoolGeo, lampPoolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(p[0], 0.05, p[1]);
    pool.visible = false;
    buildTarget.add(pool);
    lampPools.push(pool);
  });
  poleMesh.instanceMatrix.needsUpdate = true;
  bulbMesh.instanceMatrix.needsUpdate = true;
  shaftMesh.instanceMatrix.needsUpdate = true;
  buildTarget.add(poleMesh);
  buildTarget.add(bulbMesh);
  buildTarget.add(shaftMesh);
  lampMats = [bulbMat];
}
var lampPools = [], lampPoolMat = null, lampPoolGeo = null, lampPoolL = 0;
function setLampPools(on, dt) {
  if (!lampPoolMat) return;
  lampPoolL += (on - lampPoolL) * Math.min(1, dt * 1.4);
  lampPoolMat.opacity = lampPoolL * 0.8;
  for (var i = 0; i < lampPools.length; i++) lampPools[i].visible = lampPoolL > 0.02;
}

/* ================= Player ================= */
function buildPlayer() {
  playerG = new THREE.Group();
  var girl = isGirl();
  pParts.gender = state.gender;
  var skinHex = girl ? 0x8d5524 : 0x8d5524;
  var skinM = texMat(skinHex, 'skin', 2, 2);
  var shirtM = texMat(SHIRTS[state.shirt], 'fabric', 3, 3);
  var pantM = texMat(girl ? 0x6a3f2a : 0x263238, girl ? 'skin' : 'denim', 2, 2);
  var shoeM = texMat(0x212121, 'leather', 2, 1.5);
  var hairM = texMat(girl ? 0x241611 : 0x1a1a1a, 'leather', 4, 2);
  var hairM = texMat(girl ? 0x241611 : 0x1a1a1a, 'leather', 4, 2);
  pParts.shirtM = shirtM;

  function mesh(geo, m, x, y, z, parent) {
    var o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    (parent || playerG).add(o);
    return o;
  }
  function ball(r) { return new THREE.SphereGeometry(r, 12, 8); }
  function stick(r, len) { return new THREE.CapsuleGeometry(r, len, 8, 12); }
  function taper(rt, rb, h) { return new THREE.CylinderGeometry(rt, rb, h, 12); }

  var sh = girl ? 0.56 : 0.62;

  /* hips */
  pParts.hips = mesh(ball(girl ? 0.46 : 0.4), pantM, 0, 1.62);

  /* torso */
  pParts.torso = mesh(new THREE.CapsuleGeometry(girl ? 0.42 : 0.48, 0.9, 8, 12), shirtM, 0, 2.5);

  /* neck */
  mesh(taper(0.16, 0.18, 0.3), skinM, 0, 3.12, 0);

  /* head */
  var headG = new THREE.Group();
  headG.position.set(0, 3.55, 0);
  playerG.add(headG);
  pParts.head = headG;
  mesh(ball(0.44), skinM, 0, 0, 0, headG);
  /* simple face */
  mesh(ball(0.05), mat(0x14100e), -0.12, 0.06, 0.4, headG);
  mesh(ball(0.05), mat(0x14100e), 0.12, 0.06, 0.4, headG);
  mesh(ball(0.06), skinM, 0, -0.05, 0.42, headG);
  mesh(ball(0.08), skinM, -0.42, 0, 0, headG);
  mesh(ball(0.08), skinM, 0.42, 0, 0, headG);
  /* hair */
  if (girl) {
    mesh(ball(0.5), hairM, 0, 0.06, -0.1, headG);
    /* ponytail */
    var pt = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.55, 6, 8), hairM);
    pt.position.set(0, -0.15, -0.4);
    pt.rotation.x = 0.35;
    pt.castShadow = true;
    headG.add(pt);
  } else {
    mesh(ball(0.46), hairM, 0, 0.08, -0.1, headG);
  }

  /* arms */
  pParts.arms = [];
  pParts.elbows = [];
  [-1, 1].forEach(function (sgn) {
    var pivot = new THREE.Group();
    pivot.position.set(sgn * (sh - 0.02), 2.95, 0);
    playerG.add(pivot);
    mesh(stick(0.14, 0.5), shirtM, 0, -0.25, 0, pivot);
    var elbow = new THREE.Group();
    elbow.position.set(0, -0.66, 0);
    pivot.add(elbow);
    mesh(stick(0.11, 0.4), skinM, 0, -0.16, 0, elbow);
    mesh(ball(0.1), skinM, 0, -0.46, 0, elbow);
    pParts.arms.push(pivot);
    pParts.elbows.push(elbow);
  });

  if (girl) {
    pParts.legs = []; pParts.knees = []; pParts.elbows = pParts.elbows || [];
    /* skirt/gown */
    mesh(new THREE.CylinderGeometry(0.3, 0.7, 1.1, 12), pantM, 0, 1.05, 0);
  } else {
    /* legs */
    pParts.legs = [];
    pParts.knees = [];
    [-1, 1].forEach(function (sgn) {
      var pivot = new THREE.Group();
      var k = 1;
      pivot.position.set(sgn * 0.26, 1.6, 0);
      playerG.add(pivot);
      mesh(taper(0.21 * k, 0.18 * k, 0.62), pantM, 0, -0.4, 0, pivot);
      var knee = new THREE.Group();
      knee.position.set(0, -0.74, 0);
      pivot.add(knee);
      mesh(taper(0.17 * k, 0.13 * k, 0.66), pantM, 0, -0.33, 0, knee);
      mesh(new THREE.CapsuleGeometry(0.12, 0.22, 8, 12), shoeM, 0, -0.74, 0.12, knee);
      pParts.legs.push(pivot);
      pParts.knees.push(knee);
    });
  }

  if (girl) playerG.scale.setScalar(0.94);

  playerG.position.set(state.px, 0, state.pz);
  playerG.rotation.y = state.rot;
  scene.add(playerG);
}
/* Gender is only known after the create screen, but the campus and the avatar
   are built at boot — so re-make the model and repaint the water-point sign. */
function rebuildPlayer() {
  if (playerG) {
    scene.remove(playerG);
    playerG.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }
  buildPlayer();
}
function syncLook() {
  if (pParts.gender !== state.gender) rebuildPlayer();
  else pParts.shirtM.color.set(SHIRTS[state.shirt]);
}

/* ================= Input ================= */
function uiOpen() { return ui.dialog || ui.card || ui.id || ui.tt || state.phase !== 'play'; }

window.addEventListener('keydown', function (e) {
  if (e.target && e.target.tagName === 'INPUT') return;
  var k = e.key.toLowerCase();
  if (state.phase !== 'play') return;
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) {
    keys[k] = true;
    e.preventDefault();
  }
  if (k === 'shift') setRun(true);
  if (k === ',' || k === '<' || k === '[') keys.camL = true;
  if (k === '.' || k === '>' || k === ']') keys.camR = true;
  if (k === '0') snapCam();
  if (k === 'e' && !uiOpen() && promptTarget) { usePrompt(); e.preventDefault(); }
  if (k === 'tab') { toggleCard(); e.preventDefault(); }
  if (k === 't') { toggleTimetable(); e.preventDefault(); }
  if (k === 'r') { openRecords(); e.preventDefault(); }
  if (k === 'm') { toggleSfx(); e.preventDefault(); }
  if (k === 'escape') { closeDialog(); hide(el('card')); ui.card = false; hide(el('idCard')); ui.id = false; hide(el('timetable')); ui.tt = false; }
});
window.addEventListener('keyup', function (e) {
  var k = e.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) keys[k] = false;
  if (k === 'shift') setRun(false);
  if (k === ',' || k === '<' || k === '[') keys.camL = false;
  if (k === '.' || k === '>' || k === ']') keys.camR = false;
});

/* ---- camera input ----
   Right-drag anywhere, or drag the right 45% of the canvas (the left 55% stays the
   joystick), wheels zoom, and , / . turn for anyone who prefers the keyboard. */
function zoomCam(v) { CAM.dist = clamp(v, CAM.min, CAM.max); }
function spinCam(amount) {
  CAM.hold = CAM_HOLD;
  CAM.yaw += amount;
  if (CAM.yaw > Math.PI) CAM.yaw -= Math.PI * 2;
  if (CAM.yaw < -Math.PI) CAM.yaw += Math.PI * 2;
  if (state.interior) CAM.yaw = clamp(CAM.yaw, -1.75, 1.75);
}
function snapCam() { spinCam(state.rot + Math.PI - CAM.yaw); CAM.hold = 0; }
/* The view trails him instead of watching from fixed north, so he never walks sideways
   out of the frame. It chases the direction he is TRAVELLING (not his eased facing, which
   lags a frame behind and makes the camera wobble on every start), and it only engages on
   forward-ish walking: trailing a held strafe would chase its own heading and pirouette
   him in place. The fwd*fwd scale keeps a diagonal a wide bank rather than a spin. */
function trailCam(dt, target, fwd) {
  if (CAM.hold > 0) { CAM.hold -= dt; return; }
  if (state.interior) return;
  var d = angDiff(target, CAM.yaw);
  if (Math.abs(d) < 0.02) return;
  CAM.yaw += d * Math.min(1, dt * CAM.trail * fwd * fwd);
  if (CAM.yaw > Math.PI) CAM.yaw -= Math.PI * 2;
  if (CAM.yaw < -Math.PI) CAM.yaw += Math.PI * 2;
}
window.addEventListener('wheel', function (e) {
  if (state.phase !== 'play' || uiOpen()) return;
  e.preventDefault();
  zoomCam(CAM.dist + e.deltaY * 0.014);
}, { passive: false });

function setupTouch() {
  var canvas = renderer.domElement;
  var base = el('joyBase'), knob = el('joyKnob'), hint = el('joyHint');
  var actBtn = el('actBtn');
  if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
    document.body.classList.add('touch');
  }
  function showJoy() { base.style.display = 'block'; knob.style.display = 'block'; hint.classList.add('off'); }
  function hideJoy() { base.style.display = 'none'; knob.style.display = 'none'; hint.classList.remove('off'); }
  var camPtr = null;   // a pointer that is turning the camera instead of walking
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  canvas.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch') e.preventDefault();
    if (state.phase !== 'play' || uiOpen()) return;
    var rightHand = e.clientX >= innerWidth * 0.55;
    if (e.button === 2 || e.button === 1) {
      camPtr = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, act: false };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      return;
    }
    if (!rightHand && joy.id === null) {
      joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = 0; joy.y = 0;
      base.style.left = joy.ox + 'px'; base.style.top = joy.oy + 'px';
      knob.style.left = joy.ox + 'px'; knob.style.top = joy.oy + 'px';
      showJoy();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      return;
    }
    if (rightHand) {
      /* dragging the right side turns the view; a clean tap there still acts */
      camPtr = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, act: !!promptTarget };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      return;
    }
    if (promptTarget) usePrompt();
  });
  canvas.addEventListener('pointermove', function (e) {
    if (camPtr && e.pointerId === camPtr.id) {
      var dx = e.clientX - camPtr.x, dy = e.clientY - camPtr.y;
      camPtr.x = e.clientX; camPtr.y = e.clientY;
      camPtr.moved += Math.abs(dx) + Math.abs(dy);
      spinCam(dx * 0.007);   /* drag right = look right, same as the . key */
      zoomCam(CAM.dist + dy * 0.05);
      return;
    }
    if (e.pointerId !== joy.id) return;
    var jdx = e.clientX - joy.ox, jdy = e.clientY - joy.oy;
    var d = Math.hypot(jdx, jdy), max = 55;
    if (d > max) { jdx = jdx / d * max; jdy = jdy / d * max; }
    joy.x = jdx / max; joy.y = jdy / max;
    knob.style.left = (joy.ox + jdx) + 'px';
    knob.style.top = (joy.oy + jdy) + 'px';
  });
  function endJoy(e) {
    if (camPtr && e.pointerId === camPtr.id) {
      var tap = camPtr.act && camPtr.moved < 24;
      camPtr = null;
      if (tap && promptTarget) usePrompt();
      return;
    }
    if (e.pointerId !== joy.id) return;
    joy.id = null; joy.x = 0; joy.y = 0;
    hideJoy();
  }
  canvas.addEventListener('pointerup', endJoy);
  canvas.addEventListener('pointercancel', endJoy);

  function tap(el2, fn) {
    el2.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (state.phase === 'play' && !ui.dialog) fn();
    });
  }
  tap(actBtn, usePrompt);
  tap(el('runBtn'), function () { setRun(!keys.shift); });
  tap(el('cardBtn'), toggleCard);
  tap(el('ttBtn'), toggleTimetable);
  tap(el('recBtn'), openRecords);
}

/* ================= Movement & camera ================= */
var walkPhase = 0, gaitAmt = 0;   // gaitAmt fades the knee and elbow bend out when you stop
var boundaryWarned = false;   // the fence talks once per session, not once per step
var idleT = 0, lastStep = -1;
function movePlayer(dt) {
  var spin = (keys.camR ? 1 : 0) - (keys.camL ? 1 : 0);
  if (spin) spinCam(spin * dt * 1.9);
  var ivx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + joy.x;
  var ivz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0) + joy.y;
  /* input is screen-relative now: W means "away from the camera", not "world north" */
  var cy = Math.cos(CAM.yaw), sy = Math.sin(CAM.yaw);
  var vx = ivx * cy + ivz * sy;
  var vz = -ivx * sy + ivz * cy;
  var len = Math.hypot(vx, vz);
  var moving = len > 0.15;
  var speed = keys.shift ? 17 : 11;
  if (state.energy < 15) speed *= 0.55;
  if (isRaining() && !state.umbrella) speed *= 0.9;   // wading through it is slower
  if (soakCool > 0) soakCool -= dt;
  var turn = 0;
  if (moving) {
    vx /= len; vz /= len;
    state.px += vx * speed * dt;
    state.pz += vz * speed * dt;
    var target = Math.atan2(vx, vz);
    turn = angDiff(target, state.rot);
    state.rot += turn * Math.min(1, dt * 12);
    walkPhase += dt * speed * 1.05;
    /* unit heading · camera forward: 1 = straight off, 0 = pure strafe */
    var fwd = -(vx * sy + vz * cy);
    if (fwd > 0.55) trailCam(dt, target + Math.PI, fwd);
    idleT = 0;
    var step = Math.floor(walkPhase / Math.PI);
    if (step !== lastStep) {
      lastStep = step;
      if (!state.interior) {
        puffDust(state.px - Math.sin(state.rot) * 0.34, state.pz - Math.cos(state.rot) * 0.34);
        if (isRaining() && !state.umbrella) {
          state.rainWalk++;
          if (state.rainWalk >= 30) rec('rainwalk');
          if (soakCool <= 0) { soakCool = 40; toast(pick(FL.soaked), 'warn', 5200); }
        }
      }
    }
  } else {
    walkPhase *= Math.max(0, 1 - dt * 8);
    idleT += dt;
  }
  confine();
  playerG.position.set(state.px, Math.abs(Math.sin(walkPhase)) * 0.13, state.pz);
  playerG.rotation.y = state.rot;

  gaitAmt = moving ? Math.min(1, gaitAmt + dt * 6) : Math.max(0, gaitAmt - dt * 7);
  var swing = Math.sin(walkPhase) * 0.66;
  if (pParts.legs && pParts.legs.length) {
    pParts.legs[0].rotation.x = swing;
    pParts.legs[1].rotation.x = -swing;
    /* a knee only folds one way, and it folds most as that leg passes under the body
       on its way forward — straightest at the ends of the stride */
    pParts.knees[0].rotation.x = 0.05 + Math.max(0, -Math.cos(walkPhase)) * 0.95 * gaitAmt;
    pParts.knees[1].rotation.x = 0.05 + Math.max(0, Math.cos(walkPhase)) * 0.95 * gaitAmt;
  }
  var armA = -swing * 0.75;
  pParts.arms[0].rotation.x = armA;
  pParts.arms[1].rotation.x = -armA;
  /* elbows carry a resting bend and fold a little more on the forward swing */
  pParts.elbows[0].rotation.x = -(0.24 + Math.max(0, -armA) * 0.65 * gaitAmt);
  pParts.elbows[1].rotation.x = -(0.24 + Math.max(0, armA) * 0.65 * gaitAmt);
  /* the shoulders turn against the hips — limbs that only swing still read as a robot */
  pParts.torso.rotation.y = swing * 0.16;
  pParts.hips.rotation.y = -swing * 0.16;
  /* He used to freeze solid the moment you let go of the keys. Breathing, a loose
     arm hang and the head looking round are the difference between a statue and a
     student waiting for someone; the lean only exists while he is actually turning. */
  if (moving) {
    pParts.torso.scale.y = 1; pParts.torso.rotation.z = clamp(-turn * 0.55, -0.2, 0.2);
    pParts.head.rotation.y = 0; pParts.head.rotation.x = 0;
    pParts.arms[0].rotation.z = 0;
    pParts.arms[1].rotation.z = 0;
  } else {
    var br = Math.sin(idleT * 1.7);
    pParts.torso.scale.y = 1 + br * 0.014; pParts.torso.rotation.z *= Math.max(0, 1 - dt * 6);
    pParts.head.rotation.y = Math.sin(idleT * 0.42) * 0.34;
    pParts.head.rotation.x = Math.sin(idleT * 0.31) * 0.05;
    var hang = 0.08 + br * 0.02;
    pParts.arms[0].rotation.z = -hang;
    pParts.arms[1].rotation.z = hang;
    pParts.elbows[0].rotation.x = -(0.22 + br * 0.035);
    pParts.elbows[1].rotation.x = -(0.22 + br * 0.035);
    if (pParts.knees && pParts.knees.length) {
      pParts.knees[0].rotation.x = 0.04;
      pParts.knees[1].rotation.x = 0.04;
    }
  }
}
function angDiff(a, b) {
  var d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
/* Keeping the player inside the fence: the wall colliders push, the clamp is the
   backstop, and the first time you reach the edge the campus says something about it. */
function confine() {
  state.px = clamp(state.px, CAMPUS_EDGE.minX, CAMPUS_EDGE.maxX);
  state.pz = clamp(state.pz, CAMPUS_EDGE.minZ, CAMPUS_EDGE.maxZ);
  collide();
  state.px = clamp(state.px, CAMPUS_EDGE.minX, CAMPUS_EDGE.maxX);
  state.pz = clamp(state.pz, CAMPUS_EDGE.minZ, CAMPUS_EDGE.maxZ);
  if (!boundaryWarned && !state.interior &&
      (state.px <= CAMPUS_EDGE.minX + 0.4 || state.px >= CAMPUS_EDGE.maxX - 0.4 ||
       state.pz <= CAMPUS_EDGE.minZ + 0.4 || state.pz >= CAMPUS_EDGE.maxZ - 0.4)) {
    boundaryWarned = true;
    toast('Perimeter fence. The Main Gate is due east and it signs people in, not out — you have a lecture at 8.', 'warn', 7000);
  }
}
function collide() {
  var R = 0.9;
  for (var i = 0; i < colliders.length; i++) {
    var c = colliders[i];
    var nx = clamp(state.px, c.minX, c.maxX);
    var nz = clamp(state.pz, c.minZ, c.maxZ);
    var dx = state.px - nx, dz = state.pz - nz;
    var d2 = dx * dx + dz * dz;
    if (d2 < R * R) {
      if (d2 > 0.000001) {
        var d = Math.sqrt(d2);
        state.px = nx + dx / d * R;
        state.pz = nz + dz / d * R;
      } else {
        var l = state.px - c.minX, r = c.maxX - state.px, t = state.pz - c.minZ, b = c.maxZ - state.pz;
        var m = Math.min(l, r, t, b);
        if (m === l) state.px = c.minX - R;
        else if (m === r) state.px = c.maxX + R;
        else if (m === t) state.pz = c.minZ - R;
        else state.pz = c.maxZ + R;
      }
    }
  }
}
/* ================= Footstep dust =================
   Ten sprites reused forever, no shadows, one shared texture: enough to mark the
   step on dry ground without moving the draw-call budget. */
var dustPool = [], dustI = 0;
function initDust() {
  var tex = radialTex(64, [[0, 'rgba(228,216,192,0.9)'], [0.55, 'rgba(206,192,164,0.4)'],
    [1, 'rgba(196,182,154,0)']]);
  for (var i = 0; i < 10; i++) {
    var m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, fog: true });
    var s = new THREE.Sprite(m);
    s.visible = false;
    scene.add(s);
    dustPool.push({ s: s, m: m, life: 0 });
  }
}
function puffDust(x, z) {
  var d = dustPool[dustI];
  dustI = (dustI + 1) % dustPool.length;
  d.life = 0.5;
  d.s.position.set(x, 0.22, z);
  d.s.scale.set(0.5, 0.36, 1);
  d.s.visible = true;
  d.m.opacity = 0.42;
}
function updateDust(dt) {
  for (var i = 0; i < dustPool.length; i++) {
    var d = dustPool[i];
    if (d.life <= 0) continue;
    d.life -= dt;
    var k = d.life / 0.5;
    if (k <= 0) { d.life = 0; d.s.visible = false; d.m.opacity = 0; continue; }
    d.m.opacity = k * 0.42;
    var grow = 1 + (1 - k) * 1.5;
    d.s.scale.set(0.5 * grow, 0.36 * grow, 1);
    d.s.position.y += dt * 0.45;
  }
}

function updateCamera(dt) {
  /* rooms are dollhouses with one low wall, so inside we keep the camera on the
     door side and pull it closer instead of letting it orbit behind a full wall */
  var d = state.interior ? Math.min(CAM.dist, CAM.indoor) : CAM.dist;
  var tx = state.px + Math.sin(CAM.yaw) * d;
  var tz = state.pz + Math.cos(CAM.yaw) * d;
  var f = 1 - Math.pow(0.0008, dt);
  camera.position.x += (tx - camera.position.x) * f;
  camera.position.y += (camHeight(d) - camera.position.y) * f;
  camera.position.z += (tz - camera.position.z) * f;
  camera.lookAt(state.px, state.interior ? 2.4 : 3.0, state.pz);
  /* the shadow box only covers ±85 around the light, so the light travels with
     the player — otherwise half of the widened campus renders without shadows */
  dirLight.position.set(state.px + 45, 70, state.pz + 25);
  dirLight.target.position.set(state.px, 0, state.pz);
  /* the dome travels so the horizon stays exactly as far in every direction */
  if (skyGroup) skyGroup.position.copy(camera.position);
}
var DARK_SKY = { bg: 0x0a0f1e, fog: 0x0a0f1e, far: 105, hemi: 0.2, dir: 0.1, dirC: 0x8093c9,
  /* NEPA took the feed and the night sky goes with it — a dead flat dark, no moon */
  sky: { top: 0x04060e, haze: 0x0a0f1e, sun: 0x39435f, alt: 0.13, az: 2.2, cloud: 0.06, moon: true } };
function updateSky(dt) {
  var nightZero = slotIndex() === 3 && state.power === 'zero';
  var s = state.interior ? INTERIOR_SKY : (nightZero ? DARK_SKY : SKIES[slotIndex()]);
  /* the lamps earn their glow when it is actually dark — from dusk onwards — and a
     dead feed puts them out again. They used to light up at 8AM, because this only
     tested the blackout flag and never the hour. */
  var lampOn = !state.interior && slotIndex() >= 2 && state.power !== 'zero';
  skyTarget.bg.set(s.bg);
  skyTarget.fog.set(s.fog);
  skyTarget.far = s.far;
  skyTarget.hemi = s.hemi;
  skyTarget.dir = s.dir;
  skyTarget.dirC.set(s.dirC);
  /* rain washes the whole palette grey and pulls the fog in — without this the
     campus is bright blue with a curtain of transparent lines over it, which is
     how you can tell a weather system from a particle effect */
  if (rainToday() && !state.interior && _rainC) {
    skyTarget.bg.lerp(_rainC, 0.55);
    skyTarget.fog.lerp(_rainC, 0.55);
    skyTarget.dirC.lerp(_rainC2, 0.45);
    skyTarget.hemi *= 0.82;
    skyTarget.dir *= 0.6;
    skyTarget.far *= 0.62;
  }
  var f = Math.min(1, dt * 0.9);
  skyCur.bg.lerp(skyTarget.bg, f);
  skyCur.fog.lerp(skyTarget.fog, f);
  skyCur.dirC.lerp(skyTarget.dirC, f);
  skyCur.hemi += (skyTarget.hemi - skyCur.hemi) * f;
  skyCur.dir += (skyTarget.dir - skyCur.dir) * f;
  skyCur.far += (skyTarget.far - skyCur.far) * f;
  hemiLight.intensity = skyCur.hemi;
  dirLight.intensity = skyCur.dir;
  dirLight.color.copy(skyCur.dirC);
  scene.fog.color.copy(skyCur.fog);
  scene.fog.far = skyCur.far;
  for (var i = 0; i < lampMats.length; i++) lampMats[i].emissiveIntensity = lampOn ? 0.75 : 0.04;
  updateSkyDome(dt);
  setLampPools(lampOn ? 1 : 0, dt);
}

/* ================= Sky, sun, clouds and birds =================
   The background was one flat colour behind the fog, so the campus sat inside a
   painted box and the horizon went nowhere. This hangs a gradient dome, a sun that
   actually crosses the sky, a moon, a slow cloud deck and a bird flock behind
   everything. The dome group rides with the camera so the horizon never approaches
   as you walk, and fog is off it so the ground haze still does the distance work. */
var skyGroup, skyDome, skyTex, skyCv, skyCtx, sunSprite, moonSprite, cloudMat, flock;
var clouds = [], birds = [], SKY_L = null, skyRedraw = 0, flockT = 0;
var _skyC1 = null, _skyC2 = null, _skyWhite = null;

function radialTex(size, stops) {
  var cv = document.createElement('canvas'); cv.width = cv.height = size;
  var ctx = cv.getContext('2d');
  var g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(cv);
}
/* five soft lobes make a puff that reads as cloud instead of as a halo */
function puffTex() {
  var s = 128, cv = document.createElement('canvas'); cv.width = cv.height = s;
  var ctx = cv.getContext('2d');
  [[64, 74, 34], [38, 82, 22], [92, 80, 24], [54, 56, 26], [78, 60, 20]].forEach(function (b) {
    var g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  });
  return new THREE.CanvasTexture(cv);
}
function birdTex() {
  var s = 64, cv = document.createElement('canvas'); cv.width = cv.height = s;
  var ctx = cv.getContext('2d');
  ctx.strokeStyle = 'rgba(24,30,40,0.92)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(6, 26); ctx.quadraticCurveTo(20, 12, 32, 30);
  ctx.quadraticCurveTo(44, 12, 58, 26); ctx.stroke();
  return new THREE.CanvasTexture(cv);
}
function paintSky() {
  /* the dome maps elevation to canvas y as 0.5 - theta/180, and the play camera looks
     about 19 degrees down, so the sky you can actually see is the sliver between 0.5
     (horizon) and 0.44 (top of frame). A top-to-haze ramp spread over the whole dome
     put the pale haze band exactly where you look and hid every colour above the frame.
     Everything above 0.44 is the saturated sky; the colour now does its work inside
     the sliver. */
  var g = skyCtx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#' + SKY_L.top.getHexString());
  g.addColorStop(0.44, '#' + SKY_L.top.getHexString());
  _skyC2.copy(SKY_L.top).lerp(SKY_L.haze, 0.6);
  g.addColorStop(0.485, '#' + _skyC2.getHexString());
  g.addColorStop(0.5, '#' + SKY_L.haze.getHexString());
  /* the lowest band matches the fog so the ground melts into the sky, not against it */
  g.addColorStop(1, '#' + skyCur.fog.getHexString());
  skyCtx.fillStyle = g; skyCtx.fillRect(0, 0, 16, 256);
  skyTex.needsUpdate = true;
}
function buildSky() {
  _skyC1 = new THREE.Color(); _skyC2 = new THREE.Color(); _skyWhite = new THREE.Color(0xffffff);
  SKY_L = { top: new THREE.Color(0x1f7ad1), haze: new THREE.Color(0xcfe9f8),
    sun: new THREE.Color(0xfff6e0), alt: 0.78, az: 0.35, cloud: 0.6, moon: 0 };

  skyCv = document.createElement('canvas'); skyCv.width = 16; skyCv.height = 256;
  skyCtx = skyCv.getContext('2d');
  skyTex = new THREE.CanvasTexture(skyCv);
  skyDome = new THREE.Mesh(new THREE.SphereGeometry(320, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false, fog: false }));
  skyDome.renderOrder = -10;
  skyGroup = new THREE.Group();
  skyGroup.add(skyDome);

  sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: radialTex(128, [[0, 'rgba(255,255,255,1)'], [0.22, 'rgba(255,244,214,0.92)'],
      [0.5, 'rgba(255,214,150,0.35)'], [1, 'rgba(255,190,120,0)']]),
    transparent: true, depthWrite: false, fog: false }));
  /* sized to sit inside the visible sky sliver: 56 units across at 250 was a 13 degree
     disc that only ever hung off the top of the frame */
  sunSprite.scale.set(34, 34, 1);
  moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: radialTex(128, [[0, 'rgba(246,249,255,1)'], [0.3, 'rgba(214,228,255,0.8)'],
      [0.62, 'rgba(160,186,235,0.22)'], [1, 'rgba(120,150,210,0)']]),
    transparent: true, depthWrite: false, fog: false }));
  moonSprite.scale.set(26, 26, 1);
  skyGroup.add(sunSprite); skyGroup.add(moonSprite);

  cloudMat = new THREE.SpriteMaterial({ map: puffTex(), transparent: true, depthWrite: false,
    fog: false, opacity: 0.6, color: 0xffffff });
  for (var i = 0; i < 7; i++) {
    var c = new THREE.Sprite(cloudMat);
    var a = i * 0.9 + Math.random() * 0.5, r = 205 + Math.random() * 60;
    /* low banks, not a ceiling — at 58-100 units up the deck sat entirely above the
       camera's sky band, so the clouds were a feature you never saw */
    c.position.set(Math.cos(a) * r, 15 + Math.random() * 17, Math.sin(a) * r);
    var w = 48 + Math.random() * 36;
    c.scale.set(w, w * 0.42, 1);
    c.userData.drift = 0.55 + Math.random() * 0.5;
    c.userData.r = r; c.userData.a = a;
    skyGroup.add(c); clouds.push(c);
  }
  scene.add(skyGroup);

  /* the flock is world space, not dome space — it has to pass behind buildings */
  var bm = new THREE.SpriteMaterial({ map: birdTex(), transparent: true, depthWrite: false, fog: true });
  flock = new THREE.Group();
  for (var b = 0; b < 4; b++) {
    var s = new THREE.Sprite(bm);
    s.scale.set(3.2, 1.8, 1);
    s.position.set(b * 4.5 - 6, Math.random() * 2.5, (b % 2) * 4 - 2);
    s.userData.flap = Math.random() * 6.28;
    flock.add(s); birds.push(s);
  }
  flock.position.set(0, 26, -20);
  scene.add(flock);
  paintSky();
}
function skyPalette() {
  if (state.interior) return null;
  var s = (slotIndex() === 3 && state.power === 'zero') ? DARK_SKY : SKIES[slotIndex()];
  return s.sky;
}
function updateSkyDome(dt) {
  if (!skyGroup) return;
  var p = skyPalette();
  skyGroup.visible = !!p;
  /* moon is a lerped 0..1 that only ever approaches zero, so an exact !test would
     keep the birds away for the rest of the semester after the first night */
  flock.visible = !!p && SKY_L.moon < 0.08 && !rainToday();
  if (!p) return;
  var f = Math.min(1, dt * 0.9);
  SKY_L.top.lerp(_skyC1.setHex(p.top), f);
  SKY_L.haze.lerp(_skyC1.setHex(p.haze), f);
  SKY_L.sun.lerp(_skyC1.setHex(p.sun), f);
  SKY_L.alt += (p.alt - SKY_L.alt) * f;
  SKY_L.az += (p.az - SKY_L.az) * f;
  SKY_L.cloud += (p.cloud - SKY_L.cloud) * f;
  SKY_L.moon += ((p.moon ? 1 : 0) - SKY_L.moon) * f;
  if (rainToday() && _rainC) {
    /* the dome only shows a 6% sliver of sky, so the rain has to live in that sliver:
       grey both stops, fill the band with cloud, and put the sun away */
    SKY_L.top.lerp(_rainTop, 0.6);
    SKY_L.haze.lerp(_rainC, 0.7);
    SKY_L.cloud += (0.98 - SKY_L.cloud) * 0.6;
  }

  /* the dome is a texture, not a uniform, so it repaints on a throttle instead of
     every frame — a 16x256 gradient is cheap but not free at 60fps */
  skyRedraw -= dt;
  if (skyRedraw <= 0) { skyRedraw = 0.15; paintSky(); }

  var cd = Math.cos(SKY_L.alt), y = Math.sin(SKY_L.alt);
  var sx = Math.sin(SKY_L.az) * cd, sz = Math.cos(SKY_L.az) * cd;
  sunSprite.position.set(sx * 250, y * 250, sz * 250);
  moonSprite.position.set(sx * 250, y * 250, sz * 250);
  sunSprite.material.color.copy(SKY_L.sun);
  sunSprite.material.opacity = 1 - SKY_L.moon;
  if (rainToday()) sunSprite.material.opacity *= 0.12;   // no sun through a cloud base
  moonSprite.material.color.copy(SKY_L.sun);
  moonSprite.material.opacity = SKY_L.moon * 0.96;
  cloudMat.opacity = SKY_L.cloud * 0.9;
  cloudMat.color.copy(SKY_L.top).lerp(_skyWhite, 0.72);
  for (var i = 0; i < clouds.length; i++) {
    var c = clouds[i];
    c.userData.a += dt * 0.006 * c.userData.drift;
    c.position.x = Math.cos(c.userData.a) * c.userData.r;
    c.position.z = Math.sin(c.userData.a) * c.userData.r;
  }
  flockT += dt;
  /* 24 units up at 66 across is 20 degrees of elevation — above the frame. Skim them
     at roof height so the flock actually crosses the campus you are looking at. */
  flock.position.set(Math.cos(flockT * 0.06) * 66, 7.5 + Math.sin(flockT * 0.3) * 2.2, Math.sin(flockT * 0.06) * 66);
  flock.rotation.y = -flockT * 0.06 + Math.PI / 2;
  for (var k = 0; k < birds.length; k++) {
    var bd = birds[k];
    bd.userData.flap += dt * 9;
    bd.scale.y = 0.9 + Math.abs(Math.sin(bd.userData.flap)) * 1.5;
  }
}

/* ================= Campus crowd =================
   The campus felt lonely because you were the only person in it. Students now walk
   the grounds around each building, stand in the taps queue and on the courts, and
   thin out during lectures and at night — and you can stop and gist with any of them.
   One InstancedMesh per body part, so the whole crowd costs eight draw calls. */
var NPC_MAX = 36;
var NPC_SKIN = [0x8d5524, 0x6b4226, 0xa5683c, 0x5d3a1a];
var NPC_SHIRT = [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0xf5f5f5, 0x8e24aa,
  0xff7043, 0x00897b, 0xd81b60, 0x5e35b1, 0xf9a825, 0x0097a7];
var NPC_PANT = [0x263238, 0x37474f, 0x4e342e, 0x1a237e, 0x3e2723, 0x212121];
var NPC_HAIR = [0x1a1a1a, 0x241611, 0x3e2723];
var NPC_SHOE = [0x212121, 0xf5f5f5, 0x4e342e, 0xb71c1c, 0x1a237e];
var NPC_GIRL = ['Chidera', 'Zainab', 'Funke', 'Ngozi', 'Halima', 'Precious', 'Adaeze',
  'Blessing', 'Folake', 'Rachel', 'Mercy', 'Chinelo', 'Ifeoma', 'Anayochi', 'Joy',
  'Osinachi', 'Hauwa', 'Aisha', 'Damilola', 'Uzoma', 'Nneka', 'Sadiqat', 'Bolaré'];
var NPC_BOY = ['Tobi', 'Ikenna', 'Emeka', 'Bello', 'Sodiq', 'Kelechi', 'Daniel', 'Uche',
  'Chisom', 'Tunde', 'Musa', 'Ifeanyi', 'Godswill', 'Olamide', 'Samuel', 'Dennis',
  'Abdul', 'Segun', 'Kelvin', 'Peter', 'Yusuf', 'Victor', 'Ebere', 'Nnamdi'];
var NPC_KINDS = {
  coursemate: {
    role: 'your coursemate',
    hello: [
      'She is reading the same slide you missed on the day NEPA took light off the lecture theatre.',
      'He has the handout. His handwriting is a private language, but it is still a handout.',
      'She was also standing outside CBAS pretending the timetable was wrong.'
    ],
    ask: 'Ask what the lecturer emphasised',
    askNote: 'a little knowledge · 10 min',
    result: 'She marks two topics on your sheet. Two. The rest is your problem.'
  },
  senior: {
    role: 'a 400L student',
    hello: [
      'He has survived four semesters of this campus and wears it like a badge.',
      'She has the carryover you are afraid of, and she is still standing.',
      'He nods at your bag: "First semester. Enjoy the lightness."'
    ],
    ask: 'Ask how the degree really ends',
    askNote: '+6 motivation · 10 min',
    result: '"It ends. Attend chapel, submit TDB, do not fight the lecturers." Somehow it helps.'
  },
  fresher: {
    role: 'a fresher',
    hello: [
      'She has been walking towards the Library for nine minutes and is getting closer to the fence.',
      'He asked you where the chapel is. You both know you do not know where the chapel is.',
      'Her matric card is still in the nylon, and she is too scared to fold it.'
    ],
    ask: 'Show them the way',
    askNote: '+4 fun · +2 motivation · 10 min',
    result: 'You point at the big yellow building. It was the right building. Small win, but a win.'
  },
  hustler: {
    role: 'a campus hustler',
    hello: [
      'He has data, wristwatches, and one very confident story about a drone.',
      '"My brother, everything is possible — ₦5000, and this phone becomes yours today."',
      'She is selling a "mostly used" calculator with a piece of tape on the screen.'
    ],
    ask: 'Hear the full pitch',
    askNote: '+5 fun · 10 min',
    result: 'You decline the smart watch for the third time. She declines to stop believing in you.'
  },
  jock: {
    role: 'a sports person',
    hello: [
      'He is still in his football boots and still talking about the 83rd minute.',
      'She plays three sports and attends none of them on the same day.',
      '"We need one more for volleyball. You look like you can run."'
    ],
    ask: 'Talk about the match',
    askNote: '+6 fun · 10 min',
    result: 'Twenty minutes about a game nobody won. The best twenty minutes of your day.'
  },
  chapelkid: {
    role: 'a chapel regular',
    hello: [
      'She has been at devotion since 6 AM and is not even tired.',
      'He is holding three hymn books for three different people.',
      '"Did you go for devotion this morning? You look like you did not."'
    ],
    ask: 'Ask about the SDN requirement',
    askNote: 'the truth about your attendance · 10 min',
    result: 'SDN is 70% chapel. He says it like it is a friendly fact.'
  },
  librarykid: {
    role: 'a serious student',
    hello: [
      'She has a seat, a lamp, and a stack of past questions taller than her water bottle.',
      'He has not left the Library since orientation week.',
      '"I am on my fourth round of this course. It is still winning."'
    ],
    ask: 'Ask for the past questions',
    askNote: '+7 knowledge · 10 min',
    result: 'She hands over the past questions like a signed treaty.'
  }
};
var CROWD_BANDS = [
  { name: 'night', from: 0, to: 5, dens: 0.12 },
  { name: 'dawn', from: 5, to: 7, dens: 0.45 },
  { name: 'morning', from: 7, to: 8, dens: 0.75 },
  { name: 'lecture', from: 8, to: 12, dens: 0.3 },
  { name: 'break', from: 12, to: 13, dens: 1 },
  { name: 'lecture', from: 13, to: 17, dens: 0.3 },
  { name: 'evening', from: 17, to: 19, dens: 0.8 },
  { name: 'sport', from: 19, to: 21, dens: 0.9 },
  { name: 'late', from: 21, to: 24, dens: 0.4 }
];
var CROWD_ZONES = [
  { at: 'plaza', r: 8.5, w: { morning: 2, lecture: 1, break: 2, evening: 3, sport: 2, late: 2, night: 1, dawn: 1 } },
  { at: 'cafeteria', r: 6, w: { morning: 2, lecture: 1, break: 4, evening: 2, sport: 1, late: 1, night: 0, dawn: 1 } },
  { at: 'chapel', r: 7, w: { dawn: 3, morning: 2, lecture: 1, break: 1, evening: 3, sport: 2, late: 1, night: 0 } },
  { at: 'cbas', r: 7, college: 1, w: { morning: 2, lecture: 3, break: 1, evening: 1, sport: 0.5, late: 0.3, night: 0, dawn: 0.5 } },
  { at: 'chms', r: 7.5, college: 1, w: { morning: 2, lecture: 3, break: 1, evening: 1, sport: 0.5, late: 0.3, night: 0, dawn: 0.5 } },
  { at: 'cahs', r: 7, college: 1, w: { morning: 2, lecture: 3, break: 1, evening: 1, sport: 0.5, late: 0.3, night: 0, dawn: 0.5 } },
  { at: 'library', r: 6, w: { morning: 1, lecture: 2, break: 1, evening: 2, sport: 1, late: 1, night: 0 } },
  { at: 'football', r: 6.5, w: { lecture: 0.5, break: 1, evening: 2, sport: 4, late: 1, night: 0, dawn: 0.5, morning: 0.5 } },
  { at: 'basketball', r: 5.5, w: { break: 1, evening: 2, sport: 3, late: 1, night: 0, dawn: 0.5, lecture: 0.5, morning: 0.5 } },
  { at: 'volleyball', r: 5.5, w: { evening: 1, sport: 2, late: 1, night: 0, dawn: 0.5, lecture: 0.5, break: 1, morning: 0.5 } },
  { at: 'ndh', r: 5, w: { dawn: 2, morning: 1, lecture: 0.5, break: 1, evening: 2, sport: 2, late: 3, night: 2 } },
  { at: 'neh', r: 5, w: { dawn: 2, morning: 1, lecture: 0.5, break: 1, evening: 2, sport: 2, late: 3, night: 2 } },
  { at: 'ndw', r: 4, w: { dawn: 3, morning: 2, lecture: 1, break: 1, evening: 2, sport: 2, late: 2, night: 1 } },
  { at: 'nhw', r: 4, w: { dawn: 3, morning: 2, lecture: 1, break: 1, evening: 2, sport: 2, late: 2, night: 1 } },
  { at: 'board', r: 3.5, w: { dawn: 1, morning: 2, lecture: 1, break: 1, evening: 1, sport: 0.5, late: 0.3, night: 0 } },
  { at: 'maingate', r: 4.5, w: { dawn: 1, morning: 2, lecture: 1, break: 1, evening: 1, sport: 1, late: 1, night: 1 } },
  { at: 'organ', r: 5, w: { lecture: 0.5, evening: 2, sport: 2, late: 1, night: 0, dawn: 0.5, morning: 0.5, break: 1 } },
  { at: 'mast', r: 4, w: { evening: 1, sport: 1, late: 1, night: 0.5, dawn: 0.5, morning: 1, lecture: 1, break: 1 } },
  { at: 'biz', r: 4.5, w: { morning: 1, lecture: 1, break: 2, evening: 2, sport: 1, late: 0.5, night: 0, dawn: 0.5 } }
];
var npcGroup = null, npcParts = [], npcs = [], crowdZones = null, crowdLive = 0;
var _nb = null, _np = null, _nm = null, _nc = null;

/* ================= Gist friends =================
   Talking to somebody once is small talk. Three times and they know you: from then
   on they turn when you approach, wave, and use your name. It is the part of the
   crowd that remembers you, so a nineteen-day semester has someone to come back to. */
var BUDDY_AT = 3, greetCool = 0;
var BUDDY_HELLO = [
  '{N}! You still dey alive?',
  'Ah, {N}. Save one seat for me at the next lecture.',
  '{N} — your lecturer was asking about you. I am joking. I am joking.',
  'You look like somebody that just woke up. {N}, it is 7 AM.',
  '{N}! How far with that assignment? Be honest, I go submit yours.',
  'They say you don complete chapel this week. {N}, I am proud of you.',
  '{N}, my person — NEPA take light for my room three time this week.',
  'Ah {N}! Come, make we buy ice cream before class start.'
];
function isBuddy(n) { return (state.gistCount[n.id] || 0) >= BUDDY_AT; }
function buddyCount() {
  var k = 0;
  for (var id in state.gistCount) if (state.gistCount[id] >= BUDDY_AT) k++;
  return k;
}
function bumpGist(n) {
  var before = state.gistCount[n.id] || 0;
  state.gistCount[n.id] = before + 1;
  rec('firstgist');
  if (before === BUDDY_AT - 1) {
    toast(n.name + ' counts you as their person now. They will wave when they see you on campus.', 'good', 6000);
    if (buddyCount() >= 3) rec('popular');
  } else if (before >= BUDDY_AT) {
    state.fun = clamp(state.fun + 2, 0, 100);
  }
}

/* A factory, not a loop body: the talk/label closures below must each capture
   their own person. Declaring the student with `var` inside the loop made every
   one of them the last student in the array. */
function makeNpc(i, girls, boys, kinds) {
  var girl = Math.random() < 0.5;
  var pool = girl ? girls : boys;
  var n = {
    id: 'p' + i, live: false, girl: girl,
    name: pool.length ? pool.splice(Math.floor(Math.random() * pool.length), 1)[0]
      : (girl ? pick(NPC_GIRL) : pick(NPC_BOY)),
    kind: pick(kinds),
    x: 0, z: 0, tx: 0, tz: 0, rot: Math.random() * 6.2832, bob: 0,
    speed: 2.1 + Math.random() * 1.7, phase: Math.random() * 6.28,
    state: 'rest', wait: Math.random() * 5, zone: null, wave: 0,
    s: girl ? 0.86 + Math.random() * 0.1 : 0.94 + Math.random() * 0.14,
    c: {
      shirt: pick(NPC_SHIRT), skin: pick(NPC_SKIN), pant: pick(NPC_PANT),
      hair: pick(NPC_HAIR), skirt: pick(NPC_SHIRT), shoe: pick(NPC_SHOE)
    }
  };
  n.t = {
    ix: 0, iz: 0, r: 2.2, id: 'person', label: 'Talk',
    labelFn: function () { return 'Talk to ' + n.name; },
    open: function () { talkTo(n); }
  };
  return n;
}

function buildCrowd() {
  npcGroup = new THREE.Group();
  buildTarget.add(npcGroup);
  _nb = new THREE.Object3D(); _np = new THREE.Object3D();
  _nm = new THREE.Matrix4(); _nc = new THREE.Color();
  var g = {
    torso: new THREE.CapsuleGeometry(0.5, 0.85, 8, 12),
    head: new THREE.SphereGeometry(0.44, 12, 8),
    hair: new THREE.SphereGeometry(0.46, 12, 8),
    ponytail: new THREE.CapsuleGeometry(0.12, 0.5, 6, 8),
    arm: new THREE.CapsuleGeometry(0.14, 0.85, 8, 12),
    leg: new THREE.CapsuleGeometry(0.19, 0.85, 8, 12),
    shoe: new THREE.CapsuleGeometry(0.1, 0.2, 8, 12),
    skirt: new THREE.CylinderGeometry(0.52, 0.82, 0.88, 12)
  };
  g.torso.translate(0, 2.35, 0);
  g.head.translate(0, 3.5, 0);
  g.hair.translate(0, 3.58, -0.1);
  g.ponytail.translate(0, 3.0, -0.4);
  g.arm.translate(0, -0.5, 0);
  g.leg.translate(0, -0.65, 0);
  g.shoe.translate(0, -1.37, 0.1);
  g.skirt.translate(0, 1.75, 0);

  var fabric = texMat(0xffffff, 'fabric', 2, 2);
  var skin = texMat(0xffffff, 'skin', 2, 2);
  var hairM = mat(0xffffff);
  var pant = texMat(0xffffff, 'denim', 2, 2);
  var leather = texMat(0xffffff, 'leather', 2, 1.5);

  [
    { geo: g.torso, m: fabric, ox: 0, oy: 0, oz: 0, c: 'shirt' },
    { geo: g.head, m: skin, ox: 0, oy: 0, oz: 0, c: 'skin' },
    { geo: g.hair, m: hairM, ox: 0, oy: 0, oz: 0, c: 'hair' },
    { geo: g.arm, m: fabric, ox: -0.64, oy: 2.9, oz: 0, sw: -0.7, c: 'shirt' },
    { geo: g.arm, m: fabric, ox: 0.64, oy: 2.9, oz: 0, sw: 0.7, c: 'shirt', waveArm: 1 },
    { geo: g.leg, m: pant, ox: -0.3, oy: 1.5, oz: 0, sw: 1, c: 'pant', boys: 1 },
    { geo: g.leg, m: pant, ox: 0.3, oy: 1.5, oz: 0, sw: -1, c: 'pant', boys: 1 },
    { geo: g.shoe, m: leather, ox: -0.3, oy: 1.5, oz: 0, sw: 1, c: 'shoe' },
    { geo: g.shoe, m: leather, ox: 0.3, oy: 1.5, oz: 0, sw: -1, c: 'shoe' },
    { geo: g.head, m: skin, ox: 0, oy: 0, oz: 0, c: 'skin' },  /* placeholder removed below */
    { geo: new THREE.SphereGeometry(0.05, 8, 6), m: mat(0x14100e), ox: -0.12, oy: 3.55, oz: 0.4, c: 'skin', fixed: 0x14100e },
    { geo: new THREE.SphereGeometry(0.05, 8, 6), m: mat(0x14100e), ox: 0.12, oy: 3.55, oz: 0.4, c: 'skin', fixed: 0x14100e },
    { geo: new THREE.SphereGeometry(0.06, 8, 6), m: skin, ox: 0, oy: 3.5, oz: 0.42, c: 'skin' },
    { geo: new THREE.SphereGeometry(0.08, 8, 6), m: skin, ox: -0.42, oy: 3.5, oz: 0, c: 'skin' },
    { geo: new THREE.SphereGeometry(0.08, 8, 6), m: skin, ox: 0.42, oy: 3.5, oz: 0, c: 'skin' },
    { geo: g.skirt, m: fabric, ox: 0, oy: 0, oz: 0, c: 'skirt', girls: 1 },
    { geo: g.ponytail, m: hairM, ox: 0, oy: 0, oz: 0, c: 'hair', girls: 1 }
  ].forEach(function (p) {
    var inst = new THREE.InstancedMesh(p.geo, p.m, NPC_MAX);
    inst.castShadow = true;
    inst.frustumCulled = false;
    var cols = new Float32Array(NPC_MAX * 3);
    for (var ci = 0; ci < cols.length; ci++) cols[ci] = 1;
    inst.instanceColor = new THREE.InstancedBufferAttribute(cols, 3);
    inst.count = 0;
    npcGroup.add(inst);
    p.inst = inst;
    npcParts.push(p);
  });
  var girls = NPC_GIRL.slice(), boys = NPC_BOY.slice();
  var kinds = Object.keys(NPC_KINDS);
  for (var i = 0; i < NPC_MAX; i++) npcs.push(makeNpc(i, girls, boys, kinds));
  crowdZones = CROWD_ZONES.map(function (z) {
    for (var i = 0; i < buildings.length; i++) {
      if (buildings[i].id === z.at) return { id: z.at, x: buildings[i].ix, z: buildings[i].iz, r: z.r, w: z.w, college: z.college };
    }
    return null;
  }).filter(Boolean);
}
function crowdBand() {
  var h = Math.floor(state.clock / 60) % 24;
  for (var i = 0; i < CROWD_BANDS.length; i++) {
    if (h >= CROWD_BANDS[i].from && h < CROWD_BANDS[i].to) return CROWD_BANDS[i];
  }
  return CROWD_BANDS[0];
}
/* rain empties the walkways — one definition, because the test probe reports the
   same number the simulation aims for and a mismatch reads as a bug in the crowd */
function crowdWant() {
  return Math.round(NPC_MAX * crowdBand().dens * (rainToday() ? 0.55 : 1));
}
function blockedAt(x, z, pad) {
  for (var i = 0; i < colliders.length; i++) {
    var c = colliders[i];
    if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) return true;
  }
  return false;
}
function pathClear(x1, z1, x2, z2) {
  for (var i = 1; i < 6; i++) {
    var t = i / 6;
    if (blockedAt(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, 0.85)) return false;
  }
  return true;
}
function zonePoint(z, fromX, fromZ, skip) {
  /* keep a ring of clear ground around each anchor: a student standing exactly on
     a door or water point wins the nearest-target tie-break and makes it unusable */
  var rr = Math.max(z.r, 4);
  for (var i = 0; i < 10; i++) {
    var a = Math.random() * 6.2832, d = 2.6 + Math.sqrt(Math.random()) * (rr - 2.6);
    var x = clamp(z.x + Math.sin(a) * d, CAMPUS_EDGE.minX + 1, CAMPUS_EDGE.maxX - 1);
    var q = clamp(z.z + Math.cos(a) * d, CAMPUS_EDGE.minZ + 1, CAMPUS_EDGE.maxZ - 1);
    if (blockedAt(x, q, 0.9)) continue;
    if (fromX !== undefined && !pathClear(fromX, fromZ, x, q)) continue;
    if (Math.hypot(x - state.px, q - state.pz) < 6.5) continue;
    var jam = false;
    for (var k = 0; k < npcs.length; k++) {
      var o = npcs[k];
      if (o.live && o !== skip && Math.hypot(x - o.x, q - o.z) < 1.6) { jam = true; break; }
    }
    /* and off every doorway on campus, not just this zone's own */
    for (var j = 0; j < crowdZones.length && !jam; j++) {
      var zz = crowdZones[j];
      if (Math.hypot(x - zz.x, q - zz.z) < 2.6) jam = true;
    }
    if (jam) continue;
    return { x: x, z: q, zone: z };
  }
  return null;
}
function pickZone(band) {
  var rest = isRestDay(state.day), tot = 0, list = [];
  for (var i = 0; i < crowdZones.length; i++) {
    var z = crowdZones[i];
    var w = z.w[band.name];
    if (w === undefined) w = 1;
    if (rest) w *= z.college ? 0.2 : (z.id === 'chapel' ? 3 : 1.3);
    if (w <= 0) continue;
    tot += w;
    list.push({ z: z, cut: tot });
  }
  if (!list.length) return crowdZones[0];
  var r = Math.random() * tot;
  for (var j = 0; j < list.length; j++) if (r <= list[j].cut) return list[j].z;
  return list[list.length - 1].z;
}
function crowdActivate(n) {
  var z = pickZone(crowdBand());
  var p = zonePoint(z);
  if (!p) return;
  n.zone = z;
  n.x = p.x; n.z = p.z;
  n.state = 'rest'; n.wait = 1 + Math.random() * 5;
  n.rot = Math.random() * 6.2832;
  n.live = true;
}
function stepNpc(n, dt) {
  if (n.wave > 0) n.wave -= dt;
  if (isBuddy(n) && Math.hypot(n.x - state.px, n.z - state.pz) < 9) {
    /* they notice you coming: turn to face you, put a hand up, and use your name
       — but only one greeting every thirty-odd seconds, or a crowd of friends
       becomes a wall of toast */
    n.rot += angDiff(Math.atan2(state.px - n.x, state.pz - n.z), n.rot) * Math.min(1, dt * 4);
    if (n.state === 'rest' && n.wave <= 0) {
      n.wave = 1.7;
      if (greetCool <= 0 && !oncePerDay('hello:' + n.id)) {
        markDay('hello:' + n.id);
        greetCool = 35;
        toast(pick(BUDDY_HELLO).replace('{N}', n.name), 'good', 5000);
      }
    }
  }
  if (n.state === 'walk') {
    var dx = n.tx - n.x, dz = n.tz - n.z, d = Math.hypot(dx, dz);
    if (d < 0.5) {
      n.state = 'rest';
      n.wait = 2 + Math.random() * 8;
    } else {
      var st = n.speed * dt;
      n.x += dx / d * st; n.z += dz / d * st;
      n.rot += angDiff(Math.atan2(dx, dz), n.rot) * Math.min(1, dt * 7);
      n.phase += dt * n.speed * 3.4;
      n.bob = Math.abs(Math.sin(n.phase)) * 0.11;
    }
  } else {
    n.wait -= dt;
    n.phase *= Math.max(0, 1 - dt * 7);
    n.bob = 0;
    if (n.wait <= 0) {
      /* mill around home, but a quarter of the time head for a livelier place —
         only one you can actually walk to, or the whole crowd stands still */
      var z = n.zone;
      if (Math.random() < 0.25) {
        var cand = pickZone(crowdBand());
        if (cand !== z && Math.hypot(cand.x - n.x, cand.z - n.z) < 46) z = cand;
      }
      var p = zonePoint(z, n.x, n.z, n) || (z !== n.zone ? zonePoint(n.zone, n.x, n.z, n) : null);
      if (p) { n.zone = p.zone; n.tx = p.x; n.tz = p.z; n.state = 'walk'; }
      else n.wait = 1 + Math.random() * 3;
    }
  }
  n.t.ix = n.x; n.t.iz = n.z;
}
function writeCrowd() {
  var k = 0, i, p;
  for (i = 0; i < npcs.length; i++) {
    var n = npcs[i];
    if (!n.live) continue;
    _nb.position.set(n.x, n.bob, n.z);
    _nb.rotation.set(0, n.rot, 0);
    _nb.scale.set(n.s, n.s, n.s);
    _nb.updateMatrix();
    var swing = Math.sin(n.phase) * 0.6;
    for (p = 0; p < npcParts.length; p++) {
      var part = npcParts[p];
      /* all three axes: flattening only X leaves a razor-thin sheet that still
         catches the light and reads as a coloured shard on the boys' hips */
      var hide = (part.girls && !n.girl) || (part.boys && n.girl) ? 0.0001 : 1;
      _np.position.set(part.ox, part.oy, part.oz);
      if (part.waveArm && n.wave > 0) {
        /* arm up and shaking — the geometry hangs from the shoulder, so a positive
           roll on the right arm lifts it out and the sine is the wave itself */
        _np.rotation.set(0, 0, 2.3 + Math.sin(n.phase * 2 + n.wave * 9) * 0.42);
      } else {
        _np.rotation.set(part.sw ? swing * part.sw : 0, 0, 0);
      }
      _np.scale.set(hide, hide, hide);
      _np.updateMatrix();
      _nm.multiplyMatrices(_nb.matrix, _np.matrix);
      part.inst.setMatrixAt(k, _nm);
      _nc.setHex(part.fixed === undefined ? n.c[part.c] : part.fixed);
      part.inst.setColorAt(k, _nc);
    }
    k++;
  }
  for (p = 0; p < npcParts.length; p++) {
    var inst = npcParts[p].inst;
    inst.count = k;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }
  return k;
}
function shoveNpcs() {
  /* they pick destinations that are clear of each other, but paths still cross —
     this is what stops two students standing inside one another */
  for (var i = 0; i < npcs.length; i++) {
    var a = npcs[i];
    if (!a.live) continue;
    for (var j = i + 1; j < npcs.length; j++) {
      var b = npcs[j];
      if (!b.live) continue;
      var dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
      if (d > 0.02 && d < 0.85) {
        var push = (0.85 - d) * 0.5, nx = dx / d, nz = dz / d;
        var ax = a.x - nx * push, az = a.z - nz * push;
        var bx = b.x + nx * push, bz = b.z + nz * push;
        if (!blockedAt(ax, az, 0.35)) { a.x = ax; a.z = az; }
        if (!blockedAt(bx, bz, 0.35)) { b.x = bx; b.z = bz; }
      }
    }
  }
}
function updateCrowd(dt) {
  if (state.phase !== 'play' || state.interior) return;
  if (greetCool > 0) greetCool -= dt;
  var want = crowdWant();
  var live = 0;
  for (var i = 0; i < npcs.length; i++) {
    var n = npcs[i];
    var dist = Math.hypot(n.x - state.px, n.z - state.pz);
    if (i < want) { if (!n.live && dist > 9) crowdActivate(n); }
    else if (n.live && dist > 15) n.live = false;
    if (!n.live) continue;
    stepNpc(n, dt);
    live++;
  }
  shoveNpcs();
  writeCrowd();
  crowdLive = live;
}

function talkTo(n) {
  var K = NPC_KINDS[n.kind] || NPC_KINDS.coursemate;
  var done = oncePerDay('gist:' + n.id);
  var gist = function () {
    markDay('gist:' + n.id);
    bumpGist(n);
    state.fun = clamp(state.fun + (isBuddy(n) ? 8 : 6), 0, 100);
    state.motivation = clamp(state.motivation + 3, 0, 100);
    advanceTime(10);
    toast('You and ' + n.name + ' stand under a tree and solve everybody\'s problems for ten minutes.', 'good');
  };
  var ask = function () {
    markDay('gist:' + n.id);
    bumpGist(n);
    advanceTime(10);
    if (n.kind === 'coursemate') {
      var c = pick(COURSES);
      gainKnowledge(c.id, 5);
      toast(K.result + ' ' + c.id + ' now makes a little more sense.', 'good');
    } else if (n.kind === 'librarykid') {
      var low = COURSES[0];
      for (var i = 1; i < COURSES.length; i++) if (state.knowledge[COURSES[i].id] < state.knowledge[low.id]) low = COURSES[i];
      gainKnowledge(low.id, 7);
      toast(K.result + ' You take the weakest one: ' + low.id + '.', 'good');
    } else if (n.kind === 'chapelkid') {
      var s = chapelStats();
      state.motivation = clamp(state.motivation + 4, 0, 100);
      toast('SDN holds at 70% chapel. You are at ' + s.pct + '% — ' +
        (s.pct >= 70 ? 'you are safe, keep going.' : 'he prays for you, honestly.'), s.pct >= 70 ? 'good' : 'warn');
    } else if (n.kind === 'senior') {
      state.motivation = clamp(state.motivation + 6, 0, 100);
      toast(K.result, 'good');
    } else if (n.kind === 'jock') {
      state.fun = clamp(state.fun + 6, 0, 100);
      toast(K.result, 'good');
    } else if (n.kind === 'fresher') {
      state.fun = clamp(state.fun + 4, 0, 100);
      state.motivation = clamp(state.motivation + 2, 0, 100);
      toast(K.result, 'good');
    } else {
      state.fun = clamp(state.fun + 5, 0, 100);
      toast(K.result, 'good');
    }
  };
  var buddy = isBuddy(n);
  var opts = [
    {
      label: 'Exchange gists',
      note: done ? '· you have already freshened this one today' : '+6 fun · +3 motivation · 10 min',
      disabled: done, fn: gist
    },
    {
      label: K.ask,
      note: done ? '· not today, you have heard enough' : K.askNote,
      disabled: done, fn: ask
    }
  ];
  /* the reward for actually knowing people: a real academic edge, which is exactly how
     campus works — the marks come from the person who wrote the paper last year */
  if (buddy) {
    var tipDone = oncePerDay('tip:' + n.id);
    var nextExam = state.examIndex < EXAM_ORDER.length ? EXAM_ORDER[state.examIndex] : null;
    opts.push({
      label: 'Ask what always comes out in the exam',
      note: nextExam ? courseName(nextExam) + ' · +9 knowledge · 45 min'
                      : 'there are no exams left to ask about',
      disabled: !nextExam || tipDone,
      fn: function () {
        markDay('tip:' + n.id);
        closeDialog();
        gainKnowledge(nextExam, 9);
        state.fun = clamp(state.fun + 3, 0, 100);
        state.motivation = clamp(state.motivation + 3, 0, 100);
        advanceTime(45);
        toast(n.name + ' wrote out the two questions that always come out in ' + nextExam + '. ' +
          pick(FL.buddyStudy), 'good', 6500);
      }
    });
  }
  openDialog(n.name + ' · ' + (buddy ? 'your person' : K.role),
    (buddy ? 'They wave before you reach them. ' : '') + pick(K.hello) + '<br><br>Standing by the ' +
    zoneLabel(n) + (buddy ? ' — you have gisted ' + (state.gistCount[n.id] || 0) + ' times.' : '.'),
    opts, 'Walk away');
}
function zoneLabel(n) {
  if (!n.zone) return 'walkway';
  var b = null;
  for (var i = 0; i < buildings.length; i++) if (buildings[i].id === n.zone.id) b = buildings[i];
  if (!b) return 'walkway';
  return (b.labelFn ? b.labelFn() : b.label).replace(/ —.*$/, '');
}

/* ================= Prompt ================= */
function updatePrompt() {
  var best = null, bestD = 1e9;
  if (!uiOpen()) {
    var list = state.interior ? INTERIORS[state.interior].spots : buildings;
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var d = Math.hypot(state.px - b.ix, state.pz - b.iz);
      if (d < b.r && d < bestD) { bestD = d; best = b; }
    }
    /* people are walk-up targets too — the disc is deliberately small (2.2) so a
       curious crowd never steals the door you are trying to use */
    if (!state.interior) {
      for (var k = 0; k < npcs.length; k++) {
        var n = npcs[k];
        if (!n.live) continue;
        var nd = Math.hypot(state.px - n.x, state.pz - n.z);
        if (nd < n.t.r && nd < bestD) { bestD = nd; best = n.t; }
      }
    }
  }
  promptTarget = best;
  var p = el('prompt');
  if (best) {
    var lbl = best.labelFn ? best.labelFn() : best.label;
    el('promptText').textContent = lbl;
    show(p);
  } else hide(p);
  var ab = el('actBtn');
  if (ab) {
    ab.classList.toggle('ready', !!best);
    el('actLabel').textContent = best ? (best.labelFn ? best.labelFn() : best.label) : 'Act';
  }
}
function usePrompt() {
  if (!promptTarget || uiOpen()) return;
  if (promptTarget.open) promptTarget.open();
  else openBuilding(promptTarget);
}
el('prompt').addEventListener('click', usePrompt);

/* ================= Minimap ================= */
/* Campus and interiors both expose { ix, iz, r, id, label }, so one renderer
   fits the active list and re-fits its bounds whenever the list changes. */
var MINI_W = 196;
var miniCv = null, miniCtx = null, miniBox = null, miniList = null, miniBox2 = null, miniAcc = 9;
var MINI_COLORS = {
  cbas: '#e6ee9c', chms: '#ffcc80', cahs: '#80deea', chapel: '#ffd54f',
  ndh: '#90caf9', neh: '#b39ddb', ndw: '#7986cb', nhw: '#9fa8da',
  cafeteria: '#ffab91', library: '#a5d6a7', board: '#ffe57f',
  mast: '#b0bec5', plaza: '#f48fb1', organ: '#ce93d8', maingate: '#bcaaa4',
  football: '#66bb6a', basketball: '#4db6ac', volleyball: '#4fc3f7',
  tennis: '#aed581', pingpong: '#81c784', biz: '#fff176'
};
var MINI_LABELS = {
  cbas: 'CBAS', chms: 'CHMS', cahs: 'CAHS', chapel: 'Chapel',
  ndh: 'NDH Boys', neh: 'NEH Girls', ndw: 'NDH Water', nhw: 'NEH Water',
  maingate: 'Main Gate',
  biz: 'Biz Centre',
  cafeteria: 'Canteen', library: 'Library', board: 'Info Board'
};
function miniBounds(list) {
  var a = { minX: 1e9, maxX: -1e9, minZ: 1e9, maxZ: -1e9 };
  for (var i = 0; i < list.length; i++) {
    var b = list[i];
    a.minX = Math.min(a.minX, b.ix - b.r); a.maxX = Math.max(a.maxX, b.ix + b.r);
    a.minZ = Math.min(a.minZ, b.iz - b.r); a.maxZ = Math.max(a.maxZ, b.iz + b.r);
  }
  a.minX -= 5; a.maxX += 5; a.minZ -= 5; a.maxZ += 5;
  /* the campus map always shows the fence line, so you can see the edge you have */
  if (list === buildings) {
    a.minX = Math.min(a.minX, CAMPUS.minX); a.maxX = Math.max(a.maxX, CAMPUS.maxX);
    a.minZ = Math.min(a.minZ, CAMPUS.minZ); a.maxZ = Math.max(a.maxZ, CAMPUS.maxZ);
  }
  /* square it off so the map never stretches */
  var w = a.maxX - a.minX, h = a.maxZ - a.minZ, m = Math.max(w, h);
  a.minX -= (m - w) / 2; a.maxX += (m - w) / 2;
  a.minZ -= (m - h) / 2; a.maxZ += (m - h) / 2;
  return a;
}
function drawMinimap() {
  if (!miniCv) {
    miniBox = el('miniWrap'); miniCv = el('minimap');
    if (!miniCv || !miniBox) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    miniCv.width = Math.round(MINI_W * dpr); miniCv.height = Math.round(MINI_W * dpr);
    miniCtx = miniCv.getContext('2d');
    miniCtx.scale(dpr, dpr);
  }
  var list = state.phase === 'play'
    ? (state.interior ? (INTERIORS[state.interior] || {}).spots : buildings) : null;
  if (!list || !list.length) { miniBox.classList.add('hidden'); return; }
  miniBox.classList.remove('hidden');
  if (list !== miniList) { miniList = list; miniBox2 = miniBounds(list); }

  var g = miniCtx, S = MINI_W, bx = miniBox2, sc = S / (bx.maxX - bx.minX);
  var mx = function (x) { return (x - bx.minX) * sc; };
  var mz = function (z) { return (z - bx.minZ) * sc; };

  g.clearRect(0, 0, S, S);
  g.fillStyle = state.interior ? 'rgba(22,38,28,.6)' : 'rgba(24,64,38,.6)';
  g.fillRect(0, 0, S, S);
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.font = 'bold 9px "Segoe UI", Arial'; g.textAlign = 'center';
  g.fillText('N', S / 2, 11);

  if (!state.interior) {
    g.strokeStyle = 'rgba(214,206,190,.6)'; g.lineWidth = 1.6;
    g.strokeRect(mx(CAMPUS.minX), mz(CAMPUS.minZ),
      (CAMPUS.maxX - CAMPUS.minX) * sc, (CAMPUS.maxZ - CAMPUS.minZ) * sc);
  }

  for (var i = 0; i < list.length; i++) {
    var b = list[i], hot = b === promptTarget;
    g.beginPath();
    g.arc(mx(b.ix), mz(b.iz), Math.max(3.4, b.r * sc * 0.6), 0, 6.2832);
    g.fillStyle = MINI_COLORS[b.id] || '#cfd8dc';
    g.globalAlpha = hot ? 1 : 0.88;
    g.fill();
    g.globalAlpha = 1;
    g.lineWidth = hot ? 2 : 1;
    g.strokeStyle = hot ? '#ffffff' : 'rgba(0,0,0,.45)';
    g.stroke();
  }
  if (!state.interior) {
    g.font = 'bold 8px "Segoe UI", Arial';
    for (var j = 0; j < list.length; j++) {
      var t = MINI_LABELS[list[j].id];
      if (!t) continue;
      var lx = mx(list[j].ix), lz = mz(list[j].iz) + Math.max(3.4, list[j].r * sc * 0.6) + 8;
      g.lineWidth = 2.6; g.strokeStyle = 'rgba(6,24,14,.9)';
      g.strokeText(t, lx, lz);
      g.fillStyle = '#cfe8c8';
      g.fillText(t, lx, lz);
    }
  }

  /* player arrow — rot 0 faces +z, which is downward on this map */
  var ax = clamp(mx(state.px), 6, S - 6), az = clamp(mz(state.pz), 6, S - 6);
  g.save();
  g.translate(ax, az);
  g.rotate(-state.rot);
  g.beginPath();
  g.moveTo(0, 7.5); g.lineTo(-5.2, -5); g.lineTo(0, -2.4); g.lineTo(5.2, -5);
  g.closePath();
  g.fillStyle = '#ffffff';
  g.fill();
  g.lineWidth = 1.3; g.strokeStyle = '#0d3b1e';
  g.stroke();
  g.restore();
}

/* ================= Toasts ================= */
function toast(msg, kind, ms) {
  var box = el('toasts');
  var t = document.createElement('div');
  t.className = 'toast' + (kind ? ' ' + kind : '');
  t.textContent = msg;
  /* only rewards and disasters get a sound — the hunger and bladder nagging fires on a
     dice roll while you play, and a blip every few seconds is noise, not feedback */
  if (kind === 'good') sfx('good');
  else if (kind === 'bad') sfx('bad');
  box.appendChild(t);
  while (box.children.length > 4) box.removeChild(box.firstChild);
  setTimeout(function () {
    if (t.parentNode) t.parentNode.removeChild(t);
  }, ms || 4200);
}

/* ================= Dialog ================= */
function openDialog(title, sub, options, cancelLabel) {
  ui.dialog = true;
  el('dialogTitle').textContent = title;
  el('dialogSub').innerHTML = sub;
  var box = el('dialogOptions');
  box.innerHTML = '';
  hide(el('prompt'));
  options.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'opt';
    b.innerHTML = '<span>' + o.label + '</span>' + (o.note ? '<span class="cost">' + o.note + '</span>' : '');
    if (o.disabled) b.disabled = true;
    b.addEventListener('click', function () { sfx('click'); o.fn(); });
    box.appendChild(b);
  });
  var c = document.createElement('button');
  c.className = 'opt';
  c.innerHTML = '<span>' + (cancelLabel || 'Leave') + '</span>';
  c.addEventListener('click', function () { sfx('click'); closeDialog(); });
  box.appendChild(c);
  show(el('dialog'));
}
function closeDialog() {
  ui.dialog = false;
  hide(el('dialog'));
}

/* ================= Game logic ================= */
function learnFactor() {
  var f = 1;
  if (state.energy < 20) f *= 0.5;
  if (state.motivation < 30) f *= 0.5;
  else if (state.motivation >= 70) f *= 1.25;
  if (state.hunger < 15) f *= 0.75;
  return f;
}
function gainKnowledge(id, amt) {
  state.knowledge[id] = clamp(Math.round(state.knowledge[id] + amt * learnFactor()), 0, 100);
  /* one pass over seven courses, only when a course just moved — cheaper than a flag
     that could go stale when a TDB session lifts three of them at once */
  if (state.knowledge[id] >= 60) {
    var all = true;
    for (var i = 0; i < COURSES.length; i++) if (state.knowledge[COURSES[i].id] < 60) { all = false; break; }
    if (all) rec('scholar');
  }
}
function spendEnergy(n) {
  state.energy = clamp(state.energy - n, 0, 100);
  updateHUD(); save();
  if (state.energy <= 0) { collapse(); return true; }
  return false;
}
function collapse() {
  toast('You collapsed! You wake up the next morning feeling… 60%.', 'bad', 6000);
  nextMorning(60);
}
/* ================= Clock ================= */
function slotIndex() {
  var h = state.clock / 60;
  if (h >= 24 && h < 30) return 3;   // the small hours past midnight are still tonight
  h = h % 24;
  return h < 12 ? 0 : h < 17 ? 1 : h < 21 ? 2 : 3;
}
function fmtClock() {
  var t = Math.floor(state.clock) % (24 * 60);
  var h = Math.floor(t / 60), m = t % 60;
  var h12 = h % 12; if (h12 === 0) h12 = 12;
  return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? 'AM' : 'PM');
}
function dayName() { return CHAPEL_DAYS[dayOfWeek(state.day)]; }
function advanceTime(mins) {
  var target = state.clock + mins, t0 = state.clock, guard = 0;
  while (state.clock < target && guard++ < 300) {
    var ps = slotIndex();
    state.clock = Math.min(target, (Math.floor(state.clock / 60) + 1) * 60);
    if (slotIndex() !== ps) { rollUtilities(false); maybeAmbient(); lectureMissCheck(); }
  }
  lectureMissCheck();
  applyDrains(state.clock - t0, false);
  updateHUD(); save();
}
function drainStat(k, amt) { state[k] = clamp(state[k] - amt, 0, 100); }
var DRAIN_RATES = { hunger: 2.0, bladder: 2.5, hygiene: 1.2, fun: 1.5, energy: 0.7, motivation: 0.45 }; // per game hour
function applyDrains(gmin, withToasts) {
  var hrs = gmin / 60;
  drainStat('hunger', DRAIN_RATES.hunger * hrs);
  drainStat('bladder', DRAIN_RATES.bladder * hrs);
  drainStat('hygiene', DRAIN_RATES.hygiene * hrs);
  drainStat('fun', DRAIN_RATES.fun * hrs);
  drainStat('energy', DRAIN_RATES.energy * hrs);
  var mDr = DRAIN_RATES.motivation * hrs;
  if (state.hunger < 25) mDr += hrs;
  if (state.fun < 25) mDr += hrs;
  if (state.hygiene < 25) mDr += 0.6 * hrs;
  if (state.energy < 25) mDr += 0.6 * hrs;
  /* being outside in the rain costs you — an umbrella takes the edge off, indoors
     it costs nothing at all, which is the whole point of owning one */
  if (isRaining()) {
    var wet = state.umbrella ? 0.4 : 1;
    drainStat('hygiene', 2.4 * hrs * wet);
    drainStat('energy', 1.1 * hrs * wet);
    drainStat('fun', 0.9 * hrs * wet);
    if (!state.umbrella) mDr += 0.5 * hrs;
  }
  drainStat('motivation', mDr);
  if (state.bladder <= 0) accident();
  if (withToasts) {
    if (state.bladder < 25 && state.bladder > 0 && Math.random() < gmin * 0.05) toast(pick(FL.bladderUrgent), 'warn');
    if (state.hunger < 25 && Math.random() < gmin * 0.04) toast(pick(FL.hungry), 'warn');
    if (state.hygiene < 25 && Math.random() < gmin * 0.03) toast(pick(FL.hygieneLow), 'warn');
    if (state.fun < 25 && Math.random() < gmin * 0.03) toast(pick(FL.funLow), 'warn');
  }
  if (state.energy <= 0 && state.phase === 'play') collapse();
}
var ambientCool = 6, hudCool = 0, curfewNagged = false;
function tickTime(dt) {
  var gmin = dt * MIN_PER_SEC;
  var ps = slotIndex();
  state.clock += gmin;
  if (slotIndex() !== ps) { rollUtilities(false); maybeAmbient(); }
  if (state.clock >= DAY_END && !curfewNagged) {
    curfewNagged = true;
    toast('Past midnight. Tomorrow will not come until you sleep — your bunk in ' + hostelTag() + ' is waiting.', 'warn', 7000);
  }
  applyDrains(gmin, true);
  if (state.phase !== 'play') return;
  ambientCool -= gmin;
  if (ambientCool <= 0) { maybeAmbient(); ambientCool = 9 + Math.random() * 9; }
  chapelMissCheck();
  lectureMissCheck();
  if (state.day === TOTAL_DAYS && state.clock >= 17 * 60 && state.examIndex < EXAM_ORDER.length) endExams();
  hudCool -= dt;
  if (hudCool <= 0) { updateHUD(); hudCool = 0.15; }
}

/* ---- auto-pause when the window is hidden or not focused ---- */
var pagePaused = false;
function setPause(on) {
  pagePaused = on;
  if (on) releaseKeys();
  /* leaving the tab, the window or the browser is the last moment we know where
     the player is standing — without this, only the last action gets remembered */
  if (on) save();
  var tag = el('pauseTag');
  if (tag) tag.classList.toggle('hidden', !(on && state.phase === 'play'));
}
document.addEventListener('visibilitychange', function () { setPause(document.hidden || !document.hasFocus()); });
window.addEventListener('blur', function () { setPause(true); });
window.addEventListener('focus', function () { setPause(false); });
function rollUtilities(sleepDrain) {
  var wasUp = state.ciscoUp;
  if (Math.random() < 0.4) state.ciscoUp = !state.ciscoUp;
  if (state.ciscoUp !== wasUp) toast(pick(state.ciscoUp ? FL.ciscoUp : FL.ciscoDown), state.ciscoUp ? null : 'warn');

  var prevPower = state.power;
  var slot = slotIndex();
  var downP = slot === 3 ? 0.6 : slot === 2 ? 0.35 : 0.12;
  if (Math.random() < downP) {
    var genP = slot >= 2 ? 0.65 : 0.8;
    state.power = Math.random() < genP ? 'gen' : 'zero';
  } else {
    state.power = 'nepa';
  }
  if (state.power !== prevPower) {
    toast(pick(state.power === 'nepa' ? FL.nepaOn : state.power === 'gen' ? FL.gen : FL.zero),
      state.power === 'zero' ? 'warn' : null);
  }

  if (sleepDrain) {
    state.hunger = clamp(state.hunger - 22, 0, 100);
    state.bladder = clamp(state.bladder - 28, 0, 100);
    state.hygiene = clamp(state.hygiene - 10, 0, 100);
    state.fun = clamp(state.fun - 5, 0, 100);
  }
}
function accident() {
  state.bladder = 70;
  state.hygiene = clamp(state.hygiene - 55, 0, 100);
  state.motivation = clamp(state.motivation - 15, 0, 100);
  state.fun = clamp(state.fun - 15, 0, 100);
  toast(FL.accident, 'bad', 8000);
}
function advanceSlot() { advanceTime(60); }
function nextMorning(energyVal) {
  curfewNagged = false;
  var tired = state.vigilNight === state.day;   // came off the Night Vigil
  state.begNight = 0;
  state.homeTonight = false;
  state.vigilNight = 0;
  state.day++;
  state.clock = DAY_START;
  state.energy = clamp(tired ? Math.min(energyVal, 70) : energyVal, 0, 100);
  rollUtilities(true);
  reportMissedChapel();
  reportMissedLectures();
  onNewDay();
  if (tired) toast('You slept at 1 AM after the vigil. Your eyes are heavy, but your notes are full.', 'warn', 6500);
  updateHUD(); save();
  // Waking past the last exam day ends the semester even if the final result
  // dialog was closed with Leave/Escape instead of Continue — otherwise day 20
  // has no lectures, no exams and no way to ever see your GPA.
  if (state.phase === 'play' && state.day > TOTAL_DAYS) endExams();
}
function onNewDay() {
  checkMissedExams();
  /* the day announces itself before anything else does, so the strike you are about to
     walk into is not a surprise you discover at the lecture room door */
  var ev = dayEvent();
  if (ev.key === 'rain') { toast('Rain — ' + pick(FL.rain), 'warn', 7000); sfx('thunder'); }
  else if (ev.key === 'strike') toast('Lecturers’ strike — ' + pick(FL.strike), 'warn', 7000);
  else if (ev.key === 'market') toast('Price hike — ' + FL.market, 'warn', 6500);
  else if (ev.key === 'data') toast('CISCO behaving — ' + FL.dataGold, 'good', 6500);
  else if (ev.key === 'football') toast('Departmental final — ' + FL.football, null, 6500);
  else if (ev.key === 'cleanup') toast('Environs cleaning — ' + FL.cleanup, null, 6500);
  else if (ev.key === 'quiz') toast('Surprise test — ' + ev.hud, 'warn', 6500);
  if (dayEvent(state.day - 1).key === 'cleanup' && state.visitDay['cleanup'] !== state.day - 1) {
    state.motivation = clamp(state.motivation - 5, 0, 100);
    toast('You were not at the environs cleaning yesterday. The SA read your department out at assembly.', 'bad', 6500);
  }
  if (state.money < 1000) rec('broke');
  if (isRestDay(state.day)) {
    if (state.examIndex < EXAM_ORDER.length) {
      var n = EXAM_DAYS[state.examIndex] - state.day;
      toast('Sunday — chapel and rest. No lectures, no exams' +
        (n > 0 ? '. Your next exam (' + courseName(EXAM_ORDER[state.examIndex]) + ') is in ' + n + ' day' + (n > 1 ? 's' : '') + '.' : '.'),
        null, 7000);
    } else toast('Sunday — chapel and rest. No lectures, no exams.', null, 6000);
  } else if (lectureSeq(state.day) === CLASS_DAYS) {
    toast('Last lecture day before exams. Night Vigil at the Chapel tonight, 11 PM – 1 AM. Revise o.', 'warn', 7000);
  }
  var idx = examIdxForDay(state.day);
  if (idx === 0)
    toast('EXAMS BEGIN TODAY — ' + courseName(EXAM_ORDER[0]) + ' at ' + courseCollege(EXAM_ORDER[0]) + '!', 'warn', 7000);
  else if (idx > 0)
    toast('Today\'s exam: ' + courseName(EXAM_ORDER[idx]) + ' at ' + courseCollege(EXAM_ORDER[idx]) + '!', 'warn', 6000);
  /* knowing people is the thing that makes a campus survivable, so it pays a little
     motivation every morning — capped, because it is a flavour reward, not a stat farm */
  var fr = buddyCount();
  if (fr > 0) {
    state.motivation = clamp(state.motivation + Math.min(6, fr * 1.2), 0, 100);
    if (fr >= 3) toast(fr + ' people on this campus already know your name. That is worth something here.', 'good', 6000);
  }
}
function endExams() {
  while (state.examIndex < EXAM_ORDER.length) {
    state.examResults.push({ id: EXAM_ORDER[state.examIndex], score: 0, missed: true });
    state.examIndex++;
  }
  showResults();
}
function checkMissedExams() {
  var changed = false;
  while (state.examIndex < EXAM_ORDER.length && state.day > EXAM_DAYS[state.examIndex]) {
    state.examResults.push({ id: EXAM_ORDER[state.examIndex], score: 0, missed: true });
    state.examIndex++;
    toast('You MISSED the ' + courseName(EXAM_ORDER[state.examIndex - 1]) + ' exam!', 'bad', 7000);
    changed = true;
  }
  if (state.examIndex >= EXAM_ORDER.length && changed) showResults();
}
function maybeAmbient() {
  if (Math.random() < 0.28) toast(pick(FL.ambient));
}

/* ================= Building actions ================= */
function openBuilding(b) {
  if (ui.dialog) return;
  if (b.open) { b.open(); return; }
  if (b.id === 'cafeteria' || b.id === 'chapel' ||
      b.id === 'cbas' || b.id === 'chms' || b.id === 'cahs' || b.id === 'organ') enterInterior(b.id);
  else if (b.id === 'library') openLibrary();
  else if (b.id === 'mast') openMast();
  else if (b.id === 'plaza') openPlaza();
  else if (b.id === 'football') openSport('football', 'Football Field', 'Mixed pitches, mixed skills, zero hides.', 18, 25, 120);
  else if (b.id === 'basketball') openSport('basketball', 'Basketball Court', 'Two hoops and a thousand NBA dreams.', 10, 15, 45);
  else if (b.id === 'volleyball') openSport('volleyball', 'Volleyball Court', 'Sand, sun, and unnecessary dives.', 10, 15, 45);
  else if (b.id === 'tennis') openSport('tennis', 'Tennis Court', 'For the racket elite. And the racket curious.', 12, 16, 60);
  else if (b.id === 'pingpong') openSport('pingpong', 'Ping Pong Table', 'Small table, big enemies.', 6, 12, 30);
}

/* Only your own block opens for you; the other door is just a door. */
function useHostelDoor(id, tag) {
  if (id === homeHostel()) {
    if (gateClosed()) openGateClosed();
    else enterInterior(id);
    return;
  }
  openDialog(tag + ' Hostel — ' + (tag === 'NEH' ? 'Girls’ hostel' : 'Boys’ hostel'),
    tag === 'NEH'
      ? 'No brother goes past this door — the gate keeper has a torchlight and no patience. This gate also bolts at <b>9:15 PM</b>. Your own block is down the hostel road.'
      : 'You are not walking into the boys’ hostel. The whole hostel road would sing you, and the sing would end with you in the chaplain’s office. Your own block is up the hostel road.', [
    ], 'Back to the road');
}

/* ================= The NEH gate ================= */
/* Sleep is the only way to advance the day, so a girl locked out at 9:15 PM must
   still have a route to tomorrow — sleeping rough is that route. */
function openGateClosed() {
  var begged = state.begNight === state.day, pastMid = state.clock >= DAY_END, broke = state.money < 1500;
  var canBeg = !begged && !pastMid && !broke;
  openDialog(hostelTag() + ' Hostel — GATE CLOSED',
    'The gate across the girls’ doorway was bolted at 9:15 PM sharp. The hostel sister is inside with the key and her own bed, and she does not negotiate twice in one night.', [
    {
      label: 'Beg the hostel sister',
      note: begged ? 'you already begged tonight — she is not opening again'
        : pastMid ? 'after midnight she is asleep — no entry'
        : broke ? 'you don\'t have the ₦1,500 she wants'
        : '-₦1,500 · once per night · she may open the gate',
      disabled: !canBeg,
      fn: function () {
        closeDialog();
        state.money -= 1500;
        state.begNight = state.day;
        state.motivation = clamp(state.motivation - 6, 0, 100);
        advanceTime(20);
        toast('You begged, you gisted, you promised never to do it again. The sister opened the gate and charged you ₦1,500 for the favour.', 'warn', 7000);
        updateHUD(); save();
        enterInterior(homeHostel());
      }
    },
    {
      label: 'Sleep rough on the CHMS veranda', note: 'tomorrow 6 AM · energy 55 · you will smell',
      fn: sleepRough
    }
  ], 'Back');
}
function sleepRough() {
  closeDialog();
  state.hygiene = clamp(state.hygiene - 35, 0, 100);
  state.motivation = clamp(state.motivation - 18, 0, 100);
  state.fun = clamp(state.fun - 12, 0, 100);
  toast('You slept on the CHMS veranda like a folklore student. Mosquitoes ate you, your back is finished, and the night watchman asked you questions you could not answer.', 'bad', 8000);
  nextMorning(55);
}

/* ================= Interiors ================= */
var INTERIOR_SKY = { bg: 0x262019, fog: 0x262019, far: 100, hemi: 0.72, dir: 0.26, dirC: 0xffd9a3 };

function oncePerDay(id) { return state.visitDay[id] === state.day; }
function markDay(id) { state.visitDay[id] = state.day; }

function buildRoomShell(g, def) {
  var w = def.w, d = def.d;
  var f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), texMat(def.floor, def.floorTex || 'tile', Math.max(2, Math.round(w / 3)), Math.max(2, Math.round(d / 3))));
  f.rotation.x = -Math.PI / 2;
  f.position.y = 0.02;
  f.receiveShadow = true;
  g.add(f);
  box(w, 4.2, 0.5, def.wall, 0, 2.1, -d / 2, { tex: ['plaster', Math.max(2, Math.round(w / 3)), 1.6] });
  box(0.5, 3.8, d, def.wall, -w / 2, 1.9, 0, { tex: ['plaster', Math.max(2, Math.round(d / 3)), 1.5] });
  box(0.5, 3.8, d, def.wall, w / 2, 1.9, 0, { tex: ['plaster', Math.max(2, Math.round(d / 3)), 1.5] });
  var seg = (w - 3.6) / 2;
  box(seg, 1.0, 0.4, def.wall, -(1.8 + seg / 2), 0.5, d / 2);
  box(seg, 1.0, 0.4, def.wall, 1.8 + seg / 2, 0.5, d / 2);
  [-w / 4, w / 4].forEach(function (lx) {
    var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8),
             new THREE.MeshStandardMaterial({ color: 0xfff59d, emissive: 0xffee58, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.0 }));
    bulb.position.set(lx, 3.9, -1);
    g.add(bulb);
  });
  addCollider(0, -d / 2, w + 0.5, 0.6);
  addCollider(-w / 2, 0, 0.6, d);
  addCollider(w / 2, 0, 0.6, d);
  addCollider(-(1.8 + seg / 2), d / 2, seg, 0.5);
  addCollider(1.8 + seg / 2, d / 2, seg, 0.5);
  addCollider(0, d / 2 + 0.8, 3.8, 0.6);
}
function exitSpot(def) {
  return { id: 'exit', label: 'Exit → Campus', ix: 0, iz: def.d / 2 - 1.2, r: 3, open: exitInterior };
}

var STANDS = {
  stand1: { title: "Stand 1", sub: 'The legendary jollof.', color: 0xef9a9a, items: [
    { label: 'Jollof rice & chicken', price: 1500, hunger: 55, energy: 5, fun: 5 },
    { label: 'Beans & dodo', price: 1200, hunger: 45, energy: 4 } ] },
  stand2: { title: 'Stand 2', sub: 'Pepper!!', color: 0xffcc80, items: [
    { label: 'Jollof rice & chicken', price: 1500, hunger: 55, energy: 5, fun: 5 },
    { label: 'Beans & dodo', price: 1200, hunger: 45, energy: 4 } ] },
  stand3: { title: 'Stand 3', sub: 'Food!', color: 0xffcc80, items: [
    { label: 'Amala & ewedu', price: 1000, hunger: 50, fun: 3 },
    { label: 'Eba & egusi', price: 1300, hunger: 55, energy: 5 } ] },
  stand4: { title: 'Fruit Stand', sub: 'For the "I am trying" crowd.', color: 0xaed581, items: [
    { label: 'Bananas', price: 500, hunger: 18, energy: 6 },
    { label: 'Sliced pawpaw', price: 600, hunger: 22, energy: 4 },
    { label: 'Oranges (2)', price: 300, hunger: 12, energy: 4 } ] },
  stand5: { title: 'Angle 90', sub: 'Biscuits, snacks, small chops.', color: 0xffab91, items: [
    { label: 'Gala & lacasera', price: 700, hunger: 25, fun: 4 },
    { label: 'Digestive biscuits', price: 500, hunger: 16, energy: 5 },
    { label: 'Chin-chin (nylon)', price: 400, hunger: 12, fun: 5 } ] },
  stand6: { title: 'Shawarma Stand', sub: 'Beef or chicken — do not ask questions.', color: 0xce93d8, items: [
    { label: 'Chicken shawarma', price: 1200, hunger: 40, fun: 8, energy: 4 },
    { label: 'Beef shawarma', price: 1000, hunger: 36, fun: 5 },
    { label: 'Double shawarma & plantain', price: 1800, hunger: 60, fun: 10, energy: 6 } ] },
  stand7: { title: 'Rice Zone', sub: 'Fried rice, no stories.', color: 0x90caf9, items: [
    { label: 'Fried rice & chicken', price: 1600, hunger: 55, energy: 5 } ] },
  icecream: { title: 'Ice Cream Freezer', sub: 'Cold enough to reset your brain.', color: 0xb3e5fc, items: [
    { label: 'Vanilla cup', price: 800, hunger: 12, fun: 15, energy: 3 },
    { label: 'Frozen yoghurt', price: 1000, hunger: 14, fun: 12, energy: 5 } ] }
};

function effectNote(it) {
  var s = '';
  if (it.hunger) s += ' · +' + it.hunger + ' hunger';
  if (it.energy) s += ' · +' + it.energy + ' energy';
  if (it.fun) s += ' · +' + it.fun + ' fun';
  if (it.bladder) s += ' · bladder ' + it.bladder;
  return s;
}
function buyItem(it, price) {
  closeDialog();
  state.money -= price;
  state.hunger = clamp(state.hunger + (it.hunger || 0), 0, 100);
  state.energy = clamp(state.energy + (it.energy || 0), 0, 100);
  state.fun = clamp(state.fun + (it.fun || 0), 0, 100);
  state.bladder = clamp(state.bladder + (it.bladder || 0), 0, 100);
  advanceTime(25);
  sfx('cash');
  if (Math.random() < 0.25) toast(FL.pos);
  toast(it.label + ' — correct!');
}
function standPrice(it) {
  /* the price-hike day is the one day the cafeteria wins an argument with your wallet */
  return hasEvent('market') ? Math.round(it.price * 1.2 / 50) * 50 : it.price;
}
function openStand(id) {
  var st = STANDS[id];
  var hike = hasEvent('market');
  var opts = st.items.map(function (it) {
    var p = standPrice(it);
    var broke = state.money < p;
    return {
      label: it.label,
      note: money(p) + (hike ? ' (was ' + money(it.price) + ')' : '') + effectNote(it) +
        (broke ? ' · POS declined, you don\'t have this' : state.hunger >= 100 ? ' · you are already full' : ''),
      disabled: broke || state.hunger >= 100,
      fn: function () { buyItem(it, p); }
    };
  });
  openDialog(st.title, st.sub + ' POS available.' + (hike ? '<br><b>Today\'s prices are up — the association fee everyone is complaining about.</b>' : ''), opts, 'Back');
}

function useToilet() {
  closeDialog();
  if (state.bladder >= 100) { toast('You are… fine. For now.'); return; }
  state.bladder = 100;
  updateHUD(); save();
  toast('Relief. May we never know suffering.');
}
/* The taps outside are for the whole street; the bathroom cubicle is yours.
   Same clean, more minutes, and nobody commenting on your singing. */
function openBathroom() {
  var def = INTERIORS[state.interior];
  var tag = def && def.tag ? def.tag : hostelTag();
  openDialog('Bathroom & Toilet — ' + tag,
    'One cubicle, one bucket, one tile floor that has seen things. ' +
    'You can bath here without the whole hostel queue watching you.', [
    {
      label: 'Sponge bath',
      note: 'hygiene 100 · +4 motivation · -6 energy · 40 min' +
        (state.hygiene >= 100 ? ' · you are already spotless' : ''),
      disabled: state.hygiene >= 100,
      fn: function () {
        closeDialog();
        state.hygiene = 100;
        state.motivation = clamp(state.motivation + 4, 0, 100);
        if (!spendEnergy(6)) { advanceTime(40); toast(fill(pick(FL.bathRoom), tag)); }
      }
    },
    { label: 'Use the toilet', note: 'bladder 100 · free', fn: useToilet }
  ], 'Back');
}
function doSleep() {
  closeDialog();
  if (state.hygiene < 25) {
    toast(FL.sleepNoBath, 'warn', 6000);
    nextMorning(80);
  } else {
    toast(pick(FL.sleep));
    nextMorning(100);
  }
}
function doRest() {
  closeDialog();
  state.energy = clamp(state.energy + 25, 0, 100);
  advanceSlot();
  toast('You rested. Small nap, small strength.');
}
function doCall() {
  closeDialog();
  if (state.day - state.lastCallDay < 3) {
    toast('You called home ' + (state.day - state.lastCallDay) + ' day' + (state.day - state.lastCallDay === 1 ? '' : 's') + ' ago. Give them breath.', 'warn');
    return;
  }
  state.lastCallDay = state.day;
  earn(5000);
  advanceTime(20);
  sfx('cash');
  toast(pick(FL.call));
}
function openBunk() {
  var def = INTERIORS[state.interior];
  openDialog('Your Bunk — ' + def.tag, 'Room ' + def.room + '. It smells like dust and determination.', [
    { label: 'Sleep till morning', note: 'Full energy', fn: doSleep },
    { label: 'Rest a while', note: '+25 energy · 1 hr', disabled: slotIndex() >= 3 || state.energy >= 100, fn: doRest }
  ], 'Back');
}
/* ================= Chapel events & attendance ================= */
function dayOfWeek(d) { return (d - 1) % 7; } // 0 = Monday
function eventsForDay(d) {
  var dow = dayOfWeek(d), evs = [];
  if (dow < 6) {
    evs.push({ key: 'dev' + d, d: d, start: 6 * 60, end: 7 * 60, name: 'Morning Devotion', fl: 'devotion' });
  } else {
    evs.push({ key: 'svc' + d, d: d, start: 8 * 60, end: 10 * 60, name: 'Sunday Service', fl: 'sundayService' });
    evs.push({ key: 'hf' + d, d: d, start: 18 * 60, end: 19.5 * 60, name: 'House Fellowship', fl: 'houseFellowship' });
  }
  if (dow === 0) evs.push({ key: 'bs' + d, d: d, start: 18 * 60, end: 20 * 60, name: 'Bible Study', fl: 'bibleStudy' });
  if (dow === 2) evs.push({ key: 'mw' + d, d: d, start: 18 * 60, end: 20 * 60, name: 'Manna Water', fl: 'mannaWater' });
  return evs;
}
function activeEvent() {
  var evs = eventsForDay(state.day);
  for (var i = 0; i < evs.length; i++) {
    if (state.clock >= evs[i].start && state.clock < evs[i].end) return evs[i];
  }
  return null;
}
function chapelStats() {
  var req = 0, att = 0;
  for (var d = 1; d <= state.day; d++) {
    var evs = eventsForDay(d);
    if (!evs.length) continue;
    /* One day is one item: any service that day covers it. Morning Devotion alone
       carries a weekday, and Sunday Service or House Fellowship covers a Sunday.
       The day counts once its first service has ended (or the day is over), and a
       later evening service can still cover a day whose devotion was missed. */
    var firstEnd = evs[0].end;
    for (var m = 1; m < evs.length; m++) if (evs[m].end < firstEnd) firstEnd = evs[m].end;
    if (d < state.day || state.clock >= firstEnd) {
      req++;
      for (var k = 0; k < evs.length; k++) if (state.chapelLog[evs[k].key]) { att++; break; }
    }
  }
  return { req: req, att: att, pct: req ? Math.round(att / req * 100) : 100 };
}
var missedToasted = {};
function chapelMissCheck() {
  var evs = eventsForDay(state.day);
  for (var i = 0; i < evs.length; i++) {
    var e = evs[i];
    if (state.clock >= e.end && !state.chapelLog[e.key] && !missedToasted[e.key]) {
      missedToasted[e.key] = true;
      var line = pick(FL.missEvent).replace('{name}', e.name).replace('{pct}', chapelStats().pct);
      toast(line, 'warn', 6500);
    }
  }
}
/* ================= Lecture attendance ================= */
function lectureKey(day, slot) { return 'lec' + day + (slot === 'am' ? 'am' : 'pm'); }
function currentLectureSlot() { return state.clock < 12 * 60 ? 'am' : 'pm'; }
function lectureStats() {
  var req = 0, att = 0;
  for (var d = 1; d <= state.day; d++) {
    if (!lectureSeq(d)) continue;       // rest/exam days carry no lectures
    /* morning + afternoon, unless the day has already ended */
    var slots = ['am', 'pm'];
    for (var s = 0; s < slots.length; s++) {
      var sl = slots[s];
      /* afternoon session only counts once the morning is over */
      var endMin = sl === 'am' ? 12 * 60 : 17 * 60;
      if (d < state.day || state.clock >= endMin) {
        req++;
        if (state.lectureLog[lectureKey(d, sl)]) att++;
      }
    }
  }
  return { req: req, att: att, pct: req ? Math.round(att / req * 100) : 100 };
}
function courseLectureStats(courseId) {
  var req = 0, att = 0;
  for (var d = 1; d <= state.day; d++) {
    if (!lectureSeq(d)) continue;
    var seq = lectureSeq(d);
    var slots = [
      { sl: 'am', end: 12 * 60, course: COURSES[(seq - 1) % COURSES.length] },
      { sl: 'pm', end: 17 * 60, course: COURSES[(seq + 1) % COURSES.length] }
    ];
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].course.id !== courseId) continue;
      var endMin = slots[i].end;
      if (d < state.day || state.clock >= endMin) {
        req++;
        if (state.lectureLog[lectureKey(d, slots[i].sl)]) att++;
      }
    }
  }
  return { req: req, att: att, pct: req ? Math.round(att / req * 100) : 100 };
}
function courseLectureBarred(courseId) { var st = courseLectureStats(courseId); return st.req > 0 && st.pct < 70; }
function lectureMissCheck() {
  if (!lectureSeq(state.day)) return;
  var slots = [{ sl: 'am', end: 12 * 60, courseIdx: 0 }, { sl: 'pm', end: 17 * 60, courseIdx: 1 }];
  for (var i = 0; i < slots.length; i++) {
    var sl = slots[i];
    if (state.clock >= sl.end && !state.lectureLog[lectureKey(state.day, sl.sl)] && !state.missedLectureToasted[lectureKey(state.day, sl.sl)]) {
      state.missedLectureToasted[lectureKey(state.day, sl.sl)] = true;
      /* which course was that slot? */
      var seq = lectureSeq(state.day);
      var c = sl.sl === 'am' ? COURSES[(seq - 1) % COURSES.length] : COURSES[(seq + 1) % COURSES.length];
      state.knowledge[c.id] = clamp((state.knowledge[c.id] || 0) - 2, 0, 100);
      state.motivation = clamp(state.motivation - 4, 0, 100);
      toast('You missed ' + c.name + '. The register noticed. Knowledge slipped.', 'warn', 6500);
    }
  }
}
function reportMissedChapel() {
  var evs = eventsForDay(state.day - 1);
  if (!evs.length) return;
  var missed = [];
  for (var i = 0; i < evs.length; i++) if (!state.chapelLog[evs[i].key]) missed.push(evs[i].name);
  if (missed.length === 1) toast('While you slept, you missed ' + missed[0] + '. Attendance: ' + chapelStats().pct + '%.', 'warn', 6500);
  else if (missed.length > 1) toast('While you slept, you missed ' + missed.join(' & ') + '. Attendance: ' + chapelStats().pct + '%.', 'warn', 7000);
}
function reportMissedLectures() {
  var d = state.day - 1;
  if (d < 1 || !lectureSeq(d)) return;
  var missed = [];
  var slots = ['am', 'pm'];
  var seq = lectureSeq(d);
  var courses = [COURSES[(seq - 1) % COURSES.length], COURSES[(seq + 1) % COURSES.length]];
  for (var i = 0; i < slots.length; i++) {
    if (!state.lectureLog[lectureKey(d, slots[i])]) missed.push(courses[i].id);
  }
  if (missed.length === 1) toast('You slept through ' + missed[0] + '. Lecture attendance: ' + lectureStats().pct + '%.', 'warn', 6000);
  else if (missed.length > 1) toast('You slept through ' + missed.join(' & ') + '. Lecture attendance: ' + lectureStats().pct + '%.', 'warn', 6500);
}
function sdnBarred() { return chapelStats().pct < 70; }
function attendCongregation() {
  var ev = activeEvent();
  if (ev) {
    if (state.chapelLog[ev.key]) { toast('You have attended ' + ev.name + ' today. Extra anointing denied. Attendance still ' + chapelStats().pct + '%.', 'warn'); return; }
    var t0 = state.clock;
    state.chapelLog[ev.key] = true;
    state.motivation = clamp(state.motivation + 15, 0, 100);
    state.energy = clamp(state.energy + 10, 0, 100);
    state.fun = clamp(state.fun + 6, 0, 100);
    gainKnowledge('SDN101', 8);
    var land = ev.start >= 18 * 60 ? Math.min(ev.end, EVENING_RESUME) : ev.end;
    state.clock = Math.max(t0, land);
    applyDrains(state.clock - t0, false);
    var attended = 0;
    for (var ck in state.chapelLog) if (state.chapelLog[ck]) attended++;
    if (attended >= 5) rec('chapel5');
    updateHUD(); save();
    toast(pick(FL[ev.fl]) + ' · Chapel attendance: ' + chapelStats().pct + '%', null, 6500);
    return;
  }
  if (oncePerDay('congregation')) { toast('You have sat through enough sermons for one day.'); return; }
  markDay('congregation');
  state.motivation = clamp(state.motivation + 8, 0, 100);
  gainKnowledge('SDN101', 4);
  advanceTime(30);
  toast('You joined a short ministration. Peace of mind, zero attendance credit.');
}
function openBarred() {
  var st = chapelStats();
  openDialog('SDN 101 — BARRED',
    'Chapel attendance: <b style="color:#ef5350">' + st.pct + '%</b> (you need 70%).<br>' +
    'You have attended <b>' + st.att + '</b> of <b>' + st.req + '</b> chapel days. The chaplaincy register shows no mercy.', [
    { label: 'Beg the chaplain', fn: function () { closeDialog(); toast(FL.barredBeg, 'warn', 6500); } }
  ]);
}
function openLectureBarred(courseId) {
  var st = courseLectureStats(courseId);
  openDialog(courseName(courseId) + ' — BARRED',
    'Lecture attendance for ' + courseName(courseId) + ': <b style="color:#ef5350">' + st.pct + '%</b> (you need 70%).<br>' +
    'You attended <b>' + st.att + '</b> of <b>' + st.req + '</b> sessions. The HOD will not sign your exam card.', [
    { label: 'Plead with the HOD', fn: function () { closeDialog(); toast('The HOD looked at your register, sighed, and said, "Come back when you have been to class."', 'warn', 6500); } }
  ]);
}
function openChaplain() {
  var st = chapelStats();
  openDialog("Chaplain's Office", 'Bookshelves, two chairs, and a man who already knows you skipped devotion.', [
    {
      label: 'Chat with the chaplain', note: '+8 motivation · free',
      disabled: oncePerDay('chat'),
      fn: function () {
        closeDialog(); markDay('chat');
        state.motivation = clamp(state.motivation + 8, 0, 100);
        gainKnowledge('SDN101', 3);
        advanceTime(20);
        toast(pick(FL.chaplainChat), null, 6500);
      }
    },
    {
      label: 'Counselling session', note: '+15 motivation · once a day',
      disabled: oncePerDay('chaplain'),
      fn: function () {
        closeDialog(); markDay('chaplain');
        state.motivation = clamp(state.motivation + 15, 0, 100);
        gainKnowledge('SDN101', 3);
        advanceTime(45);
        toast('The chaplain listened. You left lighter than you came.');
      }
    },
    {
      label: 'Ask about my chapel attendance', note: 'Now: ' + st.pct + '%',
      fn: function () {
        closeDialog();
        if (st.pct >= 70) toast('The chaplain checked the register: ' + st.pct + '%. "You\'re eligible for SDN. Keep it up."', null, 6500);
        else toast('The chaplain checked the register: ' + st.pct + '%. "SDN is looking at you o."', 'warn', 6500);
      }
    }
  ]);
}
function openChaplaincy() {
  var st = chapelStats();
  openDialog('Chaplaincy Unit', 'Notice board, a telephone booth, and a small stand of books and chapel materials.', [
    {
      label: 'Call your parents', note: '+6 motivation · free',
      disabled: oncePerDay('parentsCall'),
      fn: function () {
        closeDialog(); markDay('parentsCall');
        state.motivation = clamp(state.motivation + 6, 0, 100);
        var got = false;
        if (state.day - state.lastCallDay >= 3) { state.money += 3000; state.lastCallDay = state.day; got = true; }
        advanceTime(15);
        toast(pick(FL.parentsCall) + (got ? ' (+₦3,000)' : ''), null, 6000);
      }
    },
    {
      label: 'Buy a textbook', note: '₦2,000 · +15 knowledge',
      disabled: oncePerDay('book') || state.money < 2000,
      fn: pickBook
    },
    {
      label: 'Buy Bible & hymn book', note: '₦1,500 · +8 SDN · +6 motivation',
      disabled: oncePerDay('materials') || state.money < 1500,
      fn: function () {
        closeDialog(); markDay('materials');
        state.money -= 1500;
        state.motivation = clamp(state.motivation + 6, 0, 100);
        gainKnowledge('SDN101', 8);
        updateHUD(); save();
        toast(pick(FL.materials));
      }
    },
    {
      label: 'Check chapel attendance', note: 'Now: ' + st.pct + '%',
      fn: function () {
        closeDialog();
        toast('Attendance: ' + st.pct + '% (' + st.att + '/' + st.req + ' days) — ' +
          (st.pct >= 70 ? 'SDN eligible. Well done.' : 'below 70%, SDN is BARRED.'), st.pct >= 70 ? null : 'warn', 6500);
      }
    }
  ]);
}
function pickBook() {
  var opts = COURSES.map(function (c) {
    return {
      label: c.name,
      note: state.knowledge[c.id] + '/100',
      fn: function () {
        closeDialog();
        markDay('book');
        state.money -= 2000;
        state.knowledge[c.id] = clamp(state.knowledge[c.id] + 15, 0, 100);
        updateHUD(); save();
        toast(pick(FL.bookBuy));
      }
    };
  });
  openDialog('Which textbook?', 'Knowledge direct from the source — no CISCO required.', opts, 'Back');
}
function quietPrayer() {
  if (oncePerDay('altar')) { toast('You already prayed at the altar today. Heaven heard you the first time.', 'warn'); return; }
  markDay('altar');
  state.motivation = clamp(state.motivation + 10, 0, 100);
  gainKnowledge('SDN101', 3);
  advanceTime(20);
  toast('You prayed about your exams. Peace. Actual peace.');
}
function studChapGist() {
  if (oncePerDay('studchap')) { toast('The student chaplain is busy. Come back tomorrow.', 'warn'); return; }
  markDay('studchap');
  state.fun = clamp(state.fun + 10, 0, 100);
  state.motivation = clamp(state.motivation + 3, 0, 100);
  advanceTime(25);
  toast('You gisted with the student chaplain. Spiritual and juicy combo.');
}
function audioRoom() {
  if (oncePerDay('audio')) { toast('Sound check done. The equipment needs rest.', 'warn'); return; }
  markDay('audio');
  state.fun = clamp(state.fun + 10, 0, 100);
  advanceTime(30);
  toast('You ran the sound. The choir sounded heavenly. Somebody handed you small chops.');
}
function firstAid() {
  if (oncePerDay('firstaid')) { toast('The nurse says: "You again? Go and sleep."', 'warn'); return; }
  markDay('firstaid');
  state.energy = clamp(state.energy + 15, 0, 100);
  updateHUD(); save();
  toast('The nurse checked you out. "You people don\'t sleep in this school."');
}
/* ================= Night Vigil =================
   The Chapel runs a vigil from 11 PM to 1 AM on the night of the last lecture day.
   Before this, the hours after midnight were dead time; now they hold one decision:
   stay awake for the vigil, or sleep. The reward is knowledge in every course; the
   cost is that next morning you wake at 70 energy, not 100. No chapel credit — the
   day's register was already signed at devotion. */
function vigilToday() { return state.day === LAST_LECTURE_DAY; }
function vigilOpen() { return vigilToday() && state.clock >= VIGIL_FROM && state.clock < VIGIL_TO; }
function openVigil() {
  var open = vigilOpen(), done = state.vigilNight === state.day;
  var when = done ? 'You already prayed and read till 1 AM. Go and sleep.'
    : open ? 'The hall is full. Somebody is praying for their CGPA by name.'
    : state.day < LAST_LECTURE_DAY ? 'It has not started. Come back on day ' + LAST_LECTURE_DAY + ', from 11 PM.'
    : state.day === LAST_LECTURE_DAY ? 'It starts at 11 PM tonight. Sleep now and you will miss it.'
    : 'The vigil was for the night before exams. It has passed.';
  openDialog('Night Vigil — Chapel',
    'Candles, a keyboard, and students who should be sleeping. The vigil before exams holds <b>11 PM – 1 AM</b> on the night of the last lecture day (day ' + LAST_LECTURE_DAY + ').<br><br>' + when,
    [{ label: 'Join the vigil — pray and read till 1 AM',
       note: '+6 knowledge in every course · +8 motivation · next morning energy 70 · no chapel credit',
       disabled: !open,
       fn: joinVigil }], 'Back');
}
function joinVigil() {
  closeDialog();
  var day0 = state.day, t0 = state.clock;
  state.clock = Math.max(t0, VIGIL_TO);
  applyDrains(state.clock - t0, false);
  if (state.day !== day0) return;
  markDay('vigil');
  state.vigilNight = day0;
  COURSES.forEach(function (c) { gainKnowledge(c.id, 6); });
  state.motivation = clamp(state.motivation + 8, 0, 100);
  state.fun = clamp(state.fun + 4, 0, 100);
  rec('vigil');
  updateHUD(); save();
  toast(pick(FL.vigil), null, 7000);
}
function lectureNow() {
  var seq = lectureSeq(state.day);
  if (!seq) return null;                       // Sunday rest days and exam days have no lectures
  var m = state.clock;
  var morning = m >= 8 * 60 && m < 12 * 60;
  var aft = m >= 13 * 60 && m < 17 * 60;
  if (!morning && !aft) return null;
  var idx = morning ? (seq - 1) % COURSES.length : (seq + 1) % COURSES.length;
  return COURSES[idx];
}
function openLectureRoom(abbr) {
  if (isRestDay(state.day)) {
    toast('It is Sunday. Chapel, rest and revision — no lectures and no exams today.', null, 6000);
    return;
  }
  if (examIdxForDay(state.day) >= 0) {
    if (state.examIndex >= EXAM_ORDER.length) return;
    if (state.clock < 9 * 60 || state.clock >= 16 * 60) {
      toast('Exams hold between 9:00 AM and 4:00 PM. It is ' + fmtClock() + '.', 'warn', 6000);
      return;
    }
    var ex = EXAM_ORDER[state.examIndex];
    if (courseCollege(ex) !== abbr) {
      toast('Your exam (' + courseName(ex) + ') is at ' + courseCollege(ex) + '.', 'warn', 6000);
      return;
    }
    if (ex === 'SDN101' && sdnBarred()) { openBarred(); return; }
    if (courseLectureBarred(ex)) { openLectureBarred(ex); return; }
    openExam();
    return;
  }
  var c = lectureNow();
  if (hasEvent('strike')) {
    /* exams are not cancelled — a strike that ended the semester would be a soft-lock */
    toast(pick(FL.strike) + ' Lectures resume tomorrow; your exams still hold.', 'warn', 6500);
    return;
  }
  if (!c) {
    toast('No lecture at ' + fmtClock() + '. Lectures: 8 AM – 12 PM & 1 PM – 5 PM.', 'warn', 6000);
    return;
  }
  if (courseCollege(c.id) !== abbr) {
    toast('No ' + abbr + ' lecture now — ' + c.name + ' is holding at ' + courseCollege(c.id) + '.', 'warn', 6000);
    return;
  }
  /* the test lands on the first lecture you actually walk into, not on a course picked
     at random — a quiz that only fires when the dice agree with the timetable is a quiz
     nobody ever sees */
  var quizToday = hasEvent('quiz') && !oncePerDay('quiz');
  if (quizToday) markDay('quiz');
  openDialog(abbr + ' — ' + c.name + (quizToday ? ' · SURPRISE TEST' : ''),
    quizToday
      ? 'As the lecture was writing the board, he announced a test for the end of the hour. ' +
        'Your ' + c.id + ' is at ' + state.knowledge[c.id] + '/100' +
        (state.knowledge[c.id] >= 50 ? ' — you can do this.' : ' — that is not enough.')
      : 'The lecturer is already inside. Latecomers, take the back seat.', [
    {
      label: quizToday ? 'Attend & write the test' : 'Attend lecture',
      note: quizToday ? '+10 knowledge · test at stake · −12 energy · 1½ hrs'
                      : '+10 knowledge · −12 energy · 1½ hrs',
      fn: function () {
        closeDialog();
        state.lectureLog[lectureKey(state.day, currentLectureSlot())] = true;
        gainKnowledge(c.id, 10);
        if (quizToday) {
          if (state.knowledge[c.id] >= 50) {
            gainKnowledge(c.id, 9);
            state.motivation = clamp(state.motivation + 6, 0, 100);
            toast(FL.quizOk, 'good', 6000);
          } else {
            gainKnowledge(c.id, -5);
            state.motivation = clamp(state.motivation - 6, 0, 100);
            toast(FL.quizBad, 'bad', 6000);
          }
        }
        if (!spendEnergy(12)) { advanceTime(90); toast(pick(FL.classDone)); }
      }
    }
  ]);
}

function buildCafeInterior(g, def) {
  buildRoomShell(g, def);
  def.spots = [];
  var ids = ['stand1', 'stand2', 'stand3', 'stand4', 'stand5', 'stand6'];
  var xs = [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5];
  ids.forEach(function (id, i) {
    var st = STANDS[id];
    box(4.4, 1.5, 1.5, st.color, xs[i], 0.75, -7.4);
    addCollider(xs[i], -7.4, 4.4, 1.5);
    makeLabel(st.title.toUpperCase(), xs[i], 3.1, -7.4, 1.15);
    def.spots.push({ id: id, label: st.title, ix: xs[i], iz: -5.9, r: 3.2, open: function () { openStand(id); } });
  });
  box(1.5, 1.5, 4.4, STANDS.stand7.color, -13.5, 0.75, 0.5);
  addCollider(-13.5, 0.5, 1.5, 4.4);
  makeLabel(STANDS.stand7.title.toUpperCase(), -13.5, 3.1, 0.5, 1.15);
  def.spots.push({ id: 'stand7', label: STANDS.stand7.title, ix: -12, iz: 0.5, r: 3.2, open: function () { openStand('stand7'); } });
  box(1.6, 1.6, 3.6, 0xe3f2fd, 13.5, 0.8, 0.5);
  box(1.7, 0.3, 3.7, 0x90caf9, 13.5, 1.7, 0.5);
  addCollider(13.5, 0.5, 1.6, 3.6);
  makeLabel('ICE CREAM', 13.5, 3.1, 0.5, 1.15);
  def.spots.push({ id: 'icecream', label: 'Ice Cream Freezer', ix: 12, iz: 0.5, r: 3.2, open: function () { openStand('icecream'); } });
  box(0.3, 3, 2.6, 0x90a4ae, 14.8, 1.5, 5.2);
  makeLabel('RESTROOM', 13.6, 2.9, 5.2, 1.0);
  def.spots.push({ id: 'restroom', label: 'Use the restroom', ix: 13.2, iz: 5.2, r: 3, open: useToilet });
  def.spots.push(exitSpot(def));
}
function buildHostelInterior(g, def) {
  buildRoomShell(g, def);
  def.spots = [];
  box(4.6, 0.3, 2.2, 0x6d4c41, -7.5, 1.2, -4);
  box(4.6, 0.3, 2.2, 0x6d4c41, -7.5, 2.4, -4);
  [[-9.6, -5], [-5.4, -5], [-9.6, -3], [-5.4, -3]].forEach(function (p) {
    box(0.25, 2.6, 0.25, 0x4e342e, p[0], 1.3, p[1]);
  });
  box(4.6, 0.8, 0.3, def.tag === 'NEH' ? 0xad1457 : 0x5e35b1, -7.5, 1.6, -2.9);
  addCollider(-7.5, -4, 4.8, 2.4);
  makeLabel('YOUR BUNK · ' + def.tag + ' ROOM ' + def.room, -7.5, 3.6, -4, 1.1);
  makeLabel(def.tag === 'NEH' ? 'NEH · GIRLS’ HOSTEL' : 'NDH · BOYS’ HOSTEL', 0, 3.9, -def.d / 2 + 1.2, 1.3);
  if (def.tag === 'NEH') {
    box(0.3, 3, 2.4, 0x90a4ae, -10.6, 1.5, 4.6);
    makeLabel('HOSTEL SISTER’S OFFICE', -9.4, 3.2, 4.6, 1.0);
  }
  box(2.2, 2.6, 1, 0x455a64, 0.5, 1.3, -5.6);
  makeLabel('CALL HOME', 0.5, 3.2, -5.2, 1.0);
  box(0.3, 3, 2.4, 0x90a4ae, 10.7, 1.5, -4);
  makeLabel('BATHROOM · TOILET', 9.4, 3, -4, 1.0);
  def.spots.push({
    id: 'bunk', label: 'Your Bunk', ix: -7.5, iz: -2.4, r: 3.4, open: openBunk,
    labelFn: function () { return def.tag + ' · Your Bunk'; }
  });
  def.spots.push({ id: 'call', label: 'Call home', ix: 0.5, iz: -4.2, r: 3.2, open: doCall });
  def.spots.push({ id: 'toilet', label: 'Bathroom · Toilet · Bath', ix: 9.4, iz: -4, r: 3.2, open: openBathroom });
  def.spots.push(exitSpot(def));
}
function buildChapelInterior(g, def) {
  buildRoomShell(g, def);
  def.spots = [];
  box(7, 0.5, 3.2, 0xd7ccc8, 0, 0.25, -7.8);
  box(0.3, 2.6, 0.3, 0xffd54f, 0, 2.4, -9.2);
  box(1.4, 0.3, 0.3, 0xffd54f, 0, 2.9, -9.2);
  box(2.4, 1.2, 1, 0x8d6e63, 0, 0.6, -8.6);
  addCollider(0, -7.8, 7, 3.2);
  makeLabel('THE ALTAR', 0, 3.6, -8.8, 1.1);
  [0.5, 3.5].forEach(function (z) {
    box(13, 0.85, 1.2, 0x795548, 0, 0.42, z);
    addCollider(0, z, 13, 1.2);
  });
  box(3.4, 1.1, 1.4, 0x6d4c41, -9.8, 0.55, -7.6);
  box(0.3, 2.8, 3, 0x8d6e63, -11.4, 1.4, -6);
  addCollider(-11.4, -6, 0.5, 3);
  makeLabel("CHAPLAIN'S OFFICE", -9.8, 3.2, -7.6, 1.1);
  box(3.4, 1.1, 1.4, 0x6d4c41, 9.8, 0.55, -7.6);
  makeLabel("STUDENT CHAPLAIN'S OFFICE", 9.8, 3.2, -7.6, 1.3);
  box(1.2, 1.8, 1.2, 0x263238, 11, 0.9, 2);
  box(1.2, 1.2, 1.2, 0x37474f, 11, 2.4, 2);
  addCollider(11, 2, 1.3, 1.3);
  makeLabel('AUDIO ROOM', 10.6, 3.6, 2, 1.0);
  box(0.3, 1.8, 3.6, 0x4e342e, -11.6, 1.6, 2);
  makeLabel('CHAPLAINCY UNIT', -10.6, 3.2, 2, 1.1);
  def.spots.push(
    { id: 'congregation', ix: 0, iz: 6.6, r: 4.5,
      labelFn: function () { var ev = activeEvent(); return ev ? 'Attend ' + ev.name : 'Join the congregation'; },
      open: attendCongregation },
    { id: 'altar', label: 'The Altar', ix: 0, iz: -5.2, r: 3.2, open: quietPrayer },
    { id: 'chaplain', label: "Chaplain's Office", ix: -9.8, iz: -5.8, r: 3.2, open: openChaplain },
    { id: 'studchap', label: "Student Chaplain's Office", ix: 9.8, iz: -5.8, r: 3.2, open: studChapGist },
    { id: 'audio', label: 'Audio Room', ix: 9.6, iz: 2, r: 3.2, open: audioRoom },
    { id: 'unit', label: 'Chaplaincy Unit', ix: -10.2, iz: 2, r: 3.2, open: openChaplaincy },
    { id: 'vigil', ix: 7.4, iz: 6.5, r: 2.8, open: openVigil,
      labelFn: function () { return 'Night Vigil' + (vigilOpen() ? ' · ON' : ''); } }
  );
  def.spots.push(exitSpot(def));
}
function collegeRoomBuild(abbr) {
  return function (g, def) {
    buildRoomShell(g, def);
    def.spots = [];
    box(7, 2.4, 0.18, 0xffffff, 0, 2.3, -def.d / 2 + 0.4);
    box(7.3, 0.25, 0.3, 0x546e7a, 0, 1.05, -def.d / 2 + 0.4);
    [-2.5, 0.8, 4.1].forEach(function (z) {
      box(12, 0.8, 1.1, 0x8d6e63, 0, 0.4, z);
      addCollider(0, z, 12, 1.1);
    });
    makeLabel(abbr + ' LECTURE ROOM', 0, 3.6, -def.d / 2 + 1.4, 1.25);
    def.spots.push({ id: 'lect', label: 'Lecture Room', ix: 0, iz: -def.d / 2 + 3.6, r: 4, open: function () { openLectureRoom(abbr); } });
    if (abbr === 'CAHS') {
      box(2.6, 0.8, 1.4, 0xffffff, 8.5, 0.4, -5.5);
      box(0.3, 1.1, 0.06, 0xe53935, 8.5, 1.9, -6.85);
      box(0.9, 0.3, 0.06, 0xe53935, 8.5, 1.9, -6.85);
      addCollider(8.5, -5.5, 2.6, 1.4);
      makeLabel('FIRST AID', 8.5, 3, -5.5, 1.0);
      def.spots.push({ id: 'firstaid', label: 'First-aid Room', ix: 8.5, iz: -3.9, r: 3.2, open: firstAid });
    }
    def.spots.push(exitSpot(def));
  };
}

var INTERIORS = {
  cafeteria: { w: 30, d: 18, wall: 0xffcc80, floor: 0x8d6e63, floorTex: 'wood', out: { x: 0, z: -32, rot: 0 }, build: buildCafeInterior },
  ndh: { tag: 'NDH', room: 23, w: 22, d: 14, wall: 0xf5e6c8, floor: 0x8d6e63, floorTex: 'wood', out: HOSTEL_DOOR.ndh, build: buildHostelInterior },
  neh: { tag: 'NEH', room: 41, w: 22, d: 14, wall: 0xf3e5f5, floor: 0x8d6e63, floorTex: 'wood', out: HOSTEL_DOOR.neh, build: buildHostelInterior },
  chapel: { w: 24, d: 20, wall: 0xfafafa, floor: 0xa1887f, floorTex: 'tile', out: { x: 29, z: -33, rot: -Math.PI / 2 }, build: buildChapelInterior },
  organ: { w: 22, d: 14, wall: 0xe8eaf6, floor: 0x6d4c41, floorTex: 'wood', out: { x: 52, z: -38, rot: Math.PI / 2 }, build: buildOrganInterior },
  cbas: { w: 24, d: 16, wall: 0xf0f4c3, floor: 0x90a4ae, floorTex: 'tile', out: { x: -27, z: 37.5, rot: 0 }, build: collegeRoomBuild('CBAS') },
  chms: { w: 24, d: 16, wall: 0xffe0b2, floor: 0x90a4ae, floorTex: 'tile', out: { x: 0, z: 38.5, rot: 0 }, build: collegeRoomBuild('CHMS') },
  cahs: { w: 24, d: 16, wall: 0xb2ebf2, floor: 0x90a4ae, floorTex: 'tile', out: { x: 27, z: 37.5, rot: 0 }, build: collegeRoomBuild('CAHS') }
};

function enterInterior(id) {
  closeDialog();
  hide(el('idCard')); ui.id = false;
  var def = INTERIORS[id];
  if (!def.built) {
    def.group = new THREE.Group();
    interiorRoot.add(def.group);
    def.colliders = [];
    var ob = buildTarget, oc = colliders;
    buildTarget = def.group;
    colliders = def.colliders;
    def.build(def.group, def);
    buildTarget = ob;
    colliders = oc;
    def.built = true;
  }
  state.interior = id;
  /* once you are inside your own hostel for the night, the NEH gate lets you back in */
  if (id === homeHostel()) state.homeTonight = true;
  interiorRoot.children.forEach(function (ch) { ch.visible = false; });
  def.group.visible = true;
  campusRoot.visible = false;
  interiorRoot.visible = true;
  colliders = def.colliders;
  state.px = 0;
  state.pz = def.d / 2 - 2;
  state.rot = Math.PI;
  updateHUD(); save();
}
function exitInterior() {
  if (!state.interior) return;
  var def = INTERIORS[state.interior];
  state.interior = null;
  interiorRoot.visible = false;
  campusRoot.visible = true;
  colliders = campusColliders;
  state.px = def.out.x;
  state.pz = def.out.z;
  state.rot = def.out.rot;
  updateHUD(); save();
}
function restoreCampusView() {
  state.interior = null;
  interiorRoot.visible = false;
  campusRoot.visible = true;
  colliders = campusColliders;
}

function openLibrary() {
  var isNight = slotIndex() === 3;
  var gold = hasEvent('data');           // the day CISCO behaves
  var fri = Math.min(6, buddyCount());
  var opts = [
    {
      label: 'Study one course', note: '+8 · -18 energy',
      fn: function () { pickCourse(false); }
    },
    {
      label: 'Hunt past questions online',
      note: gold ? 'CISCO is actually fast today · +9 all'
                 : state.ciscoUp ? 'CISCO is UP · +6 all' : 'CISCO is DOWN…',
      fn: function () {
        closeDialog();
        if (state.ciscoUp || gold) {
          var amt = gold ? 9 : 6;
          COURSES.forEach(function (c) { gainKnowledge(c.id, amt); });
          if (!spendEnergy(10)) {
            advanceTime(60);
            toast(gold ? FL.dataGold + ' You downloaded everything, including things you did not need.'
                       : pick(FL.pqOk));
          }
        } else {
          if (!spendEnergy(5)) { advanceTime(60); toast(pick(FL.pqFail), 'warn', 6000); }
        }
      }
    },
    {
      label: 'Group study',
      note: fri >= 2 ? '+' + (4 + Math.round(fri * 0.8)) + ' all · +' + (3 + fri) + ' fun · -14 energy'
                     : '+4 all · +3 fun · -14 energy · bring more friends',
      fn: function () {
        closeDialog();
        var amt = fri >= 2 ? 4 + Math.round(fri * 0.8) : 4;
        COURSES.forEach(function (c) { gainKnowledge(c.id, amt); });
        state.fun = clamp(state.fun + 3 + fri, 0, 100);
        if (!spendEnergy(14)) {
          advanceTime(120);
          toast(fri >= 2 ? 'Your people showed up — ' + fri + ' of them. ' + pick(FL.buddyStudy)
                         : 'Group study: everybody explained what they didn\'t understand. Somehow it helped.');
        }
      }
    },
    {
      label: 'Read with your best friend',
      note: fri >= 1 ? 'weakest course +14 · +6 fun · -12 energy · 1 hr'
                     : 'nobody on this campus is your person yet — go and gist',
      disabled: fri < 1,
      fn: function () {
        closeDialog();
        var low = COURSES[0];
        for (var i = 1; i < COURSES.length; i++) if (state.knowledge[COURSES[i].id] < state.knowledge[low.id]) low = COURSES[i];
        gainKnowledge(low.id, 14);
        state.fun = clamp(state.fun + 6, 0, 100);
        state.motivation = clamp(state.motivation + 4, 0, 100);
        if (!spendEnergy(12)) { advanceTime(60); toast(low.id + ': ' + pick(FL.buddyStudy)); }
      }
    }
  ];
  if (isNight) {
    opts.push({
      label: 'TDB — read Till Day Break', note: '+14 · -45 energy',
      fn: function () { pickCourse(true); }
    });
  }
  openDialog('Library', 'Silence, AC, and one guy snoring in the corner.', opts);
}
function pickCourse(tdb) {
  var opts = COURSES.map(function (c) {
    return {
      label: c.name,
      note: state.knowledge[c.id] + '/100',
      fn: function () {
        closeDialog();
        if (tdb) {
          var amt = state.power === 'zero' ? 7 : 14;
          gainKnowledge(c.id, amt);
          state.motivation = clamp(state.motivation - 10, 0, 100);
          if (state.motivation < 30 && Math.random() < 0.5) toast('You read the same line four times. Motivation is missing.', 'warn', 6000);
          if (!spendEnergy(45)) {
            rec('nightowl');
            toast(state.power === 'zero' ? FL.tdbTorch
              : state.power === 'gen' ? FL.tdbGen
                : 'You read till day break. Your eyes are red but your notes are sweet.');
            nextMorning(state.energy);
          }
        } else {
          gainKnowledge(c.id, 8);
          if (!spendEnergy(18)) { advanceTime(120); toast('You studied ' + c.name + '. Knowledge entering.'); }
        }
      }
    };
  });
  openDialog('Study which course?', 'Choose your weapon.', opts, 'Back');
}

/* One tap stand per hostel block. Anyone can fetch at either, but the queue you
   join is the block's own, and the hostel sister remembers faces. */
function openWater(tag) {
  var girls = tag === 'NEH';
  var foreign = tag !== hostelTag();
  openDialog(tag + ' Hostel — Water Point',
    (girls ? 'The girls’ taps, right outside NEH.' : 'The boys’ taps, right outside NDH.') +
    ' The taps are outside, so everybody fetches water here. Bring your bucket and your patience.' +
    (foreign ? '<br><br>You are fetching at the other block’s queue. People will talk.' : ''), [
    {
      label: 'Fetch water & bucket-bath',
      note: 'hygiene 100 · -5 energy · one slot' + (state.hygiene >= 100 ? ' · you are already spotless' : ''),
      disabled: state.hygiene >= 100,
      fn: function () {
        closeDialog();
        state.hygiene = 100;
        if (!spendEnergy(5)) { advanceTime(45); toast(fill(pick(FL.bath), tag)); }
      }
    },
    {
      label: 'Gist with the ' + tag + ' queue',
      note: '+20 fun · +5 motivation · free' + (state.gistDay === state.day ? ' · you have done today\'s gist' : ''),
      disabled: state.gistDay === state.day,
      fn: function () {
        closeDialog();
        state.gistDay = state.day;
        state.fun = clamp(state.fun + 20, 0, 100);
        state.motivation = clamp(state.motivation + 5, 0, 100);
        advanceTime(30);
        toast(fill(pick(FL.waterQueue), tag));
      }
    }
  ]);
}

/* The campus has one door and it does not open for students with lectures at 8. */
function openMainGate() {
  var sub = 'Concrete pillars, a boom barrier that has never lifted for a student, and a security man with a ' +
    'register book and a strong opinion about your hair. Beyond it: the Lagos–Ibadan Expressway.<br><br>' +
    'Transport to Ibadan is ₦2,500 you do not have, and your own gate is the one you came through.';
  openDialog('Main Gate', sub, [
    {
      label: 'Sign the visitors’ register', note: '+5 fun · −3 energy · 20 min',
      fn: function () {
        closeDialog();
        state.fun = clamp(state.fun + 5, 0, 100);
        state.energy = clamp(state.energy - 3, 0, 100);
        advanceTime(20);
        toast('You wrote your name in the book, in full, with your department. The security man read it and said, "MTU students. All of you want to travel on Monday morning."');
      }
    }
  ], 'Back inside the fence');
}

function openBoard() {
  openDialog('Campus Information Board',
    '<b>MOUNTAIN TOP UNIVERSITY</b><br>Km 12, Lagos–Ibadan Expressway · Prayer City, Ogun State<br>' +
    'The Prayer City is next door. That is not a metaphor.<br><br>' +
    '<b>THE CAMPUS, AS THIS MAP HAS IT</b><br>' +
    '· <b>NDH</b> hostel &amp; taps — west, first block on the hostel road<br>' +
    '· <b>NEH</b> hostel &amp; taps — west, further down the same road. Girls’ gate bolts <b>9:15 PM</b><br>' +
    '· <b>Cafeteria</b> — up the road from the plaza, change no dey<br>' +
    '· <b>Library</b> — east of the plaza · <b>Chapel</b> — north-east<br>' +
    '· <b>CBAS / CHMS / CAHS</b> — the lecture row south of the plaza<br>' +
    '· <b>Sports arena</b> — beyond the colleges · <b>Organ House</b> — past the chapel<br>' +
    '· <b>Main Gate</b> — due east, past the Library. Register book, boom barrier, no shortcut to the expressway', [
    {
      label: 'Open my timetable', note: 'today’s devotion, lectures and chapel',
      fn: function () { closeDialog(); toggleTimetable(); }
    },
    {
      label: 'Memorise the map', note: '+4 motivation · 10 min',
      fn: function () {
        closeDialog();
        state.motivation = clamp(state.motivation + 4, 0, 100);
        advanceTime(10);
        toast('You stood in front of the board like a true fresher and finally learned where the hostel road turns.');
      }
    }
  ], 'Close the board');
}

function openMast() {
  openDialog('CISCO Mast', 'The source of all our suffering. Maybe… it just needs a restart?', [
    {
      label: 'Restart the network', note: state.ciscoUp ? 'CISCO is already up' : '30% chance it works',
      disabled: state.ciscoUp,
      fn: function () {
        closeDialog();
        if (spendEnergy(5)) return;
        advanceTime(30);
        if (Math.random() < 0.3) {
          state.ciscoUp = true;
          toast('You restarted CISCO and IT CAME BACK. You are now a campus legend.', null, 6500);
        } else {
          toast('You restarted it. Nothing happened. CISCO is a spirit.', 'warn', 6000);
        }
        updateHUD(); save();
      }
    }
  ], 'Leave it');
}

function openPlaza() {
  var opts = [
    {
      label: 'Gist with friends', note: '+25 fun · +5 motivation · 1½ hrs',
      fn: function () {
        closeDialog();
        state.fun = clamp(state.fun + 25, 0, 100);
        state.motivation = clamp(state.motivation + 5, 0, 100);
        advanceTime(90);
        toast(pick(FL.plazaGist));
      }
    },
    {
      label: 'Sit & clear your head', note: '+10 motivation · free',
      disabled: state.plazaDay === state.day,
      fn: function () {
        closeDialog();
        state.plazaDay = state.day;
        state.motivation = clamp(state.motivation + 10, 0, 100);
        updateHUD(); save();
        toast('You sat on a bench and watched the world move. Your head is clearer.');
      }
    }
  ];
  if (hasEvent('cleanup')) {
    var done = oncePerDay('cleanup');
    opts.push({
      label: 'Join the environs cleaning', note: done ? 'you have already carried a broom today'
        : '−18 energy · +6 motivation · the SA will remember you · 1 hr',
      disabled: done || state.energy < 20,
      fn: function () {
        closeDialog();
        markDay('cleanup');
        state.energy = clamp(state.energy - 18, 0, 100);
        state.hygiene = clamp(state.hygiene - 10, 0, 100);
        state.motivation = clamp(state.motivation + 6, 0, 100);
        advanceTime(60);
        sfx('good');
        toast('You swept, you carried a bucket, you even sang one work song. Nobody will read your department at assembly.', null, 6500);
      }
    });
  }
  openDialog('The Plaza', 'Benches, suya smoke, and every campus gist starts here.' +
    (hasEvent('cleanup') ? '<br><br>Students in slippers are walking around with brooms. This is environs cleaning day.' : ''), opts);
}

/* ================= v0.22 — sound, records, day events, weather, hustles =================
   Until now the loop was one-directional: money only left, every morning was the same
   morning, and the weather never happened. This batch gives the campus a way to pay you,
   a mood that changes by day, rain you can actually see from the play camera, a record
   book to collect, and sound so that actions land. Still no files and no build: the rain
   is one LineSegments pool and the sound is oscillators. */

/* ---- Sound: synthesised, created on the first gesture, mute persisted per device ---- */
var AC = null, sfxOn = true;
try { sfxOn = localStorage.getItem('mtulife-sfx') !== 'off'; } catch (e) {}

function audioCtx() {
  if (AC === null) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = false; }
  }
  return AC || null;
}
function tone(freq, dur, type, vol, at) {
  var c = audioCtx(); if (!c) return;
  var t0 = c.currentTime + (at || 0);
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || 'square';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function rumble(dur, vol, cutoff) {
  var c = audioCtx(); if (!c) return;
  var n = Math.floor(c.sampleRate * dur);
  var buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) * (1 - i / n);
  var src = c.createBufferSource(); src.buffer = buf;
  var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff;
  var g = c.createGain(); g.gain.value = vol;
  src.connect(lp); lp.connect(g); g.connect(c.destination);
  src.start();
}
var SFX = {
  click: [[430, 0.05, 'square', 0.03, 0]],
  good: [[523, 0.07, 'triangle', 0.05, 0], [784, 0.11, 'triangle', 0.05, 0.07]],
  warn: [[330, 0.09, 'sine', 0.04, 0]],
  bad: [[240, 0.26, 'sawtooth', 0.05, 0], [170, 0.3, 'sawtooth', 0.04, 0.1]],
  cash: [[660, 0.05, 'square', 0.045, 0], [880, 0.05, 'square', 0.045, 0.06], [1174, 0.12, 'square', 0.04, 0.12]],
  rec: [[523, 0.09, 'triangle', 0.05, 0], [659, 0.09, 'triangle', 0.05, 0.09],
        [784, 0.09, 'triangle', 0.05, 0.18], [1046, 0.22, 'triangle', 0.05, 0.27]]
};
function sfx(name) {
  if (!sfxOn) return;
  var c = audioCtx(); if (!c) return;
  /* the context is created suspended until the browser has seen a click, so the
     first sound of the session is what wakes it up rather than a wasted blip */
  if (c.state === 'suspended') { try { c.resume(); } catch (e) {} return; }
  if (name === 'thunder') { rumble(1.2, 0.2, 320); return; }
  var seq = SFX[name]; if (!seq) return;
  for (var i = 0; i < seq.length; i++) tone(seq[i][0], seq[i][1], seq[i][2], seq[i][3], seq[i][4]);
}
function toggleSfx() {
  sfxOn = !sfxOn;
  try { localStorage.setItem('mtulife-sfx', sfxOn ? 'on' : 'off'); } catch (e) {}
  updateHUD();
  if (sfxOn) { audioCtx(); sfx('click'); toast('Sound on.', 'good'); }
  else toast('Sound off.', null);
}

/* ---- Records: small things worth doing for their own sake ---- */
var ACH = [
  { id: 'firstgist', name: 'Campus Citizen', note: 'gist with somebody for the first time' },
  { id: 'popular', name: 'Everybody Knows You', note: 'make three people your person' },
  { id: 'hustle1', name: 'First Pay', note: 'earn your own money on this campus' },
  { id: 'saver', name: 'Sapa Survivor', note: 'hold ₦30,000 at the same time' },
  { id: 'broke', name: 'Zero Balance', note: 'wake up with less than ₦1,000' },
  { id: 'straight', name: 'Sharp Guy', note: 'score 70 or above in an exam' },
  { id: 'scholar', name: 'Full Hand', note: 'get every course to 60 knowledge' },
  { id: 'rainwalk', name: 'Rain No Scare Me', note: 'walk the campus in the rain, no umbrella' },
  { id: 'nightowl', name: 'Till Day Break', note: 'read all night in the library' },
  { id: 'chapel5', name: 'Chapel Kid', note: 'attend five chapel programmes' },
  { id: 'umbrella', name: 'Umbrella Don', note: 'buy the big blue umbrella' },
  { id: 'vigil', name: 'Night Vigil', note: 'stay awake for the pre-exam vigil' },
  { id: 'firstclass', name: 'First Class', note: 'finish the semester at 4.5 GPA or better' }
];
function recCount() { var n = 0; for (var k in state.ach) if (state.ach[k]) n++; return n; }
function rec(id, quiet) {
  if (state.ach[id]) return false;
  state.ach[id] = state.day;
  if (quiet) return true;
  var a = null;
  for (var i = 0; i < ACH.length; i++) if (ACH[i].id === id) a = ACH[i];
  if (a) toast('RECORD — ' + a.name + '. ' + a.note + '.', 'good', 6000);
  sfx('rec');
  updateHUD(); save();
  return true;
}
function openRecords() {
  var rows = '';
  for (var i = 0; i < ACH.length; i++) {
    var a = ACH[i], got = state.ach[a.id];
    rows += '<div class="recRow' + (got ? ' on' : '') + '">' + (got ? '<b class="got">★ ' + a.name + '</b> · day ' + got
      : '<span class="lock">☆ ' + a.name + '</span> — ' + a.note) + '</div>';
  }
  openDialog('Records · ' + recCount() + ' of ' + ACH.length,
    'Nothing here is required. That is the point.<br><br>' + rows,
    [{ label: 'Press R anytime', note: 'this book opens wherever you are', fn: closeDialog }], 'Close');
}

/* ---- Day events: the campus has a different mood every morning ----
   Rolled from a per-run seed and the day number instead of being stored, so a save
   reloads to the same day it left off on without rerolling the whole semester. */
var DAY_EVENTS = [
  { key: 'strike', w: 9, name: 'Lecturers’ strike', hud: 'Academic activity suspended — no lectures today, exams still hold.' },
  { key: 'quiz', w: 12, name: 'Surprise test', hud: 'Somebody is dropping a surprise test in today’s first lecture. Revise.' },
  { key: 'rain', w: 15, name: 'Rain', hud: 'Rain is falling. Outside will cost you hygiene and energy.' },
  { key: 'market', w: 10, name: 'Price hike', hud: 'Cafeteria prices up 20% today. Your money is smaller.' },
  { key: 'data', w: 10, name: 'CISCO behaving', hud: 'The network is actually working — library downloads pay double today.' },
  { key: 'football', w: 9, name: 'Departmental final', hud: 'Football final at the arena tonight — sport is worth more fun today.' },
  { key: 'cleanup', w: 8, name: 'Environs cleaning', hud: 'Campus clean-up is holding. Join at the plaza or be named at assembly.' },
  { key: 'none', w: 27, name: 'Ordinary day', hud: '' }
];
function dayRand(d) {
  var x = Math.sin((state.seed + d * 7919) * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
var NO_EVENT = DAY_EVENTS[DAY_EVENTS.length - 1];
function dayEvent(d) {
  d = d === undefined ? state.day : d;
  if (!state.seed || d <= 1) return NO_EVENT;      // day 1 stays calm while you find your feet
  var tot = 0, i;
  for (i = 0; i < DAY_EVENTS.length; i++) tot += DAY_EVENTS[i].w;
  var r = dayRand(d) * tot;
  for (i = 0; i < DAY_EVENTS.length; i++) { r -= DAY_EVENTS[i].w; if (r < 0) return DAY_EVENTS[i]; }
  return NO_EVENT;
}
function hasEvent(key) { return dayEvent().key === key; }
function rainToday() { return hasEvent('rain'); }
function isRaining() { return rainToday() && !state.interior; }

/* ---- Rain: one pooled LineSegments curtain that rides with the player ----
   Drops live in a 27-unit box around you between 0 and 13 units up, which is inside
   the narrow band the play camera can actually see — unlike the sky dome. */
var RAIN_N = 460, rainLines = null, rainGeo = null, rainMat = null, rainXY = null,
    rainAmt = 0, soakCool = 0, _rainC = null, _rainC2 = null, _rainTop = null;
function initRain() {
  _rainC = new THREE.Color(0x6d7683);
  _rainC2 = new THREE.Color(0xb9c6d2);
  _rainTop = _rainC.clone().multiplyScalar(0.75);
  rainGeo = new THREE.BufferGeometry();
  var pos = new Float32Array(RAIN_N * 6);
  rainXY = new Float32Array(RAIN_N * 4);   // x, y, z, speed per drop
  for (var i = 0; i < RAIN_N; i++) {
    rainXY[i * 4] = (Math.random() - 0.5) * 27;
    rainXY[i * 4 + 1] = Math.random() * 13;
    rainXY[i * 4 + 2] = (Math.random() - 0.5) * 27;
    rainXY[i * 4 + 3] = 15 + Math.random() * 11;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rainMat = new THREE.LineBasicMaterial({ color: 0xb5d0ea, transparent: true, opacity: 0, depthWrite: false });
  rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  buildTarget.add(rainLines);   // campusRoot, so a covered interior hides the weather with it
}
function updateRain(dt) {
  if (!rainLines) return;
  var want = state.phase === 'play' && rainToday() ? 1 : 0;
  rainAmt += (want - rainAmt) * Math.min(1, dt * 1.2);
  if (rainAmt < 0.02) { rainLines.visible = false; rainMat.opacity = 0; return; }
  rainLines.visible = true;
  rainMat.opacity = rainAmt * 0.5;
  rainLines.position.set(state.px, 0, state.pz);
  var a = rainGeo.attributes.position.array;
  for (var i = 0; i < RAIN_N; i++) {
    var o = i * 4;
    rainXY[o + 1] -= rainXY[o + 3] * dt;
    if (rainXY[o + 1] <= 0) {
      rainXY[o] = (Math.random() - 0.5) * 27;
      rainXY[o + 2] = (Math.random() - 0.5) * 27;
      rainXY[o + 1] = 12.5 + Math.random() * 1.5;
    }
    var p = i * 6;
    /* a short forward slant: rain that falls perfectly vertical reads as a grid */
    a[p] = rainXY[o]; a[p + 1] = rainXY[o + 1] + 0.85; a[p + 2] = rainXY[o + 2];
    a[p + 3] = rainXY[o] - 0.22; a[p + 4] = rainXY[o + 1]; a[p + 5] = rainXY[o + 2] - 0.1;
  }
  rainGeo.attributes.position.needsUpdate = true;
}
/* ---- Hustles: the money side of campus ---- */
var HUSTLE_MAX = 2;
var HUSTLES = [
  { id: 'handout', label: 'Print handouts for a lecturer', pay: 1800, cost: 300, mins: 60, energy: 12,
    note: '₦300 paper first · +₦1,800 · 1 hr' },
  { id: 'errand', label: 'Run errands for a final-year', pay: 900, mins: 45, energy: 8, fun: 3,
    note: '+₦900 · 45 min' },
  { id: 'banner', label: 'Design a banner for the association', pay: 3500, mins: 120, energy: 22, mot: 6,
    needMot: 40, note: '+₦3,500 · 2 hrs · needs motivation 40+' },
  { id: 'water', label: 'Sell pure water at the arena', pay: 1200, cost: 500, mins: 75, energy: 10, fun: 4,
    needMoney: 500, note: '₦500 float · +₦1,200 · 1¼ hrs' },
  { id: 'laptop', label: 'Fix a junior’s laptop', pay: 2200, mins: 90, energy: 15,
    needCisco: true, note: '+₦2,200 · 1½ hrs · needs CISCO up' }
];
function hustleLeft() {
  return state.hustleDay === state.day ? Math.max(0, HUSTLE_MAX - state.hustleCount) : HUSTLE_MAX;
}
function earn(n) {
  state.money += n;
  if (state.money >= 30000) rec('saver');
  updateHUD(); save();
}
function doHustle(h) {
  closeDialog();
  if (hustleLeft() <= 0) { toast('You have done enough work for today. Two gigs a day, otherwise you are just a staff member.', 'warn'); return; }
  if (state.money < (h.cost || 0)) { toast('You don’t even have the ' + money(h.cost) + ' to start that.', 'bad'); return; }
  if (spendEnergy(h.energy)) return;
  state.money -= (h.cost || 0);
  var pay = h.pay + (hasEvent('market') ? Math.round(h.pay * 0.1) : 0);
  state.money += pay;
  if (h.fun) state.fun = clamp(state.fun + h.fun, 0, 100);
  if (h.mot) state.motivation = clamp(state.motivation + h.mot, 0, 100);
  if (state.hustleDay !== state.day) { state.hustleDay = state.day; state.hustleCount = 0; }
  state.hustleCount++;
  if (hasEvent('rain') && !state.umbrella) state.hygiene = clamp(state.hygiene - 8, 0, 100);
  advanceTime(h.mins);
  sfx('cash');
  rec('hustle1');
  if (state.money >= 30000) rec('saver');
  if (state.money < 1000) rec('broke');
  toast('+' + money(pay) + ' — ' + pick(FL.hustle) + ' ' + hustleLeft() + ' gig' +
    (hustleLeft() === 1 ? '' : 's') + ' left today.', 'good', 6000);
  updateHUD(); save();
}
function openBizCentre() {
  var left = hustleLeft();
  var opts = HUSTLES.map(function (h) {
    var why = '';
    if (left <= 0) why = ' · that is enough work for today';
    else if (h.needMot && state.motivation < h.needMot) why = ' · your head is not there (' + Math.round(state.motivation) + '/40 motivation)';
    else if (h.needCisco && !state.ciscoUp) why = ' · CISCO is down, no job';
    else if (h.needMoney && state.money < h.needMoney) why = ' · you need ' + money(h.needMoney) + ' for float';
    else if (state.money < (h.cost || 0)) why = ' · you cannot afford the ' + money(h.cost) + ' start-up';
    return {
      label: h.label, note: h.note + why,
      disabled: !!why,
      fn: function () { doHustle(h); }
    };
  });
  opts.push({
    label: 'Buy an umbrella', note: money(1500) + ' · forever · rain stops costing you' +
      (state.umbrella ? ' · you already own it' : state.money < 1500 ? ' · POS declined, you don’t have this' : ''),
    disabled: state.umbrella || state.money < 1500,
    fn: function () {
      closeDialog();
      state.money -= 1500; state.umbrella = true;
      advanceTime(15); sfx('cash'); rec('umbrella');
      toast(pick(FL.umbrella), 'good', 6000);
      updateHUD(); save();
    }
  });
  openDialog('Business Centre', 'Printer that jams on purpose, a guy guarding generators, ' +
    'and the only place on campus that pays you. ' +
    '<b>' + left + ' of ' + HUSTLE_MAX + ' gigs left today.</b>' +
    (hasEvent('rain') ? '<br><br>Rain is falling outside — work out there will wet you.' : ''),
    opts, 'Walk back to the plaza');
}

function openExam() {
  checkMissedExams();
  if (state.examIndex >= EXAM_ORDER.length) return;
  var id = EXAM_ORDER[state.examIndex];
  openDialog(courseName(id) + ' — EXAM', FL.examIntro, [
    { label: 'Write the exam', note: 'No turning back', fn: writeExam },
    { label: 'Walk away', note: 'You\'ll be marked absent', fn: closeDialog }
  ], 'Not yet');
}
function writeExam() {
  var id = EXAM_ORDER[state.examIndex];
  var k = state.knowledge[id];
  /* the exam can swing 14 points either way, but the roll is a bell: two random
     numbers added, so most papers land within 5 points of knowledge and a 14-point
     swing either way stays rare. Good reading usually holds its grade, and a bad
     day can still cost one. */
  var score = clamp(Math.round(k + (Math.random() + Math.random() - 1) * 14), 0, 100);
  state.examResults.push({ id: id, score: score, missed: false });
  state.examIndex++;
  updateHUD(); save();
  var g = grade(score);
  if (score >= 70) rec('straight');
  sfx(score >= 50 ? 'good' : 'bad');
  var flavour = score >= 75 ? FL.exam75 : score >= 60 ? FL.exam60 : score >= 50 ? FL.exam50 : score >= 40 ? FL.exam40 : FL.exam40less;
  openDialog('Result — ' + courseName(id),
    'You scored <b style="color:#ffe082">' + score + '/100</b> · Grade <b class="' + g.cls + '">' + g.letter + '</b><br>' + flavour,
    [{ label: 'Continue', fn: afterExam }], null);
}
function afterExam() {
  closeDialog();
  if (state.examIndex >= EXAM_ORDER.length) { showResults(); return; }
  nextMorning(90);
}

/* ================= Results ================= */
function computeGPA() {
  var pts = 0;
  state.examResults.forEach(function (r) { pts += grade(r.score).points; });
  return state.examResults.length ? pts / state.examResults.length : 0;
}
function showResults() {
  state.phase = 'results';
  hide(el('pauseTag'));
  closeDialog();
  if (state.interior) {
    var o = INTERIORS[state.interior].out;
    state.px = o.x; state.pz = o.z;
    playerG.position.set(state.px, 0, state.pz);
  }
  restoreCampusView();
  hide(el('hud')); hide(el('prompt')); hide(el('card')); ui.card = false; hide(el('idCard')); ui.id = false;
  hide(el('timetable')); ui.tt = false;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}

  var gpa = computeGPA();
  /* recorded straight onto the object, not through rec(): the run is over and the save
     has just been cleared, so a save() here would resurrect a finished semester */
  if (gpa >= 4.5) state.ach.firstclass = state.day;
  el('resGPA').textContent = gpa.toFixed(2);
  var dc = degreeClass(gpa);
  el('resClass').textContent = dc;
  var v = FL.verdicts;
  el('resVerdict').textContent =
    gpa >= 4.5 ? v.first : gpa >= 3.5 ? v.upper : gpa >= 2.4 ? v.lower : gpa >= 1.5 ? v.third : gpa >= 1.0 ? v.pass : v.fail;
  el('resRec').textContent = 'RECORDS COLLECTED: ' + recCount() + ' of ' + ACH.length;

  var rows = '';
  state.examResults.forEach(function (r) {
    var g = grade(r.score);
    rows += '<tr><td>' + courseName(r.id) + '</td><td class="r">' + r.score + '/100' +
      (r.missed ? ' <span class="gr-F">(missed)</span>' : '') +
      '</td><td class="r"><span class="' + g.cls + '">' + g.letter + '</span></td></tr>';
  });
  el('resRows').innerHTML = rows;
  show(el('resultsScreen'));
}

/* ================= HUD & card ================= */
function updateHUD() {
  if (state.phase !== 'play') return;
  var obj, seq = lectureSeq(state.day), eidx = examIdxForDay(state.day);
  if (eidx >= 0) {
    obj = state.examIndex < EXAM_ORDER.length
      ? 'Write ' + courseName(EXAM_ORDER[state.examIndex]) + ' at ' + courseCollege(EXAM_ORDER[state.examIndex]) + '!'
      : 'Go home and rest. You survived.';
  } else if (seq) {
    var toExam = EXAM_DAYS[0] - state.day;
    obj = 'Attend lectures & study (' + seq + ' of ' + CLASS_DAYS + ') — exams in ' +
      toExam + ' day' + (toExam > 1 ? 's' : '') + '.';
  } else {
    obj = 'Sunday — chapel, rest and revision. No lectures, no exams.';
  }
  var ev = activeEvent();
  if (ev && !state.chapelLog[ev.key]) obj = ev.name + ' is ON — get to the Chapel!';
  /* the day's mood rides at the front of the objective line; midnight and a bolted gate
     are set after this on purpose, because they are more urgent than the weather */
  var dev = dayEvent();
  if (dev.key !== 'none' && dev.hud) obj = dev.name + ': ' + dev.hud + '  ·  ' + obj;
  if (state.clock >= DAY_END) obj = 'Past midnight. Tomorrow only starts when you sleep — get back to your bunk in ' + hostelTag() + '.';
  if (isGirl() && !state.interior) {
    if (gateClosed()) {
      obj = hostelTag() + ' gate closed at 9:15 PM — beg the sister' +
        (state.begNight === state.day ? ' (no dice tonight, you already begged) or' : ' or') +
        ' sleep rough. Only sleep starts tomorrow.';
    } else if (!state.homeTonight && state.clock >= GATE_CLOSE - 60) {
      obj = hostelTag() + ' gate bolts at 9:15 PM — get inside before then.';
    }
  }
  var dayTxt = eidx >= 0 ? 'Exam ' + (eidx + 1) + ' of ' + EXAM_ORDER.length
    : seq ? 'Lecture day ' + seq + ' of ' + CLASS_DAYS : 'Rest day';
  el('hudDay').textContent = dayTxt + ' · ' + dayName() + ' · ' + fmtClock() + ' · ' + SLOTS[slotIndex()];
  if (gateMesh) gateMesh.visible = gateClosed();
  el('hudMoney').textContent = money(state.money);
  el('objective').textContent = obj;

  setBar('nEnergy', state.energy);
  setBar('nHunger', state.hunger);
  setBar('nBladder', state.bladder);
  setBar('nMotivation', state.motivation);
  setBar('nFun', state.fun);
  setBar('nHygiene', state.hygiene);

  var cs = el('hudCisco'), pw = el('hudPower'), ch = el('hudChapel');
  var rc = el('hudRec'), sf = el('hudSfx');
  if (rc) rc.textContent = 'RECORDS: ' + recCount() + '/' + ACH.length;
  if (sf) sf.textContent = 'SFX: ' + (sfxOn ? 'ON' : 'OFF');
  cs.textContent = 'CISCO: ' + (state.ciscoUp ? 'UP' : 'DOWN');
  cs.className = state.ciscoUp ? 'ok' : 'bad';
  pw.textContent = 'LIGHT: ' + (state.power === 'nepa' ? 'NEPA' : state.power === 'gen' ? 'GEN' : 'ZERO');
  pw.className = state.power === 'zero' ? 'bad' : 'ok';
  var pct = chapelStats().pct;
  ch.textContent = 'CHAPEL: ' + pct + '%';
  ch.className = pct >= 70 ? 'ok' : 'bad';
}
var BAR_COLORS = {
  nEnergy: ['#81c784', '#388e3c'],
  nHunger: ['#ffb74d', '#f57c00'],
  nBladder: ['#fff176', '#f9a825'],
  nMotivation: ['#ba68c8', '#7b1fa2'],
  nFun: ['#f48fb1', '#c2185b'],
  nHygiene: ['#4fc3f7', '#0277bd']
};
function setBar(id, v) {
  var b = el(id);
  b.style.width = v + '%';
  var low = v <= 25;
  b.style.background = low
    ? 'linear-gradient(90deg,#ef5350,#c62828)'
    : 'linear-gradient(90deg,' + BAR_COLORS[id][0] + ',' + BAR_COLORS[id][1] + ')';
  /* colour alone is easy to miss while you are walking to a lecture; a slow pulse is
     the thing your eye finds without you hunting for it */
  if (low) b.classList.add('crit'); else b.classList.remove('crit');
}
function toggleCard() {
  if (state.phase !== 'play' || ui.dialog) return;
  ui.card = !ui.card;
  if (ui.card) {
    hide(el('idCard')); hide(el('timetable')); ui.id = false; ui.tt = false;
    renderCard(); show(el('card'));
  } else hide(el('card'));
}
function toggleIdCard() {
  if (state.phase !== 'play' || ui.dialog) return;
  ui.id = !ui.id;
  if (ui.id) {
    hide(el('card')); hide(el('timetable')); ui.card = false; ui.tt = false;
    renderIdCard(); show(el('idCard'));
  } else hide(el('idCard'));
}
function renderIdCard() {
  el('idName').textContent = state.name;
  el('idMatric').textContent = state.matric;
  el('idProg').textContent = state.program;
  el('idHostel').textContent = hostelTag() + ' Hostel' + (isGirl() ? ' · gate 9:15 PM' : '');
  var parts = state.name.trim().split(/\s+/);
  var initials = (parts[0][0] || 'M').toUpperCase();
  if (parts.length > 1) initials += parts[parts.length - 1][0].toUpperCase();
  el('idPhoto').textContent = initials;
}
function renderCard() {
  var html = '';
  var pts = 0;
  COURSES.forEach(function (c) {
    var k = state.knowledge[c.id];
    var g = grade(k);
    pts += g.points;
    html += '<div class="course-row"><div class="cr-top"><span>' + c.name + '</span><span>' + k + '/100 · ' + g.letter + '</span></div>' +
      '<div class="bar"><div style="width:' + k + '%"></div></div></div>';
  });
  var fr = buddyCount();
  html += '<div class="course-row"><div class="cr-top"><span>People on campus who know you</span><span>' + fr + '</span></div>' +
    '<div class="bar"><div style="width:' + Math.min(100, fr * 12) + '%"></div></div></div>';
  el('cardBody').innerHTML = html;
  var gpa = pts / COURSES.length;
  el('cardGPA').textContent = gpa.toFixed(2);
  el('cardClass').textContent = '· ' + degreeClass(gpa);
}

/* ================= Timetable ================= */
function hhSuff(t) { var h = Math.floor(t / 60) % 24; return h < 12 ? 'AM' : 'PM'; }
function hhmm(t) {
  var h = Math.floor(t / 60) % 24, m = Math.round(t % 60);
  var h12 = h % 12; if (h12 === 0) h12 = 12;
  return h12 + ':' + (m < 10 ? '0' : '') + m;
}
function fmtRange(a, b) {
  return hhSuff(a) === hhSuff(b)
    ? hhmm(a) + '–' + hhmm(b) + ' ' + hhSuff(b)
    : hhmm(a) + ' ' + hhSuff(a) + '–' + hhmm(b) + ' ' + hhSuff(b);
}
/* One list per day, mirroring what the engine will actually let you do:
   chapel events from eventsForDay(), lectures from the same lectureSeq() day
   counter lectureNow() uses, one exam per exam day, and nothing academic on a Sunday. */
function dayEvents(d) {
  var out = [], evs = eventsForDay(d), i;
  for (i = 0; i < evs.length; i++) {
    out.push({ s: evs[i].start, e: evs[i].end, name: evs[i].name, where: 'Chapel', kind: 'chapel', key: evs[i].key });
  }
  var seq = lectureSeq(d), idx = examIdxForDay(d);
  if (seq) {
    var am = COURSES[(seq - 1) % COURSES.length], pm = COURSES[(seq + 1) % COURSES.length];
    out.push({ s: 8 * 60, e: 12 * 60, name: am.name, where: courseCollege(am.id), kind: 'lecture', key: 'lec' + d + 'am' });
    out.push({ s: 13 * 60, e: 17 * 60, name: pm.name, where: courseCollege(pm.id), kind: 'lecture', key: 'lec' + d + 'pm' });
    if (d === LAST_LECTURE_DAY) {
      out.push({ s: VIGIL_FROM, e: VIGIL_TO, name: 'Night Vigil', where: 'Chapel', kind: 'chapel',
        note: state.vigilNight === d ? 'attended' : '' });
    }
  } else if (idx >= 0) {
    var id = EXAM_ORDER[idx], res = state.examResults[idx];
    out.push({
      s: 9 * 60, e: 16 * 60, name: 'Exam · ' + courseName(id), where: courseCollege(id), kind: 'exam',
      note: res ? (res.missed ? 'missed' : res.score + '/100') : id === 'SDN101' ? 'needs 70% chapel' : ''
    });
  } else {
    out.push({ s: 10 * 60, e: 17 * 60, name: 'Rest & revision — no lectures, no exams', where: 'Hostel / Library', kind: 'free' });
  }
  out.sort(function (a, b) { return a.s - b.s; });
  return out;
}
function renderTimetable() {
  var html = '';
  for (var d = 1; d <= TOTAL_DAYS; d++) {
    var evs = dayEvents(d), isToday = d === state.day;
    var seq = lectureSeq(d), idx = examIdxForDay(d);
    html += '<div class="tt-day' + (isToday ? ' today' : d < state.day ? ' past' : '') + '">' +
      '<h4>Day ' + d + ' · ' + CHAPEL_DAYS[dayOfWeek(d)] +
      '<em>' + (seq ? 'lectures' : idx >= 0 ? 'exam' : 'rest') + '</em>' +
      (isToday ? '<span class="tt-tag">TODAY</span>' : '') + '</h4>';
    if (!evs.length) html += '<div class="tt-ev free"><span class="t">all day</span><span class="n">No scheduled event — campus is yours.</span><span class="w"></span></div>';
    for (var i = 0; i < evs.length; i++) {
      var e = evs[i], st = '';
      if (e.key) {
        var log = (e.kind === 'lecture') ? state.lectureLog : state.chapelLog;
        if (log[e.key]) st = ' <span class="st ok">attended</span>';
        else if (d < state.day || (d === state.day && state.clock >= e.e)) st = ' <span class="st bad">missed</span>';
      }
      html += '<div class="tt-ev ' + e.kind + '"><span class="t">' + fmtRange(e.s, e.e) + '</span>' +
        '<span class="n">' + e.name + st + '</span>' +
        '<span class="w">' + e.where + (e.note ? ' · ' + e.note : '') + '</span></div>';
    }
    html += '</div>';
  }
  el('ttBody').innerHTML = html;
  var st2 = chapelStats();
  el('ttSub').innerHTML = state.program + ' · ' + CLASS_DAYS + ' lecture days + ' + EXAM_ORDER.length +
    ' exam days over ' + TOTAL_DAYS + ' calendar days (Sundays rest) · chapel attendance <b>' +
    st2.pct + '%</b> (need 70% for SDN)' +
    (isGirl() ? ' · <b>' + hostelTag() + ' gate closes 9:15 PM</b>' : '');
}
function toggleTimetable() {
  if (state.phase !== 'play' || ui.dialog) return;
  ui.tt = !ui.tt;
  if (ui.tt) {
    hide(el('card')); hide(el('idCard')); ui.card = false; ui.id = false;
    renderTimetable();
    show(el('timetable'));
    var b = el('ttBody'), today = b && b.querySelector('.tt-day.today');
    if (today) b.scrollTop += today.getBoundingClientRect().top - b.getBoundingClientRect().top - 10;
  } else hide(el('timetable'));
}

/* ================= Screens ================= */
function showScreen(id) {
  [el('titleScreen'), el('createScreen'), el('resultsScreen')].forEach(hide);
  if (id) show(el(id));
}
function enterPlay() {
  state.phase = 'play';
  setPause(pagePaused);
  restoreCampusView();
  showScreen(null);
  show(el('hud'));
  syncLook();
  playerG.position.set(state.px, 0, state.pz);
  playerG.rotation.y = state.rot;
  updateHUD(); save();
  if (state.day === 1 && state.clock === DAY_START && state.examIndex === 0) {
    toast('Welcome to MTU, ' + state.name + ' — ' + state.program + '!', null, 5500);
    setTimeout(function () { toast('Morning Devotion is ON at the Chapel (6–7 AM). It\'s compulsory — run!', null, 7000); }, 1500);
    setTimeout(function () { toast('Tip: the clock moves on its own now. Eat, bath, attend ' + state.college + ' lectures, and keep chapel attendance above 70% for SDN.', null, 8000); }, 3200);
  }
}
function initTitle() {
  state.phase = 'title';
  hide(el('hud')); hide(el('prompt')); hide(el('dialog')); hide(el('card')); hide(el('idCard'));
  hide(el('timetable')); hide(el('pauseTag'));
  ui.dialog = false; ui.card = false; ui.id = false; ui.tt = false;
  showScreen('titleScreen');
  var has = false;
  try { has = !!localStorage.getItem(SAVE_KEY); } catch (e) {}
  if (has) show(el('btnContinue')); else hide(el('btnContinue'));
}
var createSel = { gender: null, college: null, dept: null, program: null };
function renderPicks(boxId, items, onPick, selVal) {
  var box = el(boxId);
  box.innerHTML = '';
  items.forEach(function (it) {
    var d = document.createElement('div');
    d.className = 'pick' + (it.val === selVal ? ' sel' : '');
    d.innerHTML = it.html;
    d.addEventListener('click', function () { onPick(it.val); });
    box.appendChild(d);
  });
}
function refreshCreate() {
  renderPicks('pickGender', [
    { val: 'm', html: '<b>Guy</b><small>NDH hostel &amp; own taps · no gate time</small>' },
    { val: 'f', html: '<b>Girl</b><small>NEH hostel &amp; own taps · gate bolts 9:15 PM</small>' }
  ], function (v) {
    createSel.gender = v;
    refreshCreate();
  }, createSel.gender);

  renderPicks('pickCollege', Object.keys(COLLEGES).map(function (k) {
    return { val: k, html: '<b>' + k + '</b><small>' + COLLEGES[k].name.replace('College of ', '') + '</small>' };
  }), function (v) {
    createSel = { gender: createSel.gender, college: v, dept: null, program: null };
    refreshCreate();
  }, createSel.college);

  var deptBox = el('pickDept'), progBox = el('pickProg');
  if (createSel.college) {
    deptBox.parentNode.style.display = '';
    var depts = COLLEGES[createSel.college].depts;
    renderPicks('pickDept', depts.map(function (dp) {
      return { val: dp.id, html: '<b>' + dp.name + '</b>' };
    }), function (v) {
      createSel.dept = v; createSel.program = null;
      refreshCreate();
    }, createSel.dept);
  } else deptBox.parentNode.style.display = 'none';

  if (createSel.dept) {
    progBox.parentNode.style.display = '';
    var prog = null;
    COLLEGES[createSel.college].depts.forEach(function (dp) { if (dp.id === createSel.dept) prog = dp; });
    renderPicks('pickProg', prog.programs.map(function (p) {
      return { val: p, html: '<b>' + p + '</b>' };
    }), function (v) {
      createSel.program = v;
      refreshCreate();
    }, createSel.program);
  } else progBox.parentNode.style.display = 'none';

  var ready = !!(createSel.gender && createSel.college && createSel.dept && createSel.program);
  el('pickSummary').textContent = ready
    ? (createSel.gender === 'f' ? 'Girl' : 'Guy') + ' · ' + createSel.college + ' · ' + createSel.program
    : 'Pick your gender, college, department and programme.';
  el('btnBegin').disabled = !ready;
}
function initCreate() {
  showScreen('createScreen');
  createSel = { gender: null, college: null, dept: null, program: null };
  var sw = el('swatches');
  sw.innerHTML = '';
  SHIRTS.forEach(function (c, i) {
    var d = document.createElement('div');
    d.className = 'swatch' + (i === state.shirt ? ' sel' : '');
    d.style.background = c;
    d.addEventListener('click', function () {
      state.shirt = i;
      Array.prototype.forEach.call(sw.children, function (ch, j) { ch.classList.toggle('sel', j === i); });
    });
    sw.appendChild(d);
  });
  el('nameInput').value = '';
  refreshCreate();
}

el('btnNew').addEventListener('click', initCreate);
el('needsChip').addEventListener('click', toggleIdCard);
el('hudRec').addEventListener('click', openRecords);
el('hudSfx').addEventListener('click', toggleSfx);
el('idCard').addEventListener('click', toggleIdCard);
el('ttClose').addEventListener('click', toggleTimetable);
el('timetable').addEventListener('click', function (e) {
  if (e.target === this) toggleTimetable();
});
el('btnContinue').addEventListener('click', function () {
  if (loadSave()) enterPlay(); else initTitle();
});
el('btnBegin').addEventListener('click', function () {
  if (!createSel.gender || !createSel.college || !createSel.dept || !createSel.program) return;
  var name = el('nameInput').value.trim() || 'Freshman';
  resetState(name, state.shirt, createSel.college, createSel.dept, createSel.program, createSel.gender);
  enterPlay();
});
el('btnAgain').addEventListener('click', function () {
  if (!window.confirm('Start a new semester? This result and any saved progress will be cleared.')) return;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  resetState(state.name, state.shirt, state.college, state.dept, state.program, state.gender);
  initTitle();
});

/* ================= Main loop ================= */
function animate() {
  requestAnimationFrame(animate);
  var dt = Math.min(clock.getDelta(), 0.05);
  if (!uiOpen() && !pagePaused) movePlayer(dt);
  else {
    playerG.position.set(state.px, 0, state.pz);
    playerG.rotation.y = state.rot;
    walkPhase *= Math.max(0, 1 - dt * 8);
    gaitAmt = 0;
    if (pParts.legs && pParts.legs.length) {
      pParts.legs[0].rotation.x = walkPhase;
      pParts.legs[1].rotation.x = -walkPhase;
      pParts.knees[0].rotation.x = 0.04;
      pParts.knees[1].rotation.x = 0.04;
    }
    pParts.arms[0].rotation.x = -walkPhase * 0.75;
    pParts.arms[1].rotation.x = walkPhase * 0.75;
    pParts.elbows[0].rotation.x = -0.22;
    pParts.elbows[1].rotation.x = -0.22;
    pParts.torso.rotation.y = walkPhase * 0.16;
    pParts.hips.rotation.y = -walkPhase * 0.16;
    pParts.torso.rotation.z = 0;   // the lean from a turn must not stay when a dialog or pause stops the walk
  }
  updateCamera(dt);
  updateSky(dt);
  swayTrees(dt);
  updateDust(dt);
  updateRain(dt);
  /* the crowd keeps living while a dialog or the ID card is open — that is most of
     the point of having one — but a hidden tab freezes it like everything else */
  if (!pagePaused) updateCrowd(dt);
  updatePrompt();
  if (!uiOpen() && !pagePaused) tickTime(dt);
  miniAcc += dt;
  if (miniAcc >= 0.1) { miniAcc = 0; drawMinimap(); }
  renderer.render(scene, camera);
}

/* ================= Boot ================= */
try {
  initThree();
  buildCampus();
  campusColliders = colliders;
  buildPlayer();
  setupTouch();
  initTitle();
  animate();
} catch (err) {
  var f = el('fatal');
  f.style.display = 'flex';
  f.innerHTML = '<div><h2>Something went wrong starting the game</h2><p>' + String(err && err.message || err) + '</p></div>';
  console.error(err);
}

/* Debug/testing hooks — off by default. Add ?debug=1 to the URL to turn them on.
   Tests and the console can then use window.__mtu; normal players never see it. */
var MTU_DEBUG = /[?&]debug=1(?:&|$)/.test(window.location.search || '');
if (MTU_DEBUG) window.__mtu = {
  state: state,
  teleport: function (x, z) { state.px = x; state.pz = z; },
  interactWith: function (id) {
    for (var i = 0; i < buildings.length; i++) {
      if (buildings[i].id === id) { openBuilding(buildings[i]); return true; }
    }
    return false;
  },
  setDay: function (d, h) {
    state.day = d;
    state.clock = h === undefined ? DAY_START : h * 60;
    curfewNagged = false;
    onNewDay(); updateHUD(); save();
    return fmtClock() + ' · day ' + state.day + ' · ' + dayName();
  },
  calendar: function () {
    return {
      lectureDays: LECTURE_DAYS.slice(), examDays: EXAM_DAYS.slice(), restDays: REST_DAYS.slice(),
      lastLectureDay: LAST_LECTURE_DAY, totalDays: TOTAL_DAYS
    };
  },
  interact: function () { usePrompt(); },
  /* v0.22 test surface: events are rolled from a seed, so a test can ask for rain on
     demand instead of waiting for the dice */
  setSeed: function (s) { state.seed = s; return dayEvent().key; },
  findSeed: function (key, from, to) {
    for (var s = from || 1; s < (to || 20000); s++) {
      state.seed = s;
      for (var d = 2; d <= 20; d++) if (dayEvent(d).key === key) return { seed: s, day: d };
    }
    return null;
  },
  dayEvent: function (d) { return { key: dayEvent(d).key, hud: dayEvent(d).hud, rain: rainToday() }; },
  rain: function () {
    return {
      today: rainToday(), falling: isRaining(), lines: !!rainLines,
      visible: rainLines ? rainLines.visible : false,
      opacity: rainMat ? Math.round(rainMat.opacity * 1000) / 1000 : 0,
      amt: Math.round(rainAmt * 1000) / 1000,
      verts: rainGeo ? rainGeo.attributes.position.count : 0,
      parentVisible: campusRoot.visible,
      soakSteps: state.rainWalk, umbrella: state.umbrella
    };
  },
  stepRain: function (secs) {
    var dt = 1 / 30;
    for (var i = 0; i < Math.round((secs || 1) / dt); i++) updateRain(dt);
    return this.rain();
  },
  records: function () {
    var out = {};
    for (var i = 0; i < ACH.length; i++) out[ACH[i].id] = state.ach[ACH[i].id] || 0;
    return { got: recCount(), of: ACH.length, ids: out };
  },
  hustle: function () {
    return { left: hustleLeft(), day: state.hustleDay, count: state.hustleCount, money: state.money, umbrella: state.umbrella };
  },
  doHustle: function (id) {
    for (var i = 0; i < HUSTLES.length; i++) if (HUSTLES[i].id === id) { doHustle(HUSTLES[i]); return this.hustle(); }
    return 'no such gig';
  },
  sfxState: function () { return { on: sfxOn, ctx: AC ? AC.state : 'not-created' }; },
  enter: function (id) { enterInterior(id); return 'inside ' + state.interior; },
  exit: function () { exitInterior(); return state.interior ? 'still inside' : 'outside'; },
  spot: function (id) {
    if (!state.interior) return 'not inside';
    var sp = INTERIORS[state.interior].spots;
    for (var i = 0; i < sp.length; i++) {
      if (sp[i].id === id) { sp[i].open(); return true; }
    }
    return false;
  },
  begin: function (name, shirt, gender) { resetState(name, shirt, createSel.college || 'CBAS', createSel.dept || 'csc', createSel.program || 'B.Sc. Computer Science', gender || createSel.gender); enterPlay(); },
  setGender: function (g) {
    state.gender = g === 'f' ? 'f' : 'm';
    state.begNight = 0;
    syncLook(); updateHUD(); save();
    return state.gender + ' · ' + hostelTag();
  },
  setClock: function (h, m) { state.clock = (h % 24) * 60 + (m || 0); updateHUD(); save(); },
  setTime: function (h, m) { return this.setClock(h, m); },
  chapelStats: function () { return chapelStats(); },
  vigil: function () { return { today: vigilToday(), open: vigilOpen(), night: state.vigilNight, energy: state.energy }; },
  toggleTimetable: toggleTimetable,
  dayEvents: dayEvents,
  debug: {
    advanceSlot: advanceSlot,
    advanceTime: function (mins) { advanceTime(mins); chapelMissCheck(); return fmtClock() + ' day ' + state.day; },
    rollUtilities: rollUtilities,
    updatePrompt: updatePrompt,
    gateVisible: function () { return !!gateMesh && gateMesh.visible; },
    mirrorVisible: function () { return !!mirrorMesh && mirrorMesh.visible; },
    mirrorPos: function () { return mirrorMesh ? { x: mirrorMesh.position.x, y: mirrorMesh.position.y, z: mirrorMesh.position.z } : null; },
    playerInfo: function () {
      var n = 0;
      playerG.traverse(function () { n++; });
      return { gender: pParts.gender, objects: n };
    },
    drawMinimap: drawMinimap,
    confine: function (x, z) {
      state.px = x; state.pz = z; confine();
      return { px: Math.round(state.px * 100) / 100, pz: Math.round(state.pz * 100) / 100, warned: boundaryWarned };
    },
    objects: function () {
      var c = { meshes: 0, colliders: campusColliders.length, buildings: buildings.length };
      campusRoot.traverse(function (o) { if (o.isMesh) c.meshes++; });
      return c;
    },
    crowd: function (sim) {
      /* the rAF loop stops while the tab is hidden, so tests can drive the crowd
         by hand: crowd(20) runs twenty seconds of walking before reporting */
      if (sim) { var dt = 1 / 30; for (var s = 0; s < Math.round(sim / dt); s++) updateCrowd(dt); }
      var band = crowdBand(), live = [], stuck = 0, onTop = 0, far = 0;
      for (var i = 0; i < npcs.length; i++) {
        if (!npcs[i].live) continue;
        if (blockedAt(npcs[i].x, npcs[i].z, 0.3)) stuck++;
        if (Math.hypot(npcs[i].x - state.px, npcs[i].z - state.pz) < 2.2) onTop++;
        if (npcs[i].zone && Math.hypot(npcs[i].x - npcs[i].zone.x, npcs[i].z - npcs[i].zone.z) > 60) far++;
        live.push({
          id: npcs[i].id,
          name: npcs[i].name, kind: npcs[i].kind, girl: npcs[i].girl,
          zone: npcs[i].zone ? npcs[i].zone.id : null, state: npcs[i].state,
          buddy: isBuddy(npcs[i]), wave: Math.round(npcs[i].wave * 100) / 100,
          x: Math.round(npcs[i].x * 10) / 10, z: Math.round(npcs[i].z * 10) / 10
        });
      }
      return {
        band: band.name, dens: band.dens, want: crowdWant(),
        live: live.length, zones: crowdZones.length, parts: npcParts.length,
        stuck: stuck, onTop: onTop, drifted: far, people: live
      };
    },
    fx: function () {
      /* the v0.21 effects are all invisible to the old probes — this is the surface
         that lets a test count them instead of guessing from a screenshot */
      var waving = 0, dust = 0, pools = 0;
      for (var i = 0; i < npcs.length; i++) if (npcs[i].live && npcs[i].wave > 0) waving++;
      for (var d = 0; d < dustPool.length; d++) if (dustPool[d].life > 0) dust++;
      for (var p = 0; p < lampPools.length; p++) if (lampPools[p].visible) pools++;
      return {
        clouds: clouds.length, birds: birds.length, sway: swayList.length,
        skyOn: skyGroup ? skyGroup.visible : false,
        flockOn: flock ? flock.visible : false,
        domeY: skyGroup ? Math.round(skyGroup.position.y * 10) / 10 : 0,
        waving: waving, dust: dust, pools: pools,
        lampL: Math.round(lampPoolL * 100) / 100,
        buddies: buddyCount(), greetCool: Math.round(greetCool * 10) / 10,
        sunAlt: Math.round(SKY_L.alt * 100) / 100, moon: Math.round(SKY_L.moon * 100) / 100
      };
    },
    cam: function (yaw, dist) {
      if (dist !== undefined) zoomCam(dist);
      if (yaw !== undefined) {
        CAM.yaw = yaw;
        if (state.interior) CAM.yaw = clamp(CAM.yaw, -1.75, 1.75);
      }
      updateCamera(1);
      var r = function (v) { return Math.round(v * 10) / 10; };
      return {
        yaw: r(CAM.yaw), dist: r(CAM.dist),
        pos: [r(camera.position.x), r(camera.position.y), r(camera.position.z)]
      };
    },
    step: function (dt) {
      /* the rAF loop stops while the tab is hidden, so input tests drive one frame */
      movePlayer(dt); updateCamera(dt);
      var r = function (v) { return Math.round(v * 100) / 100; };
      return { px: r(state.px), pz: r(state.pz), rot: r(state.rot), camYaw: r(CAM.yaw) };
    },
    maxKnowledge: function () { COURSES.forEach(function (c) { state.knowledge[c.id] = 95; }); },
    writeAllExams: function () {
      while (state.examIndex < EXAM_ORDER.length) {
        var id = EXAM_ORDER[state.examIndex];
        state.examResults.push({ id: id, score: clamp(state.knowledge[id] + 5, 0, 100), missed: false });
        state.examIndex++;
      }
      showResults();
    }
  }
};
})();
