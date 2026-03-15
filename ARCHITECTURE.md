# Vue CRUD Form Kit 架构详解

## 📋 目录
1. [整体架构图](#整体架构图)
2. [核心流程](#核心流程)
3. [模块详解](#模块详解)
4. [核心知识点](#核心知识点)
5. [数据流转](#数据流转)

---

## 🏗️ 整体架构图

```
┌─────────────────────────────────────────────────────────────────────┐
│                           用户输入层                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  命令行参数   │  │  交互式问答   │  │   预设JSON   │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                 │                 │                       │
│         └─────────────────┴─────────────────┘                       │
│                           │                                         │
└───────────────────────────┼─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          CLI 层 (Commander)                         │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  commands.ts - 命令定义                                        │  │
│  │  ├─ generate/g - 生成命令                                     │  │
│  │  ├─ init - 初始化配置                                         │  │
│  │  └─ template - 模板管理                                       │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  inquirer.ts - 交互式配置                                     │  │
│  │  ├─ askUsePreset() - 是否使用预设                            │  │
│  │  ├─ askSelectPreset() - 选择预设                             │  │
│  │  └─ askGenerateConfig() - 生成配置问答                       │  │
│  └──────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          配置层 (Config)                            │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  ConfigManager - 配置管理器                                   │  │
│  │  ├─ outputDir - 页面输出目录                                  │  │
│  │  ├─ apiOutputDir - API输出目录                                │  │
│  │  ├─ templatePath - 模板路径                                  │  │
│  │  └─ useExternalTemplate - 是否使用外部模板                    │  │
│  └──────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          数据层 (Data)                              │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  SchemaLoader - 模式加载器                                    │  │
│  │  ├─ loadPreset() - 加载预设JSON                              │  │
│  │  ├─ loadFromFile() - 从文件加载                              │  │
│  │  └─ getAvailablePresets() - 获取可用预设                     │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  DataTransformer - 数据转换器                                │  │
│  │  ├─ transform() - 转换页面数据为模板数据                      │  │
│  │  ├─ generateApiData() - 生成API数据                          │  │
│  │  └─ generateImports() - 生成导入语句                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        核心引擎层 (Core)                             │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Generator - 代码生成器 (核心协调器)                          │  │
│  │  ├─ validatePageData() - 验证输入数据                        │  │
│  │  ├─ generate() - 主生成方法                                  │  │
│  │  ├─ generatePage() - 生成页面文件                            │  │
│  │  └─ generateApi() - 生成API文件                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  TemplateEngine - 模板引擎                                   │  │
│  │  ├─ render() - 渲染单个模板                                  │  │
│  │  ├─ renderToFile() - 渲染并保存                              │  │
│  │  └─ renderBatch() - 批量渲染                                 │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  FileWriter - 文件写入器                                     │  │
│  │  ├─ write() - 写入文件                                       │  │
│  │  ├─ checkOverwrite() - 检查覆盖                              │  │
│  │  └─ ensureDir() - 确保目录存在                               │  │
│  └──────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        模板渲染层 (Templates)                        │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  EJS 模板引擎 + Vue3 + Element Plus                           │  │
│  │  ├─ page/list.ejs - 列表页模板                                │  │
│  │  ├─ api/index.ejs - API接口模板                               │  │
│  │  └─ partials/search-bar.ejs - 搜索栏片段                      │  │
│  └──────────────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          输出层 (Output)                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  .vue 文件    │  │  .ts 文件     │  │  日志输出     │              │
│  │  (页面组件)   │  │  (API接口)    │  │  (进度提示)   │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 核心流程

### 代码生成完整流程

```
1. 用户输入
   │
   ├─ 命令行: vue-crud generate --preset page-list --name UserList
   ├─ 交互式: vue-crud generate (回答问题)
   └─ 预设JSON: 内置或自定义配置文件
   │
2. 命令解析 (Commander)
   │
   ├─ 解析参数
   ├─ 识别命令类型
   └─ 调用对应的处理函数
   │
3. 配置加载 (ConfigManager)
   │
   ├─ 加载默认配置
   ├─ 合并用户配置
   └─ 验证配置有效性
   │
4. 数据加载 (SchemaLoader)
   │
   ├─ 加载预设JSON
   ├─ 解析字段配置
   └─ 解析操作按钮配置
   │
5. 数据转换 (DataTransformer)
   │
   ├─ 转换页面名称 (PascalCase/camelCase/kebab-case)
   ├─ 生成模板数据结构
   ├─ 生成导入语句
   └─ 生成API接口数据
   │
6. 模板渲染 (TemplateEngine)
   │
   ├─ 加载EJS模板文件
   ├─ 注入数据到模板
   ├─ 执行模板语法
   └─ 生成最终代码
   │
7. 文件写入 (FileWriter)
   │
   ├─ 检查文件是否已存在
   ├─ 处理覆盖逻辑
   ├─ 创建目录
   └─ 写入文件
   │
8. 结果输出
   │
   ├─ 成功: 显示生成的文件路径
   └─ 失败: 显示错误信息
```

---

## 📦 模块详解

### 1. CLI 层 (src/cli/)

**职责**: 用户接口、命令解析、交互式问答

**核心文件**:
- `commands.ts`: 定义所有命令和选项
- `inquirer.ts`: 交互式配置问答
- `index.ts`: 导出所有命令

**知识点**:
- Commander.js: CLI 框架，用于解析命令行参数
- Inquirer.js: 交互式命令行界面，提供友好的问答体验

### 2. 核心引擎层 (src/core/)

**职责**: 代码生成的核心逻辑

**Generator.ts** - 主生成器
```typescript
class Generator {
  // 验证输入数据
  validatePageData(data: PageData): ValidationResult

  // 主生成方法
  generate(pageData: PageData, options: GenerateOptions): GenerateResult

  // 生成页面文件
  private generatePage(templateData, outputPath, options)

  // 生成API文件
  private generateApi(apiData, outputPath, options)

  // 获取模板路径
  private getTemplatePath(): string
}
```

**TemplateEngine.ts** - 模板引擎
```typescript
class TemplateEngine {
  // 渲染单个模板
  async render(templateName, data): Promise<string>

  // 渲染并保存
  async renderToFile(config): Promise<void>

  // 批量渲染
  async renderBatch(templates): Promise<void>
}
```

**FileWriter.ts** - 文件写入器
```typescript
class FileWriter {
  // 写入文件
  async write(outputPath, content, options): Promise<WriteResult>

  // 检查覆盖
  private checkOverwrite(outputPath, overwrite): boolean
}
```

### 3. 数据层 (src/data/)

**职责**: 数据加载、转换、验证

**SchemaLoader.ts** - 模式加载器
```typescript
class SchemaLoader {
  // 从预设加载
  static async loadPreset(presetName): Promise<PageData>

  // 从文件加载
  static async loadFromFile(filePath): Promise<PageData>

  // 获取可用预设
  static async getAvailablePresets(): Promise<string[]>
}
```

**DataTransformer.ts** - 数据转换器
```typescript
class DataTransformer {
  // 转换页面数据
  static transform(pageData): TemplateData

  // 生成API数据
  static generateApiData(pageData): ApiData

  // 命名转换
  private static toPascalCase(str): string
  private static toCamelCase(str): string
}
```

### 4. 模板层 (src/templates/)

**职责**: 存放 EJS 模板文件

**模板结构**:
```
templates/
└── vue3-element-plus/
    ├── page/
    │   └── list.ejs          # 列表页模板
    ├── api/
    │   └── index.ejs         # API接口模板
    └── partials/
        └── search-bar.ejs    # 可复用片段
```

**EJS 模板语法**:
```ejs
<!-- 条件渲染 -->
<% if (hasSearchBar) { %>
  <el-form>...</el-form>
<% } %>

<!-- 循环渲染 -->
<% fields.forEach(function(field) { %>
  <el-table-column prop="<%= field.prop %>" />
<% }) %>

<!-- 变量输出 -->
<%= pageName %>

<!-- 辅助函数 -->
<%= toKebabCase(pageName) %>
```

---

## 🎓 核心知识点

### 1. CLI 开发核心概念

**命令解析器 - Commander**
```typescript
const program = new Command();
program
  .command('generate')
  .option('--name <name>', '页面名称')
  .option('--preset <name>', '预设模板')
  .action((options) => {
    // 处理逻辑
  });
```

**交互式问答 - Inquirer**
```typescript
const answers = await inquirer.prompt([
  {
    type: 'confirm',
    name: 'usePreset',
    message: '是否使用预设模板?'
  }
]);
```

### 2. 模板引擎 - EJS

**核心概念**:
- `<% %>`: 执行 JavaScript 代码
- `<%= %>`: 输出转义后的 HTML
- `<%- %>`: 输出原始 HTML
- `<%# %>`: 注释

### 3. 路径处理

**关键问题**: 开发环境 vs 生产环境

```typescript
// 开发环境: __dirname → dist/core
// 生产环境: __dirname → node_modules/vue-crud-form-kit/dist/core

// 解决方案: 多路径尝试
const possiblePaths = [
  path.join(__dirname, 'presets'),
  path.join(__dirname, '../templates/vue3-element-plus'),
  path.join(PathHelper.getProjectRoot(), 'src/templates')
];
```

### 4. 数据转换

**命名转换**:
```typescript
// UserList → userList (文件名)
// user-list → userList
// user_list → userList
// userList → UserList (类名)
```

### 5. TypeScript 类型系统

**接口定义**:
```typescript
interface PageData {
  name: string;
  type: string;
  features: {
    searchBar: boolean;
    dataTable: boolean;
    pagination: boolean;
    actionButtons: boolean;
  };
  fields: FieldConfig[];
  actions: ActionConfig[];
}
```

---

## 📊 数据流转

### 输入数据结构 (预设JSON)

```json
{
  "name": "列表页预设",
  "type": "page-list",
  "features": {
    "searchBar": true,
    "dataTable": true,
    "pagination": true,
    "actionButtons": true
  },
  "defaultFields": [
    {
      "prop": "name",
      "label": "名称",
      "type": "input",
      "searchable": true
    }
  ],
  "actions": [
    { "type": "add", "label": "新增" }
  ]
}
```

### 转换后的模板数据

```javascript
{
  pageName: "UserList",
  pageClassName: "UserList",
  description: "列表页预设",
  hasSearchBar: true,
  hasDataTable: true,
  hasPagination: true,
  hasActionButtons: true,
  fields: [...],
  searchableFields: [...],
  actions: [...],
  imports: ["ElTable", "ElForm", ...]
}
```

### 输出代码 (Vue)

```vue
<template>
  <div class="user-list">
    <el-form>...</el-form>
    <el-table>...</el-table>
    <el-pagination>...</el-pagination>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElTable, ElForm } from 'element-plus';
// ...
</script>
```

---

## 🔧 关键技术点

### 1. 构建配置 (tsup.config.ts)

```typescript
export default defineConfig({
  entry: { index: 'src/index.ts', cli: 'src/cli.ts' },
  format: ['cjs'],
  dts: true,
  async onSuccess() {
    // 构建后复制模板文件
    await fs.copy('src/templates', 'dist/templates');
    // 移动预设文件到正确位置
    await fs.move('dist/*.json', 'dist/presets/');
  }
});
```

### 2. 字段映射修复

```typescript
// 预设JSON使用 defaultFields，代码期望 fields
if (content.defaultFields && !content.fields) {
  content.fields = content.defaultFields;
}
```

### 3. 错误处理

```typescript
try {
  await generator.generate(pageData, options);
} catch (error) {
  Logger.error(`生成失败: ${error.message}`);
  process.exit(1);
}
```

---

## 📝 总结

Vue CRUD Form Kit 是一个典型的 CLI 工具项目，核心流程是：

1. **输入**: 命令行参数 / 交互式问答 / 预设JSON
2. **处理**: 命令解析 → 配置加载 → 数据转换
3. **渲染**: EJS模板引擎注入数据
4. **输出**: Vue组件 + API接口文件

**核心价值**: 通过配置化、模板化的方式，大幅减少CRUD页面的重复代码编写工作。
