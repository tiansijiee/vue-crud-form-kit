/**
 * 常量定义
 */

// 模板类型
export enum TemplateType {
  PAGE_LIST = 'page-list',
  PAGE_FORM = 'page-form',
  PAGE_DETAIL = 'page-detail',
}

// 框架类型
export enum FrameworkType {
  VUE3 = 'vue3',
}

// 组件库类型
export enum ComponentLibraryType {
  ELEMENT_PLUS = 'element-plus',
  ANT_DESIGN_VUE = 'ant-design-vue',
}

// 文件类型
export enum FileType {
  VUE = 'vue',
  TS = 'ts',
  JSON = 'json',
}

// 默认配置
export const DEFAULT_CONFIG = {
  framework: FrameworkType.VUE3,
  componentLibrary: ComponentLibraryType.ELEMENT_PLUS,
  outputDir: './src/views',
  apiOutputDir: './src/api',
  templateDir: './templates',
};

// CLI命令名称
export const CLI_NAME = 'vue-crud';
