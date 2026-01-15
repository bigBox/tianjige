---
name: "content-transformer"
description: "将物理问题解答转换为小红书、知乎和抖音三个平台的发布内容。当用户需要将物理解答包装成不同平台的内容体验时调用。"
---

# 内容转换技能

## 功能描述
该技能能够将物理问题解答转换为适合小红书、知乎和抖音三个平台发布的内容，包括：
1. 小红书文案（含热门话题标签）
2. 知乎文章（结构化长文）
3. 抖音分镜头脚本

## 工作原理
1. 读取物理问题解答的Markdown文件
2. 解析核心内容和关键结论
3. 根据各平台模板生成对应内容
4. 输出到指定目录结构

## 调用条件
- 当用户需要将物理问题解答转换为多平台发布内容时
- 当用户要求创建小红书、知乎或抖音版本的物理知识内容时
- 当用户需要将技术内容包装成不同平台的内容体验时

## 使用流程
1. 读取物理问题解答文件
2. 生成小红书版本
3. 生成知乎版本
4. 生成抖音版本
5. 将三个版本输出到指定目录

## 输出结构
```
物理问题解答文件名_多平台版本/
├── 小红书_待发布文案.md
├── 知乎_待发布文章.md
└── 抖音_视频脚本.md
```

## 模板要求
该技能依赖于以下模板文件：
- `templates/xiaohongshu/copy_template.md` - 小红书文案模板
- `templates/xiaohongshu/config.json` - 小红书发布配置
- `templates/zhihu/article_template.md` - 知乎文章模板
- `templates/douyin/script_template.md` - 抖音脚本模板
- `templates/douyin/hashtag_pool.txt` - 抖音标签池

## 示例调用
```
content-transformer --input-file "物理问题解答.md" --output-dir "./多平台版本"
```
