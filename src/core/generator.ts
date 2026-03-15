import path from 'path';
import { TemplateEngine } from './template-engine';
import { FileWriter } from './file-writer';
import { PageData } from '@/data';
import { DataTransformer } from '@/data';
import { ConfigManager } from '@/config';
import { PathHelper, Logger } from '@/utils';
import { CodeValidator } from '@/output';

/**
 * 生成选项
 */
export interface GenerateOptions {
  generateApi?: boolean;
  overwrite?: boolean;
  format?: boolean;
}

/**
 * 生成结果
 */
export interface GenerateResult {
  success: boolean;
  files: Array<{ type: string; path: string }>;
  errors: string[];
}

/**
 * 核心生成器
 * 负责协调整个代码生成流程
 */
export class Generator {
  private config: ConfigManager;
  private templateEngine: TemplateEngine;
  private fileWriter: FileWriter;

  constructor(config: ConfigManager) {
    this.config = config;
    const templatePath = this.getTemplatePath();
    this.templateEngine = new TemplateEngine(templatePath);
    this.fileWriter = new FileWriter(PathHelper.getProjectRoot());
  }

  /**
   * 生成代码
   */
  async generate(pageData: Partial<PageData>, options: GenerateOptions = {}): Promise<GenerateResult> {
    const result: GenerateResult = {
      success: true,
      files: [],
      errors: [],
    };

    try {
      // 验证输入数据
      const validationResult = this.validatePageData(pageData);
      if (!validationResult.valid) {
        result.success = false;
        result.errors.push(...validationResult.errors);
        return result;
      }

      // 转换数据为模板数据
      const templateData = DataTransformer.transform(pageData);
      const apiData = DataTransformer.generateApiData(pageData);

      // 获取输出路径
      const config = this.config.getConfig();
      const name = pageData.name || 'Unnamed';
      const pageFileName = `${DataTransformer.toCamelCase(name)}.vue`;
      const pageOutputPath = path.join(config.outputDir, pageFileName);

      // 验证文件名
      const fileNameValidation = CodeValidator.validateFileName(pageFileName);
      if (!fileNameValidation.valid) {
        throw new Error(fileNameValidation.error);
      }

      // 生成页面文件
      const pageResult = await this.generatePage(templateData, pageOutputPath, options);
      if (pageResult.success) {
        result.files.push({ type: '页面', path: pageOutputPath });
      } else {
        result.success = false;
        result.errors.push(pageResult.error || '页面生成失败');
      }

      // 生成API文件
      if (options.generateApi !== false) {
        const apiFileName = `${DataTransformer.toCamelCase(name)}.ts`;
        const apiOutputPath = path.join(config.apiOutputDir, apiFileName);

        const apiResult = await this.generateApi(apiData, apiOutputPath, options);
        if (apiResult.success) {
          result.files.push({ type: 'API', path: apiOutputPath });
        } else {
          result.success = false;
          result.errors.push(apiResult.error || 'API生成失败');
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
  private async generatePage(
    templateData: any,
    outputPath: string,
    options: GenerateOptions
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const templateName = 'page/list.ejs';
      const content = await this.templateEngine.render(templateName, templateData);

      const writeResult = await this.fileWriter.write(outputPath, content, {
        overwrite: options.overwrite,
        createDir: true,
      });

      if (!writeResult.success) {
        return { success: false, error: writeResult.error };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 生成API文件
   */
  private async generateApi(
    apiData: any,
    outputPath: string,
    options: GenerateOptions
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const templateName = 'api/index.ejs';
      const content = await this.templateEngine.render(templateName, apiData);

      const writeResult = await this.fileWriter.write(outputPath, content, {
        overwrite: options.overwrite,
        createDir: true,
      });

      if (!writeResult.success) {
        return { success: false, error: writeResult.error };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 获取模板路径
   */
  private getTemplatePath(): string {
    const templateDir = this.config.getTemplatePath();

    // 如果是相对路径，转换为绝对路径
    if (!PathHelper.isAbsolute(templateDir)) {
      // 尝试从项目根目录解析
      const projectRoot = PathHelper.getProjectRoot();
      const resolvedPath = path.join(projectRoot, templateDir);

      // 如果项目根目录下没有模板，使用内置模板
      // 打包后 __dirname 可能指向 dist 目录或 dist/cli 目录
      // 需要正确解析到 dist/templates/vue3-element-plus
      const builtinTemplatePath = path.join(__dirname, 'templates', 'vue3-element-plus');

      // 检查该路径是否存在，如果不存在尝试从父目录查找
      if (require('fs').existsSync(builtinTemplatePath)) {
        return builtinTemplatePath;
      }

      // 备选方案：从 __dirname 的父目录查找
      return path.join(__dirname, '../templates/vue3-element-plus');
    }

    return templateDir;
  }

  /**
   * 验证页面数据
   */
  private validatePageData(pageData: Partial<PageData>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!pageData.name || pageData.name.trim() === '') {
      errors.push('页面名称不能为空');
    }

    if (!pageData.type) {
      errors.push('页面类型不能为空');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
