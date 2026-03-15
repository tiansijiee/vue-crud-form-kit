import fs from 'fs-extra';
import path from 'path';
import { PathHelper } from '@/utils/path-helper';

/**
 * 字段配置接口
 */
export interface FieldConfig {
  prop: string;
  label: string;
  type: string;
  width?: number;
  searchable?: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: any }>;
  format?: string;
}

/**
 * 操作配置接口
 */
export interface ActionConfig {
  type: string;
  label: string;
  permission?: string;
}

/**
 * 页面数据接口
 */
export interface PageData {
  name: string;
  type: string;
  description: string;
  features: {
    searchBar: boolean;
    dataTable: boolean;
    pagination: boolean;
    actionButtons: boolean;
  };
  fields?: FieldConfig[];
  actions?: ActionConfig[];
  moduleName?: string;
  routePath?: string;
}

/**
 * Schema加载器
 */
export class SchemaLoader {
  /**
   * 从预设目录加载Schema
   */
  static async loadPreset(presetName: string): Promise<PageData> {
    // 尝试多个可能的预设目录位置
    const possiblePaths = [
      // 开发环境：dist/data/presets
      path.join(__dirname, 'presets'),
      // 生产环境：从 dist/data 向上到包根目录，然后进入 src/data/presets
      path.join(__dirname, '../../src/data/presets'),
      // 备选：直接在 node_modules 包根目录
      path.join(__dirname, '../../../src/data/presets'),
      // 备选：通过 package.json 找到包根目录
      path.join(PathHelper.getProjectRoot(), 'src/data/presets'),
    ];

    // 尝试每个路径，直到找到存在的文件
    for (const presetPath of possiblePaths.map(p => path.join(p, `${presetName}.json`))) {
      try {
        const exists = await fs.pathExists(presetPath);
        if (exists) {
          return await this.loadFromFile(presetPath);
        }
      } catch {
        // 忽略错误，继续尝试下一个路径
        continue;
      }
    }

    // 如果所有路径都失败，抛出错误
    throw new Error(
      `Preset "${presetName}" not found. Tried:\n${possiblePaths.map(p => `  - ${path.join(p, `${presetName}.json`)}`).join('\n')}`
    );
  }

  /**
   * 从文件加载Schema
   */
  static async loadFromFile(filePath: string): Promise<PageData> {
    try {
      const absolutePath = PathHelper.isAbsolute(filePath)
        ? filePath
        : PathHelper.resolve(PathHelper.getProjectRoot(), filePath);

      const exists = await fs.pathExists(absolutePath);
      if (!exists) {
        throw new Error(`Schema file not found: ${filePath}`);
      }

      const content = await fs.readJSON(absolutePath) as any;

      // 处理预设JSON中的字段名映射：defaultFields -> fields
      if (content.defaultFields && !content.fields) {
        content.fields = content.defaultFields;
      }

      return content as PageData;
    } catch (error) {
      throw new Error(`Failed to load schema: ${error}`);
    }
  }

  /**
   * 从对象创建Schema
   */
  static createFromObject(data: Partial<PageData>): PageData {
    return {
      name: data.name || 'Unnamed',
      type: data.type || 'page-list',
      description: data.description || '',
      features: data.features || {
        searchBar: true,
        dataTable: true,
        pagination: true,
        actionButtons: true,
      },
      fields: data.fields || [],
      actions: data.actions || [],
      moduleName: data.moduleName || '',
      routePath: data.routePath || '',
    };
  }

  /**
   * 获取所有可用预设
   */
  static async getAvailablePresets(): Promise<string[]> {
    // 尝试多个可能的预设目录位置
    const possiblePaths = [
      // 开发环境：dist/data/presets
      path.join(__dirname, 'presets'),
      // 生产环境：从 dist/data 向上到包根目录，然后进入 src/data/presets
      path.join(__dirname, '../../src/data/presets'),
      // 备选：直接在 node_modules 包根目录
      path.join(__dirname, '../../../src/data/presets'),
      // 备选：通过 package.json 找到包根目录
      path.join(PathHelper.getProjectRoot(), 'src/data/presets'),
    ];

    // 尝试每个路径，直到找到存在的目录
    for (const presetsDir of possiblePaths) {
      try {
        const exists = await fs.pathExists(presetsDir);
        if (exists) {
          const files = await fs.readdir(presetsDir);
          return files
            .filter((file) => file.endsWith('.json'))
            .map((file) => file.replace('.json', ''));
        }
      } catch {
        // 忽略错误，继续尝试下一个路径
        continue;
      }
    }

    return [];
  }
}
