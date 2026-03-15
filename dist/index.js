"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  CLI_NAME: () => CLI_NAME,
  CodeFormatter: () => CodeFormatter,
  CodeValidator: () => CodeValidator,
  ComponentLibraryType: () => ComponentLibraryType,
  ConfigManager: () => ConfigManager,
  DEFAULT_CONFIG: () => DEFAULT_CONFIG,
  DataTransformer: () => DataTransformer,
  FileType: () => FileType,
  FileWriter: () => FileWriter,
  FrameworkType: () => FrameworkType,
  Generator: () => Generator,
  Logger: () => Logger,
  PathHelper: () => PathHelper,
  SchemaLoader: () => SchemaLoader,
  TemplateEngine: () => TemplateEngine,
  TemplateType: () => TemplateType,
  createConfig: () => createConfig
});
module.exports = __toCommonJS(src_exports);

// src/cli.ts
var import_commander = require("commander");

// src/utils/constants.ts
var TemplateType = /* @__PURE__ */ ((TemplateType2) => {
  TemplateType2["PAGE_LIST"] = "page-list";
  TemplateType2["PAGE_FORM"] = "page-form";
  TemplateType2["PAGE_DETAIL"] = "page-detail";
  return TemplateType2;
})(TemplateType || {});
var FrameworkType = /* @__PURE__ */ ((FrameworkType2) => {
  FrameworkType2["VUE3"] = "vue3";
  return FrameworkType2;
})(FrameworkType || {});
var ComponentLibraryType = /* @__PURE__ */ ((ComponentLibraryType2) => {
  ComponentLibraryType2["ELEMENT_PLUS"] = "element-plus";
  ComponentLibraryType2["ANT_DESIGN_VUE"] = "ant-design-vue";
  return ComponentLibraryType2;
})(ComponentLibraryType || {});
var FileType = /* @__PURE__ */ ((FileType2) => {
  FileType2["VUE"] = "vue";
  FileType2["TS"] = "ts";
  FileType2["JSON"] = "json";
  return FileType2;
})(FileType || {});
var DEFAULT_CONFIG = {
  framework: "vue3" /* VUE3 */,
  componentLibrary: "element-plus" /* ELEMENT_PLUS */,
  outputDir: "./src/views",
  apiOutputDir: "./src/api",
  templateDir: "./templates"
};
var CLI_NAME = "vue-crud";

// src/utils/path-helper.ts
var import_path = __toESM(require("path"));
var import_os = __toESM(require("os"));
var PathHelper = class {
  /**
   * 规范化路径（跨平台兼容）
   */
  static normalize(p) {
    return import_path.default.normalize(p).split(import_path.default.sep).join("/");
  }
  /**
   * 获取项目根目录
   */
  static getProjectRoot() {
    return process.cwd();
  }
  /**
   * 获取用户主目录
   */
  static getUserHome() {
    return import_os.default.homedir();
  }
  /**
   * 检查路径是否为绝对路径
   */
  static isAbsolute(p) {
    return import_path.default.isAbsolute(p);
  }
  /**
   * 转换为绝对路径
   */
  static resolve(...paths) {
    return import_path.default.resolve(...paths);
  }
  /**
   * 拼接路径
   */
  static join(...paths) {
    return import_path.default.join(...paths);
  }
  /**
   * 获取相对路径
   */
  static relative(from, to) {
    return import_path.default.relative(from, to);
  }
};

// src/utils/logger.ts
var import_chalk = __toESM(require("chalk"));
var import_ora = __toESM(require("ora"));
var Logger = class {
  /**
   * 成功信息
   */
  static success(message) {
    console.log(import_chalk.default.green("\u2713"), message);
  }
  /**
   * 错误信息
   */
  static error(message) {
    console.error(import_chalk.default.red("\u2717"), message);
  }
  /**
   * 警告信息
   */
  static warn(message) {
    console.warn(import_chalk.default.yellow("\u26A0"), message);
  }
  /**
   * 信息提示
   */
  static info(message) {
    console.log(import_chalk.default.blue("\u2139"), message);
  }
  /**
   * 标题
   */
  static title(message) {
    console.log("\n" + import_chalk.default.bold.cyan(message));
  }
  /**
   * 创建加载动画
   */
  static spinner(text) {
    return (0, import_ora.default)({
      text,
      color: "cyan"
    });
  }
  /**
   * 分隔线
   */
  static separator() {
    console.log(import_chalk.default.gray("\u2500".repeat(50)));
  }
};

