import io
import json
import os
import shutil
import urllib.request
from pathlib import Path
from PIL import Image, ImageOps
from pypdf import PdfReader, PdfWriter
import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parents[2]
WEB = Path(__file__).resolve().parents[1]
PUBLIC = WEB / "public"
IMG_DIR = PUBLIC / "images"
DOCS_DIR = PUBLIC / "docs"
AUDIO_DIR = PUBLIC / "audio"

for d in [IMG_DIR / "home", IMG_DIR / "activities", IMG_DIR / "author", DOCS_DIR, AUDIO_DIR]:
    d.mkdir(parents=True, exist_ok=True)


def optimize_image(src_rel: str, dst_rel: str, max_edge: int = 1600, quality: int = 84):
    src = ROOT / src_rel
    dst = IMG_DIR / dst_rel
    if not src.exists():
        raise FileNotFoundError(f"Missing source image: {src}")
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img)
        if img.mode not in ("RGB", "RGBA"):
            img = img.convert("RGB")
        elif img.mode == "RGBA":
            bg = Image.new("RGB", img.size, (255, 255, 255))
            bg.paste(img, mask=img.split()[3])
            img = bg
        w, h = img.size
        longest = max(w, h)
        if longest > max_edge:
            scale = max_edge / longest
            img = img.resize((int(round(w * scale)), int(round(h * scale))), Image.Resampling.LANCZOS)
        img.save(dst, "WEBP", quality=quality, method=4)
    size_kb = dst.stat().st_size / 1024
    print(f"[IMG] {dst_rel:35s} {size_kb:7.1f} KB")


def copy_file(src_rel: str, dst_path: Path):
    src = ROOT / src_rel
    if not src.exists():
        raise FileNotFoundError(f"Missing source file: {src}")
    shutil.copy2(src, dst_path)
    print(f"[CPY] {dst_path.relative_to(PUBLIC)} ({dst_path.stat().st_size / 1024:.1f} KB)")


def compress_survey_pdf(src_rel: str, dst_path: Path):
    src = ROOT / src_rel
    reader = PdfReader(str(src))
    writer = PdfWriter()
    for page in reader.pages:
        writer.add_page(page)

    for page_idx, page in enumerate(writer.pages):
        for image_file in page.images:
            try:
                raw_bytes = image_file.data
                with Image.open(io.BytesIO(raw_bytes)) as im:
                    im = ImageOps.exif_transpose(im)
                    if im.mode != "RGB":
                        im = im.convert("RGB")
                    w, h = im.size
                    max_w = 1350
                    if max(w, h) > max_w:
                        sc = max_w / max(w, h)
                        im = im.resize((int(w * sc), int(h * sc)), Image.Resampling.LANCZOS)
                    buf = io.BytesIO()
                    im.save(buf, format="JPEG", quality=68, optimize=True)
                    image_file.replace(buf.getvalue())
            except Exception as e:
                print(f"  [WARN] page {page_idx + 1} img skip: {e}")
        try:
            page.compress_content_streams()
        except Exception:
            pass

    with open(dst_path, "wb") as f:
        writer.write(f)

    size_mb = dst_path.stat().st_size / (1024 * 1024)
    print(f"[PDF] Compressed {dst_path.name}: {size_mb:.2f} MB")

    # Fallback if still > 8 MB: render pages cleanly via pypdfium2
    if size_mb > 8.0:
        print("[PDF] Size > 8 MB, using pypdfium2 raster fallback...")
        pdf = pdfium.PdfDocument(str(src))
        pil_pages = []
        for i in range(len(pdf)):
            page = pdf[i]
            bitmap = page.render(scale=1.5)
            pil_img = bitmap.to_pil().convert("RGB")
            w, h = pil_img.size
            if max(w, h) > 1500:
                sc = 1500 / max(w, h)
                pil_img = pil_img.resize((int(w * sc), int(h * sc)), Image.Resampling.LANCZOS)
            pil_pages.append(pil_img)
        pil_pages[0].save(
            dst_path,
            "PDF",
            resolution=110.0,
            save_all=True,
            append_images=pil_pages[1:],
            quality=74,
            optimize=True,
        )
        size_mb = dst_path.stat().st_size / (1024 * 1024)
        print(f"[PDF] Rasterized {dst_path.name}: {size_mb:.2f} MB")


