import { DEFAULT_CONFIG } from '@/utils/constants';

/**
 * 配置接口
 */
export interface CliConfig {
  framework: string;
  componentLibrary: string;
  outputDir: string;
  apiOutputDir: string;
  templateDir: string;
  useExternalTemplate?: boolean;
  externalTemplatePath?: string;
}

/**
 * 配置管理类
 */
export class ConfigManager {
  private config: CliConfig;

  constructor(customConfig?: Partial<CliConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...customConfig };
  }

  /**
   * 获取配置
   */
  getConfig(): CliConfig {
    return { ...this.config };
  }

  /**
   * 更新配置
   */
  updateConfig(updates: Partial<CliConfig>): void {
    this.config = { ...this.config, ...updates };
  }

  /**
   * 获取模板目录路径
   */
  getTemplatePath(): string {
    if (this.config.useExternalTemplate && this.config.externalTemplatePath) {
      return this.config.externalTemplatePath;
    }
    return this.config.templateDir;
  }
}

/**
 * 创建配置管理器
 */
export function createConfig(customConfig?: Partial<CliConfig>): ConfigManager {
  return new ConfigManager(customConfig);
}