// src/cli/inquirer.ts
var import_inquirer = __toESM(require("inquirer"));
async function askGenerateConfig() {
  const answers = await import_inquirer.default.prompt([
    {
      type: "input",
      name: "pageName",
      message: "\u8BF7\u8F93\u5165\u9875\u9762\u540D\u79F0:",
      default: "UserList",
      validate: (input) => input.trim() ? true : "\u9875\u9762\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A"
    },
    {
      type: "input",
      name: "description",
      message: "\u8BF7\u8F93\u5165\u9875\u9762\u63CF\u8FF0:",
      default: "\u7528\u6237\u5217\u8868\u9875\u9762"
    },
    {
      type: "input",
      name: "moduleName",
      message: "\u8BF7\u8F93\u5165\u6A21\u5757\u540D\u79F0\uFF08\u7528\u4E8EAPI\u8DEF\u5F84\uFF09:",
      default: (answers2) => answers2.pageName.toLowerCase().replace("list", "")
    },
    {
      type: "input",
      name: "routePath",
      message: "\u8BF7\u8F93\u5165\u8DEF\u7531\u8DEF\u5F84:",
      default: (answers2) => `/${answers2.pageName.toLowerCase().replace("list", "")}`
    },
    {
      type: "checkbox",
      name: "features",
      message: "\u8BF7\u9009\u62E9\u9700\u8981\u7684\u529F\u80FD:",
      choices: [
        { name: "\u641C\u7D22\u680F", value: "searchBar", checked: true },
        { name: "\u6570\u636E\u8868\u683C", value: "dataTable", checked: true },
        { name: "\u5206\u9875", value: "pagination", checked: true },
        { name: "\u64CD\u4F5C\u6309\u94AE", value: "actionButtons", checked: true }
      ]
    },
    {
      type: "confirm",
      name: "addFields",
      message: "\u662F\u5426\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5B57\u6BB5?",
      default: true
    },
    {
      type: "confirm",
      name: "addActions",
      message: "\u662F\u5426\u6DFB\u52A0\u81EA\u5B9A\u4E49\u64CD\u4F5C?",
      default: true
    },
    {
      type: "input",
      name: "outputPath",
      message: "\u8BF7\u8F93\u5165\u9875\u9762\u8F93\u51FA\u8DEF\u5F84:",
      default: "./src/views"
    },
    {
      type: "input",
      name: "apiOutputPath",
      message: "\u8BF7\u8F93\u5165API\u6587\u4EF6\u8F93\u51FA\u8DEF\u5F84:",
      default: "./src/api"
    }
  ]);
  const features = {
    searchBar: answers.features.includes("searchBar"),
    dataTable: answers.features.includes("dataTable"),
    pagination: answers.features.includes("pagination"),
    actionButtons: answers.features.includes("actionButtons")
  };
  const fields = [];
  if (answers.addFields) {
    let addField = true;
    while (addField) {
      const fieldAnswers = await import_inquirer.default.prompt([
        {
          type: "input",
          name: "fieldName",
          message: "\u8BF7\u8F93\u5165\u5B57\u6BB5\u540D\uFF08prop\uFF09:",
          validate: (input) => input.trim() ? true : "\u5B57\u6BB5\u540D\u4E0D\u80FD\u4E3A\u7A7A"
        },
        {
          type: "input",
          name: "fieldLabel",
          message: "\u8BF7\u8F93\u5165\u5B57\u6BB5\u6807\u7B7E:",
          default: (answers2) => answers2.fieldName
        },
        {
          type: "list",
          name: "fieldType",
          message: "\u8BF7\u9009\u62E9\u5B57\u6BB5\u7C7B\u578B:",
          choices: ["input", "select", "date", "datetime", "number"],
          default: "input"
        },
        {
          type: "confirm",
          name: "fieldSearchable",
          message: "\u8BE5\u5B57\u6BB5\u662F\u5426\u53EF\u641C\u7D22?",
          default: true
        },
        {
          type: "confirm",
          name: "addAnother",
          message: "\u662F\u5426\u7EE7\u7EED\u6DFB\u52A0\u5B57\u6BB5?",
          default: false
        }
      ]);
      fields.push({
        prop: fieldAnswers.fieldName,
        label: fieldAnswers.fieldLabel,
        type: fieldAnswers.fieldType,
        searchable: fieldAnswers.fieldSearchable
      });
      addField = fieldAnswers.addAnother;
    }
  }
  const actions = [];
  if (answers.addActions) {
    let addAction = true;
    while (addAction) {
      const actionAnswers = await import_inquirer.default.prompt([
        {
          type: "list",
          name: "actionType",
          message: "\u8BF7\u9009\u62E9\u64CD\u4F5C\u7C7B\u578B:",
          choices: [
            { name: "\u65B0\u589E", value: "add" },
            { name: "\u7F16\u8F91", value: "edit" },
            { name: "\u5220\u9664", value: "delete" },
            { name: "\u81EA\u5B9A\u4E49", value: "custom" }
          ]
        },
        {
          type: "input",
          name: "actionLabel",
          message: "\u8BF7\u8F93\u5165\u64CD\u4F5C\u6807\u7B7E:",
          default: (answers2) => {
            const labels = { add: "\u65B0\u589E", edit: "\u7F16\u8F91", delete: "\u5220\u9664", custom: "\u81EA\u5B9A\u4E49\u64CD\u4F5C" };
            return labels[answers2.actionType];
          }
        },
        {
          type: "input",
          name: "actionPermission",
          message: "\u8BF7\u8F93\u5165\u6743\u9650\u6807\u8BC6\uFF08\u53EF\u9009\uFF09:",
          default: ""
        },
        {
          type: "confirm",
          name: "addAnother",
          message: "\u662F\u5426\u7EE7\u7EED\u6DFB\u52A0\u64CD\u4F5C?",
          default: false
        }
      ]);
      actions.push({
        type: actionAnswers.actionType,
        label: actionAnswers.actionLabel,
        permission: actionAnswers.actionPermission || void 0
      });
      addAction = actionAnswers.addAnother;
    }
  }
  return {
    name: answers.pageName,
    description: answers.description,
    moduleName: answers.moduleName,
    routePath: answers.routePath,
    features,
    fields,
    actions
  };
}
async function askUsePreset() {
  const { usePreset } = await import_inquirer.default.prompt([
    {
      type: "confirm",
      name: "usePreset",
      message: "\u662F\u5426\u4F7F\u7528\u9884\u8BBE\u6A21\u677F?",
      default: true
    }
  ]);
  return usePreset;
}
async function askSelectPreset(presets) {
  const { preset } = await import_inquirer.default.prompt([
    {
      type: "list",
      name: "preset",
      message: "\u8BF7\u9009\u62E9\u9884\u8BBE\u6A21\u677F:",
      choices: presets
    }
  ]);
  return preset;
}