def render_pdf_thumb(pdf_path: Path, dst_rel: str, scale: float = 2.0):
    dst = IMG_DIR / dst_rel
    pdf = pdfium.PdfDocument(str(pdf_path))
    page = pdf[0]
    bitmap = page.render(scale=scale)
    pil_img = bitmap.to_pil().convert("RGB")
    w, h = pil_img.size
    if max(w, h) > 1400:
        sc = 1400 / max(w, h)
        pil_img = pil_img.resize((int(w * sc), int(h * sc)), Image.Resampling.LANCZOS)
    pil_img.save(dst, "WEBP", quality=86, method=4)
    print(f"[THM] {dst_rel:35s} {dst.stat().st_size / 1024:7.1f} KB")


def fetch_ucn_logo():
    dst = IMG_DIR / "ucn-logo.jpg"
    api_url = (
        "https://commons.wikimedia.org/w/api.php?"
        "action=query&titles=File:UNOFFICIAL_UCN_LOGO.jpg&prop=imageinfo&iiprop=url&format=json"
    )
    try:
        req = urllib.request.Request(
            api_url,
            headers={"User-Agent": "AllyssaPortfolioBuilder/1.0 (academic portfolio)"},
        )
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        pages = data.get("query", {}).get("pages", {})
        img_url = None
        for p in pages.values():
            info = p.get("imageinfo", [])
            if info:
                img_url = info[0].get("url")
                break
        if img_url:
            img_req = urllib.request.Request(
                img_url,
                headers={"User-Agent": "AllyssaPortfolioBuilder/1.0 (academic portfolio)"},
            )
            with urllib.request.urlopen(img_req, timeout=15) as img_resp:
                dst.write_bytes(img_resp.read())
            print(f"[UCN] Downloaded UCN logo ({dst.stat().st_size / 1024:.1f} KB)")
            return
    except Exception as e:
        print(f"[UCN] Could not fetch UCN logo ({e}); SVG fallback will be used.")


