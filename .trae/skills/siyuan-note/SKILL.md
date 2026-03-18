---
name: siyuan-note
description: 思源笔记管理工具，支持上传、下载、列出笔记本和文档。
---

# 思源笔记技能

## 功能描述
该技能是一个完整的思源笔记管理工具，支持以下功能：
1. 列出所有笔记本
2. 获取指定笔记本内的文档列表
3. 下载指定文档内容到本地MD文件
4. 上传本地MD文件到思源笔记

## 工作原理

### 1. 列出笔记本
- 连接思源笔记API
- 调用 `/api/notebook/lsNotebooks` 接口
- 返回所有笔记本的名称、ID、图标和状态

### 2. 列出文档
- 根据笔记本名称查找笔记本ID
- 调用 `/api/filetree/listDocsByPath` 接口
- 返回该笔记本内所有文档的树形结构

### 3. 下载文档
- 根据文档ID调用 `/api/block/getBlockMarkdown` 接口
- 获取文档的Markdown内容
- 保存到本地MD文件

### 4. 上传文档
- 读取本地Markdown文件内容
- 连接思源笔记API获取笔记本列表
- 根据用户指定的笔记本名称查找对应的笔记本ID
- 将Markdown内容提交到指定笔记本
- 支持创建子文档（通过指定父文档ID）
- 返回提交结果和文档ID

## 调用条件
- 当用户需要将Markdown文档提交到思源笔记时
- 当用户需要查看思源笔记的笔记本列表时
- 当用户需要查看某个笔记本内的文档时
- 当用户需要下载思源笔记中的文档时
- 当用户需要自动化管理思源笔记内容时

## 使用流程

### 上传文档流程
1. 读取用户指定的Markdown文件
2. 连接思源笔记API获取笔记本列表
3. 查找目标笔记本ID
4. 提交Markdown内容到目标笔记本
5. 返回提交结果和文档ID

### 下载文档流程
1. 接收用户指定的文档ID
2. 调用API获取文档内容
3. 保存到本地MD文件

## 配置要求
该技能需要以下配置信息：
- 思源笔记服务器地址：`http://a.siyouyun.ren:32800`
- API令牌：`uaddnvjpeslefsrb`

## 使用示例

### 1. 列出所有笔记本
```bash
python siyuan_note.py --list-notebooks
```

### 2. 列出指定笔记本内的文档
```bash
python siyuan_note.py --list-docs --notebook "解题花园"
```

### 3. 下载指定文档
```bash
python siyuan_note.py --download-doc "20260117090536-2glwmt9" --output-dir "."
```

### 4. 上传文档
```bash
python siyuan_note.py --upload-doc "xxx.md" --notebook "解题花园"
```

### 5. 上传子文档
```bash
python siyuan_note.py --upload-doc "xxx.md" --notebook "解题花园" --parent-doc-id "20260116144828-nwl6for"
```

## API支持

### 笔记本相关
- 列出笔记本：`/api/notebook/lsNotebooks`
- 创建笔记本：`/api/notebook/createNotebook`
- 删除笔记本：`/api/notebook/removeNotebook`
- 重命名笔记本：`/api/notebook/renameNotebook`

### 文档相关
- 通过Markdown创建文档：`/api/filetree/createDocWithMd`
- 列出文档：`/api/filetree/listDocsByPath`
- 重命名文档：`/api/filetree/renameDoc`
- 删除文档：`/api/filetree/removeDoc`

### 块相关
- 获取块Markdown：`/api/block/getBlockMarkdown`
- 插入块：`/api/block/insertBlock`
- 更新块：`/api/block/updateBlock`
- 删除块：`/api/block/deleteBlock`

## 错误处理
- 当找不到指定笔记本时，返回错误信息并显示可用笔记本列表
- 当API调用失败时，返回详细错误信息
- 当文件读取失败时，返回文件错误信息
- 当网络连接失败时，提示用户检查网络和服务器状态

## 注意事项
1. 确保思源笔记服务正常运行
2. 确保API令牌正确且有效
3. 确保网络连接正常
4. 下载文档时，文档ID必须正确
5. 上传文档时，笔记本名称必须准确
