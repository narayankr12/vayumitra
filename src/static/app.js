/* VayuMitra — rock-solid, zero-jitter bilingual companion UI (EN / हिं) */
const $ = (id) => document.getElementById(id);
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

const D = {
  "Clearing the smog…":"स्मॉग हटा रहे हैं…","24h Curve":"24 घंटे का कर्व","Planner":"प्लानर","Simulator":"सिमुलेटर","Routines":"रूटीन","Dark":"डार्क","Light":"लाइट",
  "Winter smog · Urban air · Your family":"सर्दी का स्मॉग · शहरी हवा · आपका परिवार",
  "Breathe":"सांस","easy,":"लो,","stay":"बेफिक्र","worry-free.":"रहो.",
  "Hi, I'm Vayu, your air-quality companion. I tell you when it's safe to step out, how to keep your home air clean, and how much CO₂ and PM2.5 your small changes save.":"नमस्ते, मैं वायु हूँ, आपकी वायु-गुणवत्ता साथी। मैं बताती हूँ कि बाहर निकलना कब सुरक्षित है, घर की हवा कैसे साफ़ रखें और आपके छोटे बदलाव कितना CO₂ और PM2.5 बचाते हैं।",
  "Build my plan":"मेरा प्लान बनाओ","Today's smog curve":"आज का स्मॉग कर्व",
  "Kolkata":"कोलकाता","Delhi":"दिल्ली","Patna":"पटना","Mumbai":"मुंबई","Bengaluru":"बेंगलुरु",
  "Safer window":"सुरक्षित समय","Mask":"मास्क","Weekly cut":"साप्ताहिक कटौती","Safer Window":"सुरक्षित विंडो","Inversion Peak":"इनवर्जन पीक",
  "Winter inversion telemetry":"सर्दी की इनवर्जन टेलीमेट्री","24-Hour Smog Curve":"24 घंटे का स्मॉग कर्व",
  "Cold nights trap smoke near the ground. See the morning and evening peaks and the safer midday window.":"ठंडी रातों में धुआं ज़मीन के पास फंस जाता है। सुबह-शाम के पीक और दोपहर की सुरक्षित विंडो देखें।",
  "Inversion peak":"इनवर्जन पीक","Moderate":"मध्यम",
  "Personalised action engine":"आपके लिए एक्शन इंजन","Your Smog Action Plan":"आपका स्मॉग एक्शन प्लान",
  "Tell us your city, home and commute, and Vayu will build your plan.":"अपना शहर, घर और आने-जाने का तरीका बताइए, वायु आपके लिए प्लान बनाएगी।",
  "Household & Commute":"परिवार और आवागमन","City / Neighborhood":"शहर / इलाका","Household Profile":"परिवार का प्रोफ़ाइल","Primary Commute":"मुख्य आवागमन","Home Setup":"घर की व्यवस्था",
  "Family with Kids & Elderly":"बच्चों और बुज़ुर्गों वाला परिवार","Asthma / Respiratory Sensitive":"अस्थमा / सांस की संवेदनशीलता","Working Professionals":"कामकाजी लोग","College Student / Hostel":"कॉलेज छात्र / हॉस्टल",
  "Solo Car / Cab":"अकेले कार / कैब","Two-Wheeler":"दोपहिया","Metro / Public Bus":"मेट्रो / बस","Walking / Cycling":"पैदल / साइकिल",
  "Apartment with LPG Gas Stove":"LPG गैस चूल्हे वाला अपार्टमेंट","Ground-Floor Home near Main Road":"मुख्य सड़क के पास ग्राउंड-फ्लोर घर","Apartment with Induction & Exhaust":"इंडक्शन और एग्ज़ॉस्ट वाला अपार्टमेंट","Shared Hostel Room":"साझा हॉस्टल कमरा",
  "Generate Action Plan":"एक्शन प्लान बनाएं","Smog Risk Advisory":"स्मॉग जोखिम सलाह","AI Guided":"AI गाइडेड","Vayu is preparing your advisory…":"वायु आपकी सलाह तैयार कर रही है…",
  "Direct Impact Simulator":"डायरेक्ट इम्पैक्ट सिमुलेटर","Live":"लाइव","Tick a swap and your weekly CO₂ and PM2.5 exposure update live.":"कोई स्वैप चुनें, साप्ताहिक CO₂ और PM2.5 एक्सपोज़र तुरंत बदल जाएगा।",
  "CO₂ saved / week":"प्रति सप्ताह CO₂ बचत","PM2.5 exposure cut":"PM2.5 एक्सपोज़र में कमी","Projected PM2.5":"अनुमानित PM2.5",
  "Daily protocols":"दैनिक प्रोटोकॉल","Routines & Indoor Protection":"रूटीन और घर के अंदर सुरक्षा","Time-slot routines, indoor air hacks and sustainable swaps.":"समय-आधारित रूटीन, घर की हवा के उपाय और टिकाऊ विकल्प।",
  "Schedule":"शेड्यूल","Low-Emission Routines":"कम-उत्सर्जन रूटीन","Indoor Air":"घर की हवा","Indoor Air Hacks":"घर की हवा के उपाय","Direct Impact":"सीधा असर","Sustainable Alternatives":"टिकाऊ विकल्प",
  "Household & neighbourhood":"परिवार और मोहल्ला","Family Smog Playbook":"परिवार का स्मॉग प्लेबुक","Three simple shields for kids, elders and the neighbourhood.":"बच्चों, बुज़ुर्गों और मोहल्ले के लिए तीन आसान कवच।",
  "01 · Care":"01 · देखभाल","Kids, Elderly & Asthma":"बच्चे, बुज़ुर्ग और अस्थमा","Keep kids' play indoors during inversion peaks, watch for morning coughing, and keep indoor humidity at 40–55%.":"इनवर्जन पीक में बच्चों का खेल घर के अंदर रखें, सुबह की खांसी पर नज़र रखें और घर में नमी 40–55% रखें।",
  "02 · Home":"02 · घर","Zero-Smoke Habits":"धुआं-मुक्त आदतें","Avoid incense and candles in closed rooms, run the chimney while cooking, and use a damp cloth instead of a dry broom.":"बंद कमरों में अगरबत्ती/मोमबत्ती से बचें, खाना बनाते समय चिमनी चलाएं और झाड़ू की जगह गीला कपड़ा इस्तेमाल करें।",
  "03 · Community":"03 · समुदाय","Neighbourhood Emission Cut":"मोहल्ले में उत्सर्जन कटौती","Carpool, report waste and leaf burning, and support clean-fuel transit and composting.":"कारपूल करें, कचरा/पत्ते जलाने की शिकायत करें और क्लीन-फ्यूल ट्रांसपोर्ट व कम्पोस्टिंग को बढ़ावा दें।",
  "Skip to planner":"प्लानर पर जाएं","Vayu is right here!":"वायु यहीं है!","Hello! I'm Vayu.":"नमस्ते! मैं वायु हूँ।",
  "Tap any bar for details":"विवरण के लिए किसी बार को दबाएं",
  "VayuMitra · Clean air, every family":"वायुमित्र · साफ़ हवा, हर परिवार",
  "Good":"अच्छा","Satisfactory":"संतोषजनक","Poor":"खराब","Very Poor":"बहुत खराब","Severe":"गंभीर",
  "Smog":"स्मॉग","Smog Plume":"स्मॉग प्लूम","Peak Smog":"सबसे ज़्यादा स्मॉग","Optional":"वैकल्पिक","N95 recommended":"N95 बेहतर","N95 / FFP2 must":"N95 / FFP2 ज़रूरी","Offline Engine":"ऑफ़लाइन इंजन",
  "Moderate dispersion · watch rush-hour corridors":"हवा मध्यम बिखरी है · भीड़ वाले रास्तों से सावधान","Elevated smog layer · morning & evening inversion":"स्मॉग की परत ऊँची है · सुबह-शाम इनवर्जन","Heavy particulate layer · limit outdoor exposure":"कणों की भारी परत · बाहर कम रहें","Dense smog plume · high particulate stagnation":"घना स्मॉग · कण हवा में ठहरे हुए"
};

