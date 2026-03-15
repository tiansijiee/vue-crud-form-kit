import { defineConfig } from 'tsup';
import fs from 'fs-extra';
import path from 'path';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    cli: 'src/cli.ts',
  },
  format: ['cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  shims: true,
  publicDir: 'src/data/presets',
  outDir: 'dist',
  // 构建成功后复制文件到 dist 目录
  async onSuccess() {
    // 复制模板文件
    await fs.copy(
      path.join(__dirname, 'src/templates'),
      path.join(__dirname, 'dist/templates')
    );
    // 将预设文件从 dist 根目录移动到 dist/presets 目录
    await fs.ensureDir(path.join(__dirname, 'dist/presets'));
    const presetFiles = await fs.readdir(path.join(__dirname, 'dist'));
    for (const file of presetFiles) {
      if (file.endsWith('.json')) {
        await fs.move(
          path.join(__dirname, 'dist', file),
          path.join(__dirname, 'dist/presets', file),
          { overwrite: true }
        );
      }
    }
  },
});
