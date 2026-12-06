"""Normalize any pathology micrograph to the Pathology Reference Hub standard 1200x900 (4:3) JPEG.

Usage:
    python scripts/normalize_slide.py input_image.png slides/st-07.jpg
"""
import os
import sys
from PIL import Image, ImageOps

TARGET_SIZE = (1200, 900)


def normalize(src_path, dst_path):
    img = Image.open(src_path)
    if img.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        if img.mode == "P":
            img = img.convert("RGBA")
        bg.paste(img, mask=img.split()[-1] if img.mode == "RGBA" else None)
        img = bg
    else:
        img = img.convert("RGB")

    fitted = ImageOps.fit(img, TARGET_SIZE, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    os.makedirs(os.path.dirname(os.path.abspath(dst_path)), exist_ok=True)
    fitted.save(dst_path, "JPEG", quality=92, optimize=True)
    print(f"Saved {dst_path} ({TARGET_SIZE[0]}x{TARGET_SIZE[1]} JPEG from {img.width}x{img.height})")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python scripts/normalize_slide.py <input_image> <output_jpg>")
        sys.exit(1)
    normalize(sys.argv[1], sys.argv[2])
