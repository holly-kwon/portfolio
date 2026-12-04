"""img/work 아래 작업 폴더를 읽어 갤러리 목록(img/work/gallery.js)을 만듭니다.

사용법: 이미지를 폴더에 넣거나 빼고 나서 이 파일이 있는 곳에서
    python3 build_gallery.py
를 실행하세요. 폴더 안 이미지는 파일명 순서대로 배치되고, 첫 장이 썸네일이 됩니다.

용량 자동 줄이기 (macOS sips 사용, 새로 넣은 이미지에 한 번만 적용):
- 가로가 MAX_W보다 넓으면 MAX_W로 줄입니다.
- JPG가 LIMIT_KB보다 크면 품질 QUALITY로 다시 저장합니다.
- PNG가 LIMIT_KB보다 크면 같은 이름의 JPG로 바꿉니다.
- 손대기 전 원본은 portfolio/_originals/<폴더>/ 에 그대로 보관합니다.
"""
import json
import os
import shutil
import subprocess
import unicodedata

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(BASE, "img", "work")
BACKUP = os.path.join(BASE, "_originals")
EXT = (".jpg", ".jpeg", ".png", ".webp", ".gif")
MAX_W = 1600
LIMIT_KB = 700
QUALITY = 82


def sips_size(p):
    out = subprocess.run(["sips", "-g", "pixelWidth", p], capture_output=True, text=True).stdout
    for line in out.splitlines():
        if "pixelWidth" in line:
            return int(line.split()[-1])
    return 0


def optimize(folder, path, f):
    """필요하면 줄이고, 바뀐 파일명을 돌려줍니다."""
    src = os.path.join(path, f)
    low = f.lower()
    if low.endswith(".gif"):
        return f
    kb = os.path.getsize(src) / 1024
    w = sips_size(src)
    if w <= MAX_W and kb <= LIMIT_KB:
        return f
    bdir = os.path.join(BACKUP, folder)
    key = f"{folder}/{f}"
    if DONE.get(key) == os.path.getsize(src):
        return f  # 이미 줄인 파일 (같은 이름으로 새로 덮어쓰면 크기가 달라져서 다시 줄입니다)
    os.makedirs(bdir, exist_ok=True)
    shutil.copy2(src, os.path.join(bdir, f))
    is_png = low.endswith(".png") or low.endswith(".webp")
    dst_name = os.path.splitext(f)[0] + ".jpg" if (is_png and kb > LIMIT_KB) or low.endswith(".webp") else f
    dst = os.path.join(path, dst_name)
    if os.path.exists(dst) and dst != src:
        return f  # 같은 이름 JPG가 이미 있으면 건드리지 않음
    cmd = ["sips"]
    if w > MAX_W:
        cmd += ["--resampleWidth", str(MAX_W)]
    if dst_name.lower().endswith((".jpg", ".jpeg")):
        cmd += ["-s", "format", "jpeg", "-s", "formatOptions", str(QUALITY)]
    cmd += [src, "--out", dst]
    subprocess.run(cmd, capture_output=True)
    if dst != src and os.path.exists(dst):
        os.remove(src)
    after = os.path.getsize(dst) / 1024
    DONE[f"{folder}/{dst_name}"] = os.path.getsize(dst)
    print(f"  줄임 {folder}/{f} → {dst_name}  {kb:,.0f}KB → {after:,.0f}KB")
    return dst_name


DONE_FILE = os.path.join(BACKUP, ".done.json")
DONE = json.load(open(DONE_FILE)) if os.path.exists(DONE_FILE) else {}

gallery = {}
for folder in sorted(os.listdir(ROOT)):
    path = os.path.join(ROOT, folder)
    if not os.path.isdir(path) or folder.startswith("."):
        continue
    files = sorted(
        f for f in os.listdir(path)
        if f.lower().endswith(EXT) and not f.startswith(".")
    )
    files = sorted(optimize(folder, path, f) for f in files)
    name = unicodedata.normalize("NFC", folder)
    # 파일 수정 시각을 붙여서, 같은 이름으로 덮어써도 브라우저가 새 이미지를 받게 합니다.
    gallery[name] = [unicodedata.normalize("NFC", f) + "?v=" + str(int(os.path.getmtime(os.path.join(path, f)))) for f in files]

os.makedirs(BACKUP, exist_ok=True)
with open(DONE_FILE, "w") as fh:
    json.dump(DONE, fh, ensure_ascii=False, indent=1)

out = os.path.join(ROOT, "gallery.js")
with open(out, "w", encoding="utf-8") as fh:
    fh.write("// build_gallery.py가 자동으로 만든 파일입니다. 직접 고치지 마세요.\n")
    fh.write("window.GALLERY = " + json.dumps(gallery, ensure_ascii=False, indent=1) + ";\n")
print(f"{len(gallery)}개 폴더, {sum(map(len, gallery.values()))}장 → {out}")
