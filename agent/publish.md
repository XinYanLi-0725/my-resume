# 发布个人简历主页

以下命令在个人仓库根目录执行。将 `OWNER/REPO` 换成已核对的个人仓库名，示例使用 `main` 分支。先做[仓库检查](fork.md)和[预览检查](build.md)。账号没有创建 Pages 的权限时，交付已完成的文件并说明缺少的权限。

## 推送前

按 [AGENT.md](../AGENT.md) 逐次确认。以下命令只用于该次已批准的目标和分支。若使用 PR，推送到已确认的工作分支，核对检查结果并按授权合并。

核对用户同意公开的内容。公开 Fork 的提交历史也会保留源码、联系方式和照片，即使尚未启用 Pages。只暂存本次需要的文件，删除照片时也要提交删除记录。

```sh
git remote get-url --push origin
git status --short --branch
git add -- main.tex README.md docs/index.html docs/main.pdf docs/preview.png
git diff --cached --stat
git diff --cached --check
```

如改了照片或样式，分别运行 `git add -- photo.png`、`git add -- resume.cls`。检查暂存差异和二进制文件，确认 `origin` 属于用户、当前分支正确，再提交。有未合并的远端改动时先核对并保留双方工作，不强推。

```sh
git commit -m "Update personal resume and preview"
git push -u origin main
```

## 首次开启 GitHub Pages

先运行 `gh api repos/OWNER/REPO/pages`。如果已有站点，检查其域名和发布来源。已使用当前分支的 `/docs` 时直接验证部署。若承载其他站点，先和用户确认发布位置，保留已有主页及自定义域名。

确认仓库存在、账号有管理权限且还没有 Pages 站点时，执行以下命令。

```sh
gh api -X POST repos/OWNER/REPO/pages -f "source[branch]=main" -f "source[path]=/docs"
```

也可以通过 GitHub 的 **Settings → Pages → Deploy from a branch** 选择 `main` 和 `/docs`。参考 [GitHub Pages 发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)和 [Pages API](https://docs.github.com/en/rest/pages/pages)。

## 验证和后续更新

```sh
git rev-parse HEAD
gh api repos/OWNER/REPO/pages/builds/latest --jq '{status, commit, error}'
gh api repos/OWNER/REPO/pages --jq .html_url
```

1. 等待当前提交构建完成，核对 `commit` 和 `HEAD`。失败时查看 Actions 中的 Pages 部署日志，修复后重试。
2. 在返回的实际网址打开主页、`main.pdf` 和 `preview.png`。核对版本和链接，确认新标签页、手机预览、整页显示和下载均正常。使用已验证的 HTTPS 地址。
3. 补齐个人 README 中的主页链接，必要时再次提交并验证。把个人主页、PDF 和仓库地址交付给用户。

下次更新复用原仓库与 Pages 配置。重新编译、同步预览并推送到已配置的发布分支即可。

## 更新课题组模板

仅当用户明确要求维护 `intellistream/ResumeTemplate` 时使用。保留课题组标识和下载模板入口，核对远端及分支，按本次改动选择暂存文件。正文或样式有变化时，按[编译指南](build.md)同步两份预览。按本次授权的分支和 PR 流程合入 `main` 后，按上面的验证步骤检查已配置的 [课题组预览页](https://lab.sage.org.ai/ResumeTemplate/)。
