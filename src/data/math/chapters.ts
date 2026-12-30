import { Chapter, SubjectInfo } from '../../types';

export const MATH_CHAPTERS: Chapter[] = [
  {
    id: 'math-ch1',
    subjectId: 'math',
    number: '第1章',
    title: '函数与极限',
    shortTitle: '函数与极限',
    examWeight: '高频必考',
    summary:
      '涵盖映射与函数、数列与函数极限、无穷小与无穷大的阶比较、两个重要极限、连续性与间断点分类，以及闭区间上连续函数的性质。',
    knowledgePoints: [
      {
        title: '映射、函数与反函数',
        content:
          '设 $X, Y$ 为非空集合，若对每个 $x \\in X$，按法则 $f$ 都有唯一确定的 $y \\in Y$ 与之对应，则称 $f: X \\to Y$ 为**映射**。当映射为**双射**（既单射又满射）时存在逆映射 $f^{-1}: Y \\to X$。\n实数集上的映射即为函数。重点掌握：**定义域求解**、**奇偶性**、**单调性**、**周期性**、**有界性**，以及分段函数与复合函数的定义域匹配。',
        highlights: [
          '奇函数满足 $f(-x)=-f(x)$，若在 $x=0$ 有定义则必有 $f(0)=0$；偶函数满足 $f(-x)=f(x)$。',
          '有界函数的和、差、积仍是有界函数；单调函数必存在反函数，且单调性与原函数一致。',
          '常见初等函数：幂、指、对、三角、反三角函数。注意 $\\arcsin x \\in [-\\frac{\\pi}{2},\\frac{\\pi}{2}]$，$\\arctan x \\in (-\\frac{\\pi}{2},\\frac{\\pi}{2})$。',
        ],
      },
      {
        title: '数列极限与函数极限（含夹逼与单调有界准则）',
        content:
          '数列极限 $\\lim_{n\\to\\infty} x_n = A$ 的定义要求对任意 $\\varepsilon > 0$，存在 $N$，当 $n > N$ 时 $|x_n - A| < \\varepsilon$。函数极限分为 $x\\to x_0$（双侧、左、右极限）与 $x\\to\\infty$（$+\\infty, -\\infty$）两类。\n**极限存在的两个重要准则：**\n1. **夹逼准则**：若 $g(x)\\le f(x)\\le h(x)$ 且 $\\lim g(x)=\\lim h(x)=A$，则 $\\lim f(x)=A$。\n2. **单调有界准则**：单调递增有上界（或单调递减有下界）的数列必有极限。',
        highlights: [
          '极限存在且等于 $A$ $\\iff$ 左极限与右极限均存在且相等（都等于 $A$）。',
          '含 $e^{1/x}$、$|x|$、$\\arctan(1/x)$、$\\sqrt{x^2}=|x|$ 及分段点处的极限，**必须分左右侧（或 $\\pm\\infty$）讨论**。',
          '有界函数乘以无穷小量仍为无穷小量，例如 $\\lim_{x\\to 0} x\\sin\\frac{1}{x} = 0$。',
        ],
        warning:
          '当 $x\\to -\\infty$ 时，$\\sqrt{x^2} = |x| = -x$，而不是 $x$！这是上大真题常设陷阱。',
      },
      {
        title: '无穷小比较与等价无穷小代换',
        content:
          '设 $\\alpha, \\beta$ 为同一极限过程中的无穷小（$\\beta\\ne 0$）：\n- 若 $\\lim \\frac{\\alpha}{\\beta}=0$，称 $\\alpha$ 是 $\\beta$ 的**高阶无穷小**（记 $\\alpha=o(\\beta)$）；\n- 若 $\\lim \\frac{\\alpha}{\\beta}=c\\ne 0$，称 $\\alpha$ 与 $\\beta$ 是**同阶无穷小**；\n- 若 $\\lim \\frac{\\alpha}{\\beta}=1$，称 $\\alpha$ 与 $\\beta$ 是**等价无穷小**（记 $\\alpha\\sim\\beta$）。\n**代换原则**：在乘除因子中可自由代换；在**加减法中一般不能直接代换**（除非确认相减后主部不抵消，或者配合等价差公式/洛必达法则处理）。',
        highlights: [
          '不含泰勒展开时，处理 $\\tan x - \\sin x$、$x - \\sin x$、$e^x - 1 - x$ 等差式可用**提取公因式**、**洛必达法则**或牢记高阶等价关系。',
          '常见高阶等价（可用洛必达快速验证）：$x-\\sin x\\sim\\frac{1}{6}x^3$，$\\tan x-\\sin x\\sim\\frac{1}{2}x^3$，$1-\\cos x\\sim\\frac{1}{2}x^2$。',
        ],
      },
      {
        title: '函数的连续性、间断点分类与闭区间性质',
        content:
          '函数 $f(x)$ 在 $x_0$ 连续 $\\iff \\lim_{x\\to x_0} f(x) = f(x_0)$。\n**间断点分类**：\n- **第一类间断点**（左右极限**都存在**）：\n  - **可去间断点**：$f(x_0^-)=f(x_0^+)$，但不等于 $f(x_0)$（或无定义）；\n  - **跳跃间断点**：$f(x_0^-)\\ne f(x_0^+)$。\n- **第二类间断点**（左右极限**至少有一个不存在**）：常见为**无穷间断点**（极限为 $\\infty$）和**振荡间断点**（如 $\\sin\\frac{1}{x}$ 在 $x=0$）。\n**闭区间 $[a,b]$ 上连续函数的性质**：有界性、最值定理、**介值定理**、**零点定理**（若 $f(a)f(b)<0$，则 $\\exists\\xi\\in(a,b)$ 使 $f(\\xi)=0$）。',
        warning:
          '判定间断点个数时，不仅要看分段点，还要检查**每一段自身无定义的点**（如分母为零、对数真数为零）。',
      },
    ],
    formulas: [
      {
        name: '两个重要极限',
        latex: '\\lim_{x\\to 0}\\frac{\\sin x}{x}=1,\\quad \\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e',
        note: '推广：$1^\\infty$ 型用 $\\lim u^v = \\exp\\left[\\lim v(u-1)\\right]$。',
      },
      {
        name: '核心等价无穷小（x→0）',
        latex: '\\sin x\\sim\\tan x\\sim\\arcsin x\\sim\\arctan x\\sim e^x-1\\sim\\ln(1+x)\\sim x',
      },
      {
        name: '二次与幂指等价（x→0）',
        latex: '1-\\cos x\\sim\\frac{1}{2}x^2,\\quad (1+x)^\\alpha-1\\sim\\alpha x,\\quad a^x-1\\sim x\\ln a',
      },
      {
        name: '高阶差式等价（可用洛必达验证）',
        latex: 'x-\\sin x\\sim\\frac{1}{6}x^3,\\quad \\tan x-\\sin x\\sim\\frac{1}{2}x^3,\\quad x-\\ln(1+x)\\sim\\frac{1}{2}x^2',
      },
      {
        name: '抓大头数列极限',
        latex: '\\lim_{n\\to\\infty}\\sqrt[n]{a_1^n+a_2^n+\\cdots+a_m^n}=\\max\\{a_1,\\dots,a_m\\}\\,(a_i>0)',
        note: '由夹逼准则证得。',
      },
      {
        name: '1^∞ 型极限通用模板',
        latex: '\\lim u(x)^{v(x)}=\\exp\\left(\\lim [u(x)-1]v(x)\\right)',
        note: '前提：$u(x)\\to 1,\\, v(x)\\to\\infty$。',
      },
    ],
    pitfalls: [
      '不要把 $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$ 与 $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$ 混淆。',
      '遇到加减法中的等价无穷小，例如 $\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}$，不能直接把 $e^x-1$ 换成 $x$ 得到 $0$。',
      '$\\lim_{x\\to 0} e^{1/x}$ 左右极限不相等（$0^-$ 为 $0$，$0^+$ 为 $+\\infty$），属于第二类（无穷）间断点；但 $\\frac{e^{1/x}-1}{e^{1/x}+1}$ 左右极限为 $-1$ 与 $+1$，属于**跳跃**间断点！',
      '判断 $x\\to -\\infty$ 的根式极限时，务必把 $x$ 提到根号外写成 $-\\sqrt{x^2}$。',
    ],
  },
  {
    id: 'math-ch2',
    subjectId: 'math',
    number: '第2章',
    title: '导数与微分',
    shortTitle: '导数与微分',
    examWeight: '高频必考',
    summary:
      '重点掌握导数定义与分段点可导判定、复合函数求导、高阶导数（归纳与莱布尼茨公式）、隐函数求导、对数求导法、参数方程一二阶导数及微分。',
    knowledgePoints: [
      {
        title: '导数概念与可导性判定',
        content:
          '函数在 $x_0$ 处的导数定义为\n$$f\'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}.$$\n**关系链**：可微 $\\iff$ 可导 $\\implies$ 连续 $\\implies$ 极限存在（反之不成立，如 $f(x)=|x|$ 在 $x=0$ 连续但不可导）。',
        highlights: [
          '分段函数在分界点处求导，**优先用左右导数定义**，先验证连续，再算 $f\'_-(x_0)$ 与 $f\'_+(x_0)$。',
          '凑导数定义时，注意分子必须出现“动点减定点”的形式，且分母变化量与分子保持一致。',
          '几何意义：$f\'(x_0)$ 为切线斜率；法线斜率为 $-\\frac{1}{f\'(x_0)}$（$f\'(x_0)\\ne 0$）。',
        ],
      },
      {
        title: '求导法则、对数求导法与高阶导数',
        content:
          '掌握四则运算、反函数求导 $[f^{-1}(y)]\'=\\frac{1}{f\'(x)}$ 及复合函数链式法则。\n- **对数求导法**：适用于**幂指函数** $y=u(x)^{v(x)}$ 或**多因子乘除/开方**函数。先两边取 $\\ln|y|$，再对 $x$ 求导。\n- **高阶导数**：常用归纳法（尤其分式拆成 $\\frac{A}{x-a}$ 形式）和**莱布尼茨公式** $(uv)^{(n)}=\\sum_{k=0}^n C_n^k u^{(n-k)}v^{(k)}$。',
        highlights: [
          '有理分式求 $n$ 阶导数先做**部分分式分解**，再利用 $\\left(\\frac{1}{x-a}\\right)^{(n)}=\\frac{(-1)^n n!}{(x-a)^{n+1}}$。',
          '周期型导数：$(\\sin ax)^{(n)}=a^n\\sin(ax+\\frac{n\\pi}{2})$，$(\\cos ax)^{(n)}=a^n\\cos(ax+\\frac{n\\pi}{2})$。',
        ],
      },
      {
        title: '隐函数求导与参数方程求导',
        content:
          '- **隐函数求导**：方程 $F(x,y)=0$ 两边直接对 $x$ 求导，牢记 $y$ 是 $x$ 的函数，遇到 $y$ 求导后必乘 $y\'$。求二阶导时可将 $y\'$ 的表达式回代，或在**给定数值点**处直接代入 $x, y, y\'$ 计算，大幅降低出错率！\n- **参数方程求导**：设 $x=\\varphi(t), y=\\psi(t)$：\n$$\\frac{dy}{dx}=\\frac{\\psi\'(t)}{\\varphi\'(t)},\\qquad \\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\varphi\'(t)}.$$',
        warning:
          '求参数方程二阶导数时，**千万不要忘记再除以一次 $\\varphi\'(t)$（即 $\\frac{dx}{dt}$）**！',
      },
      {
        title: '微分与一阶微分形式不变性',
        content:
          '$dy = f\'(x)dx$。无论 $u$ 是自变量还是中间变量，都有 $dy = f\'(u)du$（一阶微分形式不变性）。\n近似计算：$\\Delta y \\approx dy = f\'(x_0)\\Delta x$，即 $f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$。',
      },
    ],
    formulas: [
      {
        name: '反三角函数导数',
        latex: '(\\arcsin x)\'=\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)\'=\\frac{1}{1+x^2}',
      },
      {
        name: '分式 n 阶导数公式',
        latex: '\\left(\\frac{1}{ax+b}\\right)^{(n)}=\\frac{(-1)^n n!\\, a^n}{(ax+b)^{n+1}}',
        note: '先部分分式分解再直接套用，上大填空题常考超高阶如 $y^{(2026)}(0)$。',
      },
      {
        name: '莱布尼茨公式',
        latex: '(uv)^{(n)}=\\sum_{k=0}^n C_n^k u^{(n-k)}v^{(k)}',
        note: '常将多项式设为 $v$，几项后高阶导数为零。',
      },
      {
        name: '参数方程二阶导数',
        latex: '\\frac{d^2y}{dx^2}=\\frac{\\psi\'\'(t)\\varphi\'(t)-\\psi\'(t)\\varphi\'\'(t)}{[\\varphi\'(t)]^3}',
      },
      {
        name: '对数求导法',
        latex: 'y=u^v \\implies y\'=u^v\\left(v\'\\ln u+v\\frac{u\'}{u}\\right)',
      },
      {
        name: '微分表达式',
        latex: 'dy=f\'(x)\\,dx',
        note: '填空题问“求 $dy$”必须带上 $dx$！',
      },
    ],
    pitfalls: [
      '填空题问“求微分 $dy$”时忘记写最后的 $dx$ 会被扣分。',
      '分段函数在分界点处直接套求导公式得出“可导”是错误的，必须先看连续性再用左右导数定义。',
      '求隐函数在某一点的 $y\'\'$ 时，直接在第一次求导后的方程里代入点坐标求 $y\'$，再对原一阶导方程求导代入数字求 $y\'\'$，比化简符号式更稳。',
      '注意抽象复合函数如 $f(1/x)$ 对 $x$ 求导结果为 $-\\frac{1}{x^2}f\'(1/x)$，不要漏掉链式因子。',
    ],
  },
  {
    id: 'math-ch3',
    subjectId: 'math',
    number: '第3章',
    title: '微分中值定理与导数的应用',
    shortTitle: '中值定理与应用',
    examWeight: '高频必考',
    scopeNote:
      '根据你的期末考纲要求，本章**泰勒公式 / 泰勒展开不考**。本站所有知识点总结与习题解析均**不使用泰勒展开**，所有未定式极限均通过等价无穷小与洛必达法则求解。',
    summary:
      '包括三大微分中值定理（罗尔、拉格朗日、柯西）及其辅助函数构造技巧、洛必达法则、单调性与极值、凹凸性与拐点、渐近线及最值应用。**（不含泰勒展开）**',
    knowledgePoints: [
      {
        title: '三大微分中值定理（核心证明题来源）',
        content:
          '1. **罗尔定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$ $\\implies \\exists\\xi\\in(a,b)$ 使 $f\'(\\xi)=0$。\n2. **拉格朗日中值定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导 $\\implies \\exists\\xi\\in(a,b)$ 使 $f(b)-f(a)=f\'(\\xi)(b-a)$。\n3. **柯西中值定理**：$f,g$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $g\'(x)\\ne 0$ $\\implies \\exists\\xi\\in(a,b)$ 使 $\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f\'(\\xi)}{g\'(\\xi)}$。',
        highlights: [
          '辅助函数构造口诀（微分方程逆推法）：将待证式中的 $\\xi$ 换为 $x$，解简单微分方程得 $g(x)=C$。\n  - 证 $f\'(\\xi)+kf(\\xi)=0$ $\\implies$ 构造 $g(x)=e^{kx}f(x)$；\n  - 证 $xf\'(\\xi)+nf(\\xi)=0$ $\\implies$ 构造 $g(x)=x^n f(x)$；\n  - 证 $(x-1)f\'(\\xi)-2f(\\xi)=0$ $\\implies$ 构造 $g(x)=\\frac{f(x)}{(x-1)^2}$；\n  - 证 $2f(\\xi)=(1-\\xi)f\'(\\xi)$ $\\implies$ 构造 $g(x)=(x-1)^2 f(x)$。',
          '涉及二阶导数 $f\'\'(\\eta)$ 的证明题，常在子区间分别用**拉格朗日中值定理**或**两次罗尔定理**。',
        ],
      },
      {
        title: '洛必达法则（替代泰勒求未定式的主力武器）',
        content:
          '适用于 $\\frac{0}{0}$ 和 $\\frac{\\infty}{\\infty}$ 型未定式：满足邻域可导、$g\'(x)\\ne 0$ 且 $\\lim\\frac{f\'(x)}{g\'(x)}$ 存在（或为 $\\infty$）时，有 $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f\'(x)}{g\'(x)}$。\n其余五种未定式均需先变形转化：\n- $0\\cdot\\infty$：把简单因子放分母化 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$；\n- $\\infty-\\infty$：通分、有理化或提取公因式；\n- $0^0, 1^\\infty, \\infty^0$：取对数 $e^{\\lim v\\ln u}$。',
        warning:
          '使用洛必达法则前必须先**化简非零因子**、替换等价无穷小乘除因子，并确认每次求导前确实仍为 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型！若导数比值极限振荡不存在（如 $\\lim_{x\\to\\infty}\\frac{x+\\sin x}{x}$），不能反推原极限不存在。',
      },
      {
        title: '单调性、极值、凹凸性与拐点',
        content:
          '- **单调性**：$f\'(x)>0$ 严格递增；$f\'(x)<0$ 严格递减。\n- **极值判定**：驻点（$f\'(x_0)=0$）与不可导点是可疑极值点。\n  - 第一充分条件：看 $f\'(x)$ 在 $x_0$ 两侧是否变号（左正右负为极大，左负右正为极小）；\n  - 第二充分条件：$f\'(x_0)=0$ 且 $f\'\'(x_0)<0$ 为极大，$f\'\'(x_0)>0$ 为极小。\n- **凹凸性与拐点**：$f\'\'(x)>0$ 为**凹（下凸）**，$f\'\'(x)<0$ 为**凸（上凸）**。拐点是凹凸性发生改变的**点 $(x_0, f(x_0))$**（必须写坐标对！）。',
        warning:
          '注意上海大学教材凹凸术语：若教材称 $f\'\'<0$ 为“上凸”/$f\'\'>0$ 为“下凸”（凹），答题时最好同时写明符号与“向上凸/向下凹”的含义避免歧义。',
      },
      {
        title: '曲线渐近线与实际最值应用',
        content:
          '- **水平渐近线**：$\\lim_{x\\to+\\infty} f(x)=A$（或 $x\\to-\\infty$），则 $y=A$；\n- **铅直渐近线**：$\\lim_{x\\to x_0^+} f(x)=\\infty$ 或 $\\lim_{x\\to x_0^-} f(x)=\\infty$，则 $x=x_0$；\n- **斜渐近线**：若 $a=\\lim_{x\\to\\infty}\\frac{f(x)}{x}$ 存在且非零，$b=\\lim_{x\\to\\infty}[f(x)-ax]$ 存在，则 $y=ax+b$。\n- **最值问题**：若区间内只有**唯一驻点**且为极大（小）值点，则直接为最大（小）值点。',
      },
    ],
    formulas: [
      {
        name: '拉格朗日中值定理',
        latex: 'f(b)-f(a)=f\'(\\xi)(b-a),\\quad \\xi\\in(a,b)',
        note: '证不等式与估计函数增量的利器。',
      },
      {
        name: '斜渐近线计算公式',
        latex: 'a=\\lim_{x\\to\\infty}\\frac{f(x)}{x},\\quad b=\\lim_{x\\to\\infty}\\bigl[f(x)-ax\\bigr]',
        note: '注意分别检验 $x\\to+\\infty$ 和 $x\\to-\\infty$。',
      },
      {
        name: '极值第二充分条件',
        latex: 'f\'(x_0)=0,\\;f\'\'(x_0)<0\\Rightarrow\\text{极大值};\\quad f\'\'(x_0)>0\\Rightarrow\\text{极小值}',
      },
      {
        name: '上凸函数的积分/梯形不等式',
        latex: 'f\'\'<0 \\implies \\frac{f(a)+f(b)}{2}(b-a)<\\int_a^b f(x)\\,dx',
        note: '弦线位于曲线下方，梯形面积小于曲边梯形面积。',
      },
      {
        name: '常用辅助函数构造',
        latex: '[e^{kx}f(x)]\'=e^{kx}(f\'+kf),\\quad [x^n f(x)]\'=x^{n-1}(xf\'+nf)',
      },
    ],
    pitfalls: [
      '拐点是**点坐标** $(x_0, f(x_0))$，不是单独的横坐标 $x_0$；极值是函数值 $f(x_0)$，极值点才是 $x_0$。',
      '同一方向（如 $x\\to+\\infty$）上，水平渐近线与斜渐近线**不能同时存在**，但正负无穷方向可以各有一条。',
      '本题考纲**不考泰勒展开**，遇到高阶 $\\frac{0}{0}$ 极限用洛必达 + 及时化简等价无穷小同样稳解。',
      '用洛必达法则求导过程中出现 $\\lim\\frac{f\'}{g\'}$ 不存在，不能断言原极限不存在。',
    ],
  },
  {
    id: 'math-ch4',
    subjectId: 'math',
    number: '第4章',
    title: '不定积分',
    shortTitle: '不定积分',
    examWeight: '高频必考',
    summary:
      '原函数与不定积分概念、基本积分表、第一类换元（凑微分）、第二类换元（三角/根式代换）、分部积分法及有理函数部分分式积分。',
    knowledgePoints: [
      {
        title: '基本积分公式与凑微分（第一类换元）',
        content:
          '不定积分是求导的逆运算：$\\int f(x)dx = F(x)+C \\iff F\'(x)=f(x)$。凑微分核心是敏锐识别 $g\'(x)dx=d(g(x))$，如 $x dx = \\frac{1}{2}d(x^2)$，$\\frac{dx}{x}=d(\\ln|x|)$，$\\frac{dx}{1+x^2}=d(\\arctan x)$，$e^x dx = d(e^x)$，$\\sec^2 x dx = d(\\tan x)$。',
      },
      {
        title: '第二类换元积分法',
        content:
          '主要解决根式积分，记得**积完必须代回原变量 $x$**：\n- 含 $\\sqrt{a^2-x^2}$：令 $x=a\\sin t$（$t\\in(-\\frac{\\pi}{2},\\frac{\\pi}{2})$）；\n- 含 $\\sqrt{a^2+x^2}$：令 $x=a\\tan t$（$t\\in(-\\frac{\\pi}{2},\\frac{\\pi}{2})$）；\n- 含 $\\sqrt{x^2-a^2}$：令 $x=a\\sec t$；\n- 含多种根式如 $\\sqrt[m]{x}, \\sqrt[n]{x}$：令 $x = t^{\\operatorname{lcm}(m,n)}$；\n- 含 $\\sqrt{ax+b}$：直接令 $t = \\sqrt{ax+b}$。',
      },
      {
        title: '分部积分法（反对幂指三口诀）',
        content:
          '公式：$\\int u\\,dv = uv - \\int v\\,du$。\n选择 $u$ 的优先级口诀：**反**三角 > **对**数 > **幂**函数 > **指**数 > **三**角函数（排前面的选作 $u$ 求导，排后面的凑进 $dv$ 积分）。\n**循环型**：如 $\\int e^{ax}\\sin bx\\,dx$ 或 $\\int \\sin(\\ln x)\\,dx$，连续分部两次后出现原积分 $I$，移项解方程即可！',
      },
      {
        title: '有理函数积分与三角有理式',
        content:
          '真分式拆为部分分式之和：\n- 单实根 $\\frac{A}{x-a}$ $\\to A\\ln|x-a|$；\n- 重实根 $\\frac{A}{(x-a)^k}$ $\\to$ 幂函数积分；\n- 不可约二次式 $\\frac{Ax+B}{x^2+px+q}$ $\\to$ 分子凑分母导数（出 $\\ln$）+ 常数项配方（出 $\\arctan$）。\n三角有理式：$\\int \\sin^m x\\cos^n x\\,dx$ 若有一个奇数次幂，拆出一个凑微分；若全为偶次，降幂扩角。',
      },
    ],
    formulas: [
      {
        name: '平方和/差倒数积分',
        latex: '\\int\\frac{dx}{x^2+a^2}=\\frac{1}{a}\\arctan\\frac{x}{a}+C,\\quad \\int\\frac{dx}{x^2-a^2}=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C',
      },
      {
        name: '根式倒数标准积分',
        latex: '\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac{x}{a}+C,\\quad \\int\\frac{dx}{\\sqrt{x^2\\pm a^2}}=\\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C',
      },
      {
        name: '正切与正割积分',
        latex: '\\int\\tan x\\,dx=-\\ln|\\cos x|+C,\\quad \\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C',
      },
      {
        name: '分部积分公式',
        latex: '\\int u\\,dv = uv - \\int v\\,du',
      },
      {
        name: '指数三角组合积分（可秒验）',
        latex: '\\int e^{ax}\\sin bx\\,dx=\\frac{e^{ax}}{a^2+b^2}(a\\sin bx-b\\cos bx)+C',
      },
      {
        name: 'sec³x 与 sec⁴x 技巧',
        latex: '\\int\\sec^4 x\\,dx=\\int(1+\\tan^2 x)\\,d(\\tan x)=\\tan x+\\frac{1}{3}\\tan^3 x+C',
      },
    ],
    pitfalls: [
      '不定积分结果**千万不要漏写 $+C$**！计算后强烈建议求导逆检。',
      '第二类换元积分算完关于 $t$ 的结果后，必须用直角三角形或反三角关系代回 $x$。',
      '$\\int\\frac{1}{x}dx = \\ln|x|+C$，不要漏掉绝对值符号。',
      '对含 $\\ln(e^x-1)$、$\\arctan x$ 的分式积分，优先尝试分部积分而不是盲目换元。',
    ],
  },
  {
    id: 'math-ch5',
    subjectId: 'math',
    number: '第5章',
    title: '定积分与广义积分',
    shortTitle: '定积分与广义积分',
    examWeight: '高频必考',
    summary:
      '黎曼和极限、定积分性质与推广积分中值定理、微积分基本公式与变限积分求导、对称/奇偶/周期性质、华里士点火公式，以及无穷区间与无界函数广义积分敛散性判定。',
    knowledgePoints: [
      {
        title: '定积分定义（黎曼和求极限）与中值定理',
        content:
          '将 $[0,1]$ 等分为 $n$ 份：$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)=\\int_0^1 f(x)\\,dx$。\n**积分中值定理**：$f\\in C[a,b] \\implies \\exists\\xi\\in[a,b]$ 使 $\\int_a^b f(x)dx=f(\\xi)(b-a)$。\n**推广形式**：若 $g(x)$ 在 $[a,b]$ 不变号且可积，$f$ 连续，则 $\\exists\\xi\\in[a,b]$ 使 $\\int_a^b f(x)g(x)dx=f(\\xi)\\int_a^b g(x)dx$。',
      },
      {
        title: '变限积分求导与积分方程',
        content:
          '若 $F(x)=\\int_{\\varphi(x)}^{\\psi(x)} f(t)\\,dt$，则\n$$F\'(x)=f(\\psi(x))\\psi\'(x)-f(\\varphi(x))\\varphi\'(x).$$\n**含 $x$ 的被积函数**：如 $\\int_0^x (x-t)f(t)\\,dt$，必须先拆成 $x\\int_0^x f(t)dt - \\int_0^x tf(t)dt$ 再求导！',
      },
      {
        title: '定积分计算技巧（对称、区间再现、华里士）',
        content:
          '- **奇偶性**（区间 $[-a,a]$）：奇函数积分为 $0$，偶函数为 $2\\int_0^a f(x)dx$。\n- **区间再现**：令 $t=a+b-x$，有 $\\int_a^b f(x)dx=\\int_a^b f(a+b-x)dx$，常用于解决形如 $\\int_a^b \\frac{g(x)}{g(x)+g(a+b-x)}dx=\\frac{b-a}{2}$。\n- **定积分换元必换限**，分部积分公式直接带上下限。',
      },
      {
        title: '广义积分（反常积分）敛散性',
        content:
          '两类重要基准（记住结论能秒杀选择填空！）：\n1. **无穷区间**：$\\int_a^{+\\infty}\\frac{dx}{x^p}$ ($a>0$) 当 $p>1$ 收敛，$p\\le 1$ 发散；\n2. **对数型**：$\\int_e^{+\\infty}\\frac{dx}{x(\\ln x)^p}$ 当 $p>1$ 收敛，$p\\le 1$ 发散；\n3. **瑕积分**（$x=a$ 为瑕点）：$\\int_a^b\\frac{dx}{(x-a)^p}$ 当 $p<1$ 收敛，$p\\ge 1$ 发散。',
        warning:
          '计算定积分或瑕积分前，务必**先检查积分区间内是否有瑕点（无界点）**！如 $\\int_{-1}^1\\frac{1}{x^2}dx$ 发散，绝不能直接套牛顿-莱布尼茨公式算出 $-2$。',
      },
    ],
    formulas: [
      {
        name: '牛顿-莱布尼茨公式',
        latex: '\\int_a^b f(x)\\,dx = F(b)-F(a)',
        note: '要求被积函数在 $[a,b]$ 连续或无瑕点。',
      },
      {
        name: '变限积分求导公式',
        latex: '\\frac{d}{dx}\\int_{\\varphi(x)}^{\\psi(x)} f(t)\\,dt = f(\\psi(x))\\psi\'(x)-f(\\varphi(x))\\varphi\'(x)',
      },
      {
        name: '华里士（点火）公式',
        latex: 'I_n=\\int_0^{\\pi/2}\\sin^n x\\,dx=\\int_0^{\\pi/2}\\cos^n x\\,dx=\\begin{cases}\\frac{n-1}{n}\\frac{n-3}{n-2}\\cdots\\frac{1}{2}\\cdot\\frac{\\pi}{2},&n\\text{偶}\\\\\\frac{n-1}{n}\\frac{n-3}{n-2}\\cdots\\frac{2}{3},&n\\text{奇}\\end{cases}',
      },
      {
        name: '区间再现恒等式',
        latex: '\\int_a^b \\frac{g(x)}{g(x)+g(a+b-x)}\\,dx = \\frac{b-a}{2}',
      },
      {
        name: 'p-积分敛散判据',
        latex: '\\int_1^{+\\infty}\\frac{dx}{x^p}\\text{ 收敛}\\iff p>1;\\quad \\int_0^1\\frac{dx}{x^p}\\text{ 收敛}\\iff p<1',
      },
      {
        name: '对数广义积分判据',
        latex: '\\int_e^{+\\infty}\\frac{dx}{x(\\ln x)^p}\\text{ 收敛}\\iff p>1',
        note: '2025-2026秋A 真题直接考点！',
      },
    ],
    pitfalls: [
      '无穷区间 $\\int_1^{+\\infty}\\frac{1}{x^p}$ 与瑕积分 $\\int_0^1\\frac{1}{x^p}$ 收敛条件刚好相反（$p>1$ vs $p<1$），考场别记反。',
      '定积分换元时忘记同步更改积分上下限是极高频失分点。',
      '计算 $\\int_{-a}^a (x+1)\\sqrt{(1-x^2)^5}dx$ 时拆成奇函数 + 偶函数，能省一半以上计算量。',
      '遇到 $f\'(x)\\int_0^2 f(x)dx=16$ 这种含定积分常数的等式，第一时间设 $A=\\int_0^2 f(x)dx$（常数）。',
    ],
  },
  {
    id: 'math-ch6',
    subjectId: 'math',
    number: '第6章',
    title: '定积分的应用',
    shortTitle: '定积分应用',
    examWeight: '重点掌握',
    summary:
      '微元法核心思想及其在几何上的三大应用：平面图形面积（直角坐标、参数方程、极坐标）、旋转体体积（圆盘法、柱壳法）以及平面曲线弧长。',
    knowledgePoints: [
      {
        title: '平面图形的面积',
        content:
          '- **直角坐标**：$S=\\int_a^b |f(x)-g(x)|\\,dx$（或选 $y$ 作积分变量 $\\int_c^d |x_右(y)-x_左(y)|\\,dy$）；\n- **参数方程**：若 $x=x(t), y=y(t)$，则 $S=\\int_\\alpha^\\beta |y(t)x\'(t)|\\,dt$；\n- **极坐标**：$S=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,d\\theta$（注意两个极曲线交点与各自定义域）。',
      },
      {
        title: '旋转体体积（圆盘法与柱壳法）',
        content:
          '由 $0\\le y\\le f(x),\\, a\\le x\\le b$（$a\\ge 0$）围成的图形：\n- **绕 $x$ 轴旋转**（圆盘法）：$V_x = \\pi\\int_a^b [f(x)]^2\\,dx$；\n- **绕 $y$ 轴旋转**（柱壳法，非常省事！）：$V_y = 2\\pi\\int_a^b x f(x)\\,dx$。\n若绕非坐标轴直线 $y=c$ 旋转，圆盘半径变为 $|f(x)-c|$。',
        highlights: [
          '柱壳法绕 $y$ 轴不需要反解 $x=x(y)$，遇到上大 2025-2026 真题综合题这类分段参数问题极其高效。',
        ],
      },
      {
        title: '平面曲线的弧长',
        content:
          '微元 $ds = \\sqrt{(dx)^2+(dy)^2}$：\n- **直角坐标** $y=f(x)$：$L=\\int_a^b\\sqrt{1+[f\'(x)]^2}\\,dx$；\n- **参数方程** $x=\\varphi(t), y=\\psi(t)$：$L=\\int_\\alpha^\\beta\\sqrt{[\\varphi\'(t)]^2+[\\psi\'(t)]^2}\\,dt$；\n- **极坐标** $r=r(\\theta)$：$L=\\int_\\alpha^\\beta\\sqrt{r^2(\\theta)+[r\'(\\theta)]^2}\\,d\\theta$。',
        warning:
          '若题面只给出 $y=\\int_{2\\pi}^x\\sqrt{\\sin t}\\,dt$ 求“全长”，必须**先确定被积函数非负的真实定义域**（$\\sin t\\ge 0 \\implies [2\\pi,3\\pi]$）！',
      },
    ],
    formulas: [
      {
        name: '极坐标面积公式',
        latex: 'S=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,d\\theta',
      },
      {
        name: '绕 x 轴旋转体体积（圆盘/垫圈法）',
        latex: 'V_x=\\pi\\int_a^b \\bigl(f_{\\text{外}}^2(x)-f_{\\text{内}}^2(x)\\bigr)\\,dx',
      },
      {
        name: '绕 y 轴旋转体体积（柱壳法）',
        latex: 'V_y=2\\pi\\int_a^b x\\,\\bigl|f(x)-g(x)\\bigr|\\,dx\\quad(a\\ge 0)',
      },
      {
        name: '直角坐标弧长',
        latex: 'L=\\int_a^b\\sqrt{1+[y\'(x)]^2}\\,dx',
      },
      {
        name: '参数方程弧长',
        latex: 'L=\\int_\\alpha^\\beta\\sqrt{[x\'(t)]^2+[y\'(t)]^2}\\,dt',
      },
      {
        name: '极坐标弧长',
        latex: 'L=\\int_\\alpha^\\beta\\sqrt{r^2(\\theta)+[r\'(\\theta)]^2}\\,d\\theta',
      },
    ],
    pitfalls: [
      '极坐标面积容易漏掉前面的 $\\frac{1}{2}$；绕 $x$ 轴体积别漏掉 $\\pi$，绕 $y$ 轴柱壳法别漏掉 $2\\pi$。',
      '求两条曲线围成面积时，先求交点确定谁上谁下，不要让面积算出负值。',
      '绕 $x$ 轴体积用垫圈法是 $\\pi\\int (f^2-g^2)dx$，**绝不是** $\\pi\\int (f-g)^2dx$！',
    ],
  },
  {
    id: 'math-ch7',
    subjectId: 'math',
    number: '第7章',
    title: '微分方程（至欧拉方程）',
    shortTitle: '微分方程与欧拉',
    examWeight: '高频必考',
    summary:
      '系统覆盖可分离变量、齐次方程、一阶线性与伯努利方程、可降阶高阶方程、常系数齐次/非齐次线性微分方程及欧拉方程（含上大 2025-2026 真题与微积分 3 ODE 真题）。',
    knowledgePoints: [
      {
        title: '一阶微分方程（分离变量、齐次、线性、伯努利）',
        content:
          '1. **可分离变量**：$g(y)dy=f(x)dx$，两边直接积分。\n2. **齐次方程**：$y\'=\\varphi\\left(\\frac{y}{x}\\right)$，令 $u=\\frac{y}{x}$，则 $y=ux,\\, y\'=u+xu\'$，化为可分离变量。\n3. **一阶线性**：$y\'+P(x)y=Q(x)$，直接套通解公式！注意有时需把 $x$ 看作 $y$ 的函数求解。\n4. **伯努利方程**：$y\'+P(x)y=Q(x)y^n$（$n\\ne 0,1$），两边同除 $y^n$ 后令 $z=y^{1-n}$，化为一阶线性。',
      },
      {
        title: '可降阶的高阶微分方程',
        content:
          '三类典型：\n- $y^{(n)}=f(x)$：连续积分 $n$ 次；\n- **缺 $y$ 型** $y\'\'=f(x,y\')$：令 $p=y\'$，则 $y\'\'=p\'=\\frac{dp}{dx}$，降为一阶关于 $(x,p)$ 的方程；\n- **缺 $x$ 型** $y\'\'=f(y,y\')$：令 $p=y\'$，则 $y\'\'=p\\frac{dp}{dy}$，降为一阶关于 $(y,p)$ 的方程。',
        warning:
          '缺 $x$ 型换元必须是 $y\'\'=p\\frac{dp}{dy}$，千万别写成 $\\frac{dp}{dx}$！',
      },
      {
        title: '二阶常系数线性微分方程与待定系数法',
        content:
          '方程 $y\'\'+py\'+qy=f(x)$ 的通解为 $y=y_h+y^*$。\n先求特征方程 $r^2+pr+q=0$ 的根：\n- 两不等实根 $r_1,r_2$：$y_h=C_1e^{r_1x}+C_2e^{r_2x}$；\n- 重实根 $r$：$y_h=(C_1+C_2x)e^{rx}$；\n- 共轭复根 $\\alpha\\pm i\\beta$：$y_h=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。\n**特解设法（记住共振因子 $x^k$）**：\n- 当 $f(x)=P_m(x)e^{\\lambda x}$：设 $y^*=x^k Q_m(x)e^{\\lambda x}$，$k$ 为 $\\lambda$ 作为特征根的重数（$0,1,2$）；\n- 当 $f(x)=e^{\\alpha x}[P_l(x)\\cos\\beta x+P_n(x)\\sin\\beta x]$：设 $y^*=x^k e^{\\alpha x}[R_m^{(1)}(x)\\cos\\beta x+R_m^{(2)}(x)\\sin\\beta x]$，其中 $m=\\max\\{l,n\\}$，$k=1$ 当且仅当 $\\alpha+i\\beta$ 是特征根，否则 $k=0$。',
      },
      {
        title: '欧拉方程（Euler Equation）',
        content:
          '形如 $x^2y\'\'+pxy\'+qy=f(x)$（$x>0$）。\n作变量代换 **$x=e^t$**（即 $t=\\ln x$），记算子 $D=\\frac{d}{dt}$：\n$$xy\'=Dy,\\qquad x^2y\'\'=D(D-1)y=\\frac{d^2y}{dt^2}-\\frac{dy}{dt}.$$\n代入后原方程化为关于 $t$ 的常系数线性微分方程，解出 $y(t)$ 后再将 $t=\\ln x$ 代回！（若 $x<0$，令 $x=-e^t$，代回 $t=\\ln|x|$。）',
        highlights: [
          '欧拉方程在 2025-2026秋A 及多套微积分 3 真题中反复出现，是**必拿分**的送分压轴题！',
        ],
      },
    ],
    formulas: [
      {
        name: '一阶线性微分方程通解',
        latex: 'y=e^{-\\int P(x)\\,dx}\\left[\\int Q(x)e^{\\int P(x)\\,dx}\\,dx+C\\right]',
        note: '先化为标准形 $y\'+P(x)y=Q(x)$ 再代公式！',
      },
      {
        name: '伯努利方程换元',
        latex: 'y\'+P(x)y=Q(x)y^n \\xrightarrow{z=y^{1-n}} \\frac{1}{1-n}z\'+P(x)z=Q(x)',
      },
      {
        name: '可降阶缺 x 型代换',
        latex: 'p=y\',\\quad y\'\'=p\\frac{dp}{dy}',
      },
      {
        name: '二阶欧拉方程代换（x>0）',
        latex: 'x=e^t,\\quad xy\'=\\frac{dy}{dt},\\quad x^2y\'\'=\\frac{d^2y}{dt^2}-\\frac{dy}{dt}',
        note: '化简得 $y\'\'+(p-1)y\'+qy=f(e^t)$（对 $t$ 求导）。',
      },
      {
        name: '解的叠加原理',
        latex: 'L[y]=f_1+f_2 \\implies y^*=y_1^*+y_2^*',
        note: '右端为多项/指数/三角组合和时，**分别设特解再相加**，分别判断各自的 $k$！',
      },
    ],
    pitfalls: [
      '设特解遇到 $e^{2x}(1+\\cos 2x)$ 时，**必须拆成 $e^{2x}$ 和 $e^{2x}\\cos 2x$ 两项分别看重根数 $k$**！如 $r=2\\pm 2i$ 时，$e^{2x}$ 对应 $k=0$，$e^{2x}\\cos 2x$ 对应 $k=1$。',
      '欧拉方程化为关于 $t$ 的方程后，中间项系数是 $(p-1)$ 而不是 $p$！并且解完必须将 $e^{rt}$ 还原成 $x^r$、$t$ 还原成 $\\ln x$。',
      '微分方程遇到特解或初值问题时，**别忘了把最终结果代回原方程与初始条件验算**。',
      '套一阶线性通解公式前，一定先把 $y\'$ 的系数化为 $1$，并带准 $P(x)$ 的负号。',
    ],
  },
];

export const MATH_SUBJECT: SubjectInfo = {
  id: 'math',
  name: '高等数学 A(1)',
  shortName: '高数 A(1)',
  textbook: '《高等数学（第二版）（上册）》上海大学数学系 编（高等教育出版社）',
  scopeDesc: '第1章（映射与函数）→ 第7章（常微分方程至欧拉方程），整合微积分1、高等数学A(1)及微积分3真题中的ODE题',
  excludeNotice: '考纲排除：泰勒展开 / 泰勒公式不考',
  chapters: MATH_CHAPTERS,
};