def main():
    image_map = [
        ("Home/For my portfolio profile_.jpg", "home/profile.webp", 1800, 86),
        ("Activity/Activity 1_ Experiential Learning Survey/Mira.jpg", "activities/act1-mira.webp", 1600, 84),
        ("Activity/Activity 2_ Teachable Machine_/1.jpg", "activities/act2-1.webp", 1600, 84),
        ("Activity/Activity 2_ Teachable Machine_/2.jpg", "activities/act2-2.webp", 1600, 84),
        ("Activity/Activity 2_ Teachable Machine_/3.jpg", "activities/act2-3.webp", 1600, 84),
        ("Activity/Activity 3_ AI Generated Lesson Plan/1.jpg", "activities/act3-1.webp", 1600, 84),
        ("Activity/Activity 3_ AI Generated Lesson Plan/2.jpg", "activities/act3-2.webp", 1600, 84),
        ("Activity/Activity 3_ AI Generated Lesson Plan/3.jpg", "activities/act3-3.webp", 1600, 84),
        ("Activity/Activity 4_ AI Generated Image/1.jpg", "activities/act4-1.webp", 1600, 84),
        ("Activity/Activity 4_ AI Generated Image/2.jpg", "activities/act4-2.webp", 1600, 84),
        ("Activity/Activity 4_ AI Generated Image/raw.jpeg", "activities/act4-raw.webp", 1600, 86),
        ("Activity/Activity 4_ AI Generated Image/ghibli.jpeg", "activities/act4-ghibli.webp", 1600, 86),
        ("Activity/Activity 5_ AI Generated PowerPoint Presentation/1.jpg", "activities/act5-1.webp", 1600, 84),
        ("Activity/Activity 5_ AI Generated PowerPoint Presentation/2.jpg", "activities/act5-2.webp", 1600, 84),
        ("Activity/Activity 5_ AI Generated PowerPoint Presentation/3.jpg", "activities/act5-3.webp", 1600, 84),
        ("Activity/Activity 6_ AI Generated Application/1.jpg", "activities/act6-1.webp", 1600, 84),
        ("Activity/Activity 6_ AI Generated Application/2.jpg", "activities/act6-2.webp", 1600, 84),
        ("Activity/Activity 6_ AI Generated Application/3.jpg", "activities/act6-3.webp", 1600, 84),
        ("Activity/Activity 7_ Oral Recitation/1.jpg", "activities/act7-1.webp", 1600, 84),
        ("Activity/Activity 7_ Oral Recitation/2.jpg", "activities/act7-2.webp", 1600, 84),
        ("Activity/Activity 8_ Seminar-Workshop _Navigating The Digital Age/Certificate.jpg", "activities/act8-cert.webp", 1800, 88),
        ("Activity/Activity 10_ World Café/1.jpeg", "activities/act10-1.webp", 1600, 84),
        ("Activity/Activity 10_ World Café/2.jpeg", "activities/act10-2.webp", 1600, 84),
        ("Activity/Activity 13_ Week Talk _Deal or No Deal_/3.jpg", "activities/act13-1.webp", 1600, 84),
        ("Activity/Activity 13_ Week Talk _Deal or No Deal_/4.jpg", "activities/act13-2.webp", 1600, 84),
        ("Activity/Activity 14 Advocacy Campaign/1.jpg", "activities/act14-1.webp", 1600, 84),
        ("Activity/Activity 14 Advocacy Campaign/2.jpg", "activities/act14-2.webp", 1600, 84),
        ("Activity/Activity 14 Advocacy Campaign/3.jpg", "activities/act14-3.webp", 1600, 84),
        ("About the Author_/1st pic.jpg", "author/01-childhood.webp", 1400, 86),
        ("About the Author_/(1).jpg", "author/02.webp", 1600, 84),
        ("About the Author_/(2).jpg", "author/03.webp", 1600, 84),
        ("About the Author_/(3).jpg", "author/04.webp", 1600, 84),
        ("About the Author_/(4).jpg", "author/05.webp", 1600, 84),
        ("About the Author_/(5).jpg", "author/06.webp", 1600, 84),
        ("About the Author_/(6).jpg", "author/07.webp", 1600, 84),
        ("About the Author_/(7).jpg", "author/08.webp", 1600, 84),
        ("About the Author_/(8).jpg", "author/09.webp", 1600, 84),
        ("About the Author_/.jpg", "author/10-mountain.webp", 1600, 85),
    ]

    for src_rel, dst_rel, max_edge, q in image_map:
        optimize_image(src_rel, dst_rel, max_edge, q)

    copy_file("Home/Iggy Azalea - Fancy ft. Charli XCX.mp3", AUDIO_DIR / "fancy.mp3")
    copy_file("Activity/Activity 3_ AI Generated Lesson Plan/Grade8_TLE_Poultry_LP.pdf", DOCS_DIR / "act3-lesson-plan.pdf")
    copy_file("Activity/Activity 5_ AI Generated PowerPoint Presentation/Poultry-Breeds-and-Classification.pptx", DOCS_DIR / "act5-poultry-breeds.pptx")
    copy_file("Activity/Activity 9_ Online Community of Learning Through Futurelearn/Certificate.pdf", DOCS_DIR / "act9-futurelearn-cert.pdf")
    copy_file("Activity/Activity 11_ Innovative Technologies for Teaching, Learning, and Assessment/Innovative Technologies for Teaching, Learning, and Assessment.pdf", DOCS_DIR / "act11-innovative-tech.pdf")
    copy_file("Activity/Activity 12_ Social, Ethical, and Legal Responsibilities in Technologies Use/Social, Ethical, and Legal Responsibilities in Technology Use.pdf", DOCS_DIR / "act12-social-ethical.pdf")

    compress_survey_pdf(
        "Activity/Activity 1_ Experiential Learning Survey/Experiential Learning Survey.pdf",
        DOCS_DIR / "act1-survey.pdf",
    )

    render_pdf_thumb(DOCS_DIR / "act3-lesson-plan.pdf", "activities/act3-lp-preview.webp")
    render_pdf_thumb(DOCS_DIR / "act9-futurelearn-cert.pdf", "activities/act9-cert-preview.webp")
    render_pdf_thumb(DOCS_DIR / "act11-innovative-tech.pdf", "activities/act11-preview.webp")
    render_pdf_thumb(DOCS_DIR / "act12-social-ethical.pdf", "activities/act12-preview.webp")

    fetch_ucn_logo()
    print("\nAll assets prepared successfully!")


if __name__ == "__main__":
    main()
