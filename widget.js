// فهد القناعي • ويدجت مواقيت الصلاة وآية اليوم (Scriptable)
// يشتغل على الشاشة الرئيسية (صغير / متوسط) وشاشة القفل (مستطيل / دائري / سطر)
// شاشة القفل (مستطيل): آية أو ذكر أو دعاء يتبدّل كل ساعة
// المدينة: الكويت • طريقة الأوقاف الكويتية (فجر 18° • عشاء 17.5°)

const CITY = { name: "الكويت", lat: 29.3759, lng: 47.9774, tz: 3 };
const METHOD = { fajr: 18, isha: 17.5 };
const ADJ = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
// تعديل بدون لصق: اضغط مطوّل على الويدجت ← Edit Widget ← Parameter واكتب الدقايق بالترتيب
// فجر,ظهر,عصر,مغرب,عشاء   مثال: 0,-1,0,0,0
try { const p = String(args.widgetParameter || "").split(/[,،\s]+/).filter(x => x !== "" && !isNaN(Number(x))).map(Number);
  ["fajr","dhuhr","asr","maghrib","isha"].forEach((k, i) => { if (Number.isFinite(p[i])) ADJ[k] = p[i]; }); } catch (e) {}

const NAMES = { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" };
const FARD = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const VERSES = [
  ["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "الرعد ٢٨"],
  ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", "الشرح ٥"],
  ["وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", "الطلاق ٣"],
  ["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", "البقرة ٢٨٦"],
  ["وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", "البقرة ١٨٦"],
  ["فَاذْكُرُونِي أَذْكُرْكُمْ", "البقرة ١٥٢"],
  ["وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ", "النحل ١٢٧"],
  ["لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", "إبراهيم ٧"],
  ["لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", "الزمر ٥٣"],
  ["وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", "الضحى ٥"],
  ["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "البقرة ١٥٣"],
  ["رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي", "طه ٢٥–٢٦"],
  ["وَقُل رَّبِّ زِدْنِي عِلْمًا", "طه ١١٤"],
  ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "آل عمران ١٧٣"],
  ["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ", "الحديد ٤"],
  ["إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ", "الأعراف ٥٦"],
  ["وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ", "البقرة ٢١٦"],
  ["لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", "التوبة ٤٠"],
  ["وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", "هود ٨٨"]
];

// أذكار وأدعية قصيرة تتناوب مع الآيات على شاشة القفل
const ADHKAR = [
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ", "ذكر • البخاري ومسلم"],
  ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "ذكر • البخاري ومسلم"],
  ["أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", "استغفار • البخاري"],
  ["اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", "صلاة على النبي ﷺ"],
  ["سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ", "ذكر • مسلم"],
  ["لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "دعاء • الأنبياء ٨٧"],
  ["حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ", "دعاء • التوبة ١٢٩"],
  ["رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ", "دعاء • نوح ٢٨"],
  ["يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", "دعاء • الترمذي"],
  ["اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", "دعاء • الترمذي"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا", "دعاء • ابن ماجه"],
  ["اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", "دعاء • الترمذي"],
  ["رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا", "دعاء • آل عمران ٨"],
  ["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", "دعاء • النسائي"]
];
// يتناوب: آية، ذكر، آية، ذكر... ويتغيّر كل ساعة
const ROTATION = [];
for (let i = 0; i < Math.max(VERSES.length, ADHKAR.length); i++) {
  if (VERSES[i]) ROTATION.push([VERSES[i][0], VERSES[i][1], true]);
  if (ADHKAR[i]) ROTATION.push([ADHKAR[i][0], ADHKAR[i][1], false]);
}

// ---------- حساب المواقيت ----------
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R), tan = d => Math.tan(d * D2R);
const asin = x => R2D * Math.asin(x), acos = x => R2D * Math.acos(Math.max(-1, Math.min(1, x)));
const atan2 = (y, x) => R2D * Math.atan2(y, x), acot = x => R2D * Math.atan(1 / x);
const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
function sunPos(jd) { const D = jd - 2451545; const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360); const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360); const e = 23.439 - 0.00000036 * D; const RA = atan2(cos(e) * sin(L), cos(L)) / 15; return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - fix(RA, 24) }; }

