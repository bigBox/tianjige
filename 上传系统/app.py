# -*- coding: utf-8 -*-
from flask import Flask, render_template, request, jsonify
import requests
import os

app = Flask(__name__)

# 配置信息
BASE_URL = "http://a.siyouyun.ren:32800"
TOKEN = "uaddnvjpeslefsrb"
HEADERS = {"Authorization": "Token " + TOKEN, "Content-Type": "application/json"}

# 获取笔记本列表
def get_notebooks():
    """获取思源笔记笔记本列表"""
    try:
        url = BASE_URL + "/api/notebook/lsNotebooks"
        response = requests.post(url, headers=HEADERS)
        response.raise_for_status()
        return response.json()["data"]["notebooks"]
    except Exception as e:
        app.logger.error("获取笔记本列表失败: " + str(e))
        return []

# 上传Markdown文件
def upload_md_file(notebook_id, file_path, markdown_content):
    """上传Markdown文件到指定笔记本"""
    try:
        # 从文件名提取文档标题
        doc_title = os.path.splitext(os.path.basename(file_path))[0]
        doc_path = "/" + doc_title
        
        url = BASE_URL + "/api/filetree/createDocWithMd"
        data = {
            "notebook": notebook_id,
            "path": doc_path,
            "markdown": markdown_content
        }
        
        response = requests.post(url, headers=HEADERS, json=data)
        response.raise_for_status()
        return response.json()["data"]
    except Exception as e:
        app.logger.error("上传文件失败: " + str(e))
        raise

# 首页路由
@app.route('/')
def index():
    # 获取笔记本列表
    notebooks = get_notebooks()
    return render_template('index.html', notebooks=notebooks)

# 文件上传路由
@app.route('/upload', methods=['POST'])
def upload():
    try:
        # 获取表单数据
        notebook_id = request.form['notebook']
        file = request.files['file']
        
        # 检查文件类型
        if not file.filename.endswith('.md'):
            return jsonify({"success": False, "message": "只支持Markdown文件(.md)"})
        
        # 读取文件内容
        markdown_content = file.read().decode('utf-8')
        
        # 上传文件
        doc_id = upload_md_file(notebook_id, file.filename, markdown_content)
        
        return jsonify({"success": True, "message": "文件上传成功！", "doc_id": doc_id})
    except Exception as e:
        return jsonify({"success": False, "message": "文件上传失败：" + str(e)})

if __name__ == "__main__":
    app.run(debug=False, host='127.0.0.1', port=8081)
