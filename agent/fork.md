# 给用户准备个人仓库

用户想做个人简历主页时，由你创建或复用个人 Fork，并在其中工作。下文的 `OWNER` 和 `REPO` 代表实际账号与仓库名，执行前替换。命令以 GitHub CLI 为例，也可以使用已授权的 GitHub 接口。

## 先找到正确的仓库

1. 用 `gh api user --jq .login` 核对当前账号。如果用户已提供仓库，先查看仓库归属、默认分支和现有主页。
2. 优先复用用户已有的 Fork。用下面的命令核对 `parent` 是否为 `intellistream/ResumeTemplate`，同时确认你有推送权限。已有独立简历仓库时按用户指定的仓库工作，不重复创建。
3. [公开仓库的 Fork 也公开](https://docs.github.com/en/pull-requests/reference/forks)。如果用户只要本地 PDF，或希望资料保密，使用本地副本，跳过 Fork 和发布。

```sh
gh api repos/OWNER/REPO --jq '{name: .full_name, parent: .parent.full_name, branch: .default_branch, push: .permissions.push, pages: .has_pages}'
```

## 第一次创建

在独立工作目录中执行。用户没指定仓库名时，可用 `my-resume`。若同名仓库已用于其他项目，保留原项目，另选可用名称。

```sh
gh repo fork intellistream/ResumeTemplate --fork-name my-resume --clone=false
gh repo clone OWNER/my-resume
cd my-resume
```

等 Fork 创建完成再克隆。已存在的仓库直接克隆实际的 `OWNER/REPO`。若用户提供了本地工作区，先检查未提交修改，保留用户的工作。

## 检查推送目标

```sh
git status --short --branch
git remote -v
git remote get-url --push origin
```

确认 `origin` 的拉取和推送地址都是用户仓库。若需跟进模板更新，可把课题组仓库设为只读用途的 `upstream`。如果当前目录是课题组原仓库，另行克隆个人仓库，不改动原仓库的远端。

接下来[编辑用户的简历](edit.md)。
