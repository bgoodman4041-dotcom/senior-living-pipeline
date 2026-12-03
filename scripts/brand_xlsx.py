"""Great Captain Group brand pass for every downloadable workbook.

Great Captain Group is the lead brand; ATCO Properties & Management is credited as the affiliate in the
page footer. Row 1 carries the Great Captain Group wordmark (public/brand/gcg-logo.png, made by
scripts/build_brand_png.mjs; a placeholder until the real logo arrives) over a navy and gold rule.
Open Sans and Roboto are not installed with Office, so workbooks use Arial (the closest font every
Excel install has). Modeling conventions stay: blue inputs, black formulas, yellow key output.
"""
from __future__ import annotations

from pathlib import Path

from openpyxl.drawing.image import Image
from openpyxl.styles import Border, Side

NAVY, GOLD = "FF1E2B45", "FFB08D57"
INK = "FF292929"
FONT = "Arial"
LOGO = Path(__file__).resolve().parent.parent / "public" / "brand" / "gcg-logo.png"
LOGO_H = 46  # px
STRIPE_COLS = 18  # the rule spans at most this many columns from B
BRAND = "Great Captain Group"
AFFILIATE = "In affiliation with ATCO Properties & Management"


def brand(wb, footer: str = f"{BRAND} · {AFFILIATE} · Confidential · Screening model, not an appraisal or offer"):
    """Row 1 of every sheet: the Great Captain Group wordmark over a navy rule with a gold end. Rows 2+ are untouched."""
    wb.properties.creator = BRAND
    wb.properties.lastModifiedBy = BRAND
    for ws in wb.worksheets:
        ws.row_dimensions[1].height = 40
        img = Image(str(LOGO))
        w, h = img.width, img.height
        img.height = LOGO_H
        img.width = round(LOGO_H * w / h)
        ws.add_image(img, "B1")
        last = max(6, min(ws.max_column, 1 + STRIPE_COLS))
        cols = list(range(2, last + 1))
        n = len(cols)
        for i, c in enumerate(cols):
            colour = GOLD if i >= round(n * 0.78) else NAVY
            ws.cell(row=1, column=c).border = Border(bottom=Side(style="thick", color=colour))
        ws.oddFooter.left.text = footer.replace("&", "&&")  # a lone & is a header/footer control code in Excel
        ws.oddFooter.left.font = FONT
        ws.oddFooter.left.size = 8
        ws.oddFooter.right.text = "Page &P of &N"
        ws.oddFooter.right.font = FONT
        ws.oddFooter.right.size = 8
        ws.oddHeader.right.text = "GREAT CAPTAIN GROUP · SENIOR LIVING"
        ws.oddHeader.right.font = f"{FONT},Bold"
        ws.oddHeader.right.size = 8
        ws.oddHeader.right.color = NAVY[2:]
    return wb