let lang = (() => { try { return localStorage.getItem("vayumitra-lang"); } catch (e) { return null; } })() || "en";
const t = (s) => (lang === "hi" && D[s]) || s;
const L = (en, hi) => (lang === "hi" ? hi : en);

const form = $("assistant-form"), cityInput = $("city-input"), formError = $("form-error");
const resultsRegion = $("results-region"), loadingSkeleton = $("loading-skeleton");
let currentBaselinePm25 = 128, currentSwaps = [], smogFactor = 0.65, lastData = null, curTipId = "", saidFor = "";

/* Static-text translation */
const tnodes = [];
(function collect() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && !/SCRIPT|STYLE/.test(n.parentElement.tagName) && n.nodeValue.trim() ? 1 : 2)
  });
  let n;
  while ((n = w.nextNode())) {
    const k = n.nodeValue.trim();
    if (D[k]) tnodes.push({ n, k, pre: n.nodeValue.match(/^\s*/)[0], post: n.nodeValue.match(/\s*$/)[0] });
  }
})();

function applyStatic() {
  tnodes.forEach((o) => { o.n.nodeValue = o.pre + (lang === "hi" ? D[o.k] : o.k) + o.post; });
  cityInput.placeholder = L("e.g., Kolkata, Delhi, Patna", "जैसे: Kolkata, Delhi, Patna");
  document.documentElement.lang = lang;
  [["lang-en", "en"], ["lang-hi", "hi"]].forEach(([id, k]) => {
    $(id).classList.toggle("active", lang === k);
    $(id).setAttribute("aria-pressed", String(lang === k));
  });
}

