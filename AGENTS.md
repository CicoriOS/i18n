# AGENTS.md — Cicori i18n

## 国际化纪律（强制）

所有需要国际化的用户界面文案统一在 本仓库（`../i18n`） 维护，产品仓只通过 `@cicorios/i18n` 引用共享词条并负责界面适配。禁止在产品仓新增或维护本地词典、内联多语文案、按语言分支拼句或手写翻译补丁。新增或修改词条须同批更新简体中文、英文及该命名空间支持的其他语言，保持键与占位符一致，在 本仓库（`../i18n`） 执行 `bun run check`。适用范围及品牌、用户内容等例外遵循 `本文件`。

## 本仓库

Cicori 用户界面文案基座。统一管理四个产品的用户可见文本：

| 范围 | 状态 |
|---|---|
| Coda | 纳入；当前先保留 `coda` namespace，随 Coda 引入 i18n 迁入 |
| Canvas | 纳入（`canvas` + `workbench`） |
| Stage 前端（用户界面） | 纳入（`stage` + `workbench`） |
| Chorus 国际版用户前端 | 纳入（`chorus` + `common` + 法律文本） |
| Chorus 大陆前端 | **不纳入**：直接硬编码简体中文，不接 catalog、不查语言、不做语言切换 |

不在范围内：`staged` 服务端、Stage agent/prompts/协议、Chorus 后端、`web-admin`、服务端日志与通知、模型输出、工具名、路径、用户内容、运营发布的原文。

本仓库是公开的 source-available 仓库，不是开源治理项目：社区可以查看、fork、提 PR，项目方向、合并和发版由所有者控制。许可与贡献协议沿用 `../cgs-client-docs/adr/0116-source-available-licensing-and-cla.md` 的原则，正式文本见本仓库 `LICENSE`、`CLA.md`、`NOTICE`；提交 PR 即视为接受 CLA。

## 不可违反的原则

1. **简体中文是源语言。** 所有子项目（`common`、`workbench`、`coda`、`canvas`、`stage`、`chorus`、法律文本）都以 `zh-Hans` 为基准。
2. **每个子项目必须有完整英文翻译。** `zh-Hans` 与 `en` 的键集合、占位符集合必须一致；缺英文、空值、占位符不一致都使 CI 失败。新增键必须在同一 PR 同时提交 `zh-Hans` 与 `en`。
3. **品牌名硬编码，不本地化。** `Cicori Coda`、`Cicori Canvas`、`Cicori Stage`、`Cicori Chorus` 等品牌名由产品代码固定，不按 locale 或账号归属解析，不放进 locale JSON，不作为可翻译内容。国际版永远使用固定英文品牌名；大陆前端硬编码简体中文品牌名（如「画卷」「开元立方」）。词条需要品牌名时由代码拼接固定常量或通过不可翻译的固定参数注入，不得让词条翻译改写品牌。
4. **法律文本归本仓库管理。** Chorus 国际版用户前端的法律文本放在 `legal/`，以简体中文版为基准，每个文档必须有对应英文版。法律文本受 `CODEOWNERS` 保护，所有者审批后才合并；社区可以提翻译或措辞 PR，但不能绕过审批改变法律含义。
5. **Chorus 大陆前端保持硬编码简体中文。** 不把大陆前端接入本仓库，不为它增加 `locale`/catalog 分支；i18n 仓库中的简体中文是国际版及其他产品的基准源，大陆前端可以在源码中引用同一文案内容，但不建立运行时依赖。
6. **值只能是字符串。** locale JSON 禁止函数、禁止 HTML、禁止可执行内容。占位符使用 `{name}`；复数使用 `Intl.PluralRules` 选择 `key.one` / `key.few` / `key.many` / `key.other` 等键；基础 `key` 保留给未提供变体的 locale，提供变体的 locale 必须补齐自己的全部复数类别。数字、日期、货币由产品用 `Intl` 格式化后作为参数传入。
7. **运行时只做查表与格式化。** `@cicorios/i18n` 零依赖、无 DOM/React 依赖，可在 Bun/Node/浏览器和 Coda TUI 使用；不持有全局可变 locale，Chorus 预渲染/SSR 每次请求创建独立实例。语言偏好存储、React hook、URL 前缀、路由与语言切换器由各产品适配层负责。
8. **构建期打包，不运行时拉取。** 产品通过 npm 包按 locale/namespace 子路径导入，只打包自己需要的词条；桌面与 TUI 必须离线可用。不通过 CDN、HTTP API 或远程配置下发文案。
9. **稳定错误码。** 服务端与 Rust 核心返回稳定 `error.code` 和安全参数，由前端映射到词条；未知错误显示本地化通用提示，不把服务端原始异常当作界面文案，不在协议里传本地化字符串。
10. **文案渲染为纯文本。** 默认按文本节点渲染，不做 HTML 插值；富文本使用结构化片段或允许列表，禁止直接注入 HTML。

## 界面术语映射表

所有产品的简体中文界面文案遵循下表。新增或修订词条时按语义选词，不照抄旧译名。保留英文的术语按表中大小写书写，中文句子中不加英文复数 `s`，例如「加载了 3 个 Skill」。

