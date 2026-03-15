import fs from 'fs-extra';
import path from 'path';
import { PathHelper } from '@/utils';
import { Logger } from '@/utils/logger';

/**
 * 文件写入选项
 */
export interface WriteOptions {
  overwrite?: boolean;
  createDir?: boolean;
  format?: boolean;
}

/**
 * 文件写入结果
 */
export interface WriteResult {
  success: boolean;
  path: string;
  error?: string;
}

/**
 * 文件写入器
 * 负责将生成的内容写入文件系统
 */
export class FileWriter {
  private baseDir: string;

  constructor(baseDir: string = process.cwd()) {
    this.baseDir = baseDir;
  }

  /**
   * 设置基础目录
   */
  setBaseDir(dir: string): void {
    this.baseDir = dir;
  }

  /**
   * 写入单个文件
   */
  async write(relativePath: string, content: string, options: WriteOptions = {}): Promise<WriteResult> {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);

      // 检查文件是否已存在
      const exists = await fs.pathExists(fullPath);
      if (exists && !options.overwrite) {
        return {
          success: false,
          path: fullPath,
          error: 'File already exists and overwrite is disabled',
        };
      }

      // 创建目录
      if (options.createDir !== false) {
        await fs.ensureFile(fullPath);
      }

      // 写入文件
      await fs.writeFile(fullPath, content, 'utf-8');

      return { success: true, path: fullPath };
    } catch (error) {
      return {
        success: false,
        path: relativePath,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 批量写入文件
   */
  async writeBatch(
    files: Array<{ path: string; content: string; options?: WriteOptions }>
  ): Promise<WriteResult[]> {
    const results: WriteResult[] = [];

    for (const file of files) {
      const result = await this.write(file.path, file.content, file.options);
      results.push(result);
    }

    return results;
  }

  /**
   * 写入JSON文件
   */
  async writeJSON(relativePath: string, data: any, options: WriteOptions = {}): Promise<WriteResult> {
    try {
      const content = JSON.stringify(data, null, 2);
      return await this.write(relativePath, content, options);
    } catch (error) {
      return {
        success: false,
        path: relativePath,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 复制文件
   */
  async copy(src: string, dest: string, options: WriteOptions = {}): Promise<WriteResult> {
    try {
      const fullSrc = PathHelper.resolve(this.baseDir, src);
      const fullDest = PathHelper.resolve(this.baseDir, dest);

      const exists = await fs.pathExists(fullDest);
      if (exists && !options.overwrite) {
        return {
          success: false,
          path: fullDest,
          error: 'File already exists and overwrite is disabled',
        };
      }

      await fs.copy(fullSrc, fullDest, { overwrite: options.overwrite });

      return { success: true, path: fullDest };
    } catch (error) {
      return {
        success: false,
        path: dest,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 创建目录
   */
  async ensureDir(relativePath: string): Promise<boolean> {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);
      await fs.ensureDir(fullPath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 检查文件是否存在
   */
  async exists(relativePath: string): Promise<boolean> {
    const fullPath = PathHelper.resolve(this.baseDir, relativePath);
    return await fs.pathExists(fullPath);
  }

  /**
   * 删除文件
   */
  async remove(relativePath: string): Promise<boolean> {
    try {
      const fullPath = PathHelper.resolve(this.baseDir, relativePath);
      await fs.remove(fullPath);
      return true;
    } catch {
      return false;
    }
  }
}
