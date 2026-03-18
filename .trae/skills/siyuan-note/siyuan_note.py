#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
思源笔记管理工具
功能：
1. 列出所有笔记本
2. 获取某个笔记本内的笔记列表
3. 获取某个笔记的内容并保存到本地MD文件
4. 将Markdown文档提交到思源笔记
"""

import os
import argparse
import requests
import codecs
import json

# 思源笔记配置
SIYUAN_URL = "http://a.siyouyun.ren:32800"
API_TOKEN = "uaddnvjpeslefsrb"


def read_markdown_file(file_path):
    """读取Markdown文件内容"""
    with codecs.open(file_path, 'r', 'utf-8') as f:
        return f.read()


def get_notebooks():
    """获取思源笔记笔记本列表"""
    url = f"{SIYUAN_URL}/api/notebook/lsNotebooks"
    headers = {
        "Authorization": f"Token {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        if data["code"] != 0:
            raise Exception(f"获取笔记本列表失败: {data['msg']}")
        
        return data["data"]["notebooks"]
    except requests.exceptions.RequestException as e:
        raise Exception(f"API请求失败: {str(e)}")
    except Exception as e:
        raise Exception(f"获取笔记本列表出错: {str(e)}")


def find_notebook_id(notebooks, notebook_name):
    """根据笔记本名称查找对应的笔记本ID"""
    for notebook in notebooks:
        if notebook["name"] == notebook_name:
            return notebook["id"]
    return None


def list_docs_in_notebook(notebook_id):
    """获取指定笔记本内的文档列表"""
    url = f"{SIYUAN_URL}/api/filetree/listDocsByPath"
    headers = {
        "Authorization": f"Token {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    data = {
        "notebook": notebook_id,
        "path": "/"
    }
    
    try:
        response = requests.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        
        if result["code"] != 0:
            raise Exception(f"获取文档列表失败: {result['msg']}")
        
        return result["data"]
    except requests.exceptions.RequestException as e:
        raise Exception(f"API请求失败: {str(e)}")
    except Exception as e:
        raise Exception(f"获取文档列表出错: {str(e)}")


def get_doc_markdown(doc_id):
    """获取指定文档的Markdown内容"""
    url = f"{SIYUAN_URL}/api/block/getBlockMarkdown"
    headers = {
        "Authorization": f"Token {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    data = {
        "id": doc_id
    }
    
    try:
        response = requests.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        
        if result["code"] != 0:
            raise Exception(f"获取文档内容失败: {result['msg']}")
        
        return result["data"]
    except requests.exceptions.RequestException as e:
        raise Exception(f"API请求失败: {str(e)}")
    except Exception as e:
        raise Exception(f"获取文档内容出错: {str(e)}")


def save_doc_to_local(doc_id, doc_title, output_dir="."):
    """获取文档内容并保存到本地MD文件"""
    try:
        markdown_content = get_doc_markdown(doc_id)
        
        # 确保输出目录存在
        if not os.path.exists(output_dir):
            os.makedirs(output_dir)
        
        # 构建文件路径
        file_name = f"{doc_title}.md"
        file_path = os.path.join(output_dir, file_name)
        
        # 写入文件
        with codecs.open(file_path, 'w', 'utf-8') as f:
            f.write(markdown_content)
        
        return file_path
    except Exception as e:
        raise Exception(f"保存文档到本地失败: {str(e)}")


def create_doc_with_md(notebook_id, markdown_content, file_path, parent_doc_id=None):
    """通过Markdown创建文档"""
    url = f"{SIYUAN_URL}/api/filetree/createDocWithMd"
    headers = {
        "Authorization": f"Token {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    # 从文件路径中提取文档标题和路径
    file_name = os.path.basename(file_path)
    doc_title = os.path.splitext(file_name)[0]
    
    # 构建请求数据
    data = {
        "notebook": notebook_id,
        "path": f"/{doc_title}",
        "markdown": markdown_content
    }
    
    # 如果指定了父文档ID，则创建子文档
    if parent_doc_id:
        data["parent"] = parent_doc_id
    
    try:
        response = requests.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        
        if result["code"] != 0:
            raise Exception(f"创建文档失败: {result['msg']}")
        
        return result["data"]
    except requests.exceptions.RequestException as e:
        raise Exception(f"API请求失败: {str(e)}")
    except Exception as e:
        raise Exception(f"创建文档出错: {str(e)}")


def print_docs_tree(docs, indent=0):
    """递归打印文档树"""
    for doc in docs:
        prefix = "  " * indent
        print(f"{prefix}- {doc['title']} (ID: {doc['id']})")
        
        # 如果有子文档，递归打印
        if "children" in doc and doc["children"]:
            print_docs_tree(doc["children"], indent + 1)


def main():
    """主函数"""
    parser = argparse.ArgumentParser(description='思源笔记管理工具')
    
    # 功能选择参数
    parser.add_argument('--list-notebooks', action='store_true', help='列出所有可用笔记本')
    parser.add_argument('--list-docs', help='列出指定笔记本内的文档列表（需要指定笔记本名称）')
    parser.add_argument('--download-doc', help='下载指定文档到本地（需要指定文档ID）')
    parser.add_argument('--upload-doc', help='上传本地MD文件到思源笔记（需要指定文件路径）')
    
    # 辅助参数
    parser.add_argument('--notebook', help='目标笔记本名称')
    parser.add_argument('--parent-doc-id', help='父文档ID（用于创建子文档）')
    parser.add_argument('--output-dir', default='.', help='下载文档的保存目录（默认为当前目录）')
    
    args = parser.parse_args()
    
    try:
        # 获取笔记本列表
        notebooks = get_notebooks()
        
        # 功能1：列出所有笔记本
        if args.list_notebooks:
            print("=" * 60)
            print("可用笔记本列表:")
            print("=" * 60)
            for i, notebook in enumerate(notebooks, 1):
                print(f"{i}. {notebook['name']}")
                print(f"   ID: {notebook['id']}")
                print(f"   图标: {notebook.get('icon', 'N/A')}")
                print(f"   状态: {'关闭' if notebook.get('closed', False) else '打开'}")
                print()
            exit(0)
        
        # 功能2：列出指定笔记本内的文档
        if args.list_docs:
            if not args.notebook:
                parser.error("列出文档时需要提供 --notebook 参数")
            
            notebook_id = find_notebook_id(notebooks, args.notebook)
            if not notebook_id:
                print("可用笔记本列表:")
                for notebook in notebooks:
                    print(f"- {notebook['name']}")
                raise Exception(f"未找到名为 '{args.notebook}' 的笔记本")
            
            docs = list_docs_in_notebook(notebook_id)
            print("=" * 60)
            print(f"笔记本 '{args.notebook}' 内的文档列表:")
            print("=" * 60)
            if docs:
                print_docs_tree(docs)
            else:
                print("该笔记本内没有文档")
            exit(0)
        
        # 功能3：下载指定文档
        if args.download_doc:
            doc_id = args.download_doc
            print(f"正在下载文档 ID: {doc_id}")
            
            # 获取文档内容
            markdown_content = get_doc_markdown(doc_id)
            
            # 确保输出目录存在
            if not os.path.exists(args.output_dir):
                os.makedirs(args.output_dir)
            
            # 构建文件路径（使用文档ID作为文件名）
            file_name = f"{doc_id}.md"
            file_path = os.path.join(args.output_dir, file_name)
            
            # 写入文件
            with codecs.open(file_path, 'w', 'utf-8') as f:
                f.write(markdown_content)
            
            print(f"文档已成功保存到: {file_path}")
            print(f"文档长度: {len(markdown_content)} 字符")
            exit(0)
        
        # 功能4：上传文档
        if args.upload_doc:
            if not args.notebook:
                parser.error("上传文档时需要提供 --notebook 参数")
            
            # 读取Markdown文件
            markdown_content = read_markdown_file(args.upload_doc)
            print(f"已读取文件: {args.upload_doc}")
            
            # 查找目标笔记本ID
            notebook_id = find_notebook_id(notebooks, args.notebook)
            if not notebook_id:
                print("可用笔记本列表:")
                for notebook in notebooks:
                    print(f"- {notebook['name']}")
                raise Exception(f"未找到名为 '{args.notebook}' 的笔记本")
            print(f"找到目标笔记本: '{args.notebook}' (ID: {notebook_id})")
            
            # 创建文档
            doc_id = create_doc_with_md(notebook_id, markdown_content, args.upload_doc, args.parent_doc_id)
            print(f"文档提交成功！文档ID: {doc_id}")
            print(f"文档已提交到笔记本: {args.notebook}")
            if args.parent_doc_id:
                print(f"文档已作为子文档添加到父文档: {args.parent_doc_id}")
            exit(0)
        
        # 如果没有指定任何功能，显示帮助信息
        parser.print_help()
        
    except Exception as e:
        print(f"错误: {str(e)}")
        exit(1)


if __name__ == "__main__":
    main()
