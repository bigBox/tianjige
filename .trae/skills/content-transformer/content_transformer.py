#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
物理问题解答转换为多平台内容的脚本
"""

import os
import json
import argparse
import re
import codecs


def read_markdown_file(file_path):
    """读取Markdown文件内容"""
    with codecs.open(file_path, 'r', 'utf-8') as f:
        return f.read()


def parse_markdown_content(content):
    """解析Markdown内容，提取核心信息"""
    # 提取标题
    title_match = re.search(r'^#\s+(.*?)$', content, re.MULTILINE)
    title = title_match.group(1) if title_match else "未命名"
    
    # 提取摘要（前几行内容）
    lines = content.split('\n')
    summary = ""
    for line in lines:
        if line.strip() and not line.startswith('#') and not line.startswith('$'):
            summary += line.strip() + " "
        if len(summary) > 200:
            break
    
    # 提取核心内容（去除数学公式后的主要段落）
    core_content = re.sub(r'\$\$.*?\$\$|\$.*?\$', '', content, flags=re.DOTALL)
    core_content = re.sub(r'^#+\s+', '', core_content, flags=re.MULTILINE)
    core_content = core_content.strip()
    
    # 提取结论部分
    conclusion_match = re.search(r'##\s+结论|###\s+结论|最终结论', content, re.IGNORECASE)
    conclusion = ""
    if conclusion_match:
        conclusion_start = content.find(conclusion_match.group())
        conclusion = content[conclusion_start:]
        conclusion = re.sub(r'\$\$.*?\$\$|\$.*?\$', '', conclusion, flags=re.DOTALL)
    
    return {
        "title": title,
        "summary": summary.strip(),
        "core_content": core_content,
        "conclusion": conclusion.strip()
    }


def render_template(template_path, data):
    """使用数据渲染模板"""
    with codecs.open(template_path, 'r', 'utf-8') as f:
        template = f.read()
    
    # 确保template是Unicode字符串
    if isinstance(template, str):
        template = template.decode('utf-8')
    
    # 简单的模板替换
    for key, value in data.items():
        # 确保key是Unicode字符串
        if isinstance(key, str):
            key = key.decode('utf-8')
        placeholder = u"{{" + key + u"}}"
        # 确保value是Unicode字符串
        if isinstance(value, str):
            value = value.decode('utf-8')
        template = template.replace(placeholder, value)
    
    return template


def generate_xiaohongshu_content(parsed_data, templates_dir):
    """生成小红书文案"""
    # 读取模板和配置
    template_path = os.path.join(templates_dir, 'xiaohongshu', 'copy_template.md')
    config_path = os.path.join(templates_dir, 'xiaohongshu', 'config.json')
    
    with codecs.open(config_path, 'r', 'utf-8') as f:
        config = json.load(f)
    
    # 构建数据
    data = {
        "封面标题": parsed_data["title"],
        "开头钩子": u"你知道如何解一元五次方程吗？今天我们来看看这个特殊的五次方程解法！" + parsed_data['summary'][:100] + u"...",
        "问题描述": parsed_data["title"],
        "核心解答": parsed_data["core_content"][:300] + u"...",
        "关键结论": parsed_data["conclusion"][:200] + u"...",
        "结尾互动": u"你学会了吗？欢迎在评论区讨论！",
        "标签": u"\n" + u"\n".join([u"#" + tag for tag in config["suggested_hashtags"]])
    }
    
    return render_template(template_path, data)


def generate_zhihu_content(parsed_data, templates_dir):
    """生成知乎文章"""
    template_path = os.path.join(templates_dir, 'zhihu', 'article_template.md')
    
    data = {
        "标题": parsed_data["title"],
        "封面图建议": u"一张展示数学公式或方程求解过程的高清图片",
        "引言": u"在数学中，一元五次方程是一个经典的难题。根据Abel-Ruffini定理，一般的一元五次方程没有根式解，但对于某些特殊结构的五次方程，我们仍然可以找到解法。本文将介绍如何通过构造特殊替换来求解特定的一元五次方程。",
        "问题重述": parsed_data["title"],
        "分析思路": u"我们将使用变量替换法，通过构造特殊的可解方程来简化原方程，最终找到实数解。",
        "详细推导": parsed_data["core_content"],
        "结果分析": u"通过巧妙的变量替换，我们成功找到了原方程的一个实数解，验证了某些特殊五次方程的可解性。",
        "常见误区": u"需要注意的是，这种方法只适用于特定结构的五次方程，并不是所有五次方程都可以用这种方法求解。",
        "总结": parsed_data["conclusion"],
        "拓展阅读": u"1. Abel-Ruffini定理\n2. 伽罗瓦理论\n3. 特殊五次方程的其他解法",
        "相关问题": u"1. 如何判断一个五次方程是否可解？\n2. 变量替换法在方程求解中的应用",
        "评论区互动": u"你还有其他求解五次方程的方法吗？欢迎在评论区分享！"
    }
    
    return render_template(template_path, data)


def generate_douyin_content(parsed_data, templates_dir):
    """生成抖音脚本"""
    template_path = os.path.join(templates_dir, 'douyin', 'script_template.md')
    hashtag_path = os.path.join(templates_dir, 'douyin', 'hashtag_pool.txt')
    
    # 读取标签池
    with codecs.open(hashtag_path, 'r', 'utf-8') as f:
        hashtags = [line.strip() for line in f if line.strip() and not line.startswith('#')]
    
    data = {
        "视频标题": parsed_data["title"],
        "时长": u"3分钟",
        "镜头1画面": u"手写的一元五次方程 $x^5 + 10x^3 + 20x - 4 = 0$",
        "镜头1旁白": u"今天我们来挑战解这个一元五次方程，它看起来很难，但其实有特殊解法！",
        "镜头1音乐": u"轻松的数学教学背景音乐",
        "镜头1时长": u"5秒",
        "镜头1备注": u"",
        "镜头2画面": u"变量替换公式 $x = t - \frac{k}{t}$ 动画展示",
        "镜头2旁白": u"我们使用这个巧妙的变量替换，把五次方程简化",
        "镜头2音乐": u"同上",
        "镜头2时长": u"10秒",
        "镜头2备注": u"",
        "镜头3画面": u"代入替换后的方程化简过程",
        "镜头3旁白": u"代入后合并同类项，选择合适的k值消去中间项",
        "镜头3音乐": u"同上",
        "镜头3时长": u"15秒",
        "镜头3备注": u"",
        "镜头4画面": u"最终简化后的二次方程及求解过程",
        "镜头4旁白": u"奇迹出现了！五次方程变成了二次方程，轻松求解！",
        "镜头4音乐": u"同上",
        "镜头4时长": u"10秒",
        "镜头4备注": u"",
        "镜头5画面": u"最终解的表达式和近似值",
        "镜头5旁白": u"回代后得到原方程的实数解，约为0.1962",
        "镜头5音乐": u"同上",
        "镜头5时长": u"8秒",
        "镜头5备注": u"",
        "标签建议": u"\n" + u"\n".join([u"#" + tag for tag in hashtags[:10]]),
        "互动设计": u"评论区告诉我，你还想解决什么数学难题？"
    }
    
    return render_template(template_path, data)


def main():
    """主函数"""
    parser = argparse.ArgumentParser(description='Content transformer for multi-platform publishing')
    parser.add_argument('--input-file', required=True, help='Input Markdown file path')
    parser.add_argument('--output-dir', required=True, help='Output directory')
    
    args = parser.parse_args()
    
    # 确保输出目录存在
    try:
        os.makedirs(args.output_dir)
    except OSError:
        if not os.path.isdir(args.output_dir):
            raise
    
    # 读取技能目录
    skill_dir = os.path.dirname(os.path.abspath(__file__))
    templates_dir = os.path.join(skill_dir, 'templates')
    
    # 处理内容
    content = read_markdown_file(args.input_file)
    parsed_data = parse_markdown_content(content)
    
    # 生成各平台内容
    xiaohongshu_content = generate_xiaohongshu_content(parsed_data, templates_dir)
    zhihu_content = generate_zhihu_content(parsed_data, templates_dir)
    douyin_content = generate_douyin_content(parsed_data, templates_dir)
    
    # 写入输出文件
    with codecs.open(os.path.join(args.output_dir, '小红书_待发布文案.md'), 'w', 'utf-8') as f:
        f.write(xiaohongshu_content)
    
    with codecs.open(os.path.join(args.output_dir, '知乎_待发布文章.md'), 'w', 'utf-8') as f:
        f.write(zhihu_content)
    
    with codecs.open(os.path.join(args.output_dir, '抖音_视频脚本.md'), 'w', 'utf-8') as f:
        f.write(douyin_content)
    
    print("Content generated successfully! Output directory: " + args.output_dir)


if __name__ == "__main__":
    main()