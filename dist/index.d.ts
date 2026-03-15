import { Ora } from 'ora';

/**
 * 字段配置接口
 */
interface FieldConfig {
    prop: string;
    label: string;
    type: string;
    width?: number;
    searchable?: boolean;
    placeholder?: string;
    options?: Array<{
        label: string;
        value: any;
    }>;
    format?: string;
}
/**
 * 操作配置接口
 */
interface ActionConfig {
    type: string;
    label: string;
    permission?: string;
}
/**
 * 页面数据接口
 */
interface PageData {
    name: string;
    type: string;
    description: string;
    features: {
        searchBar: boolean;
        dataTable: boolean;
        pagination: boolean;
        actionButtons: boolean;
    };
    fields?: FieldConfig[];
    actions?: ActionConfig[];
    moduleName?: string;
    routePath?: string;
}
/**
 * Schema加载器
 */
declare class SchemaLoader {
    /**
     * 从预设目录加载Schema
     */
    static loadPreset(presetName: string): Promise<PageData>;
    /**
     * 从文件加载Schema
     */
    static loadFromFile(filePath: string): Promise<PageData>;
    /**
     * 从对象创建Schema
     */
    static createFromObject(data: Partial<PageData>): PageData;
    /**
     * 获取所有可用预设
     */
    static getAvailablePresets(): Promise<string[]>;
}

/**
 * 转换后的模板数据接口
 */
interface TemplateData {
    pageName: string;
    pageClassName: string;
    description: string;
    moduleName: string;
    routePath: string;
    hasSearchBar: boolean;
    hasDataTable: boolean;
    hasPagination: boolean;
    hasActionButtons: boolean;
    fields: FieldConfig[];
    searchableFields: FieldConfig[];
    actions: Array<{
        type: string;
        label: string;
        permission?: string;
    }>;
    imports: string[];
}
/**
 * 数据转换器
 * 将用户输入的数据转换为模板渲染所需的数据格式
 */
declare class DataTransformer {
    /**
     * 转换页面数据为模板数据
     */
    static transform(pageData: Partial<PageData>): TemplateData;
    /**
     * 转换为PascalCase
     */
    private static toPascalCase;
    /**
     * 转换为camelCase
     */
    static toCamelCase(str: string): string;
    /**
     * 生成导入语句
     */
    private static generateImports;
    /**
     * 生成API接口数据
     */
    static generateApiData(pageData: Partial<PageData>): {
        moduleName: string;
        apiName: string;
        description: string;
        endpoints: Array<{
            name: string;
            method: string;
            url: string;
        }>;
    };
}

/**
 * 配置接口
 */
interface CliConfig {
    framework: string;
    componentLibrary: string;
    outputDir: string;
    apiOutputDir: string;
    templateDir: string;
    useExternalTemplate?: boolean;
    externalTemplatePath?: string;
}
/**
 * 配置管理类
 */
declare class ConfigManager {
    private config;
    constructor(customConfig?: Partial<CliConfig>);
    /**
     * 获取配置
     */
    getConfig(): CliConfig;
    /**
     * 更新配置
     */
    updateConfig(updates: Partial<CliConfig>): void;
    /**
     * 获取模板目录路径
     */
    getTemplatePath(): string;
}
/**
 * 创建配置管理器
 */
declare function createConfig(customConfig?: Partial<CliConfig>): ConfigManager;

/**
 * 生成选项
 */
interface GenerateOptions {
    generateApi?: boolean;
    overwrite?: boolean;
    format?: boolean;
}
/**
 * 生成结果
 */
interface GenerateResult {
    success: boolean;
    files: Array<{
        type: string;
        path: string;
    }>;
    errors: string[];
}
/**
 * 核心生成器
 * 负责协调整个代码生成流程
 */
declare class Generator {
    private config;
    private templateEngine;
    private fileWriter;
    constructor(config: ConfigManager);
    /**
     * 生成代码
     */
    generate(pageData: Partial<PageData>, options?: GenerateOptions): Promise<GenerateResult>;
    /**
     * 生成页面文件
     */
    private generatePage;
    /**
     * 生成API文件
     */
    private generateApi;
    /**
     * 获取模板路径
     */
    private getTemplatePath;
    /**
     * 验证页面数据
     */
    private validatePageData;
}

/**
 * 模板渲染配置
 */
interface RenderConfig {
    templateDir: string;
    templateName: string;
    outputPath: string;
    data: TemplateData | any;
}
/**
 * 辅助函数类型
 */
type HelperFunction = (...args: any[]) => any;
/**
 * 模板引擎类
 * 封装EJS渲染逻辑
 */
declare class TemplateEngine {
    private templateDir;
    private static helpers;
    constructor(templateDir: string);
    /**
     * 设置模板目录
     */
    setTemplateDir(dir: string): void;
    /**
     * 渲染单个模板
     */
    render(templateName: string, data: any): Promise<string>;
    /**
     * 渲染并保存到文件
     */
    renderToFile(config: RenderConfig): Promise<void>;
    /**
     * 批量渲染模板
     */
    renderBatch(templates: Array<{
        name: string;
        output: string;
        data: any;
    }>): Promise<void>;
    /**
     * 获取模板路径
     */
    private getTemplatePath;
    /**
     * 检查模板是否存在
     */
    templateExists(templateName: string): Promise<boolean>;
    /**
     * 获取所有可用模板
     */
    getAvailableTemplates(subdir?: string): Promise<string[]>;
    /**
     * 添加自定义辅助函数
     */
    static addHelper(name: string, fn: HelperFunction): void;
}

