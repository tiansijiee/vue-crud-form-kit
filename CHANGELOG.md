# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.4] - 2025-03-15

### Fixed
- 修复预设文件 `page-list.json` 位置问题，确保正确复制到 `dist/presets/` 目录
- 修复 `vue-crud --version` 命令显示硬编码版本号的问题，改为从 package.json 动态读取

### Changed
- 优化 `tsup.config.ts` 构建配置，自动将预设文件移动到正确位置
- 优化 `cli.ts` 版本号读取逻辑，实现版本号统一管理

## [1.0.3] - 2025-03-14

### Fixed
- 修复模板文件未复制到 dist 目录导致打包后无法生成代码的问题
- 修复预设 JSON 中 `defaultFields` 字段名与代码期望的 `fields` 不匹配的问题
- 修复打包后模板路径解析错误，支持在生产环境正确查找模板文件

### Changed
- 优化 `tsup.config.ts` 构建配置，添加 `onSuccess` 钩子自动复制模板文件
- 优化 `schema-loader.ts` 字段映射逻辑，兼容 `defaultFields` 和 `fields` 命名
- 优化 `generator.ts` 模板路径解析，支持多种环境下的路径查找

## [1.0.2] - 2025-03-08

### Added
- 初始版本发布
- 支持通过预设模板生成 Vue3 CRUD 页面
- 支持自定义字段配置
- 支持搜索栏、数据表格、分页、操作按钮等功能开关
- 支持自定义输出目录
- 支持 Element Plus 组件库