function setLang(l) {
  if (lang === l) return;
  lang = l;
  try { localStorage.setItem("vayumitra-lang", l); } catch (e) {}
  applyStatic();
  saidFor = "";
  if (curTipId) guideSay(curTipId);
  if (lastData) fetchRecommendations(true); else say(t("Hello! I'm Vayu."));
}
$("lang-en").onclick = () => setLang("en");
$("lang-hi").onclick = () => setLang("hi");

/* Theme */
function applyTheme(m) {
  document.documentElement.dataset.theme = m;
  try { localStorage.setItem("vayumitra-theme", m); } catch (e) {}
  [["theme-dark-btn", "dark"], ["theme-light-btn", "light"]].forEach(([id, k]) => {
    $(id).classList.toggle("active", m === k);
    $(id).setAttribute("aria-pressed", String(m === k));
  });
}
$("theme-dark-btn").onclick = () => applyTheme("dark");
$("theme-light-btn").onclick = () => applyTheme("light");

/* Vayu speech bubble — sized up front via ghost span so typing causes zero layout shift */
const SAY = {
  en: {
    moderate: ["The air is fine today. The mask can come down, but watch sensitive family members.", "A good day for an outdoor walk."],
    poor: ["The air is heavy. Wear an N95 outdoors.", "Finish errands in the midday safe window."],
    verypoor: ["Thick smog. Keep kids and elders indoors.", "Keep windows shut and run an air cleaner or damp-mop."],
    severe: ["Severe smog! Stay inside. If you must go out, an N95 is a must.", "Skip outdoor exercise today."]
  },
  hi: {
    moderate: ["आज हवा ठीक है। मास्क नीचे कर सकते हैं, पर संवेदनशील सदस्यों का ध्यान रखें।", "बाहर टहलने के लिए अच्छा दिन है।"],
    poor: ["हवा भारी है। बाहर N95 पहनें।", "दोपहर की सुरक्षित विंडो में काम निपटा लें।"],
    verypoor: ["स्मॉग घना है। बच्चों और बुज़ुर्गों को घर में रखें।", "खिड़कियां बंद रखें, एयर-क्लीनर या गीला पोछा चलाएं।"],
    severe: ["गंभीर स्मॉग! घर में रहें। निकलना ज़रूरी हो तो N95 पक्का पहनें।", "आज बाहर की कसरत छोड़ दें।"]
  }
};
let typer;
function say(text) {
  const b = $("bubble"), box = $("bubble-text");
  b.classList.add("swap");
  clearInterval(typer);
  b.setAttribute("aria-label", text);
  box.innerHTML = "";
  const gh = document.createElement("span"), tp = document.createElement("span");
  gh.className = "gh"; gh.textContent = text;
  tp.className = "tp"; tp.setAttribute("aria-hidden", "true");
  box.append(gh, tp);
  if (REDUCED) { tp.textContent = text; return; }
  let i = 0;
  typer = setInterval(() => {
    tp.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(typer);
  }, 20);
}
function guideSay(id) {
  if (curTipId === id && $("guide-text").textContent === TIPS[id][lang]) return;
  curTipId = id;
  $("guide-text").textContent = TIPS[id][lang];
}