// src/data/schema-loader.ts
var import_fs_extra = __toESM(require("fs-extra"));
var import_path2 = __toESM(require("path"));
var SchemaLoader = class {
  /**
   * 从预设目录加载Schema
   */
  static async loadPreset(presetName) {
    const possiblePaths = [
      // 开发环境：dist/data/presets
      import_path2.default.join(__dirname, "presets"),
      // 生产环境：从 dist/data 向上到包根目录，然后进入 src/data/presets
      import_path2.default.join(__dirname, "../../src/data/presets"),
      // 备选：直接在 node_modules 包根目录
      import_path2.default.join(__dirname, "../../../src/data/presets"),
      // 备选：通过 package.json 找到包根目录
      import_path2.default.join(PathHelper.getProjectRoot(), "src/data/presets")
    ];
    for (const presetPath of possiblePaths.map((p) => import_path2.default.join(p, `${presetName}.json`))) {
      try {
        const exists = await import_fs_extra.default.pathExists(presetPath);
        if (exists) {
          return await this.loadFromFile(presetPath);
        }
      } catch {
        continue;
      }
    }
    throw new Error(
      `Preset "${presetName}" not found. Tried:
${possiblePaths.map((p) => `  - ${import_path2.default.join(p, `${presetName}.json`)}`).join("\n")}`
    );
  }
  /**
   * 从文件加载Schema
   */
  static async loadFromFile(filePath) {
    try {
      const absolutePath = PathHelper.isAbsolute(filePath) ? filePath : PathHelper.resolve(PathHelper.getProjectRoot(), filePath);
      const exists = await import_fs_extra.default.pathExists(absolutePath);
      if (!exists) {
        throw new Error(`Schema file not found: ${filePath}`);
      }
      const content = await import_fs_extra.default.readJSON(absolutePath);
      if (content.defaultFields && !content.fields) {
        content.fields = content.defaultFields;
      }
      return content;
    } catch (error) {
      throw new Error(`Failed to load schema: ${error}`);
    }
  }
  /**
   * 从对象创建Schema
   */
  static createFromObject(data) {
    return {
      name: data.name || "Unnamed",
      type: data.type || "page-list",
      description: data.description || "",
      features: data.features || {
        searchBar: true,
        dataTable: true,
        pagination: true,
        actionButtons: true
      },
      fields: data.fields || [],
      actions: data.actions || [],
      moduleName: data.moduleName || "",
      routePath: data.routePath || ""
    };
  }
  /**
   * 获取所有可用预设
   */
  static async getAvailablePresets() {
    const possiblePaths = [
      // 开发环境：dist/data/presets
      import_path2.default.join(__dirname, "presets"),
      // 生产环境：从 dist/data 向上到包根目录，然后进入 src/data/presets
      import_path2.default.join(__dirname, "../../src/data/presets"),
      // 备选：直接在 node_modules 包根目录
      import_path2.default.join(__dirname, "../../../src/data/presets"),
      // 备选：通过 package.json 找到包根目录
      import_path2.default.join(PathHelper.getProjectRoot(), "src/data/presets")
    ];
    for (const presetsDir of possiblePaths) {
      try {
        const exists = await import_fs_extra.default.pathExists(presetsDir);
        if (exists) {
          const files = await import_fs_extra.default.readdir(presetsDir);
          return files.filter((file) => file.endsWith(".json")).map((file) => file.replace(".json", ""));
        }
      } catch {
        continue;
      }
    }
    return [];
  }
};

