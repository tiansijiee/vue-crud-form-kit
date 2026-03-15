import chalk from 'chalk';
import ora, { Ora } from 'ora';

/**
 * 日志工具类
 */
export class Logger {
  /**
   * 成功信息
   */
  static success(message: string): void {
    console.log(chalk.green('✓'), message);
  }

  /**
   * 错误信息
   */
  static error(message: string): void {
    console.error(chalk.red('✗'), message);
  }

  /**
   * 警告信息
   */
  static warn(message: string): void {
    console.warn(chalk.yellow('⚠'), message);
  }

  /**
   * 信息提示
   */
  static info(message: string): void {
    console.log(chalk.blue('ℹ'), message);
  }

  /**
   * 标题
   */
  static title(message: string): void {
    console.log('\n' + chalk.bold.cyan(message));
  }

  /**
   * 创建加载动画
   */
  static spinner(text: string): Ora {
    return ora({
      text,
      color: 'cyan',
    });
  }

  /**
   * 分隔线
   */
  static separator(): void {
    console.log(chalk.gray('─'.repeat(50)));
  }
}