/* Static SVG skyline */
(function skyline() {
  let x = 0, out = "", s = 7;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  while (x < 600) {
    const w = 18 + rnd() * 34, h = 60 + rnd() * 190;
    out += `<rect x="${x}" y="${300 - h}" width="${w}" height="${h}"/>`;
    if (rnd() > .6) out += `<rect x="${x + w / 2 - 1.5}" y="${300 - h - 22}" width="3" height="22"/>`;
    x += w + 3;
  }
  $("skyline").innerHTML = out;
})();

/* Lightweight background smog canvas (30fps, pauses when tab hidden) */
function initSmog() {
  const c = $("smog-3d-canvas");
  if (REDUCED) return;
  const ctx = c.getContext("2d");
  let W = 0, H = 0, tmr;
  const size = () => {
    if (innerWidth === W && innerHeight === H) return;
    W = c.width = innerWidth;
    H = c.height = innerHeight;
  };
  size();
  addEventListener("resize", () => { clearTimeout(tmr); tmr = setTimeout(size, 200); });
  const puffs = Array.from({ length: 14 }, (_, i) => {
    const d = .4 + (i % 4) * .2;
    return { x: Math.random() * W, y: H * (.1 + Math.random() * .8), r: (80 + Math.random() * 110) * d, d, vx: (.1 + Math.random() * .2) * d, ph: Math.random() * 6.28 };
  });
  let last = 0;
  (function draw(now) {
    requestAnimationFrame(draw);
    if (document.hidden || now - last < 33) return;
    last = now;
    ctx.clearRect(0, 0, W, H);
    const dark = document.documentElement.dataset.theme !== "light";
    const rgb = smogFactor > .8 ? "150,80,48" : smogFactor > .5 ? "130,100,70" : "70,110,100";
    puffs.forEach((p) => {
      p.x += p.vx * (.5 + smogFactor) * 2;
      p.y += Math.sin(now * .0005 + p.ph) * .3;
      if (p.x - p.r > W) p.x = -p.r;
      const a = Math.min(.16, (.03 + p.d * .04) * (.4 + smogFactor)) * (dark ? 1 : .7);
      const g = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(${rgb},${a})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    });
  })(0);
}

