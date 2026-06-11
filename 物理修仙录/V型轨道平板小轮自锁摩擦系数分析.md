# V型轨道平板-小轮系统自锁摩擦系数分析

## 题目

如图，平板 $DE$ 和小轮 $B$ 置于 $V$ 型轨道中。左侧为竖直墙面，右侧为与竖直方向夹角 $\theta$ 的斜面。若要保证无论力 $W$ 多大平板总不下滑，则 $A$、$B$、$C$ 三处的最小摩擦系数 $\mu$ 为多少？

## 解答

### 一、受力分析

**平板 $DE$（竖直）受力：**
- $W$：竖直向下
- $A$ 处：墙面法向支持力 $N_A$（水平向右），静摩擦力 $f_A$（竖直向上，阻止下滑）
- $B$ 处：小轮法向支持力 $N_B$（水平向左），静摩擦力 $f_B$（竖直向上）

**小轮 $B$ 受力（不计自重）：**
- $B$ 处：平板法向力 $N_B$（水平向右），静摩擦力 $f_B$（竖直向下，牛顿第三定律）
- $C$ 处：斜面法向支持力 $N_C$（垂直于斜面，指向左上方），静摩擦力 $f_C$（沿斜面向上，阻止小轮下滑）

### 二、平衡方程

**平板平衡：**

$$\begin{cases}
x: & N_A - N_B = 0 \quad\Rightarrow\quad N_A = N_B \\[8pt]
y: & f_A + f_B = W
\end{cases}$$

**小轮平衡：**

设斜面与竖直方向夹角为 $\theta$，则斜面法向与水平方向夹角为 $\theta$（向上偏左）。

$$\begin{cases}
x: & N_B + N_C\sin\theta = f_C\cos\theta \\[8pt]
y: & f_B + f_C\sin\theta = N_C\cos\theta
\end{cases}$$

### 三、临界条件分析

"无论 $W$ 多大总不下滑"意味着系统自锁。由于方程线性，需找出所有可能的临界模式，确定最小 $\mu$。

三处摩擦力约束：$f_A \leq \mu N_A$，$f_B \leq \mu N_B$，$f_C \leq \mu N_C$

**模式1：$A$、$B$ 处达最大摩擦，检验 $C$ 处**

设 $f_A = \mu N_B$，$f_B = \mu N_B$，则 $W = 2\mu N_B$。

由小轮平衡解出：
$$N_C = \frac{W(\mu\cos\theta - \sin\theta)}{2\mu}, \quad f_C = \frac{W(\cos\theta + \mu\sin\theta)}{2\mu}$$

要求 $f_C \leq \mu N_C$：
$$\cos\theta + \mu\sin\theta \leq \mu^2\cos\theta - \mu\sin\theta$$

$$\mu^2 - 2\mu\tan\theta - 1 \geq 0$$

**模式2：$A$、$C$ 处达最大摩擦，检验 $B$ 处**

设 $f_A = \mu N_B$，$f_C = \mu N_C$，解得约束同为：
$$\mu^2 - 2\mu\tan\theta - 1 \geq 0$$

**模式3：$B$、$C$ 处达最大摩擦，检验 $A$ 处**

设 $f_B = \mu N_B$，$f_C = \mu N_C$，由小轮两式消去 $N_C$：
$$\mu^2\cos\theta - 2\mu\sin\theta - \cos\theta = 0$$

恰好给出等号成立时的临界值。

### 四、求解最小摩擦系数

解方程 $\mu^2 - 2\mu\tan\theta - 1 = 0$：

$$\mu = \tan\theta + \sec\theta = \frac{\sin\theta + 1}{\cos\theta}$$

利用半角公式化简：

$$\mu = \frac{1 + \sin\theta}{\cos\theta} = \frac{(\cos\frac{\theta}{2} + \sin\frac{\theta}{2})^2}{\cos^2\frac{\theta}{2} - \sin^2\frac{\theta}{2}} = \frac{\cos\frac{\theta}{2} + \sin\frac{\theta}{2}}{\cos\frac{\theta}{2} - \sin\frac{\theta}{2}}$$

$$= \frac{1 + \tan\frac{\theta}{2}}{1 - \tan\frac{\theta}{2}} = \tan\left(45° + \frac{\theta}{2}\right)$$

### 五、结论

$$\boxed{\mu_{\min} = \tan\left(45° + \frac{\theta}{2}\right) = \frac{1 + \sin\theta}{\cos\theta} = \sec\theta + \tan\theta}$$

### 六、验证

| $\theta$ | $\mu_{\min}$ | 说明 |
|---------|-------------|------|
| $0°$ | $1$ | 两侧皆竖直，需 $\mu = 1$ |
| $30°$ | $\sqrt{3} \approx 1.732$ | 典型值 |
| $60°$ | $2 + \sqrt{3} \approx 3.732$ | 斜面较缓 |
| $90°$ | $\infty$ | 右侧水平，无法自锁 |

**Mathematica 验证**（$\theta = 30°$）：
- 三种临界模式均给出 $\mu = \sqrt{3}$，与公式一致。
- 当 $\mu < \sqrt{3}$ 时，至少有一处摩擦力超限，系统无法自锁。

---

**保存日期**: 2026-04-30  
**标签**: 静力学, 摩擦, 自锁, V型轨道
