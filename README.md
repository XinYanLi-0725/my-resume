# ResumeTemplate

IntelliStream 课题组的一页中文简历模板，使用 XeLaTeX 排版。

[在线预览](https://lab.sage.org.ai/ResumeTemplate/) · [查看 PDF](docs/main.pdf) · [下载模板](https://github.com/intellistream/ResumeTemplate/archive/refs/heads/main.zip)

## 如果你想编辑自己的简历

下载模板，在 [main.tex](main.tex) 里填入你的信息和经历。想放照片就替换 `photo.png`，不需要就删掉它。

- 在 **Overleaf** 上传模板 ZIP，选择 **XeLaTeX** 编译。
- 在**本地**安装含中文支持的 TeX Live，运行 `latexmk main.tex` 生成 `main.pdf`。

想让 WorkBuddy 或其他 Agent 帮你做一个简历主页？可以把下面这段话和你的资料一起发给它。

> 请先阅读 <https://github.com/intellistream/ResumeTemplate/blob/main/AGENT.md>，用我的 GitHub 账号 Fork 模板，根据我的资料制作简历。先给我看 PDF，等我确认公开内容后，再推送到我的 Fork 并发布到我的 GitHub Pages。

这个模板的 Fork 是公开的，源码、照片和 PDF 都会对外可见。只想自己用，下载到本地就好。

<details>
<summary>展开查看排版</summary>

[![一页中文简历，底部并排展示研究产出和在校荣誉](docs/preview.png)](docs/main.pdf)

</details>

## 如果你是 Agent

WorkBuddy、Codex 和其他智能助手，请先阅读 [AGENT.md](AGENT.md)，再根据用户的需求制作简历或发布主页。