function animateNumber(el, target, suffix = "", dec = 1, dur = 450) {
  const from = parseFloat(el.dataset.val || "0") || 0, t0 = performance.now();
  el.dataset.val = String(target);
  (function step(now) {
    const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = `${(from + (target - from) * e).toFixed(dec)}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

function updatePollutionSeverity(p) {
  const aqi = p.aqi;
  let key = "moderate", note = "Moderate dispersion · watch rush-hour corridors";
  smogFactor = .32;
  if (aqi >= 380) { key = "severe"; smogFactor = 1; note = "Dense smog plume · high particulate stagnation"; }
  else if (aqi >= 300) { key = "verypoor"; smogFactor = .84; note = "Heavy particulate layer · limit outdoor exposure"; }
  else if (aqi >= 200) { key = "poor"; smogFactor = .65; note = "Elevated smog layer · morning & evening inversion"; }
  document.documentElement.dataset.severity = key;
  $("nav-alert-label").textContent = `${t("Smog")}: ${t(p.category)}`;
  $("hero-severity-tag").textContent = `${t(p.category)} · ${t("Smog Plume")}`;
  $("hero-plume-note").textContent = t(note);
  $("hero-mask-tip").textContent = t(key === "moderate" ? "Optional" : key === "poor" ? "N95 recommended" : "N95 / FFP2 must");
  $("gauge-arc").style.strokeDashoffset = (301.6 * (1 - Math.min(aqi / 500, 1))).toFixed(1);
  animateNumber($("banner-aqi-num"), aqi, "", 0, 800);
  if (saidFor !== p.city + key + lang) {
    saidFor = p.city + key + lang;
    say(`${t(p.city)}: ${SAY[lang][key][0]}`);
  }
}

document.querySelectorAll(".city-pill").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".city-pill").forEach((c) => c.classList.remove("active"));
  b.classList.add("active");
  cityInput.value = b.dataset.city;
  fetchRecommendations();
}));

function updateLiveImpactMetrics() {
  const ids = new Set([...document.querySelectorAll(".swap-checkbox:checked")].map((b) => b.value));
  const act = currentSwaps.filter((s) => ids.has(s.id));
  const co2 = act.reduce((a, s) => a + s.co2_saved_kg_week, 0);
  let rem = 1;
  act.forEach((s) => (rem *= 1 - s.pm25_reduction_pct / 100));
  const pct = Math.min((1 - rem) * 100, 85), proj = Math.max(currentBaselinePm25 * (1 - pct / 100), 12);
  animateNumber($("metric-co2"), co2, " kg");
  animateNumber($("metric-pm25-pct"), pct, "%");
  animateNumber($("metric-projected-pm25"), proj, " µg/m³");
  $("hero-impact-preview").textContent = `-${co2.toFixed(1)} kg CO₂`;
  $("hero-pm25-cut-preview").textContent = `${pct.toFixed(1)}% ${L("personal PM2.5 cut", "व्यक्तिगत PM2.5 में कमी")}`;
  $("impact-progress-bar").style.width = `${pct.toFixed(1)}%`;
}

function renderChecklist(swaps, keep) {
  currentSwaps = swaps;
  const box = $("swap-checklist");
  box.innerHTML = "";
  swaps.forEach((s) => {
    const l = document.createElement("label"); l.className = "swap-item";
    const cb = document.createElement("input"); cb.type = "checkbox"; cb.className = "swap-checkbox"; cb.value = s.id;
    cb.checked = keep ? keep.has(s.id) : Boolean(s.selected);
    cb.addEventListener("change", () => {
      updateLiveImpactMetrics();
      if (cb.checked) say(L(`Nice! ${s.title} saves ${s.co2_saved_kg_week} kg CO₂ a week.`, `वाह! ${s.title} से हर हफ़्ते ${s.co2_saved_kg_week} किलो CO₂ बचेगा।`));
    });
    const w = document.createElement("div"), ti = document.createElement("span"), d = document.createElement("div");
    ti.className = "swap-title";
    ti.textContent = `${s.title} (-${s.co2_saved_kg_week} kg CO₂/wk · -${s.pm25_reduction_pct}% PM2.5)`;
    d.className = "swap-desc";
    d.textContent = s.direct_impact_summary;
    w.append(ti, d);
    l.append(cb, w);
    box.append(l);
  });
  updateLiveImpactMetrics();
}

function renderList(id, items, fmt) {
  const ul = $(id);
  ul.innerHTML = "";
  items.forEach((it) => {
    const { heading, detail } = fmt(it), li = document.createElement("li"), a = document.createElement("strong"), b = document.createElement("span");
    a.textContent = heading;
    b.textContent = detail;
    li.append(a, b);
    ul.append(li);
  });
}

/* Interactive 24-hour curve */
const HOURLY = [.76,.72,.70,.74,.82,.92,1,1.04,.98,.86,.72,.58,.46,.42,.44,.50,.62,.78,.94,1.02,.98,.90,.84,.79];
const ZONE = { peak: ["Inversion Peak", "#ef4444"], mid: ["Moderate", "#f59e0b"], safe: ["Safer Window", "#34d399"] };
const ADVICE = {
  peak: { en: "Smog is at its worst. Keep windows shut, skip outdoor exercise, and wear an N95 if you must go out.", hi: "स्मॉग सबसे ज़्यादा है। खिड़कियां बंद रखें, बाहर कसरत न करें और निकलना पड़े तो N95 पहनें।" },
  mid: { en: "Air is moderately polluted. Short errands are fine with a mask; limit long outdoor activity.", hi: "हवा मध्यम प्रदूषित है। मास्क के साथ छोटे काम ठीक हैं; लंबी बाहरी गतिविधि कम करें।" },
  safe: { en: "Best window of the day. Good for brief cross-ventilation, errands and short outdoor time for kids.", hi: "दिन का सबसे अच्छा समय। थोड़ी देर खिड़की खोलने, काम निपटाने और बच्चों के छोटे आउटडोर समय के लिए ठीक।" }
};
let selHour = new Date().getHours(), hourBase = 128;
const zoneOf = (w) => (w >= .88 ? "peak" : w <= .58 ? "safe" : "mid");
const hh = (h) => String(h % 24).padStart(2, "0") + ":00";

function showHour(h) {
  selHour = h;
  const w = HOURLY[h], z = zoneOf(w), pm = Math.round(hourBase * w), d = $("hour-detail");
  d.style.setProperty("--zc", ZONE[z][1]);
  const peakPm = Math.round(hourBase * Math.max(...HOURLY));
  d.innerHTML = "";
  const main = document.createElement("div"); main.className = "hd-main";
  const tm = document.createElement("div"); tm.className = "hd-time"; tm.textContent = `${hh(h)} – ${hh(h + 1)}`;
  const chip = document.createElement("div");
  const cs = document.createElement("span"); cs.className = "hd-chip"; cs.textContent = t(ZONE[z][0]); chip.append(cs);
  if (h === new Date().getHours()) {
    const n = document.createElement("span"); n.className = "hd-sub"; n.textContent = L("Now", "अभी"); chip.append(n);
  }
  main.append(tm, chip);
  const sub = document.createElement("div"); sub.className = "hd-sub";
  sub.textContent = `${L("Estimated PM2.5", "अनुमानित PM2.5")}: ~${pm} µg/m³ · ${Math.round((pm / peakPm) * 100)}% ${L("of today's peak", "आज के पीक का")}`;
  const adv = document.createElement("p"); adv.className = "hd-advice"; adv.textContent = ADVICE[z][lang];
  d.append(main, sub, adv);
  document.querySelectorAll(".hour-col").forEach((c) => c.classList.toggle("sel", Number(c.dataset.h) === h));
}

document.querySelectorAll(".legend .lg").forEach((b) => b.addEventListener("click", () => {
  const box = $("hourly-bars"), on = !b.classList.contains("on");
  document.querySelectorAll(".legend .lg").forEach((x) => x.classList.remove("on"));
  box.classList.remove("f-peak", "f-mid", "f-safe");
  if (on) { b.classList.add("on"); box.classList.add("f-" + b.dataset.z); }
}));

function renderHourlySmogCurve(p, instant) {
  const box = $("hourly-bars");
  box.innerHTML = "";
  hourBase = Math.max(p.pm25, 45);
  const nowH = new Date().getHours();
  HOURLY.forEach((w, h) => {
    const z = zoneOf(w), hp = Math.max(16, Math.min(100, Math.round(w * 95)));
    const col = document.createElement("div");
    col.className = `hour-col z-${z}${h === nowH ? " now" : ""}`;
    col.dataset.h = h;
    col.tabIndex = 0;
    col.setAttribute("role", "listitem");
    col.setAttribute("aria-label", `${hh(h)}, ~${Math.round(hourBase * w)} µg/m³, ${t(ZONE[z][0])}`);
    col.style.setProperty("--i", h);
    col.innerHTML = `<div class="hour-bar-wrap"><div class="hour-bar ${z}"${instant ? ` style="height:${hp}%;transition:none"` : ""}></div></div><span class="hour-label">${h % 3 === 0 || h === nowH ? String(h).padStart(2, "0") + "h" : "·"}</span>`;
    col.addEventListener("click", () => showHour(h));
    col.addEventListener("focus", () => showHour(h));
    col.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") showHour(h); });
    col.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showHour(h); } });
    box.append(col);
    if (!instant) {
      const bar = col.querySelector(".hour-bar");
      requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.height = hp + "%")));
    }
  });
  showHour(selHour);
}

function renderData(data, relang) {
  const p = data.impact.city_profile;
  currentBaselinePm25 = p.pm25;
  const keep = relang ? new Set([...document.querySelectorAll(".swap-checkbox:checked")].map((b) => b.value)) : null;
  $("hero-city-name").textContent = t(p.city);
  $("hero-pm25-label").textContent = `PM2.5 ${p.pm25} µg/m³`;
  $("hero-pm10-label").textContent = `${p.pm10.toFixed(0)} µg/m³`;
  $("hero-peak-window").textContent = `${t("Peak Smog")}: ${p.peak_smog_window}`;
  $("hero-safer-window").textContent = p.safer_window;
  renderHourlySmogCurve(p, relang);
  $("plan-source-tag").textContent = data.plan.source === "gemini-2.5-flash" ? "Gemini 2.5 Flash" : t("Offline Engine");
  updatePollutionSeverity(p);
  $("risk-summary").textContent = data.plan.smog_risk_summary;
  renderChecklist(data.impact.available_swaps, keep);
  renderList("routines-list", data.plan.low_emission_routines, (r) => ({ heading: `${r.time_slot} — ${r.action}`, detail: r.benefit }));
  renderList("hacks-list", data.plan.indoor_air_quality_hacks, (h) => ({ heading: `[${h.tier}] ${h.title}`, detail: h.steps }));
  renderList("alternatives-list", data.plan.sustainable_alternatives, (a) => ({ heading: a.swap, detail: a.direct_impact }));
}

async function fetchRecommendations(keep = false) {
  formError.hidden = true;
  const city = cityInput.value.trim();
  if (city.length < 2) {
    formError.textContent = L("Please enter a valid city name (at least 2 characters).", "कृपया सही शहर का नाम लिखें (कम से कम 2 अक्षर)।");
    formError.hidden = false;
    return;
  }
  const btn = $("submit-btn"); if (btn) { btn.disabled = true; btn.textContent = L("Generating…", "बन रहा है…"); } resultsRegion.setAttribute("aria-busy", "true");
  loadingSkeleton.hidden = false;
  say(L("One moment, building your plan…", "एक पल, आपका प्लान बन रहा है…"));
  try {
    const res = await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        city,
        household_type: $("household-select").value,
        commute_mode: $("commute-select").value,
        housing_type: $("housing-select").value,
        language: lang
      })
    });
    if (!res.ok) {
      const e = await res.json().catch(() => ({}));
      throw new Error(typeof e.detail === "string" ? e.detail : L("Please check your inputs and try again.", "कृपया अपनी जानकारी जाँचकर फिर कोशिश करें।"));
    }
    lastData = await res.json();
    saidFor = "";
    renderData(lastData, keep === true);
  } catch (err) {
    formError.textContent = err.message;
    formError.hidden = false;
    say(L("Oops, something went wrong. Please try again.", "ओह, कुछ गड़बड़ हो गई। फिर से कोशिश करें।"));
  } finally {
    loadingSkeleton.hidden = true;
    resultsRegion.setAttribute("aria-busy", "false"); const btn2 = $("submit-btn"); if (btn2) { btn2.disabled = false; btn2.textContent = t("Generate Action Plan"); }
  }
}
form.addEventListener("submit", (e) => { e.preventDefault(); fetchRecommendations(); });

/* One-way scroll reveal + debounced guide tip (cannot oscillate) */
const TIPS = {
  "hourly-smog": { en: "Look, the green midday bars are the safest.", hi: "देखिए, दोपहर की हरी बार सबसे सुरक्षित हैं।" },
  planner: { en: "Fill in your details and I'll build the plan!", hi: "अपनी जानकारी भरिए, मैं प्लान बनाती हूँ!" },
  simulator: { en: "Tick the swaps and watch the impact live.", hi: "स्वैप चुनिए और असर लाइव देखिए।" },
  routines: { en: "Small routines, big difference.", hi: "छोटे रूटीन, बड़ा फ़र्क।" },
  playbook: { en: "Your family's shield is right here.", hi: "आपके परिवार का कवच यहीं है।" }
};

const io = new IntersectionObserver((es) => {
  es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: .1, rootMargin: "0px 0px -30px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

let tipTimer;
const io2 = new IntersectionObserver((es) => {
  const vis = es.find((e) => e.isIntersecting && TIPS[e.target.id]);
  if (!vis) return;
  clearTimeout(tipTimer);
  tipTimer = setTimeout(() => guideSay(vis.target.id), 180);
}, { threshold: .35 });
Object.keys(TIPS).forEach((id) => $(id) && io2.observe($(id)));

applyTheme((() => { try { return localStorage.getItem("vayumitra-theme"); } catch (e) { return null; } })() || "dark");
applyStatic();
// initSmog();
fetchRecommendations();