| 英文术语 | 简体中文写法 | 使用边界 |
|---|---|---|
| MCP | MCP | 保留缩写，例如「MCP 服务器」 |
| Skill | Skill | 智能体能力单元，不译为「技能」 |
| Hook | Hook | 事件扩展机制，不译为「钩子」 |
| Agent | 智能体 | 不用「代理」「助手」；网络代理（Proxy）仍称「代理」 |
| Subagent / Sub-agent | 子智能体 | 不用「子代理」「子助手」 |
| Token（模型计量） | 中国大陆用「词元」，其他地区用 `Token` | 适用于上下文、用量、计费等；不译为「令牌」 |
| Token（认证凭据） | 令牌 | 例如「访问令牌」「刷新令牌」，不受模型计量规则影响 |
| Prompt | 提示词 | 指模型输入，例如「系统提示词」；界面提示或输入请求按实际动作翻译 |
| Provider | 厂牌 / 服务商 | 模型列表中的品牌归类用「厂牌」，服务接入方用「服务商」 |
| Workspace | 工作区 | 与 Git 工作树区分 |
| Git Worktree | 工作树 | 例如「创建工作树」 |
| Thinking | 思考 | 例如「思考中」「思考强度」 |
| Reasoning | 推理 | 例如「推理模型」，不与「思考」混用 |

模型计量单位按产品已有的地区归属选择，不能从 `zh-Hans` 推断用户在中国大陆。国际版切换到简体中文仍显示 `Token`。同一界面覆盖多个地区时，由产品适配层选择对应词条或传入单位参数；词典运行时不判断地区。

术语表只约束可翻译文案，不改写命令、工具名、配置键、协议标识符、路径、占位符或用户内容。例如「打开智能体设置」中的名称要翻译，`AGENTS.md` 和 `/skills` 保持原样。

## 语言与地区

- 六个 UI namespace 均提供 zh-Hans、zh-Hant、yue-Hant、en、ru、uk、uz-Latn、kk-Cyrl、tr。粤语使用自然克制的香港书面粤语，繁中使用台湾用语，界面显示名固定为“繁体中文（粤）”。所有语言保留 MCP、Skill、Hook。
- 大陆版锁定简体中文，隐藏切换入口；国际版保留用户偏好。跟随系统且系统未提供语言时默认简体中文。法律文本仍仅维护中英版本。
- 第一版 RTL 专项（ADR 0123 / ADR 0125）：`common`、`workbench`、`canvas`、`chorus` 同时提供阿拉伯语（`ar`），运行时就绪前须验证双向排版、字形连接、光标、选择、换行、宽度和代码混排。`coda`、`stage` 暂保持原九种 locale；后续纳入时补齐词条并加入校验脚本的 `RTL_NAMESPACES`。维吾尔语（`ug-Arab`）已按 ADR 0125 移除。

## 目录结构

```text
messages/
  zh-Hans/
    common.json      通用按钮、加载、复制、重试
    workbench.json   Canvas 与 Stage 共用的 React 工作台
    coda.json        Coda TUI / 核心用户界面
    canvas.json      Canvas 专有
    stage.json       Stage 前端专有
    chorus.json      Chorus 国际版用户前端 UI
  en/
    ...              与 zh-Hans 同名、同键、同占位符
legal/
  zh-Hans/*.md       法律文本基准
  en/*.md            对应英文
src/
  index.ts           运行时
test/
  runtime.test.ts
scripts/
  validate.ts        目录、键、占位符、品牌、法律文档配对校验
```

- 键使用稳定的语义 ID，带 namespace 前缀，例如 `common.action.cancel`、`canvas.settings.theme.title`、`chorus.errors.byos_consent_expired`。
- 一个键只属于一个 namespace；共用文案放 `common` 或 `workbench`，不复制到各产品。
- 不把业务逻辑、条件分支、函数式拼句写进词条；需要参数时使用完整模板与占位符。
- 不把长文法律条款拆成 UI 词条；法律文本按文档放在 `legal/`。

## 运行时与消费方式

- 包名 `@cicorios/i18n`，导出运行时与 `messages` 子路径；后续按需提供按 namespace/locale 的 catalog 子路径导出和生成的键/参数类型。
- `createI18n({ locale, messages, fallback, strict, onMissing })` 创建实例；`t(key, params)` 查表并填充占位符，若 `params` 含数值 `count` 或 `n` 且存在复数变体则自动选择；`tp(key, count, params)` 显式按复数字典类别选择。
- 回退顺序：请求语言 → 回退语言（默认 `en`，缺英文时回退 `zh-Hans` 源文本）→ 缺失处理。开发/测试开启 `strict`，缺键直接抛错；生产不向用户显示原始 key。
- 各产品适配层负责：
  - Chorus：`mainlandSite` 硬编码中文，不加载本包；国际版按 URL 前缀/浏览器偏好选择 `zh-Hans`/`en`，预渲染用同一版 catalog。
  - Canvas / Stage：桌面设置与系统语言选择，全局 store 留在各自仓库。
  - Coda：TUI 语言偏好；待 Coda i18n 落地时接入同一运行时，不引入 React 依赖。
- 迁移期间不要求四个产品仓同时改动；本仓库先独立演进，等 Stage 拆分与品牌迁移不再争用同一批文件后再逐仓迁移。

## 社区与 PR

- 两类 PR：
  - 翻译/措辞修正：只改 `messages/<locale>/*.json` 或 `legal/<locale>/*.md`，CI 通过后由对应 owner 审批。
  - 新增/删除键：必须附产品仓引用与 owner 批准，避免无人使用的键进入基座。
- `CODEOWNERS` 按 namespace 与 `legal/` 划分；`stage`、`chorus` 由对应 owner 审批。
- CI 必须校验：JSON 结构、`zh-Hans`/`en` 键一致、占位符一致、空值、品牌名禁止进入 locale JSON、法律文档中英配对、运行时测试。
- 可选接入翻译协作平台，但仓库内文件始终是唯一事实来源，不把外部 SaaS 变成运行时依赖。

## 本地检查

- 一律使用 `bun`：`bun run validate`、`bun test`、`bun run check`。
- 改动后至少运行 `bun run check`。
- 提交保持原子化；不提交与本次改动无关的文件，不执行未经所有者同意的发布或 tag。
