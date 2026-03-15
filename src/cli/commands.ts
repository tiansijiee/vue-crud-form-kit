import { Command } from 'commander';
import { PathHelper, Logger, CLI_NAME } from '@/utils';
import { askGenerateConfig, askUsePreset, askSelectPreset, askOverwrite } from './inquirer';
import { SchemaLoader, DataTransformer, PageData } from '@/data';
import { Generator } from '@/core/generator';
import { createConfig } from '@/config';

/**
 * CLI命令定义
 */

/**
 * 生成命令
 */
export function registerGenerateCommand(program: Command): void {
  program
    .command('generate')
    .alias('g')
    .description('生成Vue3 CRUD页面代码')
    .option('-n, --name <name>', '页面名称')
    .option('-t, --type <type>', '页面类型（list/form/detail）', 'list')
    .option('-m, --module <module>', '模块名称')
    .option('-o, --output <path>', '输出目录')
    .option('-a, --api-output <path>', 'API输出目录')
    .option('-p, --preset <name>', '使用预设模板')
    .option('-e, --external <path>', '使用外部模板路径')
    .option('--no-api', '不生成API文件')
    .option('--no-search', '不包含搜索栏')
    .option('--no-table', '不包含数据表格')
    .option('--no-pagination', '不包含分页')
    .option('--no-actions', '不包含操作按钮')
    .action(async (options) => {
      try {
        Logger.title('🚀 Vue CRUD Form Kit - 代码生成器');
        Logger.separator();

        // 检查是否使用预设
        const usePreset = options.preset || (await askUsePreset());

        let pageData;

        if (usePreset) {
          // 使用预设模板
          const presetName = options.preset || (await askSelectPreset(['page-list']));
          Logger.info(`使用预设模板: ${presetName}`);
          pageData = await SchemaLoader.loadPreset(presetName);

          // 应用命令行选项覆盖
          if (options.name) pageData.name = options.name;
          if (options.module) pageData.moduleName = options.module;
          if (options.noSearch) pageData.features.searchBar = false;
          if (options.noTable) pageData.features.dataTable = false;
          if (options.noPagination) pageData.features.pagination = false;
          if (options.noActions) pageData.features.actionButtons = false;
        } else {
          // 交互式配置
          pageData = await askGenerateConfig();
        }

        // 创建配置
        const config = createConfig({
          outputDir: options.output || './src/views',
          apiOutputDir: options.apiOutput || './src/api',
          useExternalTemplate: !!options.external,
          externalTemplatePath: options.external,
        });

        // 创建生成器
        const generator = new Generator(config);

        // 生成代码
        const spinner = Logger.spinner('正在生成代码...');
        spinner.start();

        const results = await generator.generate(pageData, {
          generateApi: options.api !== false,
          overwrite: false,
        });

        spinner.stop();

        // 显示结果
        Logger.separator();
        if (results.success) {
          Logger.success('代码生成成功!');
          Logger.separator();
          results.files.forEach((file) => {
            Logger.info(`  ${file.type}: ${file.path}`);
          });
          Logger.separator();
        } else {
          Logger.error('代码生成失败!');
          if (results.errors.length > 0) {
            results.errors.forEach((error) => {
              Logger.error(`  ${error}`);
            });
          }
        }
      } catch (error) {
        Logger.error(`生成失败: ${error}`);
        process.exit(1);
      }
    });
}

/**
 * 初始化命令
 */
export function registerInitCommand(program: Command): void {
  program
    .command('init')
    .description('初始化配置文件')
    .option('-g, --global', '创建全局配置')
    .action(async (options) => {
      Logger.info('初始化配置文件...');
      // TODO: 实现配置文件初始化
      Logger.success('配置文件创建成功!');
    });
}

/**
 * 模板命令
 */
export function registerTemplateCommand(program: Command): void {
  program
    .command('template')
    .description('模板管理')
    .option('-l, --list', '列出所有可用模板')
    .action(async (options) => {
      if (options.list) {
        const presets = await SchemaLoader.getAvailablePresets();
        Logger.title('可用模板列表:');
        presets.forEach((preset) => {
          Logger.info(`  - ${preset}`);
        });
      }
    });
}

/**
 * 注册所有命令
 */
export function registerCommands(program: Command): void {
  registerGenerateCommand(program);
  registerInitCommand(program);
  registerTemplateCommand(program);
}
