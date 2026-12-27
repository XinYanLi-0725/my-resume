---
name: resume-setup
description: 第一次打开 IntelliStream 简历模板、准备自己的本地空白副本、复用 SuperStudents 的本人配置或切换使用者时调用。只配置身份、可选的个人仓库和独立文件夹，不撰写简历、不导入周月报、不发布。仅浏览或维护公共模板时跳过。
---

# 首次配置个人副本

先读 [AGENT.md](../../../AGENT.md)。在模板根目录运行 `node agent/setup.mjs --status`，只检查这份副本的设置。已有配置且 `ready` 为 true 时直接告诉本人文件夹位置，无需重复询问。配置不全时核对登录名后补齐缺失文件。若只想浏览、维护模板或选择跳过，不创建任何个人文件。

1. 初次配置时确认本人的 GitHub 登录名。已有个人简历仓库时可一并确认 `owner/repo`，没有就留空。不要索要密码、令牌、邮箱、电话或照片。不要从模板作者或课题组账号猜测用户身份。
2. 如果本人指定了已配置的 SuperStudents 本地目录，可以只复用其中的登录名和个人简历仓库设置。先核对本人登录名，使用 `node agent/setup.mjs --login LOGIN --team "SuperStudents目录"`。账号不符就停下核实。不遍历磁盘找仓库，不读取工作报告、笔记、提交、简历候选材料或其他成员资料。
3. 手动配置用 `node agent/setup.mjs --login LOGIN`，需要时加 `--repo LOGIN/REPO`。清除本机仓库关联加 `--repo none`。只有本人确认切换使用者时才加 `--switch`，旧用户的文件留在原目录。本人也可在交互终端直接运行 `node agent/setup.mjs`。
4. 复查 `--status`，告诉本人实际的目录和 `main.tex` 路径。确认公共 `main.tex`、`photo.png`、`docs/` 和原有个人文件没有变化。初次配置到此为止。不编译、代写、创建 Fork、绑定 Pages 或推送。

本人随后想亲自编辑时，只在返回的独立目录工作，按 [编辑说明](../../../agent/edit.md) 选择内容。本人另行要求引用周月报时，才回到自己的 SuperStudents 使用 `student-resume` 整理可复用的文字。未经明确选择，不将任何个人内容复制到公共仓库。发布另行遵守 AGENT.md 的逐次确认规则。
