# 简历编辑指南

## 先确认编辑对象

- 给组员制作简历时，在个人副本中工作。示例中的姓名、照片、联系方式和经历都属于原作者，不能当作组员的信息。
- 只使用本人提供的事实。缺少日期、指标、作者顺序或网址时，先询问或省略。修改链接时同时核对显示文字和跳转目标。
- 个人简历默认只在本地生成。只有明确要求更新公开模板时，才替换 `docs/` 中的预览或推送到课题组仓库。

## 编辑与编译

- 正文在 `main.tex`。用 `\ResumeTitle{姓名}{联系方式}` 设置页首，用 `\ResumeItem{标题}{补充信息}{日期}` 添加学校或项目。照片使用根目录的 `photo.png`，可删除。
- 排版在 `resume.cls`。保持 A4 单页、日期右对齐和底部双栏。篇幅过长先精简重复表述，保留关键结果。不要用注释堆放旧稿。
- 在仓库根目录运行 `latexmk main.tex`。`latexmkrc` 已选用 XeLaTeX。检查 `main.log` 中的缺字和溢出提示，打开 `main.pdf` 核对页数、照片、书签、链接和页尾。

## 更新公开预览

GitHub Pages 从 `main` 分支的 `docs/` 发布。确认内容可公开后，将新生成的 `main.pdf` 复制到 `docs/main.pdf`，再从根目录用 Poppler 生成 README 和手机共用的预览图。

```sh
pdftoppm -png -singlefile -scale-to 2520 docs/main.pdf docs/preview
```

核对 `docs/index.html` 的桌面和手机预览与 PDF 一致。提交前检查差异，排除临时文件和个人副本。
