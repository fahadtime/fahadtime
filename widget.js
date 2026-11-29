// فهد القناعي • ويدجت مواقيت الصلاة وآية اليوم (Scriptable)
// يشتغل على الشاشة الرئيسية (صغير / متوسط) وشاشة القفل (مستطيل / دائري / سطر)
// شاشة القفل (مستطيل): آية أو ذكر أو دعاء يتبدّل كل ساعة
// المدينة: الكويت • طريقة الأوقاف الكويتية (فجر 18° • عشاء 17.5°)

const CITY = { name: "الكويت", lat: 29.3759, lng: 47.9774, tz: 3 };
const METHOD = { fajr: 18, isha: 17.5 };
const ADJ = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
// تعديل بدون لصق: اضغط مطوّل على الويدجت ← Edit Widget ← Parameter واكتب الدقايق بالترتيب
// فجر,ظهر,عصر,مغرب,عشاء   مثال: 0,-1,0,0,0
try { const p = String(args.widgetParameter || "").split(/[,،\s]+/).filter(x => x !== "").map(Number);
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
const dayIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 864e5);
const hourIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 3600e3);
const item = ROTATION[hourIndex % ROTATION.length];
const verse = item;

// ---------- ألوان ----------
const INK = new Color("#0E1822"), INK2 = new Color("#22305E");
const SAND = new Color("#ECE7DC"), MUTED = new Color("#93A3AF"), BRASS = new Color("#D6B26A"), TEAL = new Color("#4DB6AA");

const fam = config.widgetFamily || "medium";
const w = new ListWidget();
const nextHour = new Date(Math.ceil(now.getTime() / 3600e3) * 3600e3 + 5e3);
w.refreshAfterDate = new Date(Math.min(nextAt.getTime() + 60e3, nextHour.getTime()));

if (fam.startsWith("accessory")) {
  // شاشة القفل
  if (fam === "accessoryInline") {
    const t = w.addText(`${NAMES[nextKey]} ${fmt(nextAt)}`);
  } else if (fam === "accessoryCircular") {
    w.addSpacer();
    const n = w.addText(NAMES[nextKey]); n.font = Font.boldSystemFont(12); n.centerAlignText(); n.minimumScaleFactor = .6;
    const d = w.addDate(nextAt); d.applyTimerStyle(); d.font = Font.systemFont(11); d.centerAlignText(); d.minimumScaleFactor = .6;
    w.addSpacer();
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

  const nm = w.addText(NAMES[nextKey]); nm.font = Font.boldSystemFont(fam === "small" ? 24 : 26); nm.textColor = SAND;
  const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
  const at = row.addText(fmt(nextAt)); at.font = Font.mediumSystemFont(13); at.textColor = BRASS;
  row.addSpacer(8);
  const cd = row.addDate(nextAt); cd.applyTimerStyle(); cd.font = Font.mediumMonospacedSystemFont(13); cd.textColor = TEAL;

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
w.url = "https://claude.ai/artifact/KF6joZ3GQtMTNVUFascoRj#adhkar";

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