// src/data/data-transformer.ts
var DataTransformer = class {
  /**
   * 转换页面数据为模板数据
   */
  static transform(pageData) {
    const name = pageData.name || "Unnamed";
    const description = pageData.description || "";
    const features = pageData.features || {
      searchBar: true,
      dataTable: true,
      pagination: true,
      actionButtons: true
    };
    const pageClassName = this.toPascalCase(name);
    const searchableFields = (pageData.fields || []).filter(
      (field) => field.searchable !== false
    );
    const imports = this.generateImports({ ...pageData, features });
    return {
      pageName: name,
      pageClassName,
      description,
      moduleName: pageData.moduleName || "",
      routePath: pageData.routePath || `/${name.toLowerCase()}`,
      hasSearchBar: features.searchBar,
      hasDataTable: features.dataTable,
      hasPagination: features.pagination,
      hasActionButtons: features.actionButtons,
      fields: pageData.fields || [],
      searchableFields,
      actions: pageData.actions || [],
      imports
    };
  }
  /**
   * 转换为PascalCase
   */
  static toPascalCase(str) {
    return str.replace(/[-_](\w)/g, (_, c) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase()).replace(/\s+/g, "");
  }
  /**
   * 转换为camelCase
   */
  static toCamelCase(str) {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }
  /**
   * 生成导入语句
   */
  static generateImports(pageData) {
    const imports = [];
    const features = pageData.features || {
      searchBar: true,
      dataTable: true,
      pagination: true,
      actionButtons: true
    };
    if (features.dataTable) {
      imports.push("ElTable", "ElTableColumn");
    }
    if (features.pagination) {
      imports.push("ElPagination");
    }
    if (features.searchBar) {
      imports.push("ElForm", "ElFormItem");
      const fieldTypes = /* @__PURE__ */ new Set();
      (pageData.fields || []).forEach((field) => {
        if (field.searchable !== false) {
          fieldTypes.add(field.type);
        }
      });
      if (fieldTypes.has("input")) imports.push("ElInput");
      if (fieldTypes.has("select")) imports.push("ElSelect", "ElOption");
      if (fieldTypes.has("date") || fieldTypes.has("datetime")) {
        imports.push("ElDatePicker");
      }
    }
    if (features.actionButtons) {
      imports.push("ElButton");
    }
    return [...new Set(imports)].sort();
  }
  /**
   * 生成API接口数据
   */
  static generateApiData(pageData) {
    const name = pageData.name || "Unnamed";
    const moduleName = pageData.moduleName || name.toLowerCase();
    const apiName = this.toPascalCase(name);
    const endpoints = [
      { name: "getList", method: "get", url: `/${moduleName}/list` },
      { name: "getDetail", method: "get", url: `/${moduleName}/detail` }
    ];
    if (pageData.actions) {
      pageData.actions.forEach((action) => {
        switch (action.type) {
          case "add":
            endpoints.push({ name: "create", method: "post", url: `/${moduleName}/create` });
            break;
          case "edit":
            endpoints.push({ name: "update", method: "put", url: `/${moduleName}/update` });
            break;
          case "delete":
            endpoints.push({ name: "delete", method: "delete", url: `/${moduleName}/delete` });
            break;
        }
      });
    }
    return {
      moduleName,
      apiName,
      description: `${name}\u76F8\u5173\u63A5\u53E3`,
      endpoints
    };
  }
};

// src/core/generator.ts
var import_path4 = __toESM(require("path"));

