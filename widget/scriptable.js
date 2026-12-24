// To. TAEYEON 手機桌面小工具（iPhone・Scriptable）
// 資料來源：https://oneoneeeee.github.io/taeyeonwith1/data.json（網站每天更新，小工具約每小時重抓）
// 小工具「參數（Parameter）」可填城市，倒數就換成那一場：seoul 首爾、macau 澳門、bangkok 曼谷、hongkong 香港、taipei 台北、tokyo 東京。不填＝台北。
// 尺寸：小、中、大都可以。點小工具會打開應援站。

// ---- 自動更新：不管貼的是哪一版，都先抓網站上最新的程式來跑 ----
let ranLatest = false;
if (!globalThis.__tyLatest) {
  globalThis.__tyLatest = true;
  let latest = null;
  try {
    const r = new Request("https://oneoneeeee.github.io/taeyeonwith1/widget/scriptable.js?t=" + Date.now());
    r.timeoutInterval = 15;
    latest = await r.loadString();
    if (!/ListWidget/.test(latest)) latest = null;
  } catch (e) {}
  if (latest) {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFunction(latest)();
    ranLatest = true;
  }
}

const SITE = "https://oneoneeeee.github.io/taeyeonwith1/";
const TZ = { seoul: "+09:00", tokyo: "+09:00", bangkok: "+07:00" }; // 其他城市 +08:00
const CYAN = new Color("#7fe3f0");
const WHITE = Color.white();
const SOFT = new Color("#ffffff", 0.78);
const DIM = new Color("#ffffff", 0.58);

async function loadData() {
  const fm = FileManager.local();
  const cache = fm.joinPath(fm.documentsDirectory(), "taeyeon-data.json");
  try {
    const req = new Request(SITE + "data.json?t=" + Date.now());
    req.timeoutInterval = 15;
    const d = await req.loadJSON();
    fm.writeString(cache, JSON.stringify(d));
    return d;
  } catch (e) {
    if (fm.fileExists(cache)) return JSON.parse(fm.readString(cache)); // 沒網路時用上次的資料
    return null;
  }
}

function showStart(t) { return new Date(t.date + "T" + (t.start || "19:00") + ":00" + (TZ[t._id] || "+08:00")); }
function showEnd(t) { return new Date((t.endDate || t.date) + "T23:59:00" + (TZ[t._id] || "+08:00")); }
function dayLabel(t, now) {
  const e = showEnd(t);
  if (now > e) return "已結束";
  const day0 = new Date(t.date + "T00:00:00" + (TZ[t._id] || "+08:00"));
  if (now >= day0) return "就是今天！";
  return "D-" + Math.ceil((day0 - now) / 864e5);
}
function txt(stack, s, size, color, opts = {}) {
  const t = stack.addText(s);
  t.font = opts.font || (opts.bold ? Font.boldSystemFont(size) : Font.systemFont(size));
  t.textColor = color;
  t.lineLimit = opts.lines || 1;
  t.minimumScaleFactor = opts.min || ((opts.lines || 1) > 1 ? 0.9 : 0.6);
  return t;
}
function script(stack, s, size) {
  const t = stack.addText(s);
  t.font = new Font("BodoniSvtyTwoITCTT-BookIta", size); // 跟網站標題一樣的 Bodoni 雜誌字（斜體）
  t.textColor = WHITE;
  t.lineLimit = 1;
  return t;
}

function md(s) { return (s || "").slice(5).replace("-", "/"); }
function section(w, title) { txt(w, title, 12, CYAN, { bold: true }); w.addSpacer(4); }
function buildLarge(w, d, focus, next, news, photos) {
  w.addSpacer(4);
  if (next && focus && next._id !== focus._id) {
    const r = w.addStack(); r.centerAlignContent();
    txt(r, "下一站　", 13, CYAN, { bold: true });
    txt(r, next.city + " " + next.dateLabel + " · " + (next.status || ""), 13, SOFT);
  }
  w.addSpacer();
  section(w, "最新消息");
  for (const it of news.slice(0, 3)) {
    const r = w.addStack(); r.topAlignContent();
    const dt = r.addStack(); dt.size = new Size(44, 0);
    txt(dt, md(it.date), 12, DIM);
    txt(r, it.title, 13, WHITE, { lines: 1, min: 0.85 });
    w.addSpacer(3);
  }
  const al = ((d.meta && d.meta.alerts) || []).slice(0, 2);
  if (al.length) {
    w.addSpacer();
    section(w, "重要日期");
    for (const a of al) {
      const r = w.addStack(); r.topAlignContent();
      const wh = r.addStack(); wh.size = new Size(74, 0);
      txt(wh, a.when || "", 12, CYAN, { bold: true, min: 0.75 });
      txt(r, a.text, 12, SOFT, { lines: 2, min: 1 });
      w.addSpacer(6);
    }
  }
  // 跑馬燈照片：每次更新隨機換一批
  if (photos.length) {
    w.addSpacer();
    const row = w.addStack(); row.centerAlignContent();
    photos.forEach((im, i) => {
      if (i) row.addSpacer();
      const iv = row.addImage(im);
      iv.imageSize = new Size(64, 64);
      iv.cornerRadius = 12;
      iv.applyFillingContentMode();
    });
  }
}