// يرجّع مواقيت يوم معيّن كـ Date
function timesFor(offsetDays) {
  const now = new Date(Date.now() + CITY.tz * 3600e3);
  const base = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + offsetDays);
  const b = new Date(base), y = b.getUTCFullYear(), m = b.getUTCMonth() + 1, d = b.getUTCDate();
  const { lat, lng, tz } = CITY, jd = julian(y, m, d) - lng / (15 * 24);
  const mid = t => fix(12 - sunPos(jd + t).eqt, 24);
  const aT = (a, t, ccw) => { const { decl } = sunPos(jd + t); const T = acos((-sin(a) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15; return mid(t) + (ccw ? -T : T); };
  const asT = t => { const { decl } = sunPos(jd + t); return aT(-acot(1 + tan(Math.abs(lat - decl))), t); };
  const h = { fajr: aT(METHOD.fajr, 5 / 24, true), sunrise: aT(0.833, 6 / 24, true), dhuhr: mid(.5), asr: asT(13 / 24), maghrib: aT(0.833, .75), isha: aT(METHOD.isha, .75) };
  const out = {};
  for (const k in h) { const min = Math.round((h[k] - lng / 15) * 60) + (ADJ[k] || 0); out[k] = new Date(base + min * 60e3); }
  return out;
}
const fmt = d => { const k = new Date(d.getTime() + CITY.tz * 3600e3); let h = k.getUTCHours(), m = k.getUTCMinutes(); const ap = h < 12 ? "ص" : "م"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };

const now = new Date();
const today = timesFor(0);
let nextKey = FARD.find(k => today[k] > now), nextAt;
if (nextKey) nextAt = today[nextKey]; else { nextKey = "fajr"; nextAt = timesFor(1).fajr; }
// الإقامة (بالدقايق بعد الأذان، مثل أغلب مساجد الكويت): بعد الأذان نعد تنازلي للإقامة، وبعدها للأذان الجاي
const IQAMA = { fajr: 25, dhuhr: 20, asr: 20, maghrib: 10, isha: 20 };
let iqKey = null, iqAt = null;
for (const k of FARD) { const a = today[k], q = new Date(a.getTime() + IQAMA[k] * 60e3); if (now >= a && now < q) { iqKey = k; iqAt = q; } }
const tgtAt = iqAt || nextAt;
const tgtLabel = iqKey ? `إقامة ${NAMES[iqKey]}` : NAMES[nextKey];
const dayIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 864e5);
const hourIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 3600e3);
const item = ROTATION[hourIndex % ROTATION.length];
const verse = item;

// ---------- ألوان ----------
const INK = new Color("#0E1822"), INK2 = new Color("#22305E");
const SAND = new Color("#ECE7DC"), MUTED = new Color("#93A3AF"), BRASS = new Color("#D6B26A"), TEAL = new Color("#4DB6AA");


