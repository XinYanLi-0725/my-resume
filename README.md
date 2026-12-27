# ResumeTemplate

IntelliStream 课题组的一页中文简历模板，使用 XeLaTeX 排版。

[在线预览](https://lab.sage.org.ai/ResumeTemplate/) · [查看 PDF](docs/main.pdf) · [下载模板](https://github.com/intellistream/ResumeTemplate/archive/refs/heads/main.zip)

第一次打开，告诉 Agent「帮我完成首次配置」，也可以用 Node.js 24 运行 `node agent/setup.mjs`。选好自己的 GitHub 账号，就有了一个独立的空白副本。已经配置过 [SuperStudents](https://github.com/intellistream/SuperStudents) 的同学可以指定它在本机的位置，复用自己的账号。

你的经历由你自己写。初次配置不会读取周报、复制示例照片或公开任何内容。使用 Codex 时，信任项目并核对、允许启动 Hook 后，未配置的新副本会提示一次。

## 如果你想编辑自己的简历

在配置返回的个人目录里编辑 `main.tex`，想放照片时再添加自己的 `photo.png`。也可以直接下载模板，替换[示例内容](main.tex)和照片。

- 在 **Overleaf** 上传自己的源文件和 `resume.cls`，选择 **XeLaTeX** 编译。
- 在**本地**安装含中文支持的 TeX Live，进入自己的目录运行 `latexmk main.tex` 生成 `main.pdf`。

等你想分享时，可以按[个人主页指南](agent/publish.md)发布到自己的 GitHub Pages。公开 Fork 的源码、照片和 PDF 都会对外可见，只想自己用就留在本机。

<details>
<summary>展开查看排版</summary>

[![一页中文简历，底部并排展示研究产出和在校荣誉](docs/preview.png)](docs/main.pdf)

</details>

## 如果你是 Agent

请先阅读 [AGENT.md](AGENT.md)，首次使用时按 [resume-setup](.agents/skills/resume-setup/SKILL.md) 引导本人配置。每次推送和开 PR 都要先征得本人同意。
