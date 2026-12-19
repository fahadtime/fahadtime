// دوامي: يرسل إشعارات الدوام من التطبيق نفسه (Web Push). يشتغل كل ١٠ دقايق من GitHub Actions.
import fs from 'node:fs';
import webpush from 'web-push';
const cfg = JSON.parse(fs.readFileSync('app/shift/config.json', 'utf8'));
let subs = []; try { subs = JSON.parse(fs.readFileSync('.github/dawami/subs.json', 'utf8')); } catch {}
if (process.env.DAWAMI_SUB) subs = JSON.parse(process.env.DAWAMI_SUB);
const list = Array.isArray(subs) ? subs : [subs];
if (!list.length || !process.env.VAPID_PRIVATE) { console.log('no subscription/secret yet'); process.exit(0); }
webpush.setVapidDetails('https://fahadtime.github.io/fahadtime/app/shift/', cfg.vapidPublic, process.env.VAPID_PRIVATE);
const STATE = process.argv[2] || 'sent.json';
let sent = []; try { sent = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch {}
const DAY = 864e5, TZ = 3 * 36e5; // Kuwait UTC+3
const n2 = x => String(x).padStart(2, '0');
const kdate = t => { const d = new Date(t + TZ); return d.getUTCFullYear() + '-' + n2(d.getUTCMonth() + 1) + '-' + n2(d.getUTCDate()); };
const dnum = s => Date.UTC(...s.split('-').map((v, i) => i === 1 ? v - 1 : +v)) / DAY;
const isWork = k => {
  if ((cfg.vac || []).some(v => k >= v.f && k <= v.t)) return false;
  const o = (cfg.ovr || {})[k]; if (o === true) return true; if (o === false || o === 'v') return false;
  return (((dnum(k) - dnum(cfg.anchor)) % 3) + 3) % 3 === 0;
};
const [sh, sm] = cfg.time.split(':').map(Number);
const hrs = m => m >= 60 && m % 60 === 0 ? (m / 60 === 1 ? 'ساعة' : m / 60 === 2 ? 'ساعتين' : m / 60 + ' ساعات') : m + ' دقيقة';
const t12 = (h, m) => (h % 12 || 12) + (m ? ':' + n2(m) : '') + (h < 12 ? ' الصبح' : ' بالليل');
const now = Date.now(), due = [];
for (let i = -1; i <= 2; i++) {
  const k = kdate(now + i * DAY); if (!isWork(k)) continue;
  const start = dnum(k) * DAY + (sh * 60 + sm) * 6e4 - TZ;
  for (const a of cfg.alerts || []) {
    let mins, title, body;
    if (a.k === 'night') { const [ah, am] = a.t.split(':').map(Number); mins = sh * 60 + sm + 24 * 60 - (ah * 60 + am); title = 'باچر دوام'; body = 'دوامك باچر الساعة ' + t12(sh, sm) + '، جهّز أغراضك ونام بدري'; }
    else { mins = +a.m; title = 'دوامك بعد ' + hrs(mins); body = 'الدوام الساعة ' + t12(sh, sm) + '، يلا تحرك'; }
    const at = start - mins * 6e4, id = k + '/' + mins;
    if (at >= now - 25 * 6e4 && at < now + 11 * 6e4 && !sent.includes(id)) due.push({ at, id, title, body });
  }
}
due.sort((a, b) => a.at - b.at);
for (const d of due) {
  const wait = d.at - Date.now(); if (wait > 0) await new Promise(r => setTimeout(r, wait));
  for (const s of list) {
    try { await webpush.sendNotification(s, JSON.stringify({ title: d.title, body: d.body, tag: d.id }), { TTL: 3600, urgency: 'high' }); console.log('sent', d.id); }
    catch (e) { console.log('fail', d.id, e.statusCode, e.body); }
  }
  sent.push(d.id);
}
if (process.argv[3] === 'test') { for (const s of list) await webpush.sendNotification(s, JSON.stringify({ title: 'دوامي', body: 'تمام، الإشعارات شغالة ✓', tag: 'test' })).then(() => console.log('test sent'), e => console.log('test fail', e.statusCode, e.body)); }
fs.writeFileSync(STATE, JSON.stringify(sent.slice(-60)));