// src/core/template-engine.ts
var import_fs_extra2 = __toESM(require("fs-extra"));
var import_path3 = __toESM(require("path"));
var import_ejs = __toESM(require("ejs"));
var _TemplateEngine = class _TemplateEngine {
  constructor(templateDir) {
    this.templateDir = templateDir;
  }
  /**
   * 设置模板目录
   */
  setTemplateDir(dir) {
    this.templateDir = dir;
  }
  /**
   * 渲染单个模板
   */
  async render(templateName, data) {
    try {
      const templatePath = this.getTemplatePath(templateName);
      const exists = await import_fs_extra2.default.pathExists(templatePath);
      if (!exists) {
        throw new Error(`Template not found: ${templateName}`);
      }
      const templateContent = await import_fs_extra2.default.readFile(templatePath, "utf-8");
      const renderData = { ...data, ..._TemplateEngine.helpers };
      const rendered = import_ejs.default.render(templateContent, renderData, {
        root: this.templateDir,
        strict: false
      });
      return rendered;
    } catch (error) {
      throw new Error(`Failed to render template ${templateName}: ${error}`);
    }
  }
  /**
   * 渲染并保存到文件
   */
  async renderToFile(config) {
    const { templateName, outputPath, data } = config;
    const content = await this.render(templateName, data);
    await import_fs_extra2.default.ensureFile(outputPath);
    await import_fs_extra2.default.writeFile(outputPath, content, "utf-8");
  }
  /**
   * 批量渲染模板
   */
  async renderBatch(templates) {
    const promises = templates.map(
      (tpl) => this.renderToFile({
        templateDir: this.templateDir,
        templateName: tpl.name,
        outputPath: tpl.output,
        data: tpl.data
      })
    );
    await Promise.all(promises);
  }
  /**
   * 获取模板路径
   */
  getTemplatePath(templateName) {
    return import_path3.default.join(this.templateDir, templateName);
  }
  /**
   * 检查模板是否存在
   */
  async templateExists(templateName) {
    const templatePath = this.getTemplatePath(templateName);
    return await import_fs_extra2.default.pathExists(templatePath);
  }
  /**
   * 获取所有可用模板
   */
  async getAvailableTemplates(subdir) {
    const searchDir = subdir ? import_path3.default.join(this.templateDir, subdir) : this.templateDir;
    const exists = await import_fs_extra2.default.pathExists(searchDir);
    if (!exists) {
      return [];
    }
    const files = await import_fs_extra2.default.readdir(searchDir);
    return files.filter((file) => file.endsWith(".ejs")).map((file) => file);
  }
  /**
   * 添加自定义辅助函数
   */
  static addHelper(name, fn) {
    _TemplateEngine.helpers[name] = fn;
  }
};
_TemplateEngine.helpers = {};
var TemplateEngine = _TemplateEngine;
TemplateEngine.addHelper("toKebabCase", (str) => {
  return str.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "");
});
TemplateEngine.addHelper("toCamelCase", (str) => {
  return str.charAt(0).toLowerCase() + str.slice(1);
});