// ---------- أوضاع إضافية: خلفية شاشة القفل (من الاختصارات) والقبلة ----------
const MODE = String(args.shortcutParameter || (args.queryParameters && args.queryParameters.mode) || "").trim();
const WALL_STYLES = [
  ["#0B1530", "#22305E", "#F2E6C8", "#D6B26A"],
  ["#2B3A6B", "#C98670", "#FFF4E6", "#FFE0B8"],
  ["#0D3B3C", "#1E7A74", "#F1FBF8", "#BFE7DE"],
  ["#1A1420", "#4A2C3F", "#F6E9EF", "#E3B98F"],
  ["#101B16", "#2D4A3A", "#EEF3E8", "#C9B27A"]
];
function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const A = p(a), B = p(b);
  return new Color("#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""));
}
function makeWallpaper() {
  const slot = Math.floor((now.getTime() + CITY.tz * 3600e3) / 7200e3); // يتغيّر كل ساعتين
  // كل مرة تنضغط الخلفية تطلع آية/ذكر/دعاء جديد (مو نفس اللي قبل)، ولون مختلف
  let last = -1, lastSt = -1;
  try { if (Keychain.contains("fahad_wall_last")) { const v = Keychain.get("fahad_wall_last").split(","); last = +v[0]; lastSt = +v[1]; } } catch (e) {}
  let pick = Math.floor(Math.random() * ROTATION.length);
  if (ROTATION.length > 1) while (pick === last) pick = Math.floor(Math.random() * ROTATION.length);
  let sPick = Math.floor(Math.random() * WALL_STYLES.length);
  if (WALL_STYLES.length > 1) while (sPick === lastSt) sPick = Math.floor(Math.random() * WALL_STYLES.length);
  try { Keychain.set("fahad_wall_last", pick + "," + sPick); } catch (e) {}
  let it = ROTATION[pick];
  let st = WALL_STYLES[sPick];
  // إذا اخترت خلفية من داخل البرنامج، البرنامج ينسخها (FAHADWALL:...) ونرسمها هي بالضبط
  // والوضع: fixed = تظل ثابتة حتى مع الأتمتة، auto = تتغير كل مرة
  try {
    const fromInput = [String(args.shortcutParameter || "")].concat(args.plainTexts || []).find(x => typeof x === "string" && x.startsWith("FAHADWALL:"));
    let pb = fromInput || null;
    if (!pb) { try { pb = Pasteboard.paste(); } catch (e) {} }
    if (pb && pb.startsWith("FAHADWALL:")) {
      const o = JSON.parse(pb.slice(10));
      Pasteboard.copy("");
      if (o && o.mode) Keychain.set("fahad_wall_mode", JSON.stringify(o));
      if (o && o.t) { it = [o.t, o.r || "", !!o.q]; if (Array.isArray(o.s) && o.s.length === 4) st = o.s; }
    } else if (Keychain.contains("fahad_wall_mode")) {
      const o = JSON.parse(Keychain.get("fahad_wall_mode"));
      if (o && o.mode === "fixed" && o.t) { it = [o.t, o.r || "", !!o.q]; if (Array.isArray(o.s) && o.s.length === 4) st = o.s; }
    }
  } catch (e) {}
  // نرسم بالبكسل بنفس دقة شاشة الآيفون بالضبط (مثلاً 1179×2556)
  let W = 1179, H = 2556;
  try { const z = Device.screenResolution(); if (z && z.width > 500) { W = Math.round(Math.min(z.width, z.height)); H = Math.round(Math.max(z.width, z.height)); } } catch (e) {}
  const k = W / 393;
  const ctx = new DrawContext(); ctx.size = new Size(W, H); ctx.opaque = true; ctx.respectScreenScale = false;
  const bands = 90;
  for (let i = 0; i < bands; i++) { ctx.setFillColor(mix(st[0], st[1], i / (bands - 1))); ctx.fillRect(new Rect(0, Math.floor(i * H / bands), W, Math.ceil(H / bands) + 1)); }
  const text = it[2] ? `﴿${it[0]}﴾` : it[0];
  const plain = text.replace(/[\u064B-\u0652\u0670]/g, "");
  const fs = Math.round((plain.length > 55 ? 17 : plain.length > 32 ? 19 : 21) * k);
  // نقسّم السطور بأنفسنا (كلمة كلمة) عشان ما يطلع سطر واحد طويل يطلع برا الشاشة
  const maxChars = Math.max(8, Math.floor((W * 0.5) / (fs * 0.55)));
  const words = text.split(/\s+/).filter(Boolean);
  const rows = []; let cur = "";
  const len = (t) => t.replace(/[\u064B-\u0652\u0670]/g, "").length;
  for (const wd of words) { const t = cur ? cur + " " + wd : wd; if (cur && len(t) > maxChars) { rows.push(cur); cur = wd; } else cur = t; }
  if (cur) rows.push(cur);
  const lh = Math.round(fs * 1.9);
  const blockH = rows.length * lh;
  const top = Math.min(H * 0.8 - blockH, Math.max(H * 0.5, H * 0.6 - blockH / 2));
  ctx.setTextAlignedCenter();
  ctx.setFont(new Font("GeezaPro-Bold", Math.round(13 * k))); ctx.setTextColor(new Color(st[3]));
  ctx.drawTextInRect("✦", new Rect(0, top - 26 * k, W, 20 * k));
  ctx.setFont(new Font("GeezaPro-Bold", fs)); ctx.setTextColor(new Color(st[2]));
  rows.forEach((r, n) => ctx.drawTextInRect(r, new Rect(0, top + n * lh, W, lh)));
  ctx.setFont(new Font("GeezaPro", Math.round(13 * k))); ctx.setTextColor(new Color(st[3]));
  ctx.drawTextInRect(it[1], new Rect(0, top + blockH + 6 * k, W, 24 * k));
  return ctx.getImage();
}
function qiblaBearing(lat, lng) {
  const dl = 39.8262 - lng;
  return fix(atan2(sin(dl), cos(lat) * tan(21.4225) - sin(lat) * cos(dl)), 360);
}
async function showQibla() {
  let lat = CITY.lat, lng = CITY.lng, where = CITY.name;
  try { Location.setAccuracyToHundredMeters(); const l = await Location.current(); lat = l.latitude; lng = l.longitude; where = "موقعك الحالي"; } catch (e) {}
  const q = qiblaBearing(lat, lng);
  const html = `<!doctype html><html dir="rtl"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  body{margin:0;background:#0E1822;color:#EEE9DE;font-family:-apple-system,"Geeza Pro";display:grid;justify-items:center;gap:18px;padding:40px 16px;text-align:center}
  h1{font-size:30px;margin:0}.deg{font-size:20px;color:#D9B66E}#st{font-size:26px;font-weight:700;min-height:36px}
  #dial{width:300px;height:300px;transition:transform .15s linear}
  button{font:inherit;font-size:22px;padding:14px 26px;border-radius:14px;border:0;background:#4FBBAE;color:#05201D;font-weight:700}
  .ok{color:#7FE0B0}</style></head><body>
  <h1>اتجاه القبلة</h1><div class="deg">${where} • ${q.toFixed(1)}°</div>
  <svg id="dial" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#152330" stroke="#26394A" stroke-width="2"/>
  <text x="100" y="30" text-anchor="middle" font-size="16" fill="#EEE9DE" font-weight="700">N</text>
  <g transform="rotate(${q} 100 100)"><path d="M100 22 L112 100 L100 90 L88 100 Z" fill="#4FBBAE"/><rect x="91" y="8" width="18" height="18" rx="3" fill="#D9B66E"/></g>
  <circle cx="100" cy="100" r="6" fill="#D9B66E"/></svg>
  <div id="st">اضغط ابدأ ولف التلفون</div><button id="go">ابدأ</button>
  <p style="color:#9AAAB5;font-size:16px">خل التلفون مسطّح بيدك. لما يصير السهم الفيروزي فوق، أنت على القبلة.</p>
  <script>
  const Q=${q.toFixed(2)};const dial=document.getElementById('dial'),st=document.getElementById('st');
  function on(e){const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(360-(e.alpha||0));dial.style.transform='rotate('+(-h)+'deg)';
    let d=Math.abs(((Q-h)%360+540)%360-180);st.textContent=d<5?'✓ أنت على القبلة':'لف '+(((Q-h+360)%360)<180?'يمين':'يسار')+' '+Math.round(d)+'°';st.className=d<5?'ok':''}
  document.getElementById('go').onclick=async()=>{try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){st.textContent='ما سمحت للبوصلة';return}}
    window.addEventListener('deviceorientation',on);document.getElementById('go').style.display='none'}catch(err){st.textContent='البوصلة ما اشتغلت هني. استخدم تطبيق البوصلة على ${q.toFixed(0)}°'}};
  </script></body></html>`;
  const wv = new WebView(); await wv.loadHTML(html); await wv.present(true);
}
if (MODE === "خلفية" || MODE === "wallpaper" || (args.plainTexts || []).join(" ").includes("خلفية") || (!config.runsInApp && !config.runsInWidget)) {
  const img = makeWallpaper();
  if (config.runsInApp) { await QuickLook.present(img); }
  else {
    const data = Data.fromJPEG(img);
    try { const fi = FileManager.iCloud(); fi.write(fi.joinPath(fi.documentsDirectory(), "fahad-wallpaper.jpg"), data); } catch (e) {}
    Script.setShortcutOutput(data.toBase64String()); // الاختصار يفك الترميز ويحطها خلفية
  }
  Script.complete(); return;
}
if (MODE === "قبلة" || MODE === "qibla") { Safari.open("https://qiblafinder.withgoogle.com/"); Script.complete(); return; }
if (config.runsInApp && !config.runsInWidget) {
  const a = new Alert(); a.title = "فهد القناعي"; a.message = "شنو تبي؟";
  a.addAction("🧭 القبلة"); a.addAction("🖼️ معاينة الخلفية"); a.addAction("الويدجت"); a.addCancelAction("إلغاء");
  const c = await a.presentSheet();
  if (c === 0) { Safari.open("https://qiblafinder.withgoogle.com/"); Script.complete(); return; }
  if (c === 1) { await QuickLook.present(makeWallpaper()); Script.complete(); return; }
  if (c === -1) { Script.complete(); return; }
}

