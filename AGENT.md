# 帮用户制作简历

首次为自己使用模板时，按 [resume-setup](.agents/skills/resume-setup/SKILL.md) 运行 `node agent/setup.mjs --status`。尚未设置时，引导本人确认账号及可选的个人仓库。已有配置直接复用。访客和维护公共模板时跳过。

首次配置只创建本地空白副本，不导入报告、撰写或发布简历，不创建 Fork。个人经历由同学自己决定如何填写。仅在本人另行要求时继续下面对应的工作。

| 用户的目标 | 按顺序阅读 |
| --- | --- |
| 初次使用或更改本地设置 | [配置个人副本](.agents/skills/resume-setup/SKILL.md) |
| 用现有材料制作或修改 PDF | [编辑简历](agent/edit.md) → [编译与检查](agent/build.md) |
| 第一次做个人简历主页 | [创建个人 Fork](agent/fork.md) → [编辑简历](agent/edit.md) → [编译与检查](agent/build.md) → [发布主页](agent/publish.md) |
| 更新已有的个人主页 | [核对现有仓库](agent/fork.md) → [编辑简历](agent/edit.md) → [编译与检查](agent/build.md) → [更新发布](agent/publish.md) |
| 维护课题组模板 | [编译与检查](agent/build.md) → [更新课题组模板](agent/publish.md#更新课题组模板) |

个人简历只写入本地副本或用户自己的仓库。用户明确要求维护课题组模板时，才向 `intellistream/ResumeTemplate` 推送。

如果用户要求先看效果，交付本地 PDF 后等用户确认再推送。完成发布后，返回已验证的主页、PDF 和仓库链接。

## 先给本人看

本人选择从 SuperStudents 整理材料时，才回到对应的个人工作区使用 `student-resume`。核对身份和允许采用的条目，未经同意不使用私有信息。公共示例不代表任何同学的个人资料。

每次推送和每次创建 PR 前，展示最终内容、文件、仓库、分支和公开范围，取得本人对本次操作的明确同意。内容变化、追加提交、再推送或重试均需重新确认。创建公开 Fork、合并和发布 Pages 也要有明确授权。制作草稿、发布团队月报与发布个人简历分别确认。
