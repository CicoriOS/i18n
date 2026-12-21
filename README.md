# Cicori i18n

Cicori 用户界面文案基座，管理 Coda、Canvas、Stage 前端与 Chorus 国际版用户前端的文本。Chorus 大陆前端硬编码简体中文，不接入本仓库。

- 源语言：简体中文（`zh-Hans`）
- 每个子项目必须提供完整英文（`en`）
- 品牌名硬编码、不本地化
- 法律文本位于 `legal/`，以简体中文为基准并附英文
- 许可：`LICENSE`（source-available，含排 Anthropic 条款）、`CLA.md`、`NOTICE`
- 运行时零依赖、无框架绑定；产品侧负责语言偏好、路由和 UI 适配

详细原则、目录约定、PR 规则见 [AGENTS.md](./AGENTS.md)。

## 本地检查

```sh
bun run validate
bun test
bun run check
```
