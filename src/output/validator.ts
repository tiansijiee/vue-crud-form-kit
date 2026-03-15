/**
 * 代码验证器
 * 验证生成的代码是否符合规范
 */
export class CodeValidator {
  /**
   * 验证TypeScript代码
   */
  static validateTypeScript(code: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // 检查基本语法
    if (!code.trim()) {
      errors.push('Code is empty');
    }

    // 检查导入语句
    const importRegex = /^import\s+.*from\s+['"].*['"];?\s*$/gm;
    const imports = code.match(importRegex);
    if (imports) {
      imports.forEach((imp) => {
        if (!imp.endsWith(';') && !imp.endsWith('\n')) {
          errors.push(`Missing semicolon in import: ${imp.trim()}`);
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * 验证Vue组件
   */
  static validateVueComponent(code: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // 检查template标签
    if (!code.includes('<template>')) {
      errors.push('Missing <template> tag');
    }

    // 检查script标签
    if (!code.includes('<script')) {
      errors.push('Missing <script> tag');
    }

    // 检查setup语法
    if (code.includes('<script') && !code.includes('setup')) {
      errors.push('Script tag should use setup syntax');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * 验证文件名
   */
  static validateFileName(fileName: string): { valid: boolean; error?: string } {
    if (!fileName) {
      return { valid: false, error: 'File name is empty' };
    }

    // 检查非法字符
    const invalidChars = /[<>:"|?*]/;
    if (invalidChars.test(fileName)) {
      return { valid: false, error: 'File name contains invalid characters' };
    }

    return { valid: true };
  }
}