async function loadPhotos(k) {
  try {
    const list = (await new Request(SITE + "widget/photos.json").loadJSON()).n || [];
    const pick = [];
    while (pick.length < k && pick.length < list.length) {
      const n = list[Math.floor(Math.random() * list.length)];
      if (!pick.includes(n)) pick.push(n);
    }
    const ims = await Promise.all(pick.map(n =>
      new Request(SITE + "widget/thumbs/t" + String(n).padStart(3, "0") + ".jpg").loadImage().catch(() => null)));
    return ims.filter(Boolean);
  } catch (e) { return []; }
}

async function build() {
  const fam = config.widgetFamily || "large";
  const w = new ListWidget();
  const g = new LinearGradient();
  g.colors = [new Color("#064c72"), new Color("#085e86"), new Color("#0e6a92")];
  g.locations = [0, 0.55, 1];
  g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1);
  w.backgroundGradient = g;
  w.url = SITE;
  w.setPadding(fam === "large" ? 12 : 14, 16, fam === "large" ? 12 : 14, 16);
  w.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);

  const d = await loadData();
  if (!d) { txt(w, "To. TAEYEON", 16, WHITE, { bold: true }); w.addSpacer(6); txt(w, "暫時抓不到資料，稍後會再試", 12, SOFT, { lines: 2 }); return w; }

  const now = new Date();
  const tour = d.tour || [];
  const pick = ((args.widgetParameter || "").trim().toLowerCase()) || "taipei";
  const focus = tour.find(t => t._id === pick) || tour.find(t => t._id === "taipei") || tour[0];
  const next = tour.find(t => showEnd(t) >= now);
  const news = d.news || [];

  // 標題列
  const head = w.addStack(); head.centerAlignContent();
  script(head, "To. TAEYEON", fam === "small" ? 17 : 21);
  head.addSpacer();
  txt(head, "F.L.Y.", 11, CYAN, { bold: true });
  w.addSpacer(fam === "small" ? 4 : 6);

  // 倒數
  if (focus) {
    const row = w.addStack(); row.bottomAlignContent();
    const big = fam === "small" ? 30 : fam === "large" ? 36 : 34;
    txt(row, dayLabel(focus, now), big, WHITE, { font: Font.heavyRoundedSystemFont(big) });
    if (fam !== "small") {
      row.addSpacer(10);
      const info = row.addStack(); info.layoutVertically();
      const L = fam === "large";
      txt(info, focus.city + "場 · " + focus.dateLabel, L ? 15 : 13, CYAN, { bold: true });
      txt(info, focus.venue + " · " + (focus.status || ""), L ? 12 : 11, SOFT);
    }
    if (fam === "small") {
      txt(w, focus.city + " " + focus.dateLabel, 12, CYAN, { bold: true });
      txt(w, focus.status || "", 10, SOFT);
    }
  }

  if (fam === "small") {
    w.addSpacer();
    if (next && focus && next._id !== focus._id) txt(w, "下一站 " + next.city + " " + next.dateLabel, 10, DIM);
    return w;
  }

  if (fam === "large") return buildLarge(w, d, focus, next, news, await loadPhotos(4)), w;

  w.addSpacer(8);
  if (next && focus && next._id !== focus._id) {
    txt(w, "下一站　" + next.city + " " + next.dateLabel + " · " + (next.status || ""), 11, SOFT);
    w.addSpacer(6);
  }
  txt(w, "最新消息", 10, CYAN, { bold: true });
  w.addSpacer(2);
  for (const it of news.slice(0, 1)) {
    const r = w.addStack(); r.topAlignContent();
    txt(r, (it.date || "").slice(5).replace("-", "/") + "  ", 11, DIM);
    txt(r, it.title, 12, WHITE, { lines: 2 });
  }
  w.addSpacer();
  txt(w, "更新 " + ((d.meta && d.meta.updatedAt) || ""), 9, DIM);
  return w;
}

if (!ranLatest) {
  const widget = await build();
  if (config.runsInWidget) Script.setWidget(widget);
  else await widget.presentLarge();
  Script.complete();
}
