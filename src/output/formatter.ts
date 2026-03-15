import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

/**
 * 代码格式化器
 * 使用ESLint和Prettier格式化生成的代码
 */
export class CodeFormatter {
  private useEslint: boolean;
  private usePrettier: boolean;

  constructor(options: { eslint?: boolean; prettier?: boolean } = {}) {
    this.useEslint = options.eslint !== false;
    this.usePrettier = options.prettier !== false;
  }

  /**
   * 格式化文件
   */
  async format(filePath: string): Promise<{ success: boolean; error?: string }> {
    const results: Array<{ success: boolean; error?: string }> = [];

    if (this.usePrettier) {
      results.push(await this.formatWithPrettier(filePath));
    }

    if (this.useEslint) {
      results.push(await this.formatWithEslint(filePath));
    }

    const hasError = results.some((r) => !r.success);
    return {
      success: !hasError,
      error: hasError ? 'Formatting failed' : undefined,
    };
  }

  /**
   * 使用Prettier格式化
   */
  private async formatWithPrettier(filePath: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { stderr } = await execAsync(`npx prettier --write "${filePath}"`);
      return {
        success: true,
        error: stderr || undefined,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 使用ESLint格式化
   */
  private async formatWithEslint(filePath: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { stderr } = await execAsync(`npx eslint --fix "${filePath}"`);
      return {
        success: true,
        error: stderr || undefined,
      };
    } catch (error) {
      // ESLint可能返回非0退出码但仍然修复了文件
      return {
        success: true,
        error: undefined,
      };
    }
  }

  /**
   * 格式化目录
   */
  async formatDir(dirPath: string, pattern: string = '**/*.{ts,js,vue}'): Promise<void> {
    if (this.usePrettier) {
      try {
        await execAsync(`npx prettier --write "${dirPath}/${pattern}"`);
      } catch {
        // 忽略错误
      }
    }

    if (this.useEslint) {
      try {
        await execAsync(`npx eslint --fix "${dirPath}/${pattern}"`);
      } catch {
        // 忽略错误
      }
    }
  }
}
