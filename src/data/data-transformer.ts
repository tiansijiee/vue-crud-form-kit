import { PageData, FieldConfig } from './schema-loader';

/**
 * 转换后的模板数据接口
 */
export interface TemplateData {
  // 页面信息
  pageName: string;
  pageClassName: string;
  description: string;
  moduleName: string;
  routePath: string;

  // 功能开关
  hasSearchBar: boolean;
  hasDataTable: boolean;
  hasPagination: boolean;
  hasActionButtons: boolean;

  // 字段信息
  fields: FieldConfig[];
  searchableFields: FieldConfig[];

  // 操作按钮
  actions: Array<{ type: string; label: string; permission?: string }>;

  // 导入信息
  imports: string[];
}

/**
 * 数据转换器
 * 将用户输入的数据转换为模板渲染所需的数据格式
 */
export class DataTransformer {
  /**
   * 转换页面数据为模板数据
   */
  static transform(pageData: Partial<PageData>): TemplateData {
    // 确保必要字段存在
    const name = pageData.name || 'Unnamed';
    const description = pageData.description || '';
    const features = pageData.features || {
      searchBar: true,
      dataTable: true,
      pagination: true,
      actionButtons: true,
    };

    // 转换页面名称为类名（PascalCase）
    const pageClassName = this.toPascalCase(name);

    // 筛选可搜索字段
    const searchableFields = (pageData.fields || []).filter(
      (field) => field.searchable !== false
    );

    // 生成导入语句
    const imports = this.generateImports({ ...pageData, features });

    return {
      pageName: name,
      pageClassName,
      description,
      moduleName: pageData.moduleName || '',
      routePath: pageData.routePath || `/${name.toLowerCase()}`,
      hasSearchBar: features.searchBar,
      hasDataTable: features.dataTable,
      hasPagination: features.pagination,
      hasActionButtons: features.actionButtons,
      fields: pageData.fields || [],
      searchableFields,
      actions: pageData.actions || [],
      imports,
    };
  }

  /**
   * 转换为PascalCase
   */
  private static toPascalCase(str: string): string {
    return str
      .replace(/[-_](\w)/g, (_, c) => c.toUpperCase())
      .replace(/^\w/, (c) => c.toUpperCase())
      .replace(/\s+/g, '');
  }

  /**
   * 转换为camelCase
   */
  static toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  /**
   * 生成导入语句
   */
  private static generateImports(pageData: Partial<PageData>): string[] {
    const imports: string[] = [];
    const features = pageData.features || {
      searchBar: true,
      dataTable: true,
      pagination: true,
      actionButtons: true,
    };

    // 基础导入
    if (features.dataTable) {
      imports.push('ElTable', 'ElTableColumn');
    }
    if (features.pagination) {
      imports.push('ElPagination');
    }
    if (features.searchBar) {
      imports.push('ElForm', 'ElFormItem');
      // 根据字段类型添加导入
      const fieldTypes = new Set<string>();
      (pageData.fields || []).forEach((field) => {
        if (field.searchable !== false) {
          fieldTypes.add(field.type);
        }
      });

      if (fieldTypes.has('input')) imports.push('ElInput');
      if (fieldTypes.has('select')) imports.push('ElSelect', 'ElOption');
      if (fieldTypes.has('date') || fieldTypes.has('datetime')) {
        imports.push('ElDatePicker');
      }
    }
    if (features.actionButtons) {
      imports.push('ElButton');
    }

    return [...new Set(imports)].sort();
  }

  /**
   * 生成API接口数据
   */
  static generateApiData(pageData: Partial<PageData>): {
    moduleName: string;
    apiName: string;
    description: string;
    endpoints: Array<{ name: string; method: string; url: string }>;
  } {
    const name = pageData.name || 'Unnamed';
    const moduleName = pageData.moduleName || name.toLowerCase();
    const apiName = this.toPascalCase(name);

    const endpoints: Array<{ name: string; method: string; url: string }> = [
      { name: 'getList', method: 'get', url: `/${moduleName}/list` },
      { name: 'getDetail', method: 'get', url: `/${moduleName}/detail` },
    ];

    // 添加操作接口
    if (pageData.actions) {
      pageData.actions.forEach((action) => {
        switch (action.type) {
          case 'add':
            endpoints.push({ name: 'create', method: 'post', url: `/${moduleName}/create` });
            break;
          case 'edit':
            endpoints.push({ name: 'update', method: 'put', url: `/${moduleName}/update` });
            break;
          case 'delete':
            endpoints.push({ name: 'delete', method: 'delete', url: `/${moduleName}/delete` });
            break;
        }
      });
    }

    return {
      moduleName,
      apiName,
      description: `${name}相关接口`,
      endpoints,
    };
  }
}