const fam = config.widgetFamily || "medium";
const w = new ListWidget();
const nextHour = new Date(Math.ceil(now.getTime() / 3600e3) * 3600e3 + 5e3);
// نطلب تحديث على وقت الأذان بالضبط، عشان العداد ما يكمّل تصاعدي بعد الأذان
w.refreshAfterDate = new Date(Math.min(tgtAt.getTime() + 2e3, nextHour.getTime()));

if (fam.startsWith("accessory")) {
  // شاشة القفل
  if (fam === "accessoryInline") {
    const t = w.addText(`${NAMES[nextKey]} ${fmt(nextAt)}`);
  } else if (fam === "accessoryCircular") {
    w.addSpacer();
    const n = w.addText(iqKey ? "إقامة" : NAMES[nextKey]); n.font = Font.boldSystemFont(12); n.centerAlignText(); n.minimumScaleFactor = .6;
    const d = w.addDate(tgtAt); d.applyTimerStyle(); d.font = Font.systemFont(11); d.centerAlignText(); d.minimumScaleFactor = .5;
    w.addSpacer();
  } else if (/صلا|صلاة|prayer/i.test(String(args.widgetParameter || ""))) {
    // المستطيل (Parameter فيه «صلاة»): الصلاة الجاية ووقتها وكم باقي
    const top = w.addStack(); top.layoutHorizontally(); top.centerAlignContent();
    const n = top.addText(tgtLabel); n.font = new Font("Geeza Pro-Bold", 22); n.minimumScaleFactor = .7;
    top.addSpacer(8);
    const t = top.addText(fmt(tgtAt)); t.font = Font.semiboldSystemFont(18);
    const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
    const l = row.addText("باقي "); l.font = new Font("Geeza Pro", 16); l.textOpacity = .85;
    const d = row.addDate(tgtAt); d.applyTimerStyle(); d.font = Font.boldMonospacedSystemFont(20);
    w.setPadding(0, 4, 0, 4);
  } else {
    // المستطيل: آية أو ذكر يتغيّر كل ساعة
    const v = w.addText(item[2] ? `﴿${item[0]}﴾` : item[0]);
    // خط كبير يملأ الويدجت، ويصغر بروحه بس إذا كان النص طويل
    v.font = new Font("Geeza Pro-Bold", item[0].length > 45 ? 17 : 21); v.lineLimit = 3; v.minimumScaleFactor = .55; v.centerAlignText();
    w.setPadding(0, 2, 0, 2);
  }
} else {
  const g = new LinearGradient(); g.colors = [INK2, INK]; g.locations = [0, 1]; w.backgroundGradient = g;
  w.setPadding(14, 16, 14, 16);

  const head = w.addStack(); head.layoutHorizontally(); head.centerAlignContent();
  const lbl = head.addText("الصلاة القادمة"); lbl.font = Font.systemFont(11); lbl.textColor = MUTED;
  head.addSpacer();
  const city = head.addText(CITY.name); city.font = Font.systemFont(11); city.textColor = MUTED;

  const nm = w.addText(tgtLabel); nm.font = Font.boldSystemFont(fam === "small" ? 24 : 26); nm.textColor = SAND;
  const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
  const at = row.addText(fmt(tgtAt)); at.font = Font.mediumSystemFont(13); at.textColor = BRASS;
  row.addSpacer(8);
  const cd = row.addDate(tgtAt); cd.applyTimerStyle(); cd.font = Font.mediumMonospacedSystemFont(13); cd.textColor = TEAL;

  if (fam === "small") {
    w.addSpacer();
    const v = w.addText(verse[0]); v.font = Font.systemFont(11); v.textColor = SAND; v.lineLimit = 2; v.minimumScaleFactor = .7;
  } else {
    w.addSpacer(8);
    const list = w.addStack(); list.layoutHorizontally();
    FARD.forEach((k, i) => {
      if (i) list.addSpacer();
      const col = list.addStack(); col.layoutVertically(); col.centerAlignContent();
      const a = col.addText(NAMES[k]); a.font = Font.systemFont(11); a.textColor = k === nextKey ? TEAL : MUTED;
      const b = col.addText(fmt(today[k]).replace(" ص", "").replace(" م", "")); b.font = Font.mediumSystemFont(13); b.textColor = k === nextKey ? TEAL : SAND;
    });
    if (fam === "large") {
      w.addSpacer(14);
      const v = w.addText(item[2] ? `﴿${item[0]}﴾` : item[0]); v.font = new Font("Geeza Pro", 18); v.textColor = SAND; v.centerAlignText();
      const r = w.addText(verse[1]); r.font = Font.systemFont(11); r.textColor = BRASS; r.centerAlignText();
    }
    w.addSpacer();
  }
}

// الضغط على الويدجت يفتح قسم الأذكار في تطبيق فهد القناعي بدل صفحة السكربت
w.url = "https://fahadtime.github.io/fahadtime/app/#adhkar";

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