/**
 * 文件写入选项
 */
interface WriteOptions {
    overwrite?: boolean;
    createDir?: boolean;
    format?: boolean;
}
/**
 * 文件写入结果
 */
interface WriteResult {
    success: boolean;
    path: string;
    error?: string;
}
/**
 * 文件写入器
 * 负责将生成的内容写入文件系统
 */
declare class FileWriter {
    private baseDir;
    constructor(baseDir?: string);
    /**
     * 设置基础目录
     */
    setBaseDir(dir: string): void;
    /**
     * 写入单个文件
     */
    write(relativePath: string, content: string, options?: WriteOptions): Promise<WriteResult>;
    /**
     * 批量写入文件
     */
    writeBatch(files: Array<{
        path: string;
        content: string;
        options?: WriteOptions;
    }>): Promise<WriteResult[]>;
    /**
     * 写入JSON文件
     */
    writeJSON(relativePath: string, data: any, options?: WriteOptions): Promise<WriteResult>;
    /**
     * 复制文件
     */
    copy(src: string, dest: string, options?: WriteOptions): Promise<WriteResult>;
    /**
     * 创建目录
     */
    ensureDir(relativePath: string): Promise<boolean>;
    /**
     * 检查文件是否存在
     */
    exists(relativePath: string): Promise<boolean>;
    /**
     * 删除文件
     */
    remove(relativePath: string): Promise<boolean>;
}

/**
 * 常量定义
 */
declare enum TemplateType {
    PAGE_LIST = "page-list",
    PAGE_FORM = "page-form",
    PAGE_DETAIL = "page-detail"
}
declare enum FrameworkType {
    VUE3 = "vue3"
}
declare enum ComponentLibraryType {
    ELEMENT_PLUS = "element-plus",
    ANT_DESIGN_VUE = "ant-design-vue"
}
declare enum FileType {
    VUE = "vue",
    TS = "ts",
    JSON = "json"
}
declare const DEFAULT_CONFIG: {
    framework: FrameworkType;
    componentLibrary: ComponentLibraryType;
    outputDir: string;
    apiOutputDir: string;
    templateDir: string;
};
declare const CLI_NAME = "vue-crud";

/**
 * 路径处理工具类
 */
declare class PathHelper {
    /**
     * 规范化路径（跨平台兼容）
     */
    static normalize(p: string): string;
    /**
     * 获取项目根目录
     */
    static getProjectRoot(): string;
    /**
     * 获取用户主目录
     */
    static getUserHome(): string;
    /**
     * 检查路径是否为绝对路径
     */
    static isAbsolute(p: string): boolean;
    /**
     * 转换为绝对路径
     */
    static resolve(...paths: string[]): string;
    /**
     * 拼接路径
     */
    static join(...paths: string[]): string;
    /**
     * 获取相对路径
     */
    static relative(from: string, to: string): string;
}

/**
 * 日志工具类
 */
declare class Logger {
    /**
     * 成功信息
     */
    static success(message: string): void;
    /**
     * 错误信息
     */
    static error(message: string): void;
    /**
     * 警告信息
     */
    static warn(message: string): void;
    /**
     * 信息提示
     */
    static info(message: string): void;
    /**
     * 标题
     */
    static title(message: string): void;
    /**
     * 创建加载动画
     */
    static spinner(text: string): Ora;
    /**
     * 分隔线
     */
    static separator(): void;
}

/**
 * 代码格式化器
 * 使用ESLint和Prettier格式化生成的代码
 */
declare class CodeFormatter {
    private useEslint;
    private usePrettier;
    constructor(options?: {
        eslint?: boolean;
        prettier?: boolean;
    });
    /**
     * 格式化文件
     */
    format(filePath: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    /**
     * 使用Prettier格式化
     */
    private formatWithPrettier;
    /**
     * 使用ESLint格式化
     */
    private formatWithEslint;
    /**
     * 格式化目录
     */
    formatDir(dirPath: string, pattern?: string): Promise<void>;
}

/**
 * 代码验证器
 * 验证生成的代码是否符合规范
 */
declare class CodeValidator {
    /**
     * 验证TypeScript代码
     */
    static validateTypeScript(code: string): {
        valid: boolean;
        errors: string[];
    };
    /**
     * 验证Vue组件
     */
    static validateVueComponent(code: string): {
        valid: boolean;
        errors: string[];
    };
    /**
     * 验证文件名
     */
    static validateFileName(fileName: string): {
        valid: boolean;
        error?: string;
    };
}

export { type ActionConfig, CLI_NAME, type CliConfig, CodeFormatter, CodeValidator, ComponentLibraryType, ConfigManager, DEFAULT_CONFIG, DataTransformer, type FieldConfig, FileType, FileWriter, FrameworkType, type GenerateOptions, type GenerateResult, Generator, Logger, type PageData, PathHelper, type RenderConfig, SchemaLoader, type TemplateData, TemplateEngine, TemplateType, type WriteOptions, type WriteResult, createConfig };
