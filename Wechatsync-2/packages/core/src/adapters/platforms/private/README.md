# 私有平台适配器

本目录包含从 Chrome 扩展 `v2.0.9` 打包产物逆向还原的 10 个平台适配器源码。

## 背景

Wechatsync 开源仓库仅包含 19 个平台适配器。另外 10 个平台由作者闭源，
仅在发布的 Chrome 扩展中通过打包产物提供。这些适配器通过 `import.meta.glob`
动态加载，不在开源仓库的 `packages/core/src/adapters/platforms/index.ts` 中导出。

## 适配器列表

| 平台 | 文件 | 能力 |
|------|------|------|
| 小红书 | `xiaohongshu.ts` | 文章/草稿/图片 |
| 头条号 | `toutiao.ts` | 文章/草稿/图片/封面 |
| 简书 | `jianshu.ts` | 文章/草稿/图片/分类 |
| 抖音图文 | `douyin.ts` | 文章/草稿/图片 |
| X (Twitter) | `x.ts` | 文章/草稿/图片 |
| 大鱼号 | `dayu.ts` | 文章/草稿/图片 |
| 网易号 | `netease.ts` | 文章/草稿/图片 |
| 什么值得买 | `smzdm.ts` | 文章/草稿/图片 |
| 搜狐焦点 | `sohufocus.ts` | 文章/草稿/图片 |
| 一点号 | `yidian.ts` | 文章/草稿/图片 |

## 还原方式

从 Chrome 扩展 `assets/index.ts-*.js` 打包产物中提取各适配器类的构造函数
和业务逻辑，手动还原为 TypeScript 源码，格式和风格与开源适配器保持一致。

### 注意事项

- 还原后的代码经过人工整理，与原始实现可能存在细微差异
- 部分平台（如抖音）的图片上传实现可能需要运行时环境配合
- 建议使用前对比测试各平台的基础发布流程

## 加载机制

扩展端 `extension/src/adapters/index.ts` 通过以下方式自动加载本目录：

```typescript
const privateModules = import.meta.glob(
  '@wechatsync/core/adapters/platforms/private/*.ts',
  { eager: true }
)
```

因此只需将文件放到本目录，重新编译即可生效。
