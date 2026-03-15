import { Command } from 'commander';
import { PathHelper, Logger } from '@/utils';
import { askGenerateConfig } from '@/inquirer';
import { Generator } from '@/generator';
import { createConfig } from '@/config';
import fs from 'fs-extra';
import path from 'path';

/**
 * 生成命令 - 快速模式（普通用户）
 *
 * 设计理念：10个问题以内，大多数使用默认值
 */

// 简化的页面类型选项
const PAGE_TYPES = [
  { name: '📋 列表页（带搜索、表格、分页）', value: 'list' },
  { name: '📝 表单页（新增/编辑）', value: 'form' },
  { name: '👁️ 详情页（只读展示）', value: 'detail' },
];

// 基础字段类型选项
const FIELD_TYPES = [
  { name: '📝 输入框', value: 'input', example: '用户名、邮箱、电话' },
  { name: '🔢 数字输入', value: 'number', example: '年龄、金额、数量' },
  { name: '📅 日期选择', value: 'date', example: '生日、入职日期' },
  { name: '🕐 日期时间', value: 'datetime', example: '创建时间、更新时间' },
  { name: '📌 下拉选择', value: 'select', example: '状态、类型' },
  { name: '📝 多行文本', value: 'textarea', example: '备注、描述' },
  { name: '🔘 开关', value: 'switch', example: '是否启用、状态' },
];

// 功能选项（默认全选）
const FEATURES = [
  { name: '🔍 搜索栏', value: 'searchBar', checked: true },
  { name: '📊 数据表格', value: 'dataTable', checked: true },
  { name: '📄 分页组件', value: 'pagination', checked: true },
  { name: '⚡ 操作按钮', value: 'actionButtons', checked: true },
];

/**
 * 快速模式 - 交互式配置
 */
export async function quickMode(options: any = {}) {
  Logger.title('🚀 快速生成模式');
  Logger.separator();

  // 问题1-3：基础信息
  const basicInfo = await askBasicInfo();

  // 问题4-6：字段配置
  const fields = await askFieldsConfig();

  // 问题7-9：功能选择
  const features = await askFeaturesConfig();

  // 问题10：确认并生成
  const confirmed = await askConfirm(basicInfo, fields, features);

  if (!confirmed) {
    Logger.warn('已取消生成');
    return;
  }

  // 生成代码
  await generateCode(basicInfo, fields, features, options);
}

/**
 * 询问基础信息
 */
async function askBasicInfo() {
  const { pageType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'pageType',
      message: '问题 1/10：您想生成什么类型的页面？',
      choices: PAGE_TYPES,
      default: 'list',
    },
  ]);

  const { pageName } = await inquirer.prompt([
    {
      type: 'input',
      name: 'pageName',
      message: '问题 2/10：页面名称（如：UserList）',
      default: 'UserList',
      validate: (input) => {
        if (!input.trim()) return '页面名称不能为空';
        if (!/^[A-Z][a-zA-Z0-9]*$/.test(input)) {
          return '请使用PascalCase命名（如：UserList）';
        }
        return true;
      },
    },
  ]);

  const { moduleName } = await inquirer.prompt([
    {
      type: 'input',
      name: 'moduleName',
      message: '问题 3/10：模块名称（用于API路径，如：user）',
      default: (answers: any) => {
        // 自动转换UserList -> user
        return pageName.replace(/List$/, '').replace(/Form$/, '').toLowerCase();
      },
    },
  ]);

  return { pageType, pageName, moduleName };
}

/**
 * 询问字段配置
 */
async function askFieldsConfig() {
  const fields = [];

  const { hasFields } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'hasFields',
      message: '问题 4/10：是否需要配置字段？',
      default: true,
    },
  ]);

  if (!hasFields) {
    // 使用默认字段
    return [
      { prop: 'id', label: 'ID', type: 'number', width: 80 },
      { prop: 'name', label: '名称', type: 'input', searchable: true },
    ];
  }

  const { fieldCount } = await inquirer.prompt([
    {
      type: 'number',
      name: 'fieldCount',
      message: '问题 5/10：需要几个字段？',
      default: 2,
    },
  ]);

  for (let i = 0; i < Math.min(fieldCount, 5); i++) {
    Logger.info(`配置第 ${i + 1} 个字段`);

    const { fieldType } = await inquirer.prompt([
      {
        type: 'list',
        name: 'fieldType',
        message: `字段 ${i + 1} 类型`,
        choices: FIELD_TYPES,
        default: 'input',
      },
    ]);

    const { fieldName } = await inquirer.prompt([
      {
        type: 'input',
        name: 'fieldName',
        message: `字段 ${i + 1} 名称（如：username）`,
        default: `field${i + 1}`,
      },
    ]);

    const { fieldLabel } = await inquirer.prompt([
      {
        type: 'input',
        name: 'fieldLabel',
        message: `字段 ${i + 1} 标签（如：用户名）`,
        default: fieldName,
      },
    ]);

    const { isSearchable } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'isSearchable',
        message: `字段 ${i + 1} 需要支持搜索吗？`,
        default: true,
      },
    ]);

    fields.push({
      prop: fieldName,
      label: fieldLabel,
      type: fieldType,
      searchable: isSearchable,
    });
  }

  return fields;
}

