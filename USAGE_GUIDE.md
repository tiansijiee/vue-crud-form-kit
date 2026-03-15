# Vue CRUD Form Kit 使用指南

## 📖 命令方式对比

### 1. 三种命令方式

| 方式 | 命令 | 使用场景 |
|------|------|----------|
| **本地开发** | `node dist/cli.js generate` | 开发调试，使用本地构建 |
| **全局安装** | `vue-crud generate` | 安装后在任何地方使用 |
| **npx 方式** | `npx vue-crud generate` | 无需安装，临时使用 |

### 2. 详细说明

#### 方式 1: 本地开发调试
```bash
# 在项目目录下
cd vue-crud-form-kit
node dist/cli.js generate --preset page-list --name TestUser
```
- ✅ 用于开发时快速测试
- ✅ 无需安装，直接运行
- ❌ 只能在项目目录使用

#### 方式 2: 全局安装（推荐）
```bash
# 安装
npm install -g vue-crud-form-kit

# 使用（在任何目录）
vue-crud generate --preset page-list --name TestUser
```
- ✅ 安装后全局可用
- ✅ 命令简洁
- ✅ 适合日常使用

#### 方式 3: npx 方式
```bash
# 无需安装，直接使用
npx vue-crud generate --preset page-list --name TestUser
```
- ✅ 无需全局安装
- ✅ 自动使用最新版本
- ⚠️ 首次运行需要下载

---

## 🔧 问题解决

### 问题：交互式模式报错 "Preset not found"

**原因**: 全局安装的是旧版本 v1.0.2，预设文件位置有问题

**解决方案**:
```bash
# 更新到最新版本
npm update -g vue-crud-form-kit

# 或者重新安装
npm uninstall -g vue-crud-form-kit
npm install -g vue-crud-form-kit@1.0.4
```

---

## 📋 完整命令参考

### 基础用法

```bash
# 1. 使用预设模板生成（推荐）
vue-crud generate --preset page-list --name UserList

# 2. 使用快捷命令
vue-crud g --preset page-list --name ProductList

# 3. 自定义输出目录
vue-crud g --preset page-list --name OrderList --output ./src/pages

# 4. 不生成 API 文件
vue-crud g --preset page-list --name CustomerList --no-api

# 5. 禁用搜索栏
vue-crud g --preset page-list --name ItemList --no-search

# 6. 禁用分页
vue-crud g --preset page-list --name CategoryList --no-pagination

# 7. 禁用操作按钮
vue-crud g --preset page-list --name TagList --no-actions

# 8. 组合使用
vue-crud g --preset page-list --name CommentList --no-search --no-pagination
```

### 查看帮助

```bash
# 查看主命令帮助
vue-crud --help

# 查看生成命令帮助
vue-crud generate --help

# 查看可用模板
vue-crud template --list

# 查看版本
vue-crud --version
```

---

## 🏗️ 架构核心知识点

### 1. 整体架构

```
用户输入 → CLI层 → 配置层 → 数据层 → 核心引擎 → 模板渲染 → 文件输出
   ↓         ↓        ↓        ↓         ↓          ↓          ↓
 命令参数   Commander  Config  Schema  Generator   EJS      Vue/TS
 交互问答   Inquirer  Loader  Transform
 预设JSON                              FileWriter
```

### 2. 核心模块

| 模块 | 文件 | 职责 |
|------|------|------|
| **CLI层** | `src/cli/commands.ts` | 命令定义和解析 |
| **配置层** | `src/config/index.ts` | 配置管理 |
| **数据层** | `src/data/schema-loader.ts` | 数据加载 |
| **数据转换** | `src/data/data-transformer.ts` | 数据转换 |
| **核心引擎** | `src/core/generator.ts` | 代码生成 |
| **模板引擎** | `src/core/template-engine.ts` | 模板渲染 |
| **文件写入** | `src/core/file-writer.ts` | 文件操作 |
| **模板层** | `src/templates/` | EJS模板 |

### 3. 数据流转

```
预设JSON (page-list.json)
  ↓
SchemaLoader.loadPreset()
  ↓
DataTransformer.transform()
  ↓
{ pageName, fields, actions, imports }
  ↓
TemplateEngine.render(template, data)
  ↓
Vue代码 (.vue) + TS代码 (.ts)
```

### 4. 关键技术点

1. **Commander.js**: CLI框架，解析命令行参数
2. **Inquirer.js**: 交互式命令行界面
3. **EJS**: 模板引擎，代码生成
4. **TypeScript**: 类型安全
5. **tsup**: 打包工具

---

## 📊 测试结果

### 测试覆盖率

| 测试项 | 状态 |
|--------|------|
| 版本命令 | ✅ |
| 帮助命令 | ✅ |
| 模板列表 | ✅ |
| 完整功能生成 | ✅ |
| 禁用API | ✅ |
| 禁用搜索栏 | ✅ |
| 禁用数据表格 | ✅ |
| 禁用分页 | ✅ |
| 禁用操作按钮 | ✅ |
| 指定模块名称 | ✅ |
| 特殊字符处理 | ✅ |
| 快捷命令g | ✅ |
| 组合功能开关 | ✅ |

**总通过率: 13/13 (100%)**

---

## 🎓 学习要点

### 1. CLI 工具开发

- 使用 Commander.js 定义命令
- 使用 Inquirer.js 创建交互式界面
- 正确处理命令行参数

### 2. 模板引擎

- EJS 语法: `<% %>`, `<%= %>`, `<%- %>`
- 条件渲染: `<% if (condition) { %>`
- 循环渲染: `<% array.forEach(function(item) { %>`

### 3. 路径处理

- 开发环境 vs 生产环境
- 多路径尝试策略
- 动态路径解析

### 4. 数据转换

- 命名转换: PascalCase, camelCase, kebab-case
- 数据结构转换
- 类型映射

---

## 🚀 快速开始

### 第一次使用

```bash
# 1. 全局安装
npm install -g vue-crud-form-kit

# 2. 查看可用模板
vue-crud template --list

# 3. 生成第一个页面
vue-crud generate --preset page-list --name UserList

# 4. 查看生成的文件
ls src/views/userList.vue
ls src/api/userList.ts
```

### 在项目中使用

```bash
# 1. 在项目中安装
npm install vue-crud-form-kit

# 2. 添加到 package.json scripts
{
  "scripts": {
    "generate:user": "vue-crud generate --preset page-list --name UserList"
  }
}

# 3. 运行
npm run generate:user
```

---

## 📝 总结

Vue CRUD Form Kit 是一个功能完整的 CLI 工具，通过以下步骤实现代码生成：

1. **输入**: 接收命令行参数或交互式输入
2. **处理**: 解析命令、加载配置、转换数据
3. **渲染**: 使用 EJS 模板引擎生成代码
4. **输出**: 写入 Vue 组件和 API 接口文件

**核心价值**: 将重复的 CRUD 页面开发工作自动化，提高开发效率。

---

## 🔗 相关文档

- [架构详解](./ARCHITECTURE.md)
- [更新日志](./CHANGELOG.md)
- [README](./README.md)
