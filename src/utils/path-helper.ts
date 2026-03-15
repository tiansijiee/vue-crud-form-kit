import path from 'path';
import os from 'os';

/**
 * 路径处理工具类
 */
export class PathHelper {
  /**
   * 规范化路径（跨平台兼容）
   */
  static normalize(p: string): string {
    return path.normalize(p).split(path.sep).join('/');
  }

  /**
   * 获取项目根目录
   */
  static getProjectRoot(): string {
    return process.cwd();
  }

  /**
   * 获取用户主目录
   */
  static getUserHome(): string {
    return os.homedir();
  }

  /**
   * 检查路径是否为绝对路径
   */
  static isAbsolute(p: string): boolean {
    return path.isAbsolute(p);
  }

  /**
   * 转换为绝对路径
   */
  static resolve(...paths: string[]): string {
    return path.resolve(...paths);
  }

  /**
   * 拼接路径
   */
  static join(...paths: string[]): string {
    return path.join(...paths);
  }

  /**
   * 获取相对路径
   */
  static relative(from: string, to: string): string {
    return path.relative(from, to);
  }
}
