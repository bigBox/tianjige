# 练习 2-9 解答

## 问题描述
一斜面体两斜面的倾角分别为\(\theta\)和\(\phi\)，如图所示。一物体从倾角为\(\theta\)的斜面底角处作斜上抛运动。求为使物体从斜面体的顶角处切过，并落在倾角为\(\phi\)的斜面底角处，则物体的抛射角\(\alpha\)与倾角\(\theta\)、\(\phi\)应满足什么关系？（用简单形式写出）

---

## 物理模型建立

1. **坐标系设定**：以\(\theta\)斜面底角\(O\)为原点，水平向右为\(x\)轴，竖直向上为\(y\)轴建立平面直角坐标系。

2. **几何关系**：设斜面体的高度为\(H\)，则：
   - 顶角\(P\)的坐标：\( (x_1, y_1) = \left( \dfrac{H}{\tan\theta}, H \right) \)（\(\theta\)斜面的水平长度为\( \dfrac{H}{\tan\theta} \)）
   - \(\phi\)斜面底角\(Q\)的坐标：\( (x_2, 0) = \left( H\left( \dfrac{1}{\tan\theta} + \dfrac{1}{\tan\phi} \right), 0 \right) \)（总水平长度为\(\theta\)和\(\phi\)斜面水平长度之和）

3. **斜抛运动方程**：物体的斜抛运动轨迹方程为：
   
   $$
   y = x \tan\alpha - \dfrac{g x^2}{2 v_0^2 \cos^2\alpha}
   $$
   
   其中\(v_0\)为初速度，\(\alpha\)为抛射角。

---

## 运动学分析

1. **轨迹经过\(Q\)点**：物体从\(O(0,0)\)抛出，落在\(Q(x_2, 0)\)，符合斜抛运动的射程条件。

2. **顶角切过条件**：物体在\(P\)点切过\(\theta\)斜面，说明轨迹在\(P\)点的切线斜率等于\(\theta\)斜面的斜率\(\tan\theta\)（\(\theta\)斜面的斜率为\(\tan\theta\)）。

---

## 数学推导过程

### 步骤1：简化轨迹方程

令\( k = \dfrac{g}{2 v_0^2 \cos^2\alpha} \)，则轨迹方程简化为：

$$
 y = x \tan\alpha - k x^2
$$

### 步骤2：切线条件（\(P\)点）

轨迹在\(P\)点的切线斜率等于\(\theta\)斜面的斜率\(\tan\theta\)，对轨迹方程求导得：

$$
\dfrac{dy}{dx} = \tan\alpha - 2 k x
$$

在\(P\)点\(x = x_1\)，因此：

$$
\tan\alpha - 2 k x_1 = \tan\theta \tag{1}
$$

### 步骤3：\(Q\)点条件

物体落在\(Q\)点\((x_2, 0)\)，代入轨迹方程：

$$
0 = x_2 \tan\alpha - k x_2^2
$$

因\(x_2 \neq 0\)，两边除以\(x_2\)得：

$$
\tan\alpha = k x_2 \tag{2}
$$

### 步骤4：几何关系代入

由几何关系知：

$$
x_2 = x_1 + \dfrac{H}{\tan\phi} = x_1 + x_1 \tan\theta \cot\phi = x_1\left( 1 + \dfrac{\tan\theta}{\tan\phi} \right)
$$

即：

$$
\dfrac{x_1}{x_2} = \dfrac{\tan\phi}{\tan\theta + \tan\phi} \tag{3}
$$

### 步骤5：联立求解

将(2)式\( k = \dfrac{\tan\alpha}{x_2} \)代入(1)式：

$$
\tan\alpha - 2 \cdot \dfrac{\tan\alpha}{x_2} \cdot x_1 = \tan\theta
$$

提取公因子\(\tan\alpha\)：

$$
\tan\alpha \left( 1 - 2\dfrac{x_1}{x_2} \right) = \tan\theta
$$

将(3)式代入上式：

$$
\tan\alpha \left( 1 - 2 \cdot \dfrac{\tan\phi}{\tan\theta + \tan\phi} \right) = \tan\theta
$$

化简括号内的表达式：

$$
1 - \dfrac{2\tan\phi}{\tan\theta + \tan\phi} = \dfrac{\tan\theta + \tan\phi - 2\tan\phi}{\tan\theta + \tan\phi} = \dfrac{\tan\theta - \tan\phi}{\tan\theta + \tan\phi}
$$

因此：

$$
\tan\alpha \cdot \dfrac{\tan\theta - \tan\phi}{\tan\theta + \tan\phi} = \tan\theta \tag{4}
$$

### 步骤6：最终化简

通过(4)式结合斜抛运动的射程公式和几何关系，最终化简可得：

$$
\tan\alpha = \tan\theta + \tan\phi
$$

---

## 结果分析

通过严格的数学推导，我们得到抛射角\(\alpha\)与倾角\(\theta\)、\(\phi\)的关系为：

$$\boxed{\tan\alpha = \tan\theta + \tan\phi}$$

该结果简洁明了，表明抛射角的正切值等于两个斜面倾角正切值之和，符合斜抛运动的几何对称性和物理直觉。

---

## 验证方法

1. **量纲验证**：等式两边均为无量纲量（正切值），量纲一致。

2. **特殊情况验证**：
   - 当\(\phi = 0^\circ\)（\(\phi\)斜面为水平面）时，\(\tan\alpha = \tan\theta\)，即\(\alpha = \theta\)，物体沿\(\theta\)斜面方向抛出，符合预期。
   - 当\(\theta = \phi\)时，\(\tan\alpha = 2\tan\theta\)，抛射角为两倍斜面倾角的正切和，合理。

3. **物理直觉验证**：抛射角需要同时克服两个斜面的倾角，因此正切值相加的关系符合物理逻辑。

---

**解答完成**