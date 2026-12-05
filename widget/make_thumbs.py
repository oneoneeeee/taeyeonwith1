# 產生小工具用的正方形小縮圖 widget/thumbs/tNNN.jpg 和清單 widget/photos.json
# 用法（在 repo 根目錄）：python3 widget/make_thumbs.py
# 新增跑馬燈照片或改隱藏清單後要重跑一次。
import glob, json, os, re
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
m = re.search(r"\.filter\(\(p,i\)=>!\[([0-9,\s]*)\]", html)
hidden = {int(x) + 1 for x in m.group(1).split(",") if x.strip()} if m else set()  # 0-based → 編號
nums = []
for f in sorted(glob.glob(os.path.join(ROOT, "p[0-9][0-9][0-9].jpg"))):
    n = int(os.path.basename(f)[1:4])
    if n in hidden:
        continue
    out = os.path.join(ROOT, "widget", "thumbs", "t%03d.jpg" % n)
    if not os.path.exists(out):
        im = Image.open(f).convert("RGB")
        w, h = im.size; s = min(w, h)
        left = (w - s) // 2
        top = int((h - s) * 0.3)  # 直式照片偏上裁，比較不會切到臉
        im.crop((left, top, left + s, top + s)).resize((240, 240), Image.LANCZOS).save(out, "JPEG", quality=82, optimize=True)
    nums.append(n)
json.dump({"n": nums}, open(os.path.join(ROOT, "widget", "photos.json"), "w"), separators=(",", ":"))
print(len(nums), "photos")
