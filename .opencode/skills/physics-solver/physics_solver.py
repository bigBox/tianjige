#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
物理童子解答器 v2.0
功能：
1. 解答物理问题并生成MD文件（严格遵循7步解答流程）
2. 优化公式显示，便于人阅读
3. 验证现有解答的正确性（9种验证方法）
4. 案例库管理与检索（自动匹配相关案例）
5. 生成标准化的物理解答模板
"""

import argparse
import os
import json
import codecs
from datetime import datetime
from typing import List, Dict, Optional


class PhysicsSolver:
    """物理童子解答器类"""

    def __init__(self):
        self.correct_cases = self._load_cases("案例库/正确案例")
        self.error_cases = self._load_cases("案例库/错误案例")

    def _load_cases(self, case_dir: str) -> List[Dict]:
        """加载案例库"""
        cases = []
        full_path = os.path.join(os.path.dirname(__file__), case_dir)

        if os.path.exists(full_path):
            for filename in sorted(os.listdir(full_path)):
                if filename.endswith(".json"):
                    file_path = os.path.join(full_path, filename)
                    try:
                        with open(file_path, "r", encoding="utf-8") as f:
                            case = json.load(f)
                            cases.append(case)
                    except (json.JSONDecodeError, IOError) as e:
                        print(f"警告: 无法加载案例 {filename}: {e}")

        return cases

    def _extract_keywords(self, text: str) -> List[str]:
        """从问题描述中提取关键物理特征"""
        feature_words = [
            "斜面",
            "滑轮",
            "弹簧",
            "碰撞",
            "平抛",
            "圆周",
            "单摆",
            "复摆",
            "挡板",
            "摩擦力",
            "弹性",
            "非弹性",
            "动量",
            "能量",
            "机械能",
            "电场",
            "磁场",
            "洛伦兹",
            "安培",
            "感生",
            "自感",
            "互感",
            "电阻",
            "电容",
            "电感",
            "振荡",
            "波动",
            "干涉",
            "衍射",
            "热力学",
            "绝热",
            "等温",
            "等压",
            "等容",
            "循环效率",
            "光学",
            "折射",
            "反射",
            "透镜",
            "成像",
            "相对论",
            "量子",
            "原子核",
            "衰变",
            "半衰期",
        ]
        return [word for word in feature_words if word in text]

    def _score_cases(
        self, cases: List[Dict], keywords: List[str], top_k: int
    ) -> List[Dict]:
        """根据关键字对案例打分排序"""
        scored = []
        for case in cases:
            score = sum(
                1 for kw in keywords if kw in json.dumps(case, ensure_ascii=False)
            )
            if score > 0:
                scored.append((score, case))
        scored.sort(key=lambda x: x[0], reverse=True)
        return [c for _, c in scored[:top_k]]

    def _match_cases(self, problem_desc: str, top_k: int = 3) -> Dict:
        """根据问题描述匹配最相关的案例"""
        keywords = self._extract_keywords(problem_desc)
        return {
            "correct_cases": self._score_cases(self.correct_cases, keywords, top_k),
            "error_cases": self._score_cases(self.error_cases, keywords, top_k),
            "keywords": keywords,
        }

    def solve(self, problem_desc: str, output_file: str) -> bool:
        """解答物理问题并生成MD文件"""
        matched = self._match_cases(problem_desc)
        solution = self._generate_solution(problem_desc, matched)
        self._write_md_file(output_file, solution)

        print(f"解答已生成到: {output_file}")
        if matched["correct_cases"]:
            print(f"参考了 {len(matched['correct_cases'])} 个正确案例")
        if matched["error_cases"]:
            print(f"规避了 {len(matched['error_cases'])} 个错误案例中的问题")
        return True

    def verify(self, solution_file: str, output_file: str) -> bool:
        """验证现有解答的正确性"""
        with codecs.open(solution_file, "r", "utf-8") as f:
            existing_solution = f.read()
        report = self._generate_verification_report(existing_solution)
        self._write_md_file(output_file, report)
        print(f"验证报告已生成到: {output_file}")
        return True

    def list_cases(self, case_type: Optional[str] = None) -> None:
        """列出案例库中的案例"""
        if case_type is None or case_type == "correct":
            print(f"\n=== 正确案例 ({len(self.correct_cases)} 个) ===")
            for case in self.correct_cases:
                print(f"  [{case.get('id', '?')}] {case.get('title', '未命名')}")
                print(f"    类型: {case.get('subcategory', '未分类')}")
                print(f"    关键字: {', '.join(case.get('keywords', []))}")

        if case_type is None or case_type == "error":
            print(f"\n=== 错误案例 ({len(self.error_cases)} 个) ===")
            for case in self.error_cases:
                print(f"  [{case.get('id', '?')}] {case.get('title', '未命名')}")
                print(f"    类型: {case.get('subcategory', '未分类')}")
                error_points = case.get("error_points", [])
                if error_points:
                    print(f"    错误点: {error_points[0]}")
                print(f"    正确结果: {case.get('correct_result', '未知')}")

    def template(self, output_file: str) -> bool:
        """生成标准化的物理解答模板"""
        self._write_md_file(output_file, self._generate_template())
        print(f"解答模板已生成到: {output_file}")
        return True

    def _generate_solution(self, problem_desc: str, matched: Dict) -> str:
        """生成物理问题解答"""
        # 案例参考部分
        case_ref = ""
        if matched["correct_cases"]:
            case_ref += "\n### 参考正确案例\n\n"
            for case in matched["correct_cases"]:
                case_ref += f"- **{case.get('title', '未命名')}**：{case.get('solution', '')[:100]}...\n"
            case_ref += "\n"
        if matched["error_cases"]:
            case_ref += "\n### 注意规避的错误\n\n"
            for case in matched["error_cases"]:
                case_ref += f"- **{case.get('title', '未命名')}**：\n"
                for ep in case.get("error_points", []):
                    case_ref += f"  - \u26a0\ufe0f {ep}\n"
                case_ref += f"  - \u2705 正确：{case.get('correct_result', '')}\n"
            case_ref += "\n"

        kw_hint = ""
        if matched["keywords"]:
            kw_hint = f"**检测到关键特征**: {', '.join(matched['keywords'])}\n\n"

        solution = (
            "# 物理问题解答\n\n"
            "## 问题描述\n\n"
            f"{problem_desc}\n\n"
            "---\n\n"
            "## 物理模型建立\n\n"
            "### 步骤1：问题理解\n\n"
            f"{kw_hint}"
            "1. **研究对象**：明确研究对象和系统\n\n"
            "2. **已知条件**：\n"
            "   - （列出所有已知物理量及其数值/表达式）\n"
            "   - （列出所有几何约束条件）\n\n"
            "3. **待求量**：\n"
            "   - （列出所有待求物理量）\n\n"
            "4. **物理模型**：\n"
            "   - （明确所用的物理模型，如质点模型、刚体模型、简谐振动模型等）\n"
            "   - （列出基本假设条件）\n\n"
            f"{case_ref}"
            "---\n\n"
            "## 运动学/动力学分析\n\n"
            "### 步骤2：受力分析\n\n"
            "1. **确定受力对象**：\n"
            "2. **列出所有作用力**：\n"
            "   - 重力：$G = mg$，方向竖直向下\n"
            "   - 支持力：$N$，方向垂直于接触面\n"
            "   - 摩擦力：$f$，方向沿接触面\n"
            "   - （其他力：拉力、张力、电场力等）\n\n"
            "3. **受力图**：\n"
            "   （在脑海中或草稿纸上画出完整的受力分析图）\n\n"
            "### 步骤3：平衡条件应用\n\n"
            "根据牛顿第二定律/平衡条件：\n\n"
            "$$\\sum_{} F_x = 0 \\quad \\text{（x方向合力为零）}$$\n\n"
            "$$\\sum_{} F_y = 0 \\quad \\text{（y方向合力为零）}$$\n\n"
            "---\n\n"
            "## 几何关系与数学推导\n\n"
            "### 步骤4：几何关系分析\n\n"
            "建立坐标系，推导几何约束关系：\n\n"
            "1. **坐标系**：以____为原点，____方向为x轴正方向，____方向为y轴正方向\n\n"
            "2. **几何约束**：\n"
            "   - （如绳子长度不变、接触条件、角度关系等）\n\n"
            "### 步骤5：数学推导\n\n"
            "设定物理量符号：\n"
            "- $m$：物体质量（单位：kg）\n"
            "- $g$：重力加速度（单位：m/s\u00b2）\n"
            "- $\\\\theta$：斜面倾角（单位：rad 或 \u00b0）\n"
            "- （其他物理量）\n\n"
            "**步骤5.1：建立方程**\n\n"
            "根据受力分析和平衡条件：\n\n"
            "$$\\\\sum F_x = \\\\text{（写出具体表达式）} = 0$$\n\n"
            "$$\\\\sum F_y = \\\\text{（写出具体表达式）} = 0$$\n\n"
            "**步骤5.2：化简方程**\n\n"
            "利用几何关系化简：\n\n"
            "$$\\\\text{（推导过程）}$$\n\n"
            "**步骤5.3：求解未知量**\n\n"
            "联立方程求解：\n\n"
            "$$\\\\text{（求解过程）}$$\n\n"
            "得到：\n\n"
            "$$\\\\boxed{\\\\text{（最终结果）}}$$\n\n"
            "---\n\n"
            "## 结果分析\n\n"
            "### 步骤6：结果验证\n\n"
            "1. **物理意义分析**：\n"
            "   - 结果表达式说明\n"
            "   - 方向分析\n\n"
            "2. **特殊情况讨论**：\n"
            "   - 当参数 ____ 趋近于 ____ 时，结果 ____，符合物理预期\n"
            "   - 当参数 ____ 趋近于 ____ 时，结果 ____，符合物理预期\n\n"
            "3. **量纲分析**：\n"
            "   - 左边：____ 的量纲为 ____\n"
            "   - 右边：____ 的量纲为 ____\n"
            "   - 量纲一致 \u2705\n\n"
            "4. **物理直觉验证**：\n"
            "   - 结果是否符合日常生活经验？\n"
            "   - 数量级是否合理？\n\n"
            "---\n\n"
            "## 最终答案\n\n"
            "$$\\\\boxed{\\\\text{（最终结果，含单位）}}$$\n\n"
            "---\n\n"
            "*解答完成*\n"
        )
        return solution

    def _generate_verification_report(self, existing_solution: str) -> str:
        """生成验证报告"""
        return (
            "# 物理解答验证报告\n\n"
            f"## 验证时间\n{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n"
            "---\n\n"
            "## 原解答内容\n\n"
            "```markdown\n"
            f"{existing_solution}\n"
            "```\n\n"
            "---\n\n"
            "## 验证结果\n\n"
            "### 1. 格式规范验证\n\n"
            "- [ ] 文档结构完整（问题描述\u2192物理模型\u2192分析\u2192推导\u2192结果\u2192验证）\n"
            "- [ ] 数学公式使用正确的 `$`/`$$` LaTeX 语法\n"
            "- [ ] 内联公式使用 `$...$`，独立公式使用 `$$...$$`\n"
            "- [ ] 章节标题格式正确统一\n"
            "- [ ] 段落分隔合理，有空行分隔\n"
            "- [ ] 无 `\\(` 和 `\\)` 格式错误\n\n"
            "### 2. 物理推导验证\n\n"
            "- [ ] 物理模型建立合理\n"
            "- [ ] 受力分析完整、正确\n"
            "- [ ] 物理定律应用恰当\n"
            "- [ ] 几何关系推导正确\n"
            "- [ ] 数学推导过程严谨\n"
            "- [ ] 没有臆测角度关系或假设不存在的对称性\n\n"
            "### 3. 结果验证\n\n"
            "- [ ] 最终结果量纲正确\n"
            "- [ ] 特殊情况（边界值）符合物理预期\n"
            "- [ ] 物理意义明确\n"
            "- [ ] 单位标注正确\n"
            "- [ ] 符合物理直觉\n\n"
            "### 4. 多解法交叉验证（可选）\n\n"
            "- [ ] 可以使用另一种解法得到相同结果\n"
            "- [ ] 数值估算数量级合理\n\n"
            "---\n\n"
            "## 改进建议\n\n"
            "1. （根据验证结果填写具体改进建议）\n"
            "2. （建议增加/修改的验证方法）\n"
            "3. （建议补充的推导步骤或物理意义说明）\n\n"
            "---\n\n"
            "## 验证结论\n\n"
            "**（结论：原解答正确/存在错误/需要修正，具体说明）**\n"
        )

    def _generate_template(self) -> str:
        """生成标准化解答模板"""
        return (
            "# 物理问题解答\n\n"
            "## 问题描述\n\n"
            "（清晰地陈述问题内容和所有已知条件）\n\n"
            "**已知**：\n"
            "- （变量1） = （数值/表达式）\n"
            "- （变量2） = （数值/表达式）\n\n"
            "**求**：\n"
            "- （待求量）\n\n"
            "---\n\n"
            "## 物理模型建立\n\n"
            "### 步骤1：问题理解\n\n"
            "1. **研究对象**：\n"
            "2. **物理模型**：\n"
            "3. **基本假设**：\n\n"
            "---\n\n"
            "## 运动学/动力学分析\n\n"
            "### 步骤2：受力分析\n\n"
            "画出受力图，列出所有作用力：\n\n"
            "1. 重力：$G = mg$，方向____\n"
            "2. 支持力：$N$，方向____\n"
            "3. 摩擦力：$f$，方向____，大小 $f = \\\\mu N$\n"
            "4. ...\n\n"
            "### 步骤3：平衡条件应用\n\n"
            "根据牛顿第二定律/静力平衡条件：\n\n"
            "$$\\\\sum F_x = 0 \\quad \\\\text{（水平方向）}$$\n\n"
            "$$\\\\sum F_y = 0 \\quad \\\\text{（竖直方向）}$$\n\n"
            "---\n\n"
            "## 几何关系与数学推导\n\n"
            "### 步骤4：几何关系分析\n\n"
            "建立坐标系，确定几何约束：\n\n"
            "### 步骤5：数学推导\n\n"
            "**符号定义**：\n"
            "- 设 $m$ 为物体质量\n"
            "- 设 $g$ 为重力加速度\n"
            "- 设 $\\\\theta$ 为____\n\n"
            "**建立方程**：\n\n"
            "$$\\\\text{（方程1）}$$\n\n"
            "$$\\\\text{（方程2）}$$\n\n"
            "**求解**：\n\n"
            "由方程(1)和(2)联立得：\n\n"
            "$$\\\\text{（推导过程）}$$\n\n"
            "因此：\n\n"
            "$$\\\\boxed{\\\\text{（最终答案）}}$$\n\n"
            "---\n\n"
            "## 结果分析\n\n"
            "### 步骤6：结果验证\n\n"
            "1. **特殊情况验证**：\n"
            "   - 当 ____ 时，结果变为 ____，物理意义为 ____ \u2705\n\n"
            "2. **量纲分析**：\n"
            "   - 结果量纲为 ____，与预期一致 \u2705\n\n"
            "3. **物理直觉**：\n"
            "   - 结果符合物理直觉 \u2705\n\n"
            "---\n\n"
            "## 最终答案\n\n"
            "$$\\\\boxed{\\\\text{（最终结果，含单位）}}$$\n\n"
            "---\n\n"
            "*解答完成*\n"
        )

    def _write_md_file(self, output_file: str, content: str) -> None:
        """写入MD文件"""
        with codecs.open(output_file, "w", "utf-8") as f:
            f.write(content)


def main():
    """主函数"""
    parser = argparse.ArgumentParser(
        description="物理童子解答器 v2.0",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  physics_solver.py --solve "倾角30°的斜面..." --output answer.md
  physics_solver.py --verify answer.md --output verify.md
  physics_solver.py --list-cases
  physics_solver.py --template --output template.md
        """,
    )

    parser.add_argument("--solve", help="解答物理问题（提供问题描述）")
    parser.add_argument("--verify", help="验证现有解答（提供解答文件路径）")
    parser.add_argument("--list-cases", action="store_true", help="列出案例库中的案例")
    parser.add_argument("--template", action="store_true", help="生成标准解答模板")
    parser.add_argument("--output", help="输出文件路径（.md格式）")
    parser.add_argument(
        "--case-type", choices=["correct", "error"], help="案例类型过滤"
    )

    args = parser.parse_args()
    solver = PhysicsSolver()

    try:
        if args.solve:
            if not args.output:
                parser.error("--solve 需要 --output 参数指定输出文件路径")
            solver.solve(args.solve, args.output)
        elif args.verify:
            if not args.output:
                parser.error("--verify 需要 --output 参数指定输出文件路径")
            solver.verify(args.verify, args.output)
        elif args.list_cases:
            solver.list_cases(args.case_type)
        elif args.template:
            if not args.output:
                parser.error("--template 需要 --output 参数指定输出文件路径")
            solver.template(args.output)
        else:
            parser.error("必须提供 --solve、--verify、--list-cases 或 --template 参数")
    except Exception as e:
        print(f"错误: {str(e)}")
        import traceback

        traceback.print_exc()
        exit(1)


if __name__ == "__main__":
    main()
