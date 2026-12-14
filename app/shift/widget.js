// دوامي • ودجت Scriptable. SHIFT = { anchor, time } يجي من كود التركيب
const CFG = (typeof SHIFT !== "undefined" && SHIFT) || { anchor: "2026-12-14", time: "09:00" };
const DAY = 864e5, RED = new Color("#ff4a4f"), MUTE = new Color("#ffffff", 0.7);
const AR = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const now = new Date();
const n2 = x => String(x).padStart(2, "0");
const fmtT = d => { let h = d.getHours(); const p = h < 12 ? "ص" : "م"; h = h % 12 || 12; return h + (d.getMinutes() ? ":" + n2(d.getMinutes()) : "") + " " + p; };

// 1) من التقويم (يشمل التبديل والإجازات). 2) لو ما فيه صلاحية، من الدورة.
let shifts = null;
try {
  const ev = await CalendarEvent.between(new Date(now - DAY), new Date(+now + 6 * DAY));
  shifts = ev.filter(e => (e.title || "").includes("دوام")).map(e => ({ s: e.startDate, e: e.endDate })).sort((a, b) => a.s - b.s);
} catch (e) {}
if (!shifts) {
  shifts = [];
  const [y, m, d] = CFG.anchor.split("-").map(Number), [h, mi] = CFG.time.split(":").map(Number);
  const a = new Date(y, m - 1, d, h, mi);
  let k = Math.floor((now - a) / (3 * DAY)) - 1;
  for (let i = 0; i < 4; i++, k++) { const s = new Date(+a + k * 3 * DAY); shifts.push({ s, e: new Date(+s + DAY) }); }
}
const cur = shifts.find(x => now >= x.s && now < x.e);
const next = shifts.find(x => x.s > now);

function left(ms) {
  const t = Math.max(0, Math.round(ms / 6e4)), h = Math.floor(t / 60), m = t % 60;
  if (h >= 24) return Math.floor(h / 24) + " يوم " + (h % 24) + " س";
  return h ? h + " س " + m + " د" : m + " د";
}
let title, line, frac;
if (cur) { title = "في الدوام"; line = "باقي " + left(cur.e - now); frac = (now - cur.s) / DAY; }
else if (next) {
  const dd = Math.round((new Date(next.s.getFullYear(), next.s.getMonth(), next.s.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / DAY);
  title = "الدوام " + (dd === 0 ? "اليوم" : dd === 1 ? "باچر" : AR[next.s.getDay()]) + " " + fmtT(next.s);
  line = "بعد " + left(next.s - now);
  const prev = [...shifts].reverse().find(x => x.e <= now);
  frac = prev ? (now - prev.e) / (next.s - prev.e) : 0;
} else { title = "إجازة"; line = "ما فيه دوام قريب"; frac = 0; }

const w = new ListWidget();
const fam = config.widgetFamily || "accessoryRectangular";
if (fam === "accessoryInline") {
  w.addText((cur ? "🔴 " : "") + title + " · " + line);
} else if (fam === "accessoryCircular") {
  const c = new DrawContext(); c.size = new Size(120, 120); c.opaque = false; c.respectScreenScale = true;
  c.setStrokeColor(new Color("#ffffff", 0.25)); c.setLineWidth(10); c.strokeEllipse(new Rect(10, 10, 100, 100));
  const p = new Path(), steps = Math.max(1, Math.round(60 * Math.min(1, frac)));
  for (let i = 0; i <= steps; i++) { const a = -Math.PI / 2 + (i / 60) * 2 * Math.PI, pt = new Point(60 + 50 * Math.cos(a), 60 + 50 * Math.sin(a)); i ? p.addLine(pt) : p.move(pt); }
  c.addPath(p); c.setStrokeColor(Color.white()); c.setLineWidth(10); c.strokePath();
  c.setTextAlignedCenter(); c.setTextColor(Color.white()); c.setFont(Font.boldSystemFont(26));
  const ms = cur ? cur.e - now : next ? next.s - now : 0, hh = Math.floor(ms / 36e5);
  c.drawTextInRect(cur ? "دوام" : (hh >= 24 ? Math.floor(hh / 24) + "ي" : hh + "س"), new Rect(0, 42, 120, 40));
  w.addImage(c.getImage());
} else if (fam === "accessoryRectangular") {
  const t = w.addText(title); t.font = Font.boldSystemFont(15); t.lineLimit = 1; t.minimumScaleFactor = 0.7;
  const l = w.addText(line); l.font = Font.systemFont(14); l.lineLimit = 1;
  const bar = new DrawContext(); bar.size = new Size(300, 10); bar.opaque = false; bar.respectScreenScale = true;
  bar.setFillColor(new Color("#ffffff", 0.25)); bar.fillPath((() => { const p = new Path(); p.addRoundedRect(new Rect(0, 2, 300, 6), 3, 3); return p; })());
  bar.setFillColor(Color.white()); const fw = Math.max(6, 300 * Math.min(1, frac));
  bar.fillPath((() => { const p = new Path(); p.addRoundedRect(new Rect(300 - fw, 2, fw, 6), 3, 3); return p; })());
  w.addSpacer(3); const im = w.addImage(bar.getImage()); im.imageSize = new Size(150, 5);
} else {
  w.backgroundColor = new Color("#0b0b0e");
  const s = w.addText(cur ? "● في الدوام" : "دوامي"); s.font = Font.mediumSystemFont(13); s.textColor = cur ? RED : MUTE;
  w.addSpacer();
  const t = w.addText(cur ? left(cur.e - now) : next ? left(next.s - now) : "إجازة"); t.font = Font.boldSystemFont(26); t.textColor = Color.white(); t.minimumScaleFactor = 0.6;
  const l = w.addText(cur ? "على نهاية الشفت" : next ? AR[next.s.getDay()] + " " + fmtT(next.s) : ""); l.font = Font.systemFont(13); l.textColor = MUTE;
  w.url = "https://fahadtime.github.io/fahadtime/app/shift/";
}
w.refreshAfterDate = new Date(+now + 15 * 6e4);
Script.setWidget(w);
if (!config.runsInWidget) await w.presentSmall();
Script.complete();
