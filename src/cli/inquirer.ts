import inquirer from 'inquirer';
import { PageData, FieldConfig, ActionConfig } from '@/data';

/**
 * CLI交互问题配置
 */

/**
 * 生成配置回答接口
 */
export interface GenerateAnswers {
  pageName: string;
  pageType: string;
  description: string;
  moduleName: string;
  routePath: string;
  features: string[];
  addFields: boolean;
  addActions: boolean;
  outputPath: string;
  apiOutputPath: string;
}

/**
 * 字段配置回答接口
 */
export interface FieldAnswers {
  fieldName: string;
  fieldLabel: string;
  fieldType: 'input' | 'select' | 'date' | 'datetime' | 'number';
  fieldSearchable: boolean;
  addAnother: boolean;
}

/**
 * 操作配置回答接口
 */
export interface ActionAnswers {
  actionType: 'add' | 'edit' | 'delete' | 'custom';
  actionLabel: string;
  actionPermission: string;
  addAnother: boolean;
}

/**
 * 询问用户生成配置
 */
export async function askGenerateConfig(): Promise<Partial<PageData>> {
  const answers = await inquirer.prompt<GenerateAnswers>([
    {
      type: 'input',
      name: 'pageName',
      message: '请输入页面名称:',
      default: 'UserList',
      validate: (input) => (input.trim() ? true : '页面名称不能为空'),
    },
    {
      type: 'input',
      name: 'description',
      message: '请输入页面描述:',
      default: '用户列表页面',
    },
    {
      type: 'input',
      name: 'moduleName',
      message: '请输入模块名称（用于API路径）:',
      default: (answers: GenerateAnswers) => answers.pageName.toLowerCase().replace('list', ''),
    },
    {
      type: 'input',
      name: 'routePath',
      message: '请输入路由路径:',
      default: (answers: GenerateAnswers) => `/${answers.pageName.toLowerCase().replace('list', '')}`,
    },
    {
      type: 'checkbox',
      name: 'features',
      message: '请选择需要的功能:',
      choices: [
        { name: '搜索栏', value: 'searchBar', checked: true },
        { name: '数据表格', value: 'dataTable', checked: true },
        { name: '分页', value: 'pagination', checked: true },
        { name: '操作按钮', value: 'actionButtons', checked: true },
      ],
    },
    {
      type: 'confirm',
      name: 'addFields',
      message: '是否添加自定义字段?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'addActions',
      message: '是否添加自定义操作?',
      default: true,
    },
    {
      type: 'input',
      name: 'outputPath',
      message: '请输入页面输出路径:',
      default: './src/views',
    },
    {
      type: 'input',
      name: 'apiOutputPath',
      message: '请输入API文件输出路径:',
      default: './src/api',
    },
  ]);

  // 转换features格式
  const features: PageData['features'] = {
    searchBar: answers.features.includes('searchBar'),
    dataTable: answers.features.includes('dataTable'),
    pagination: answers.features.includes('pagination'),
    actionButtons: answers.features.includes('actionButtons'),
  };

  // 收集字段
  const fields: FieldConfig[] = [];
  if (answers.addFields) {
    let addField = true;
    while (addField) {
      const fieldAnswers = await inquirer.prompt<FieldAnswers>([
        {
          type: 'input',
          name: 'fieldName',
          message: '请输入字段名（prop）:',
          validate: (input) => (input.trim() ? true : '字段名不能为空'),
        },
        {
          type: 'input',
          name: 'fieldLabel',
          message: '请输入字段标签:',
          default: (answers: FieldAnswers) => answers.fieldName,
        },
        {
          type: 'list',
          name: 'fieldType',
          message: '请选择字段类型:',
          choices: ['input', 'select', 'date', 'datetime', 'number'],
          default: 'input',
        },
        {
          type: 'confirm',
          name: 'fieldSearchable',
          message: '该字段是否可搜索?',
          default: true,
        },
        {
          type: 'confirm',
          name: 'addAnother',
          message: '是否继续添加字段?',
          default: false,
        },
      ]);

      fields.push({
        prop: fieldAnswers.fieldName,
        label: fieldAnswers.fieldLabel,
        type: fieldAnswers.fieldType,
        searchable: fieldAnswers.fieldSearchable,
      });

      addField = fieldAnswers.addAnother;
    }
  }

  // 收集操作
  const actions: ActionConfig[] = [];
  if (answers.addActions) {
    let addAction = true;
    while (addAction) {
      const actionAnswers = await inquirer.prompt<ActionAnswers>([
        {
          type: 'list',
          name: 'actionType',
          message: '请选择操作类型:',
          choices: [
            { name: '新增', value: 'add' },
            { name: '编辑', value: 'edit' },
            { name: '删除', value: 'delete' },
            { name: '自定义', value: 'custom' },
          ],
        },
        {
          type: 'input',
          name: 'actionLabel',
          message: '请输入操作标签:',
          default: (answers: ActionAnswers) => {
            const labels = { add: '新增', edit: '编辑', delete: '删除', custom: '自定义操作' };
            return labels[answers.actionType];
          },
        },
        {
          type: 'input',
          name: 'actionPermission',
          message: '请输入权限标识（可选）:',
          default: '',
        },
        {
          type: 'confirm',
          name: 'addAnother',
          message: '是否继续添加操作?',
          default: false,
        },
      ]);

      actions.push({
        type: actionAnswers.actionType,
        label: actionAnswers.actionLabel,
        permission: actionAnswers.actionPermission || undefined,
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
    actions,
  };
}

/**
 * 询问是否覆盖已存在的文件
 */
export async function askOverwrite(filePath: string): Promise<boolean> {
  const { overwrite } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'overwrite',
      message: `文件 ${filePath} 已存在，是否覆盖?`,
      default: false,
    },
  ]);
  return overwrite;
}

/**
 * 询问是否使用预设模板
 */
export async function askUsePreset(): Promise<boolean> {
  const { usePreset } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'usePreset',
      message: '是否使用预设模板?',
      default: true,
    },
  ]);
  return usePreset;
}

/**
 * 选择预设模板
 */
export async function askSelectPreset(presets: string[]): Promise<string> {
  const { preset } = await inquirer.prompt([
    {
      type: 'list',
      name: 'preset',
      message: '请选择预设模板:',
      choices: presets,
    },
  ]);
  return preset;
}
