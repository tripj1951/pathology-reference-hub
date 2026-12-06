"""Build a clean, offline-ready distribution ZIP of Pathology Reference Hub (excluding 사진_추가_대체).

Usage:
    python scripts/build_release_zip.py
"""
import os
import zipfile

from build_pwa import main as build_pwa

SRC_ROOT = r"D:\30 Work\Pathology_Reference_Hub\PathRefHub_Antigravity"
ZIP_PATH = r"D:\30 Work\Pathology_Reference_Hub\Pathology_Reference_Hub_KH_배포용.zip"
TOP_FOLDER = "Pathology_Reference_Hub_KH"

INCLUDE_ROOTS = {"index.html", "PROJECT_HANDOFF.md", "사용방법_먼저읽어주세요.txt",
                 "manifest.webmanifest", "sw.js", "sw-precache.js"}
INCLUDE_DIRS = {"css", "fonts", "img", "js", "slides", "vendor", "scripts"}


def main():
    build_pwa()  # 사전 캐시 목록을 최신 콘텐츠로 갱신
    count = 0
    with zipfile.ZipFile(ZIP_PATH, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for root, dirs, files in os.walk(SRC_ROOT):
            rel_dir = os.path.relpath(root, SRC_ROOT)
            if rel_dir == ".":
                dirs[:] = [d for d in sorted(dirs) if d in INCLUDE_DIRS]
                for fn in sorted(files):
                    if fn in INCLUDE_ROOTS:
                        zf.write(os.path.join(root, fn), f"{TOP_FOLDER}/{fn}")
                        count += 1
            else:
                top = rel_dir.split(os.sep)[0]
                if top not in INCLUDE_DIRS:
                    continue
                rel_posix = rel_dir.replace(os.sep, "/")
                for fn in sorted(files):
                    zf.write(os.path.join(root, fn), f"{TOP_FOLDER}/{rel_posix}/{fn}")
                    count += 1

    with zipfile.ZipFile(ZIP_PATH, "r") as zf:
        bad = zf.testzip()
        assert bad is None, f"Corrupt entry in ZIP: {bad}"
        names = zf.namelist()
        assert not any("사진_추가_대체" in n for n in names), "Excluded folder leaked!"
        assert f"{TOP_FOLDER}/index.html" in names
        assert f"{TOP_FOLDER}/vendor/xlsx.full.min.js" in names
        assert f"{TOP_FOLDER}/fonts/PretendardVariable.woff2" in names
        slide_count = sum(1 for n in names if n.startswith(f"{TOP_FOLDER}/slides/") and n.endswith(".jpg"))

    sz_mb = round(os.path.getsize(ZIP_PATH) / (1024 * 1024), 2)
    print(f"ZIP_CREATED_OK: {ZIP_PATH} | files={count} | slides={slide_count} | size={sz_mb} MB | integrity=PASS")


if __name__ == "__main__":
    main()
