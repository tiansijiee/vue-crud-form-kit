import fs from 'fs-extra';
import path from 'path';
import ejs from 'ejs';
import { TemplateData } from '@/data';
import { PathHelper } from '@/utils';

/**
 * 模板渲染配置
 */
export interface RenderConfig {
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
export class TemplateEngine {
  private templateDir: string;
  private static helpers: Record<string, HelperFunction> = {};

  constructor(templateDir: string) {
    this.templateDir = templateDir;
  }

  /**
   * 设置模板目录
   */
  setTemplateDir(dir: string): void {
    this.templateDir = dir;
  }

  /**
   * 渲染单个模板
   */
  async render(templateName: string, data: any): Promise<string> {
    try {
      const templatePath = this.getTemplatePath(templateName);
      const exists = await fs.pathExists(templatePath);

      if (!exists) {
        throw new Error(`Template not found: ${templateName}`);
      }

      const templateContent = await fs.readFile(templatePath, 'utf-8');
      // 将辅助函数合并到数据中
      const renderData = { ...data, ...TemplateEngine.helpers };
      const rendered = ejs.render(templateContent, renderData, {
        root: this.templateDir,
        strict: false,
      });

      return rendered;
    } catch (error) {
      throw new Error(`Failed to render template ${templateName}: ${error}`);
    }
  }

  /**
   * 渲染并保存到文件
   */
  async renderToFile(config: RenderConfig): Promise<void> {
    const { templateName, outputPath, data } = config;

    const content = await this.render(templateName, data);
    await fs.ensureFile(outputPath);
    await fs.writeFile(outputPath, content, 'utf-8');
  }

  /**
   * 批量渲染模板
   */
  async renderBatch(templates: Array<{ name: string; output: string; data: any }>): Promise<void> {
    const promises = templates.map((tpl) =>
      this.renderToFile({
        templateDir: this.templateDir,
        templateName: tpl.name,
        outputPath: tpl.output,
        data: tpl.data,
      })
    );

    await Promise.all(promises);
  }

  /**
   * 获取模板路径
   */
  private getTemplatePath(templateName: string): string {
    return path.join(this.templateDir, templateName);
  }

  /**
   * 检查模板是否存在
   */
  async templateExists(templateName: string): Promise<boolean> {
    const templatePath = this.getTemplatePath(templateName);
    return await fs.pathExists(templatePath);
  }

  /**
   * 获取所有可用模板
   */
  async getAvailableTemplates(subdir?: string): Promise<string[]> {
    const searchDir = subdir ? path.join(this.templateDir, subdir) : this.templateDir;
    const exists = await fs.pathExists(searchDir);

    if (!exists) {
      return [];
    }

    const files = await fs.readdir(searchDir);
    return files.filter((file) => file.endsWith('.ejs')).map((file) => file);
  }

  /**
   * 添加自定义辅助函数
   */
  static addHelper(name: string, fn: HelperFunction): void {
    TemplateEngine.helpers[name] = fn;
  }
}

// 注册默认辅助函数
TemplateEngine.addHelper('toKebabCase', (str: string) => {
  return str
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '');
});

TemplateEngine.addHelper('toCamelCase', (str: string) => {
  return str.charAt(0).toLowerCase() + str.slice(1);
});
