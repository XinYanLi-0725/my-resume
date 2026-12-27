# 编译与检查

使用首次配置的个人副本时，进入 `node agent/setup.mjs --status` 返回的个人目录再操作。维护公共模板或已确认的个人发布仓库时才在其根目录操作。`latexmkrc` 已选用 XeLaTeX。只做本地简历时，运行 `latexmk main.tex`，将同目录的 `main.pdf` 交给用户即可。

## 检查 PDF

- 检查 `main.log` 中的缺字、字体替代和溢出警告。打开 PDF，检查是否为一页 A4，照片、日期、栏目横线和底部两栏是否完整。
- 测试邮箱、主页、论文与项目链接，核对 PDF 属性中的作者、标题和书签。个人版要检查原作者的姓名、邮箱、照片和链接是否有残留。
- 用户要求先预览时，在这里给出 PDF，等用户确认公开范围。未获授权的资料不写入公开仓库。

## 同步网页预览

准备发布时，在装有 Python 3、TeX Live 和 Poppler 的环境运行以下命令。

```sh
python agent/build.py
```

脚本会重新编译、检查单页 A4 和排版告警，再从同一份 PDF 更新 `docs/main.pdf` 与 `docs/preview.png`。它只在本地运行，不提交、不推送。若没有 Python，可手动完成上述检查，复制 PDF 到 `docs/main.pdf`，再运行 `pdftoppm -png -singlefile -scale-to 2520 docs/main.pdf docs/preview`。

在浏览器中检查 `docs/index.html`。首页用 PDF 生成的高清图预览，点击简历或“打开 PDF”可在新标签页查看原件。窗口放得下 A4 时，默认按 100% 显示。空间不足时，自动缩小到整页可见。调整窗口宽高，确认照片、日期和底部两栏都完整，初次打开时没有滚动条。再测试手动切换“100%”和“适合页面”。

检查通过后，按[发布指南](publish.md)推送并核对站点。