/**
 * 询问功能配置
 */
async function askFeaturesConfig() {
  const answers = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selectedFeatures',
      message: '问题 6/10：选择需要的功能（默认已推荐）',
      choices: FEATURES,
      default: ['searchBar', 'dataTable', 'pagination', 'actionButtons'],
    },
  ]);

  const { hasActions } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'hasActions',
      message: '问题 7/10：是否需要操作按钮？',
      default: answers.selectedFeatures.includes('actionButtons'),
    },
  ]);

  let actions = [];
  if (hasActions) {
    const { actionTypes } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'actionTypes',
        message: '问题 8/10：选择操作类型',
        choices: [
          { name: '➕ 新增', value: 'add' },
          { name: '✏️ 编辑', value: 'edit' },
          { name: '🗑️ 删除', value: 'delete' },
          { name: '👁️ 查看', value: 'view' },
        ],
        default: ['add', 'edit', 'delete'],
      },
    ]);

    actions = actionTypes.map((type: string) => ({
      type,
      label: {
        add: '新增',
        edit: '编辑',
        delete: '删除',
        view: '查看',
      }[type],
    }));
  }

  const { outputDir } = await inquirer.prompt([
    {
      type: 'input',
      name: 'outputDir',
      message: '问题 9/10：输出目录',
      default: './src/views',
    },
  ]);

  const features = {
    searchBar: answers.selectedFeatures.includes('searchBar'),
    dataTable: answers.selectedFeatures.includes('dataTable'),
    pagination: answers.selectedFeatures.includes('pagination'),
    actionButtons: answers.selectedFeatures.includes('actionButtons'),
  };

  return { features, actions, outputDir };
}

/**
 * 确认并生成
 */
async function askConfirm(basicInfo: any, fields: any[], features: any) {
  const { confirmed } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmed',
      message: `问题 10/10：确认生成以下代码？

页面名称: ${basicInfo.pageName}
模块名称: ${basicInfo.moduleName}
字段数量: ${fields.length}
功能: ${Object.entries(features.features)
  .filter(([_, v]) => v)
  .map(([k]) => k)
  .join(', ')}

生成后将在 ${features.outputDir} 目录创建文件`,
      default: true,
    },
  ]);

  return confirmed;
}

/**
 * 生成代码
 */
async function generateCode(basicInfo: any, fields: any[], features: any, options: any) {
  const spinner = ora('正在生成代码...').start();

  try {
    const config = createConfig({
      outputDir: features.outputDir,
      apiOutputDir: './src/api',
    });

    const generator = new Generator(config);

    const pageData = {
      name: basicInfo.pageName,
      type: `page-${basicInfo.pageType}`,
      description: `${basicInfo.pageName}页面`,
      features: features.features,
      fields,
      actions: features.actions,
      moduleName: basicInfo.moduleName,
      routePath: `/${basicInfo.moduleName}`,
    };

    const result = await generator.generate(pageData, {
      generateApi: true,
      overwrite: options.overwrite || false,
    });

    spinner.stop();

    if (result.success) {
      Logger.separator();
      Logger.success('代码生成成功！');
      result.files.forEach((file) => {
        Logger.info(`  ✓ ${file.type}: ${file.path}`);
      });
      Logger.separator();
      Logger.info('下一步：');
      Logger.info('  1. 在路由中配置该页面');
      Logger.info('  2. 配置API接口地址');
      Logger.info('  3. 运行项目查看效果');
    } else {
      Logger.error('代码生成失败：');
      result.errors.forEach((err) => Logger.error(`  ${err}`));
    }
  } catch (error) {
    spinner.stop();
    Logger.error(`生成失败: ${error}`);
  }
}