// src/core/file-writer.ts
var import_fs_extra3 = __toESM(require("fs-extra"));
var FileWriter = class {
  constructor(baseDir = process.cwd()) {
    this.baseDir = baseDir;
  }
  /**
   * 设置基础目录
   */
  setBaseDir(dir) {
    this.baseDir = dir;
  }
  /**
   * 写入单个文件
   */
  async write(relativePath, content, options = {}) {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);
      const exists = await import_fs_extra3.default.pathExists(fullPath);
      if (exists && !options.overwrite) {
        return {
          success: false,
          path: fullPath,
          error: "File already exists and overwrite is disabled"
        };
      }
      if (options.createDir !== false) {
        await import_fs_extra3.default.ensureFile(fullPath);
      }
      await import_fs_extra3.default.writeFile(fullPath, content, "utf-8");
      return { success: true, path: fullPath };
    } catch (error) {
      return {
        success: false,
        path: relativePath,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 批量写入文件
   */
  async writeBatch(files) {
    const results = [];
    for (const file of files) {
      const result = await this.write(file.path, file.content, file.options);
      results.push(result);
    }
    return results;
  }
  /**
   * 写入JSON文件
   */
  async writeJSON(relativePath, data, options = {}) {
    try {
      const content = JSON.stringify(data, null, 2);
      return await this.write(relativePath, content, options);
    } catch (error) {
      return {
        success: false,
        path: relativePath,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 复制文件
   */
  async copy(src, dest, options = {}) {
    try {
      const fullSrc = PathHelper.resolve(this.baseDir, src);
      const fullDest = PathHelper.resolve(this.baseDir, dest);
      const exists = await import_fs_extra3.default.pathExists(fullDest);
      if (exists && !options.overwrite) {
        return {
          success: false,
          path: fullDest,
          error: "File already exists and overwrite is disabled"
        };
      }
      await import_fs_extra3.default.copy(fullSrc, fullDest, { overwrite: options.overwrite });
      return { success: true, path: fullDest };
    } catch (error) {
      return {
        success: false,
        path: dest,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 创建目录
   */
  async ensureDir(relativePath) {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);
      await import_fs_extra3.default.ensureDir(fullPath);
      return true;
    } catch {
      return false;
    }
  }
  /**
   * 检查文件是否存在
   */
  async exists(relativePath) {
    const fullPath = PathHelper.resolve(this.baseDir, relativePath);
    return await import_fs_extra3.default.pathExists(fullPath);
  }
  /**
   * 删除文件
   */
  async remove(relativePath) {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);
      await import_fs_extra3.default.remove(fullPath);
      return true;
    } catch {
      return false;
    }
  }
};

// src/output/formatter.ts
var import_child_process = require("child_process");
var import_util = require("util");
var execAsync = (0, import_util.promisify)(import_child_process.exec);
var CodeFormatter = class {
  constructor(options = {}) {
    this.useEslint = options.eslint !== false;
    this.usePrettier = options.prettier !== false;
  }
  /**
   * 格式化文件
   */
  async format(filePath) {
    const results = [];
    if (this.usePrettier) {
      results.push(await this.formatWithPrettier(filePath));
    }
    if (this.useEslint) {
      results.push(await this.formatWithEslint(filePath));
    }
    const hasError = results.some((r) => !r.success);
    return {
      success: !hasError,
      error: hasError ? "Formatting failed" : void 0
    };
  }
  /**
   * 使用Prettier格式化
   */
  async formatWithPrettier(filePath) {
    try {
      const { stderr } = await execAsync(`npx prettier --write "${filePath}"`);
      return {
        success: true,
        error: stderr || void 0
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 使用ESLint格式化
   */
  async formatWithEslint(filePath) {
    try {
      const { stderr } = await execAsync(`npx eslint --fix "${filePath}"`);
      return {
        success: true,
        error: stderr || void 0
      };
    } catch (error) {
      return {
        success: true,
        error: void 0
      };
    }
  }
  /**
   * 格式化目录
   */
  async formatDir(dirPath, pattern = "**/*.{ts,js,vue}") {
    if (this.usePrettier) {
      try {
        await execAsync(`npx prettier --write "${dirPath}/${pattern}"`);
      } catch {
      }
    }
    if (this.useEslint) {
      try {
        await execAsync(`npx eslint --fix "${dirPath}/${pattern}"`);
      } catch {
      }
    }
  }
};

// src/output/validator.ts
var CodeValidator = class {
  /**
   * 验证TypeScript代码
   */
  static validateTypeScript(code) {
    const errors = [];
    if (!code.trim()) {
      errors.push("Code is empty");
    }
    const importRegex = /^import\s+.*from\s+['"].*['"];?\s*$/gm;
    const imports = code.match(importRegex);
    if (imports) {
      imports.forEach((imp) => {
        if (!imp.endsWith(";") && !imp.endsWith("\n")) {
          errors.push(`Missing semicolon in import: ${imp.trim()}`);
        }
      });
    }
    return {
      valid: errors.length === 0,
      errors
    };
  }
  /**
   * 验证Vue组件
   */
  static validateVueComponent(code) {
    const errors = [];
    if (!code.includes("<template>")) {
      errors.push("Missing <template> tag");
    }
    if (!code.includes("<script")) {
      errors.push("Missing <script> tag");
    }
    if (code.includes("<script") && !code.includes("setup")) {
      errors.push("Script tag should use setup syntax");
    }
    return {
      valid: errors.length === 0,
      errors
    };
  }
  /**
   * 验证文件名
   */
  static validateFileName(fileName) {
    if (!fileName) {
      return { valid: false, error: "File name is empty" };
    }
    const invalidChars = /[<>:"|?*]/;
    if (invalidChars.test(fileName)) {
      return { valid: false, error: "File name contains invalid characters" };
    }
    return { valid: true };
  }
};

// src/core/generator.ts
var Generator = class {
  constructor(config) {
    this.config = config;
    const templatePath = this.getTemplatePath();
    this.templateEngine = new TemplateEngine(templatePath);
    this.fileWriter = new FileWriter(PathHelper.getProjectRoot());
  }
  /**
   * 生成代码
   */
  async generate(pageData, options = {}) {
    const result = {
      success: true,
      files: [],
      errors: []
    };
    try {
      const validationResult = this.validatePageData(pageData);
      if (!validationResult.valid) {
        result.success = false;
        result.errors.push(...validationResult.errors);
        return result;
      }
      const templateData = DataTransformer.transform(pageData);
      const apiData = DataTransformer.generateApiData(pageData);
      const config = this.config.getConfig();
      const name = pageData.name || "Unnamed";
      const pageFileName = `${DataTransformer.toCamelCase(name)}.vue`;
      const pageOutputPath = import_path4.default.join(config.outputDir, pageFileName);
      const fileNameValidation = CodeValidator.validateFileName(pageFileName);
      if (!fileNameValidation.valid) {
        throw new Error(fileNameValidation.error);
      }
      const pageResult = await this.generatePage(templateData, pageOutputPath, options);
      if (pageResult.success) {
        result.files.push({ type: "\u9875\u9762", path: pageOutputPath });
      } else {
        result.success = false;
        result.errors.push(pageResult.error || "\u9875\u9762\u751F\u6210\u5931\u8D25");
      }
      if (options.generateApi !== false) {
        const apiFileName = `${DataTransformer.toCamelCase(name)}.ts`;
        const apiOutputPath = import_path4.default.join(config.apiOutputDir, apiFileName);
        const apiResult = await this.generateApi(apiData, apiOutputPath, options);
        if (apiResult.success) {
          result.files.push({ type: "API", path: apiOutputPath });
        } else {
          result.success = false;
          result.errors.push(apiResult.error || "API\u751F\u6210\u5931\u8D25");
        }
      }
      return result;
    } catch (error) {
      result.success = false;
      result.errors.push(error instanceof Error ? error.message : String(error));
      return result;
    }
  }
  /**
   * 生成页面文件
   */
  async generatePage(templateData, outputPath, options) {
    try {
      const templateName = "page/list.ejs";
      const content = await this.templateEngine.render(templateName, templateData);
      const writeResult = await this.fileWriter.write(outputPath, content, {
        overwrite: options.overwrite,
        createDir: true
      });
      if (!writeResult.success) {
        return { success: false, error: writeResult.error };
      }
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 生成API文件
   */
  async generateApi(apiData, outputPath, options) {
    try {
      const templateName = "api/index.ejs";
      const content = await this.templateEngine.render(templateName, apiData);
      const writeResult = await this.fileWriter.write(outputPath, content, {
        overwrite: options.overwrite,
        createDir: true
      });
      if (!writeResult.success) {
        return { success: false, error: writeResult.error };
      }
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
  /**
   * 获取模板路径
   */
  getTemplatePath() {
    const templateDir = this.config.getTemplatePath();
    if (!PathHelper.isAbsolute(templateDir)) {
      const projectRoot = PathHelper.getProjectRoot();
      const resolvedPath = import_path4.default.join(projectRoot, templateDir);
      const builtinTemplatePath = import_path4.default.join(__dirname, "templates", "vue3-element-plus");
      if (require("fs").existsSync(builtinTemplatePath)) {
        return builtinTemplatePath;
      }
      return import_path4.default.join(__dirname, "../templates/vue3-element-plus");
    }
    return templateDir;
  }
  /**
   * 验证页面数据
   */
  validatePageData(pageData) {
    const errors = [];
    if (!pageData.name || pageData.name.trim() === "") {
      errors.push("\u9875\u9762\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
    }
    if (!pageData.type) {
      errors.push("\u9875\u9762\u7C7B\u578B\u4E0D\u80FD\u4E3A\u7A7A");
    }
    return {
      valid: errors.length === 0,
      errors
    };
  }
};

// src/config/index.ts
var ConfigManager = class {
  constructor(customConfig) {
    this.config = { ...DEFAULT_CONFIG, ...customConfig };
  }
  /**
   * 获取配置
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * 更新配置
   */
  updateConfig(updates) {
    this.config = { ...this.config, ...updates };
  }
  /**
   * 获取模板目录路径
   */
  getTemplatePath() {
    if (this.config.useExternalTemplate && this.config.externalTemplatePath) {
      return this.config.externalTemplatePath;
    }
    return this.config.templateDir;
  }
};
function createConfig(customConfig) {
  return new ConfigManager(customConfig);
}

// src/cli/commands.ts
function registerGenerateCommand(program2) {
  program2.command("generate").alias("g").description("\u751F\u6210Vue3 CRUD\u9875\u9762\u4EE3\u7801").option("-n, --name <name>", "\u9875\u9762\u540D\u79F0").option("-t, --type <type>", "\u9875\u9762\u7C7B\u578B\uFF08list/form/detail\uFF09", "list").option("-m, --module <module>", "\u6A21\u5757\u540D\u79F0").option("-o, --output <path>", "\u8F93\u51FA\u76EE\u5F55").option("-a, --api-output <path>", "API\u8F93\u51FA\u76EE\u5F55").option("-p, --preset <name>", "\u4F7F\u7528\u9884\u8BBE\u6A21\u677F").option("-e, --external <path>", "\u4F7F\u7528\u5916\u90E8\u6A21\u677F\u8DEF\u5F84").option("--no-api", "\u4E0D\u751F\u6210API\u6587\u4EF6").option("--no-search", "\u4E0D\u5305\u542B\u641C\u7D22\u680F").option("--no-table", "\u4E0D\u5305\u542B\u6570\u636E\u8868\u683C").option("--no-pagination", "\u4E0D\u5305\u542B\u5206\u9875").option("--no-actions", "\u4E0D\u5305\u542B\u64CD\u4F5C\u6309\u94AE").action(async (options) => {
    try {
      Logger.title("\u{1F680} Vue CRUD Form Kit - \u4EE3\u7801\u751F\u6210\u5668");
      Logger.separator();
      const usePreset = options.preset || await askUsePreset();
      let pageData;
      if (usePreset) {
        const presetName = options.preset || await askSelectPreset(["page-list"]);
        Logger.info(`\u4F7F\u7528\u9884\u8BBE\u6A21\u677F: ${presetName}`);
        pageData = await SchemaLoader.loadPreset(presetName);
        if (options.name) pageData.name = options.name;
        if (options.module) pageData.moduleName = options.module;
        if (options.noSearch) pageData.features.searchBar = false;
        if (options.noTable) pageData.features.dataTable = false;
        if (options.noPagination) pageData.features.pagination = false;
        if (options.noActions) pageData.features.actionButtons = false;
      } else {
        pageData = await askGenerateConfig();
      }
      const config = createConfig({
        outputDir: options.output || "./src/views",
        apiOutputDir: options.apiOutput || "./src/api",
        useExternalTemplate: !!options.external,
        externalTemplatePath: options.external
      });
      const generator = new Generator(config);
      const spinner = Logger.spinner("\u6B63\u5728\u751F\u6210\u4EE3\u7801...");
      spinner.start();
      const results = await generator.generate(pageData, {
        generateApi: options.api !== false,
        overwrite: false
      });
      spinner.stop();
      Logger.separator();
      if (results.success) {
        Logger.success("\u4EE3\u7801\u751F\u6210\u6210\u529F!");
        Logger.separator();
        results.files.forEach((file) => {
          Logger.info(`  ${file.type}: ${file.path}`);
        });
        Logger.separator();
      } else {
        Logger.error("\u4EE3\u7801\u751F\u6210\u5931\u8D25!");
        if (results.errors.length > 0) {
          results.errors.forEach((error) => {
            Logger.error(`  ${error}`);
          });
        }
      }
    } catch (error) {
      Logger.error(`\u751F\u6210\u5931\u8D25: ${error}`);
      process.exit(1);
    }
  });
}
function registerInitCommand(program2) {
  program2.command("init").description("\u521D\u59CB\u5316\u914D\u7F6E\u6587\u4EF6").option("-g, --global", "\u521B\u5EFA\u5168\u5C40\u914D\u7F6E").action(async (options) => {
    Logger.info("\u521D\u59CB\u5316\u914D\u7F6E\u6587\u4EF6...");
    Logger.success("\u914D\u7F6E\u6587\u4EF6\u521B\u5EFA\u6210\u529F!");
  });
}
function registerTemplateCommand(program2) {
  program2.command("template").description("\u6A21\u677F\u7BA1\u7406").option("-l, --list", "\u5217\u51FA\u6240\u6709\u53EF\u7528\u6A21\u677F").action(async (options) => {
    if (options.list) {
      const presets = await SchemaLoader.getAvailablePresets();
      Logger.title("\u53EF\u7528\u6A21\u677F\u5217\u8868:");
      presets.forEach((preset) => {
        Logger.info(`  - ${preset}`);
      });
    }
  });
}
function registerCommands(program2) {
  registerGenerateCommand(program2);
  registerInitCommand(program2);
  registerTemplateCommand(program2);
}

// src/cli.ts
var import_fs = require("fs");
var import_path5 = require("path");
var packageJson = JSON.parse(
  (0, import_fs.readFileSync)((0, import_path5.join)(__dirname, "../package.json"), "utf-8")
);
var program = new import_commander.Command();
program.name("vue-crud").description("Vue3 CRUD Form Kit - \u4EE3\u7801\u751F\u6210\u5DE5\u5177").version(packageJson.version || "1.0.0");
registerCommands(program);
program.parse(process.argv);
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CLI_NAME,
  CodeFormatter,
  CodeValidator,
  ComponentLibraryType,
  ConfigManager,
  DEFAULT_CONFIG,
  DataTransformer,
  FileType,
  FileWriter,
  FrameworkType,
  Generator,
  Logger,
  PathHelper,
  SchemaLoader,
  TemplateEngine,
  TemplateType,
  createConfig
});
//# sourceMappingURL=index.js.map