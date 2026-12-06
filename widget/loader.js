// To. TAEYEON 小工具（自動更新版）
// 這段只要貼一次：每次執行都會從應援站抓最新版的小工具程式，之後改版不用再重貼。
const URL_ = "https://oneoneeeee.github.io/taeyeonwith1/widget/scriptable.js";
const fm = FileManager.local();
const cache = fm.joinPath(fm.documentsDirectory(), "taeyeon-widget-code.js");
let code = null;
try {
  const r = new Request(URL_ + "?t=" + Date.now());
  r.timeoutInterval = 15;
  code = await r.loadString();
  if (!/ListWidget/.test(code)) throw new Error("bad");
  fm.writeString(cache, code);
} catch (e) {
  if (fm.fileExists(cache)) code = fm.readString(cache);
}
if (code) {
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  globalThis.__tyLatest = true;
  await new AsyncFunction(code)();
} else {
  const w = new ListWidget();
  w.addText("To. TAEYEON：暫時抓不到資料，稍後再試");
  Script.setWidget(w);
  Script.complete();
}
