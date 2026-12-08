# Bruno 简体中文界面（社区分支）

在应用的 **Preferences（偏好设置）→ General（常规）→ Application language（界面语言）** 中选择简体中文或 English。
首次运行时，简体中文系统默认显示中文；手动选择的语言会保存在本地，切换不会重新载入应用或修改请求数据。

## 当前范围

- 首页、工作区和集合的常用操作
- 常规设置、支持页、常用菜单、环境管理
- HTTP 请求标签、发送/取消、请求参数和请求头表格、常用认证及请求体选项
- 响应标签、测试结果、部分 GraphQL、gRPC 和 WebSocket 操作
- 未翻译的文案回退为英文。原生系统菜单、部分高级功能、自定义错误消息及其他未迁移界面仍可能为英文。

仅翻译应用自己的显示文案；不转换 URL、HTTP 方法、请求字段名、用户输入、接口返回、脚本、集合文件及许可授权。

## 开发和维护

沿用官方 i18next/react-i18next 框架。原有翻译键位于 `packages/bruno-app/src/i18n/translation/zh-CN.json`；
新界面翻译位于 `packages/bruno-app/src/i18n/translation/ui.zh-CN.json`。
组件通过 `useUiTranslation()` 翻译应用固定文案，英文原文作为回退键。
当文案位于 memo 或 callback 内时，将翻译函数纳入依赖数组，以保证语言切换即时生效。

使用仓库 `.nvmrc` 指定的 Node 版本，并参照官方 contributing.md：

```bash
npm run setup
npm run dev
npm test --workspace=packages/bruno-app -- --runInBand src/i18n/language.spec.js
```

安装包的构建依赖操作系统及原生模块，按官方构建流程在对应平台验证后再分发。
