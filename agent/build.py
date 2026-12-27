"""在本地编译一页 A4 简历，并同步 GitHub Pages 的 PDF 和预览图。"""

import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def main():
    for tool in ("latexmk", "xelatex", "pdfinfo", "pdftoppm"):
        if not shutil.which(tool):
            raise SystemExit(f"缺少 {tool}，请检查 TeX Live 和 Poppler 的安装。")

    subprocess.run(
        ["latexmk", "-interaction=nonstopmode", "-halt-on-error", "main.tex"],
        cwd=ROOT, check=True,
    )
    pdf = ROOT / "main.pdf"
    log = (ROOT / "main.log").read_text(encoding="utf-8", errors="replace")
    warnings = [
        line for line in log.splitlines()
        if line.startswith(("Missing character:", "Overfull "))
    ]
    if warnings:
        raise SystemExit("请处理缺字或溢出后再更新预览。\n" + "\n".join(warnings))

    info = subprocess.check_output(
        ["pdfinfo", str(pdf)], env={**os.environ, "LC_ALL": "C"},
    ).decode("utf-8", errors="replace")
    size = re.search(r"(?m)^Page size:\s+([\d.]+) x ([\d.]+) pts", info)
    if not re.search(r"(?m)^Pages:\s+1\s*$", info) or not size:
        raise SystemExit("请检查 PDF 是否只有一页。")
    width, height = map(float, size.groups())
    if abs(width - 595.28) > 1 or abs(height - 841.89) > 1:
        raise SystemExit("请使用竖向 A4 页面。")

    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        stage = Path(folder)
        shutil.copyfile(pdf, stage / "main.pdf")
        subprocess.run(
            ["pdftoppm", "-png", "-singlefile", "-scale-to", "2520", "main.pdf", "preview"],
            cwd=stage, check=True,
        )
        for name in ("main.pdf", "preview.png"):
            (stage / name).replace(DOCS / name)
    print("已更新 docs/main.pdf 和 docs/preview.png。")


if __name__ == "__main__":
    main()
