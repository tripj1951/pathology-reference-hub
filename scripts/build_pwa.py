# 배포 파일 목록과 콘텐츠 해시 버전으로 서비스워커 사전 캐시 목록(sw-precache.js)을 생성하는 스크립트
"""콘텐츠(슬라이드·데이터·스타일 등)를 바꾼 뒤 배포 전에 반드시 실행하세요.

Usage:
    python scripts/build_pwa.py
"""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROOT_FILES = ["index.html", "manifest.webmanifest"]
DIRS = ["css", "fonts", "img", "js", "slides", "vendor"]
OUT = ROOT / "sw-precache.js"


def main():
    files = list(ROOT_FILES)
    for d in DIRS:
        files += sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / d).rglob("*") if p.is_file())

    h = hashlib.sha256()
    h.update((ROOT / "sw.js").read_bytes())
    for f in files:
        h.update(f.encode("utf-8"))
        h.update((ROOT / f).read_bytes())
    version = h.hexdigest()[:12]

    OUT.write_text(
        "// 자동 생성 파일 (scripts/build_pwa.py) — 직접 수정하지 마세요\n"
        f"self.PRH_CACHE_VERSION = {json.dumps(version)};\n"
        f"self.PRH_PRECACHE = {json.dumps(files, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    size_mb = sum((ROOT / f).stat().st_size for f in files) / (1024 * 1024)
    print(f"SW_PRECACHE_OK: version={version} | files={len(files)} | size={size_mb:.1f} MB")


if __name__ == "__main__":
    main()
