#!/usr/bin/env node

import { Command } from 'commander';
import { registerCommands } from './cli/index';
import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * CLI入口文件
 * 这是npm包的bin入口点
 */

// 动态读取版本号
const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
);

// 设置CLI信息
const program = new Command();

program
  .name('vue-crud')
  .description('Vue3 CRUD Form Kit - 代码生成工具')
  .version(packageJson.version || '1.0.0');

// 注册所有命令
registerCommands(program);

// 解析命令行参数
program.parse(process.argv);

// 显示帮助信息
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
