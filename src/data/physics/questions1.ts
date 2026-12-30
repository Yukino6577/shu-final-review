import { Question } from '../../types';

export const PHYSICS_QUESTIONS_1: Question[] = [
  // ==================== 第1章 质点运动学 ====================
  {
    id: 'phy-q1-1',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    title: '岸上匀速率收绳拉船的运动性质',
    type: 'single',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #1',
    difficulty: 1,
    tags: ['约束速度', '运动学'],
    diagram: 'boat-pull',
    prompt:
      '如图，某人在高为 $h$ 的岸上以恒定速率 $v_0$ 收绳拉动水面上的小船靠岸。在绳与水面夹角 $\\theta$ 增大的过程中，小船做（ ）。',
    options: [
      { key: 'A', text: '匀速直线运动' },
      { key: 'B', text: '匀加速直线运动' },
      { key: 'C', text: '加速度增大的变加速直线运动' },
      { key: 'D', text: '加速度减小的变加速直线运动' },
    ],
    answer: 'C',
    analysis:
      '设船距岸边水平距离为 $x$，绳长为 $l$，则几何约束为 $l=\\sqrt{x^2+h^2}$。\n两边对时间 $t$ 求导，注意到收绳速率 $-\\dfrac{dl}{dt}=v_0$，船速 $v=-\\dfrac{dx}{dt}$：\n$$v_0=-\\frac{dl}{dt}=-\\frac{x}{\\sqrt{x^2+h^2}}\\frac{dx}{dt}=v\\cos\\theta \\implies v=\\frac{v_0}{\\cos\\theta}=v_0\\frac{\\sqrt{x^2+h^2}}{x}.$$\n再对时间 $t$ 求导得船的加速度大小：\n$$a=\\frac{dv}{dt}=v_0^2\\frac{h^2}{x^3}=\\frac{v_0^2}{h}\\tan^3\\theta.$$\n（验证：$\\dfrac{d}{dt}\\left(\\dfrac{\\sqrt{x^2+h^2}}{x}\\right)=-\\dfrac{h^2}{x^2\\sqrt{x^2+h^2}}\\dot{x}=+\\dfrac{h^2}{x^2\\sqrt{x^2+h^2}}\\cdot v_0\\dfrac{\\sqrt{x^2+h^2}}{x}=\\dfrac{v_0 h^2}{x^3}$，再乘外层的 $v_0$ 得 $a=\\dfrac{v_0^2 h^2}{x^3}$。）\n随着船靠岸，$x$ 减小、$\\theta$ 增大，$\\tan^3\\theta$ 急剧增大，故小船做**加速度增大的变加速直线运动**。选 **C**。',
    keyTakeaway: '拉船速度必大于收绳速度（$v=v_0/\\cos\\theta$），投影关系是“船速沿绳分量 = 收绳速率”。',
  },
  {
    id: 'phy-q1-2',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    title: '变加速度 dv/dt = −kv²t 的积分',
    type: 'calc',
    source: '真题',
    sourceDetail: '2013-2014冬A 大学物理1 #2',
    difficulty: 2,
    tags: ['分离变量', '一维运动'],
    prompt:
      '一质点沿直线运动，其加速度满足 $a=-kv^2 t$（$k>0$ 为常数）。已知 $t=0$ 时质点的速度为 $v_0>0$，求任意时刻 $t$ 的速度 $v(t)$。',
    answer: '$v(t)=\\dfrac{2v_0}{2+kv_0 t^2}$',
    analysis:
      '将 $a=\\dfrac{dv}{dt}$ 代入方程并分离变量：\n$$\\frac{dv}{dt}=-kv^2 t \\implies \\frac{dv}{v^2}=-kt\\,dt.$$\n按初始条件 $t=0, v=v_0$ 到 $t, v$ 两边定积分：\n$$\\int_{v_0}^v \\frac{dv}{v^2}=-k\\int_0^t t\\,dt \\implies \\left(-\\frac{1}{v}+\\frac{1}{v_0}\\right)=-\\frac{1}{2}kt^2.$$\n整理得：\n$$\\frac{1}{v}=\\frac{1}{v_0}+\\frac{1}{2}kt^2=\\frac{2+kv_0 t^2}{2v_0} \\implies v(t)=\\frac{2v_0}{2+kv_0 t^2}.$$',
  },
  {
    id: 'phy-q1-3',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    title: '斜抛运动最高点处的曲率半径',
    type: 'fill',
    source: '真题',
    sourceDetail: '2014-2015冬A 大学物理1 #11',
    difficulty: 1,
    tags: ['自然坐标系', '曲率半径'],
    prompt:
      '一物体以初速度 $v_0$、仰角 $\\theta_0$ 斜向上抛出（忽略空气阻力），其在轨迹最高点处的曲率半径 $\\rho=$ ______。',
    answer: '$\\dfrac{v_0^2\\cos^2\\theta_0}{g}$',
    analysis:
      '在抛体运动**最高点**：\n1. 竖直分速度为 $0$，速度方向水平，大小 $v=v_0\\cos\\theta_0$；\n2. 加速度为竖直向下的重力加速度 $g$，恰好垂直于水平速度，因此切向加速度 $a_t=0$，**法向加速度 $a_n=g$**。\n由 $a_n=\\dfrac{v^2}{\\rho}$ 得：\n$$\\rho=\\frac{v^2}{a_n}=\\frac{v_0^2\\cos^2\\theta_0}{g}.$$',
  },
  {
    id: 'phy-q1-4',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    title: '椭圆轨道质点的速度、加速度与合力',
    type: 'calc',
    source: '真题',
    sourceDetail: '2016-2017冬A 大学物理1 #18',
    difficulty: 1,
    tags: ['位矢求导', '曲线运动'],
    prompt:
      '质量为 $m$ 的质点运动方程为 $\\vec{r}=a\\cos(\\omega t)\\vec{i}+b\\sin(\\omega t)\\vec{j}$（$a,b,\\omega$ 为正常数）。求：(1) 轨迹方程；(2) 速度 $\\vec{v}$ 与加速度 $\\vec{a}$；(3) 质点所受的力 $\\vec{F}$ 及其方向特征。',
    answer: '(1) $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$；(2) $\\vec{v}=-a\\omega\\sin\\omega t\\,\\vec{i}+b\\omega\\cos\\omega t\\,\\vec{j}$，$\\vec{a}=-\\omega^2\\vec{r}$；(3) $\\vec{F}=-m\\omega^2\\vec{r}$',
    analysis:
      '1. **消去参数 $t$ 得轨迹**：由 $x=a\\cos\\omega t,\\; y=b\\sin\\omega t$，利用 $\\cos^2\\omega t+\\sin^2\\omega t=1$ 得椭圆方程\n   $$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1.$$\n2. **逐次求导**：\n   $$\\vec{v}=\\frac{d\\vec{r}}{dt}=-a\\omega\\sin(\\omega t)\\vec{i}+b\\omega\\cos(\\omega t)\\vec{j},$$\n   $$\\vec{a}=\\frac{d\\vec{v}}{dt}=-a\\omega^2\\cos(\\omega t)\\vec{i}-b\\omega^2\\sin(\\omega t)\\vec{j}=-\\omega^2\\vec{r}.$$\n3. **受力分析**：由牛顿第二定律 $\\vec{F}=m\\vec{a}=-m\\omega^2\\vec{r}$，说明质点受到指向原点（椭圆中心）且大小与位矢成正比的有心力（弹性恢复力）。',
  },
  {
    id: 'phy-q1-5',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    title: '已知随时间线性变化的加速度求位置',
    type: 'calc',
    source: '真题',
    sourceDetail: '2015-2016冬A 大学物理1 #20',
    difficulty: 1,
    tags: ['运动学积分'],
    prompt:
      '一质点沿 $x$ 轴运动，加速度 $a=a_0\\left(1+\\dfrac{t}{\\tau}\\right)$（$a_0,\\tau$ 为正常数）。已知 $t=0$ 时 $x=0,\\; v=0$，求速度 $v(t)$ 和位置 $x(t)$。',
    answer: '$v(t)=a_0 t+\\dfrac{a_0}{2\\tau}t^2$；$x(t)=\\dfrac{1}{2}a_0 t^2+\\dfrac{a_0}{6\\tau}t^3$',
    analysis:
      '连续两次按初值积分：\n1. **求速度**：\n   $$v(t)-0=\\int_0^t a_0\\left(1+\\frac{t}{\\tau}\\right)dt=a_0 t+\\frac{a_0}{2\\tau}t^2.$$\n2. **求位置**：\n   $$x(t)-0=\\int_0^t\\left(a_0 t+\\frac{a_0}{2\\tau}t^2\\right)dt=\\frac{1}{2}a_0 t^2+\\frac{a_0}{6\\tau}t^3.$$',
  },

  // ==================== 第2章 牛顿运动定律 ====================
  {
    id: 'phy-q2-1',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    title: '阿特伍德机上方弹簧秤读数',
    type: 'single',
    source: '真题',
    sourceDetail: '2009-2010秋A 大学物理1 #2',
    difficulty: 1,
    tags: ['阿特伍德机', '连接体'],
    diagram: 'pulley-spring',
    prompt:
      '如图，质量可忽略的光滑定滑轮挂在轻弹簧秤下，轻绳跨过滑轮两端分别悬挂质量为 $m_1, m_2$（$m_1>m_2$）的重物。系统自由运动时，弹簧秤的读数为（ ）。',
    options: [
      { key: 'A', text: '$(m_1+m_2)g$' },
      { key: 'B', text: '$\\dfrac{2m_1m_2}{m_1+m_2}g$' },
      { key: 'C', text: '$\\dfrac{4m_1m_2}{m_1+m_2}g$' },
      { key: 'D', text: '$(m_1-m_2)g$' },
    ],
    answer: 'C',
    analysis:
      '设绳中张力为 $T$，系统加速度大小为 $a$（$m_1$ 向下、$m_2$ 向上），分别列牛顿第二定律：\n$$\\begin{cases} m_1 g-T=m_1 a, \\\\ T-m_2 g=m_2 a. \\end{cases}$$\n两式相加得 $a=\\dfrac{m_1-m_2}{m_1+m_2}g$，代回得绳张力：\n$$T=m_2(g+a)=\\frac{2m_1m_2}{m_1+m_2}g.$$\n对轻滑轮受力平衡分析，滑轮受到两侧绳子向下的拉力共 $2T$，故弹簧秤读数为：\n$$F_{\\text{秤}}=2T=\\frac{4m_1m_2}{m_1+m_2}g.$$\n（验证：当 $m_1=m_2=m$ 时读数 $=2mg$；且 $4m_1m_2<(m_1+m_2)^2$，加速运动时秤示数严格小于总重，符合失重直觉！）选 **C**。',
  },
  {
    id: 'phy-q2-2',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    title: '二维变力作用下的法向力求解',
    type: 'calc',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #20（数值严格核验）',
    difficulty: 2,
    tags: ['法向力', '切向分解'],
    prompt:
      '质量 $m=2\\,\\text{kg}$ 的质点从静止开始在变力 $\\vec{F}=4\\vec{i}-24t^2\\vec{j}\\,(\\text{N})$ 作用下运动。求 $t=1\\,\\text{s}$ 时刻质点所受的**法向力** $\\vec{F}_n$。',
    answer: '$\\vec{F}_n=-6.4\\vec{i}-3.2\\vec{j}\\,(\\text{N})$（大小 $\\dfrac{16}{\\sqrt{5}}\\approx 7.16\\,\\text{N}$）',
    analysis:
      '1. **求加速度与速度**：\n   $$\\vec{a}=\\frac{\\vec{F}}{m}=2\\vec{i}-12t^2\\vec{j}\\,(\\text{m/s}^2),\\quad \\vec{v}=\\int_0^t\\vec{a}\\,dt=2t\\vec{i}-4t^3\\vec{j}\\,(\\text{m/s}).$$\n2. **代入 $t=1\\,\\text{s}$**：\n   $$\\vec{v}=2\\vec{i}-4\\vec{j},\\quad v=\\sqrt{4+16}=2\\sqrt{5}\\,\\text{m/s},\\quad \\vec{F}=4\\vec{i}-24\\vec{j}\\,(\\text{N}).$$\n3. **求切向力并相减得法向力**：\n   单位切向矢量 $\\vec{e}_t=\\dfrac{\\vec{v}}{v}=\\dfrac{\\vec{i}-2\\vec{j}}{\\sqrt{5}}$。\n   切向力投影 $F_t=\\vec{F}\\cdot\\vec{e}_t=\\dfrac{4\\times 1+(-24)\\times(-2)}{\\sqrt{5}}=\\dfrac{52}{\\sqrt{5}}\\,\\text{N}$。\n   切向力矢量：$\\vec{F}_t=F_t\\vec{e}_t=\\dfrac{52}{5}(\\vec{i}-2\\vec{j})=10.4\\vec{i}-20.8\\vec{j}\\,(\\text{N})$。\n   因此法向力为：\n   $$\\vec{F}_n=\\vec{F}-\\vec{F}_t=(4-10.4)\\vec{i}+(-24+20.8)\\vec{j}=-6.4\\vec{i}-3.2\\vec{j}\\,(\\text{N}).$$\n   验算：$\\vec{F}_n\\cdot\\vec{v}=(-6.4)(2)+(-3.2)(-4)=0$，严格正交！',
  },
  {
    id: 'phy-q2-3',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    title: '圆锥摆周期计算',
    type: 'single',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #4',
    difficulty: 1,
    tags: ['圆周运动', '圆锥摆'],
    diagram: 'conical-pendulum',
    prompt:
      '长为 $l$ 的轻绳下端系一质量为 $m$ 的小球，在水平面内做匀速圆周运动（圆锥摆），绳与竖直方向夹角为 $\\theta$。其运动周期 $T$ 为（ ）。',
    options: [
      { key: 'A', text: '$2\\pi\\sqrt{\\dfrac{l}{g}}$' },
      { key: 'B', text: '$2\\pi\\sqrt{\\dfrac{l\\cos\\theta}{g}}$' },
      { key: 'C', text: '$2\\pi\\sqrt{\\dfrac{l\\sin\\theta}{g}}$' },
      { key: 'D', text: '$2\\pi\\sqrt{\\dfrac{l}{g\\cos\\theta}}$' },
    ],
    answer: 'B',
    analysis:
      '对小球受力分析（重力 $mg$、绳张力 $T$），圆周半径 $r=l\\sin\\theta$：\n$$\\begin{cases} T\\cos\\theta=mg, \\\\ T\\sin\\theta=m\\omega^2 r=m\\left(\\dfrac{2\\pi}{T}\\right)^2 l\\sin\\theta. \\end{cases}$$\n两式相除并约去 $\\sin\\theta$ 得 $\\tan\\theta=\\dfrac{\\omega^2 l\\sin\\theta}{g}\\implies \\omega=\\sqrt{\\dfrac{g}{l\\cos\\theta}}$。\n故周期 $T=\\dfrac{2\\pi}{\\omega}=2\\pi\\sqrt{\\dfrac{l\\cos\\theta}{g}}$。选 **B**。',
  },
  {
    id: 'phy-q2-4',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    title: '电梯内不同质量物体通过滑轮保持平衡',
    type: 'single',
    source: '真题',
    sourceDetail: '2014-2015冬A 大学物理1 #3',
    difficulty: 1,
    tags: ['非惯性系', '惯性力'],
    prompt:
      '在电梯天花板下挂一轻滑轮，轻绳两端系着质量分别为 $m_1$ 和 $m_2$（$m_1\\ne m_2$）的物体。欲使两物体相对于电梯保持静止不动，电梯应具有的加速度为（ ）。',
    options: [
      { key: 'A', text: '大小 $g$，方向向上' },
      { key: 'B', text: '大小 $g$，方向向下' },
      { key: 'C', text: '大小 $\\dfrac{m_1-m_2}{m_1+m_2}g$，方向向下' },
      { key: 'D', text: '不可能实现' },
    ],
    answer: 'B',
    analysis:
      '以电梯为非惯性参考系，设电梯加速度为 $a_0$（取向上为正）。两物体均受等效重力 $m_i(g+a_0)$ 与绳张力 $T$。\n要相对电梯静止，需满足：\n$$m_1(g+a_0)=T=m_2(g+a_0) \\implies (m_1-m_2)(g+a_0)=0.$$\n因 $m_1\\ne m_2$，唯一解为 $a_0=-g$，即电梯以大小 **$g$ 竖直向下**自由落体（完全失重状态）！选 **B**。',
  },
  {
    id: 'phy-q2-5',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    title: '线性增大拉力的静/动摩擦临界与速度',
    type: 'calc',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #11 改编',
    difficulty: 2,
    tags: ['摩擦力', '分段积分'],
    prompt:
      '质量 $m=2\\,\\text{kg}$ 的物体静止在水平地面上，静摩擦因数和动摩擦因数均为 $\\mu=0.2$（取 $g=10\\,\\text{m/s}^2$）。从 $t=0$ 起施加水平拉力 $F=2t\\,(\\text{N})$。求：(1) 物体开始滑动的时刻 $t_0$；(2) $t=4\\,\\text{s}$ 时物体的速度。',
    answer: '(1) $t_0=2\\,\\text{s}$；(2) $v(4)=2\\,\\text{m/s}$',
    analysis:
      '1. **求启动时刻 $t_0$**：最大静摩擦力 $f_{\\max}=\\mu mg=0.2\\times 2\\times 10=4\\,\\text{N}$。\n   令 $F(t_0)=2t_0=4\\implies t_0=2\\,\\text{s}$。\n   在 $0\\le t\\le 2\\,\\text{s}$ 内物体保持静止！\n2. **求 $t=4\\,\\text{s}$ 时的速度**：当 $t>2\\,\\text{s}$ 后，动摩擦力恒为 $f=4\\,\\text{N}$，加速度为：\n   $$a=\\frac{F-f}{m}=\\frac{2t-4}{2}=t-2\\,(\\text{m/s}^2).$$\n   必须从 **$t_0=2\\,\\text{s}$** 开始积分：\n   $$v(4)=\\int_2^4 (t-2)\\,dt=\\left[\\frac{(t-2)^2}{2}\\right]_2^4=\\frac{4}{2}=2\\,\\text{m/s}.$$',
    keyTakeaway: '变力启动摩擦问题切忌从 $t=0$ 直接积分，必须先找启动临界时刻 $t_0$！',
  },

  // ==================== 第3章 功和能 ====================
  {
    id: 'phy-q3-1',
    subjectId: 'physics',
    chapterId: 'phy-ch3',
    title: '竖直圆环轨道最低点与最高点弹力差',
    type: 'single',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #5',
    difficulty: 1,
    tags: ['机械能守恒', '圆周运动'],
    diagram: 'ring-track',
    prompt:
      '如图，质量为 $m$ 的小球沿竖直放置的光滑圆形轨道内侧完整旋转一周。小球通过最低点 $B$ 与最高点 $A$ 时，轨道对小球的支持力之差 $N_B-N_A$ 为（ ）。',
    options: [
      { key: 'A', text: '$2mg$' },
      { key: 'B', text: '$4mg$' },
      { key: 'C', text: '$6mg$' },
      { key: 'D', text: '与初速度有关' },
    ],
    answer: 'C',
    analysis:
      '分别在最低点 $B$ 和最高点 $A$ 列径向牛顿第二定律：\n$$N_B-mg=\\frac{mv_B^2}{R},\\qquad N_A+mg=\\frac{mv_A^2}{R}.$$\n两式相减得：\n$$N_B-N_A=2mg+\\frac{m(v_B^2-v_A^2)}{R}.$$\n由机械能守恒：$\\frac{1}{2}mv_B^2-\\frac{1}{2}mv_A^2=mg(2R)\\implies \\dfrac{m(v_B^2-v_A^2)}{R}=4mg$。\n代入上式得 **$N_B-N_A=2mg+4mg=6mg$**，与初速度无关！选 **C**。',
  },
  {
    id: 'phy-q3-2',
    subjectId: 'physics',
    chapterId: 'phy-ch3',
    title: '物体下落撞击竖直弹簧时的最大动能',
    type: 'single',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #3',
    difficulty: 2,
    tags: ['机械能守恒', '弹性势能'],
    prompt:
      '质量为 $m$ 的物体从距竖直轻弹簧（劲度系数 $k$）上端高 $h$ 处自由下落到弹簧上。在压缩弹簧的过程中，物体动能的最大值为（ ）。',
    options: [
      { key: 'A', text: '$mgh$' },
      { key: 'B', text: '$mgh+\\dfrac{m^2g^2}{k}$' },
      { key: 'C', text: '$mgh+\\dfrac{m^2g^2}{2k}$' },
      { key: 'D', text: '$mgh-\\dfrac{m^2g^2}{2k}$' },
    ],
    answer: 'C',
    analysis:
      '动能最大时加速度为零（合力为零），设此时弹簧压缩量为 $x_0$：\n$$kx_0=mg \\implies x_0=\\frac{mg}{k}.$$\n以该平衡位置为重力势能零点，由物体+弹簧系统机械能守恒：\n$$mg(h+x_0)=E_{k\\max}+\\frac{1}{2}kx_0^2.$$\n解出最大动能：\n$$E_{k\\max}=mgh+mg\\left(\\frac{mg}{k}\\right)-\\frac{1}{2}k\\left(\\frac{mg}{k}\\right)^2=mgh+\\frac{m^2g^2}{2k}.$$\n选 **C**。',
  },
  {
    id: 'phy-q3-3',
    subjectId: 'physics',
    chapterId: 'phy-ch3',
    title: '链条拉回桌面的最小功与摩擦功',
    type: 'fill',
    source: '真题',
    sourceDetail: '2014-2015冬A 大学物理1 #13',
    difficulty: 2,
    tags: ['变力做功', '势能'],
    prompt:
      '质量为 $m$、长为 $l$ 的匀质链条放在水平桌面上，有 $\\dfrac{1}{5}$ 的长度垂于桌边。若桌面光滑，将其缓慢全部拉回桌面至少需做功 ______；若桌面动摩擦因数为 $\\mu$，此过程中摩擦力做功为 ______。',
    answer: '$\\dfrac{mgl}{50}$；$-\\dfrac{9\\mu mgl}{50}$',
    analysis:
      '1. **光滑桌面最小功（等于重力势能增量）**：\n   悬垂部分质量 $m_1=\\dfrac{m}{5}$，其质心位于桌面下方 $h_c=\\dfrac{l/5}{2}=\\dfrac{l}{10}$。\n   故 $W_{\\min}=m_1gh_c=\\dfrac{m}{5}g\\cdot\\dfrac{l}{10}=\\dfrac{mgl}{50}$。\n2. **粗糙桌面摩擦力做功**：\n   设某时刻仍悬垂的长度为 $x$（$x$ 从 $l/5$ 减小到 $0$），留在桌面上的链条长为 $l-x$，受到的摩擦力大小为 $f(x)=\\mu\\dfrac{l-x}{l}mg$。\n   拉回 $dx$（微位移与摩擦力反向）的功积分得：\n   $$W_f=-\\int_0^{l/5}\\mu\\frac{l-x}{l}mg\\,dx=-\\frac{\\mu mg}{l}\\left[lx-\\frac{x^2}{2}\\right]_0^{l/5}=-\\mu mg\\left(\\frac{l}{5}-\\frac{l}{50}\\right)=-\\frac{9\\mu mgl}{50}.$$',
  },
  {
    id: 'phy-q3-4',
    subjectId: 'physics',
    chapterId: 'phy-ch3',
    title: '陨石从远太空落向地球表面的速度',
    type: 'calc',
    source: '真题',
    sourceDetail: '2011-2012冬A 大学物理1 #20',
    difficulty: 2,
    tags: ['万有引力势能', '机械能守恒'],
    prompt:
      '一陨石在距地心 $r_0=3R$（$R$ 为地球半径）处速度为 $v_0$，受地球引力下落到地面（忽略空气阻力）。已知地面重力加速度为 $g$，求陨石落地时的速率 $v$。',
    answer: '$v=\\sqrt{v_0^2+\\dfrac{4}{3}gR}$',
    analysis:
      '仅受保守力（万有引力）作用，机械能守恒（取无穷远势能为零点）：\n$$\\frac{1}{2}mv_0^2-\\frac{GMm}{3R}=\\frac{1}{2}mv^2-\\frac{GMm}{R}.$$\n利用地表代换关系 $GM=gR^2$：\n$$\\frac{1}{2}v^2=\\frac{1}{2}v_0^2+gR^2\\left(\\frac{1}{R}-\\frac{1}{3R}\\right)=\\frac{1}{2}v_0^2+\\frac{2}{3}gR.$$\n整理得 $v=\\sqrt{v_0^2+\\dfrac{4}{3}gR}$。',
  },
  {
    id: 'phy-q3-5',
    subjectId: 'physics',
    chapterId: 'phy-ch3',
    title: '半球形凹槽滑落求摩擦力做功',
    type: 'single',
    source: '真题',
    sourceDetail: '2015-2016冬A 大学物理1 #4',
    difficulty: 2,
    tags: ['动能定理', '向心力'],
    prompt:
      '质量为 $m$ 的小物块从半径为 $R$ 的粗糙半球形容器边缘由静止滑下，到达最低点时容器对物块的支持力大小为 $N$。下滑过程中摩擦力做的功为（ ）。',
    options: [
      { key: 'A', text: '$\\dfrac{1}{2}R(N-mg)$' },
      { key: 'B', text: '$\\dfrac{1}{2}R(N-2mg)$' },
      { key: 'C', text: '$\\dfrac{1}{2}R(N-3mg)$' },
      { key: 'D', text: '$\\dfrac{1}{2}R(3mg-N)$' },
    ],
    answer: 'C',
    analysis:
      '在最低点，由径向牛顿第二定律：\n$$N-mg=\\frac{mv^2}{R} \\implies \\frac{1}{2}mv^2=\\frac{1}{2}R(N-mg).$$\n从边缘到最低点应用**动能定理**（支持力始终不做功）：\n$$mgR+W_f=\\frac{1}{2}mv^2-0 \\implies W_f=\\frac{1}{2}R(N-mg)-mgR=\\frac{1}{2}R(N-3mg).$$\n（注：光滑情况下 $N=3mg$，代入恰好 $W_f=0$，完美自洽！）选 **C**。',
  },

  // ==================== 第4章 动量 ====================
  {
    id: 'phy-q4-1',
    subjectId: 'physics',
    chapterId: 'phy-ch4',
    title: '狗在静止小船上行走的人船模型',
    type: 'calc',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #20',
    difficulty: 1,
    tags: ['人船模型', '动量守恒'],
    prompt:
      '质量 $M=40\\,\\text{kg}$、长 $L=5\\,\\text{m}$ 的小船静止在平静水面上（忽略水的阻力），质量 $m=10\\,\\text{kg}$ 的狗最初静止在船尾。若狗走到船头停下，求小船相对岸边移动的距离。',
    answer: '$1\\,\\text{m}$（向船尾方向）',
    analysis:
      '船与狗系统水平方向不受外力且初始静止，质心水平位置保持不变。\n设小船向船尾方向后退距离为 $x$，则狗相对岸边向船头方向前进了 $L-x$。\n由 $M(-x)+m(L-x)=0$：\n$$x=\\frac{m}{M+m}L=\\frac{10}{40+10}\\times 5=1\\,\\text{m}.$$',
  },
  {
    id: 'phy-q4-2',
    subjectId: 'physics',
    chapterId: 'phy-ch4',
    title: '砂子垂直落到匀速传送带上的推力与功率',
    type: 'calc',
    source: '真题',
    sourceDetail: '2015-2016冬A 大学物理1 #21',
    difficulty: 2,
    tags: ['变质量', '动量定理'],
    prompt:
      '砂子以每秒 $\\mu=\\dfrac{dm}{dt}$ 的质量流率垂直落到以恒定速率 $v$ 水平运行的传送带上并随带一起运动。求：(1) 维持传送带匀速所需的水平外力 $F$；(2) 外力功率 $P_{\\text{外}}$ 与砂子动能增加率 $\\dfrac{dE_k}{dt}$ 之比。',
    answer: '(1) $F=\\mu v$；(2) $P_{\\text{外}}:\\dfrac{dE_k}{dt}=2:1$',
    analysis:
      '1. 取时间间隔 $dt$ 内落到带上的砂子质量 $dm=\\mu\\,dt$，其水平初速为 $0$，末速为 $v$。\n   由动量定理：$F\\,dt=dm\\cdot v-0 \\implies F=v\\dfrac{dm}{dt}=\\mu v$。\n2. **功率对比**：\n   - 外力做功功率：$P_{\\text{外}}=Fv=\\mu v^2$；\n   - 砂子动能增加率：$\\dfrac{dE_k}{dt}=\\dfrac{\\frac{1}{2}v^2\\,dm}{dt}=\\dfrac{1}{2}\\mu v^2$。\n   故二者之比为 **$2:1$**（另有一半功率因砂子与传送带间的滑动摩擦转化为内能）。',
  },
  {
    id: 'phy-q4-3',
    subjectId: 'physics',
    chapterId: 'phy-ch4',
    title: '炮车斜向上发射炮弹的反冲问题',
    type: 'calc',
    source: '真题',
    sourceDetail: '2014-2015冬A 大学物理1 #21',
    difficulty: 2,
    tags: ['分方向动量守恒', '相对速度'],
    prompt:
      '质量为 $M$ 的炮车静止在水平地面上（与地面动摩擦因数为 $\\mu$），以仰角 $\\theta$ 相对炮口射出质量为 $m$、对地速率为 $v_0$ 的炮弹。求炮车反冲初速 $V$ 及随后在地面上滑行的距离 $s$。',
    answer: '$V=\\dfrac{mv_0\\cos\\theta}{M}$；$s=\\dfrac{m^2v_0^2\\cos^2\\theta}{2\\mu g M^2}$',
    analysis:
      '1. **水平方向动量守恒**（发射瞬间内力远大于地面摩擦力）：\n   $$0=mv_0\\cos\\theta-MV \\implies V=\\frac{mv_0\\cos\\theta}{M}.$$\n   （注：若题给 $v_0$ 为相对炮车的速度，则对地水平速度为 $v_0\\cos\\theta-V$，解出 $V=\\dfrac{mv_0\\cos\\theta}{M+m}$，读题务必看清参考系！）\n2. **动能定理求滑行距离**：\n   $$-\\mu Mgs=0-\\frac{1}{2}MV^2 \\implies s=\\frac{V^2}{2\\mu g}=\\frac{m^2v_0^2\\cos^2\\theta}{2\\mu g M^2}.$$',
  },
  {
    id: 'phy-q4-4',
    subjectId: 'physics',
    chapterId: 'phy-ch4',
    title: '子弹射入木块的能量损失',
    type: 'calc',
    source: '学习指导',
    sourceDetail: '《大学物理学习指导（第3版）》第4章 / 2009-2010秋 #4',
    difficulty: 1,
    tags: ['完全非弹性碰撞', '能量损失'],
    prompt:
      '质量为 $m$ 的子弹以水平速度 $v_0$ 射入静止在光滑水平面上质量为 $M$ 的木块并留在其中。求木块获得的最终速度 $v$ 及系统损失的机械能 $\\Delta E_{\\text{损}}$。',
    answer: '$v=\\dfrac{mv_0}{M+m}$；$\\Delta E_{\\text{损}}=\\dfrac{Mm}{2(M+m)}v_0^2$',
    analysis:
      '1. 水平动量守恒：$mv_0=(M+m)v \\implies v=\\dfrac{mv_0}{M+m}$。\n2. 机械能损失：\n   $$\\Delta E_{\\text{损}}=\\frac{1}{2}mv_0^2-\\frac{1}{2}(M+m)v^2=\\frac{1}{2}mv_0^2\\left(1-\\frac{m}{M+m}\\right)=\\frac{Mm}{2(M+m)}v_0^2.$$',
  },

  // ==================== 第5章 刚体的定轴转动 ====================
  {
    id: 'phy-q5-1',
    subjectId: 'physics',
    chapterId: 'phy-ch5',
    title: '同轴组合轮挂双物体的转动定律',
    type: 'calc',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #22',
    difficulty: 2,
    tags: ['转动定律', '组合轮'],
    diagram: 'combo-wheel',
    prompt:
      '如图，半径分别为 $R$ 和 $r$（$R>r$）的同轴组合轮可绕中心水平光滑轴转动，总转动惯量为 $J$。大轮绕绳挂质量 $m_1$ 的重物，小轮反向绕绳挂质量 $m_2$ 的重物。求组合轮的角加速度 $\\beta$（设 $m_1R>m_2r$，顺时针为正）。',
    answer: '$\\beta=\\dfrac{(m_1R-m_2r)g}{J+m_1R^2+m_2r^2}$',
    analysis:
      '对 $m_1$（向下加速 $a_1=R\\beta$）、$m_2$（向上加速 $a_2=r\\beta$）及组合轮分别列方程：\n$$\\begin{cases} m_1g-T_1=m_1R\\beta, \\\\ T_2-m_2g=m_2r\\beta, \\\\ T_1R-T_2r=J\\beta. \\end{cases}$$\n从前两式解出 $T_1=m_1(g-R\\beta)$、$T_2=m_2(g+r\\beta)$，代入第三式：\n$$m_1R(g-R\\beta)-m_2r(g+r\\beta)=J\\beta \\implies (m_1R-m_2r)g=(J+m_1R^2+m_2r^2)\\beta.$$\n故 $\\beta=\\dfrac{(m_1R-m_2r)g}{J+m_1R^2+m_2r^2}$。',
    keyTakeaway: '把 $m_1R^2+m_2r^2$ 看成附加的“等效转动惯量”，分母就是总转动惯量，非常容易记忆和验算！',
  },
  {
    id: 'phy-q5-2',
    subjectId: 'physics',
    chapterId: 'phy-ch5',
    title: '子弹射入粗糙水平圆盘后的制动时间',
    type: 'calc',
    source: '真题',
    sourceDetail: '2011-2012冬A 大学物理1 #21',
    difficulty: 3,
    tags: ['角动量守恒', '摩擦力矩积分'],
    prompt:
      '质量为 $M$、半径为 $R$ 的均匀圆盘平放在粗糙水平桌面上，可绕过盘心的竖直固定轴转动，盘与桌面动摩擦因数为 $\\mu$。一质量为 $m$ 的子弹以速率 $v_0$ 沿圆盘边缘切线方向射入并嵌入盘内。求圆盘从开始转动到停止所经历的时间 $t$（忽略子弹对桌面摩擦力的贡献）。',
    answer: '$t=\\dfrac{3mv_0}{2\\mu Mg}$',
    analysis:
      '1. **碰撞瞬间角动量守恒**（忽略极短时间内的摩擦力冲量矩）：\n   系统获得的初角动量大小即等于子弹入射角动量：\n   $$L_0=mv_0R.$$\n2. **积分求圆盘所受的恒定滑动摩擦力矩 $M_f$**：\n   圆盘面密度 $\\sigma=\\dfrac{M}{\\pi R^2}$，取半径 $r$、宽 $dr$ 的薄圆环微元，质量 $dm=\\sigma\\cdot 2\\pi r\\,dr$：\n   $$M_f=\\int_0^R r(\\mu g\\,dm)=\\mu g\\frac{M}{\\pi R^2}\\int_0^R 2\\pi r^2\\,dr=\\frac{2}{3}\\mu MgR.$$\n3. **角动量定理直接秒解停止时间**：\n   $$M_f t = L_0-0 \\implies t=\\frac{mv_0R}{\\frac{2}{3}\\mu MgR}=\\frac{3mv_0}{2\\mu Mg}.$$',
    keyTakeaway: '这题妙在不需算 $\\omega_0$ 和 $J$，直接用碰撞前后 $L_0=mv_0R$ 衔接角动量定理 $M_ft=L_0$！',
  },
  {
    id: 'phy-q5-3',
    subjectId: 'physics',
    chapterId: 'phy-ch5',
    title: '滑块碰细杆反弹与摩擦力矩制动',
    type: 'calc',
    source: '真题',
    sourceDetail: '2016-2017冬A 大学物理1 #20',
    difficulty: 3,
    tags: ['角动量守恒', '细杆转动'],
    prompt:
      '长为 $l$、质量为 $m_1$ 的均匀细杆放在粗糙水平桌面上（动摩擦因数为 $\\mu$），可绕通过杆中心的竖直轴转动。质量为 $m_2$ 的滑块以速度 $v_0$ 垂直于杆端撞击杆端，并以速率 $u$ 反向弹回。求碰撞后细杆在桌面上转动多久停止。',
    answer: '$t=\\dfrac{2m_2(v_0+u)}{\\mu m_1 g}$',
    analysis:
      '1. **碰撞瞬间系统角动量守恒**（取撞前滑块绕轴方向为正）：\n   $$m_2v_0\\cdot\\frac{l}{2}=L_{\\text{杆}}-m_2u\\cdot\\frac{l}{2} \\implies L_{\\text{杆}}=\\frac{1}{2}m_2(v_0+u)l.$$\n   （注意反向弹回是**负号**，移项变加号！）\n2. **求均匀细杆绕中轴的摩擦力矩 $M_f$**：\n   细杆线密度 $\\lambda=\\frac{m_1}{l}$，利用对称性乘以 $2$：\n   $$M_f=2\\int_0^{l/2} r\\cdot(\\mu\\lambda g\\,dr)=2\\mu\\frac{m_1}{l}g\\cdot\\frac{(l/2)^2}{2}=\\frac{1}{4}\\mu m_1gl.$$\n3. **角动量定理求制动时间**：\n   $$M_ft=L_{\\text{杆}} \\implies t=\\frac{\\frac{1}{2}m_2(v_0+u)l}{\\frac{1}{4}\\mu m_1gl}=\\frac{2m_2(v_0+u)}{\\mu m_1g}.$$',
  },
  {
    id: 'phy-q5-4',
    subjectId: 'physics',
    chapterId: 'phy-ch5',
    title: '细棒套滑块自由滑动的角动量守恒',
    type: 'calc',
    source: '真题',
    sourceDetail: '2015-2016冬A 大学物理1 #23',
    difficulty: 2,
    tags: ['角动量守恒', '转动惯量变化'],
    prompt:
      '长为 $l$、转动惯量为 $J_0$ 的光滑细杆可绕过中心 $O$ 的竖直轴在水平面内自由转动。质量为 $m$ 的小环套在杆中点附近，开始时系统角速度为 $\\omega_0$。现小环自由沿杆滑至杆端（距轴 $l/2$），求此时杆的角速度 $\\omega$ 及系统动能变化。',
    answer: '$\\omega=\\dfrac{J_0}{J_0+\\frac{1}{4}ml^2}\\omega_0$；动能减小',
    analysis:
      '小环受杆的弹力及离心趋势均为系统内力，绕竖直转轴合外力矩为零，故**角动量守恒**：\n$$J_0\\omega_0=\\left(J_0+m\\left(\\frac{l}{2}\\right)^2\\right)\\omega \\implies \\omega=\\frac{J_0}{J_0+\\frac{1}{4}ml^2}\\omega_0.$$\n（因小环最初紧挨轴心，初始 $J_{\\text{环}}\\approx 0$。）\n注意小环滑到杆端后还具有径向速度 $v_r$，若忽略径向运动仅看转动动能，则 $E_{k\\text{转}}=\\dfrac{L^2}{2J}$ 因 $J$ 增大而减小，减少的转动动能转化为小环的径向动能。',
  },

  // ==================== 第6章 机械振动 ====================
  {
    id: 'phy-q6-1',
    subjectId: 'physics',
    chapterId: 'phy-ch6',
    title: '简谐振动动能与势能的变化频率',
    type: 'single',
    source: '真题',
    sourceDetail: '2013-2014冬A 大学物理1 #8',
    difficulty: 1,
    tags: ['振动能量', '频率'],
    prompt: '一质点做频率为 $\\nu$ 的简谐振动，则其动能随时间变化的频率为（ ）。',
    options: [
      { key: 'A', text: '$\\dfrac{\\nu}{2}$' },
      { key: 'B', text: '$\\nu$' },
      { key: 'C', text: '$2\\nu$' },
      { key: 'D', text: '$4\\nu$' },
    ],
    answer: 'C',
    analysis:
      '由 $v=-A\\omega\\sin(\\omega t+\\varphi_0)$ 得动能：\n$$E_k=\\frac{1}{2}m\\omega^2A^2\\sin^2(\\omega t+\\varphi_0)=\\frac{1}{4}m\\omega^2A^2\\bigl[1-\\cos(2\\omega t+2\\varphi_0)\\bigr].$$\n角频率变为 $2\\omega$，故频率为 **$2\\nu$**（一个振动周期内动能出现两次最大值与两次最小值）。选 **C**。',
  },
  {
    id: 'phy-q6-2',
    subjectId: 'physics',
    chapterId: 'phy-ch6',
    title: '势能等于总能一半的位置与最短时间',
    type: 'calc',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #23',
    difficulty: 2,
    tags: ['旋转矢量', '振动能量'],
    prompt:
      '一周期为 $T$、振幅为 $A$ 的简谐振子，求：(1) 势能等于总能量一半时的位移 $x$；(2) 振子从平衡位置运动到该位置的最短时间。',
    answer: '(1) $x=\\pm\\dfrac{\\sqrt{2}}{2}A$；(2) $t_{\\min}=\\dfrac{T}{8}$',
    analysis:
      '1. 由 $E_p=\\frac{1}{2}kx^2=\\frac{1}{2}E=\\frac{1}{2}\\left(\\frac{1}{2}kA^2\\right)$ 得：\n   $$x^2=\\frac{A^2}{2} \\implies x=\\pm\\frac{\\sqrt{2}}{2}A.$$\n2. 用**旋转矢量法**，平衡位置对应相位 $\\varphi=-\\frac{\\pi}{2}$（向 $+x$ 方向运动），到达 $x=+\\frac{\\sqrt{2}}{2}A$ 对应相位 $\\varphi=-\\frac{\\pi}{4}$。\n   转过的最小相角 $\\Delta\\varphi=\\frac{\\pi}{4}$，故最短时间：\n   $$t_{\\min}=\\frac{\\Delta\\varphi}{\\omega}=\\frac{\\pi/4}{2\\pi/T}=\\frac{T}{8}.$$',
  },
  {
    id: 'phy-q6-3',
    subjectId: 'physics',
    chapterId: 'phy-ch6',
    title: '三简谐振动同频率对称合成',
    type: 'fill',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #17',
    difficulty: 1,
    tags: ['振动合成', '旋转矢量'],
    prompt:
      '三个同方向、同频率简谐振动分别为 $x_1=A\\cos(\\omega t)$，$x_2=A\\cos\\left(\\omega t+\\dfrac{2\\pi}{3}\\right)$，$x_3=A\\cos\\left(\\omega t+\\dfrac{4\\pi}{3}\\right)$，其合振动方程为 $x=$ ______。',
    answer: '$0$',
    analysis:
      '三个旋转矢量振幅均为 $A$，相邻夹角均为 $\\frac{2\\pi}{3}$，首尾相接恰好构成一个**闭合的等边三角形**（或按三角恒等式 $\\cos\\theta+\\cos(\\theta+\\frac{2\\pi}{3})+\\cos(\\theta+\\frac{4\\pi}{3})=\\cos\\theta+2\\cos(\\theta+\\pi)\\cos\\frac{\\pi}{3}=\\cos\\theta-\\cos\\theta=0$），故合振幅为 $0$，合振动 $x=0$。',
  },
  {
    id: 'phy-q6-4',
    subjectId: 'physics',
    chapterId: 'phy-ch6',
    title: '已知初位置与初速度求振动方程',
    type: 'calc',
    source: '学习指导',
    sourceDetail: '《大学物理学习指导（第3版）》第6章 / 2011-2012冬 #22',
    difficulty: 2,
    tags: ['旋转矢量', '初相判定'],
    prompt:
      '质量 $m=0.5\\,\\text{kg}$ 的弹簧振子（$k=50\\,\\text{N/m}$），在 $t=0$ 时位于 $x_0=0.05\\,\\text{m}$ 处，速度 $v_0=-0.5\\sqrt{3}\\,\\text{m/s}$。求该简谐振动的运动学方程（SI 制）。',
    answer: '$x=0.10\\cos\\left(10t+\\dfrac{\\pi}{3}\\right)\\,\\text{m}$',
    analysis:
      '1. 角频率：$\\omega=\\sqrt{\\dfrac{k}{m}}=\\sqrt{\\dfrac{50}{0.5}}=10\\,\\text{rad/s}$。\n2. 振幅：\n   $$A=\\sqrt{x_0^2+\\frac{v_0^2}{\\omega^2}}=\\sqrt{0.05^2+\\left(\\frac{-0.5\\sqrt{3}}{10}\\right)^2}=\\sqrt{0.0025+0.0075}=0.10\\,\\text{m}.$$\n3. 初相：$\\cos\\varphi_0=\\dfrac{x_0}{A}=\\dfrac{0.05}{0.10}=\\dfrac{1}{2}$，且 $\\sin\\varphi_0=-\\dfrac{v_0}{\\omega A}=+\\dfrac{\\sqrt{3}}{2}>0$。\n   故 $\\varphi_0$ 在第一象限，**$\\varphi_0=\\dfrac{\\pi}{3}$**。\n4. 振动方程：$x=0.10\\cos\\left(10t+\\dfrac{\\pi}{3}\\right)\\,\\text{m}$。',
  },

  // ==================== 第7章 机械波 ====================
  {
    id: 'phy-q7-1',
    subjectId: 'physics',
    chapterId: 'phy-ch7',
    title: '形成驻波的另一列行波判定',
    type: 'single',
    source: '真题',
    sourceDetail: '2018-2019冬A 大学物理1 #10',
    difficulty: 1,
    tags: ['驻波', '波动方程'],
    prompt:
      '已知一列平面简谐波 $y_1=A\\cos(\\omega t-kx)$ 与另一列波 $y_2$ 叠加形成驻波，且 $x=0$ 处为波节，则 $y_2$ 应为（ ）。',
    options: [
      { key: 'A', text: '$A\\cos(\\omega t+kx)$' },
      { key: 'B', text: '$-A\\cos(\\omega t+kx)$' },
      { key: 'C', text: '$A\\cos(\\omega t-kx+\\pi)$' },
      { key: 'D', text: '$-A\\cos(\\omega t-kx)$' },
    ],
    answer: 'B',
    analysis:
      '形成驻波必须满足两列波**等幅、同频、相向传播**，故 $y_2$ 必须是 $\\pm A\\cos(\\omega t+kx)$ 形式（排除 C、D）。\n又要求 $x=0$ 处为波节（合位移恒为 $0$）：\n- 若选 B：$y_1+y_2=A\\cos(\\omega t-kx)-A\\cos(\\omega t+kx)=2A\\sin(kx)\\sin(\\omega t)$，在 $x=0$ 时 $\\sin 0=0$，满足波节条件！\n- 若选 A：$y_1+y_2=2A\\cos(kx)\\cos(\\omega t)$，$x=0$ 处为波腹。\n故选 **B**。',
  },
  {
    id: 'phy-q7-2',
    subjectId: 'physics',
    chapterId: 'phy-ch7',
    title: '固定端反射形成驻波与波节位置',
    type: 'calc',
    source: '真题',
    sourceDetail: '2012-2013冬A 大学物理1 #25',
    difficulty: 2,
    tags: ['半波损失', '驻波'],
    prompt:
      '一平面简谐波 $y_1=0.05\\cos(20\\pi t-2\\pi x)\\,(\\text{m})$ 沿绳向右传播，在 $x=1\\,\\text{m}$ 处遇到**固定端**发生全反射。求：(1) 反射波方程 $y_2$；(2) 合成驻波方程；(3) 距固定端最近的波腹位置。',
    answer: '(1) $y_2=-0.05\\cos(20\\pi t+2\\pi x-4\\pi)$ 即 $-0.05\\cos(20\\pi t+2\\pi x)$；(2) $y=0.10\\sin(2\\pi x)\\sin(20\\pi t)$；(3) $x=0.75\\,\\text{m}$',
    analysis:
      '1. **求反射波方程**（固定端有**半波损失**，相位突变 $\\pi$）：\n   入射波在 $x=1\\,\\text{m}$ 处振动为 $y_1(1,t)=0.05\\cos(20\\pi t-2\\pi)$。\n   反射波在 $x=1\\,\\text{m}$ 处须反相：$y_2(1,t)=-0.05\\cos(20\\pi t-2\\pi)$。\n   向左传到坐标 $x$ 需滞后时间 $\\Delta t=\\dfrac{1-x}{u}$，而 $u=\\dfrac{\\omega}{k}=\\dfrac{20\\pi}{2\\pi}=10\\,\\text{m/s}$：\n   $$y_2(x,t)=-0.05\\cos\\left[20\\pi\\left(t-\\frac{1-x}{10}\\right)-2\\pi\\right]=-0.05\\cos(20\\pi t+2\\pi x-4\\pi)=-0.05\\cos(20\\pi t+2\\pi x).$$\n2. **驻波方程**（和差化积）：\n   $$y=y_1+y_2=0.05\\bigl[\\cos(20\\pi t-2\\pi x)-\\cos(20\\pi t+2\\pi x)\\bigr]=0.10\\sin(2\\pi x)\\sin(20\\pi t).$$\n3. **波长** $\\lambda=\\dfrac{2\\pi}{k}=1\\,\\text{m}$。固定端 $x=1\\,\\text{m}$ 是波节，距其最近的波腹在其左侧 $\\dfrac{\\lambda}{4}=0.25\\,\\text{m}$ 处，即 **$x=0.75\\,\\text{m}$**。',
  },
  {
    id: 'phy-q7-3',
    subjectId: 'physics',
    chapterId: 'phy-ch7',
    title: '球面波平均能流密度与距离关系',
    type: 'fill',
    source: '真题',
    sourceDetail: '2011-2012冬A 大学物理1 #16',
    difficulty: 1,
    tags: ['波强', '球面波'],
    prompt:
      '一无吸收介质中的点波源向外发射球面波，在距波源 $r_1=2\\,\\text{m}$ 处测得平均能流密度为 $I_1$。则在距波源 $r_2=6\\,\\text{m}$ 处的平均能流密度 $I_2=$ ______，质点振幅之比 $A_2/A_1=$ ______。',
    answer: '$\\dfrac{I_1}{9}$；$\\dfrac{1}{3}$',
    analysis:
      '无吸收球面波总平均能流 $P$ 恒定，$I=\\dfrac{P}{4\\pi r^2}\\propto\\dfrac{1}{r^2}$，故\n$$\\frac{I_2}{I_1}=\\left(\\frac{r_1}{r_2}\\right)^2=\\left(\\frac{2}{6}\\right)^2=\\frac{1}{9}\\implies I_2=\\frac{I_1}{9}.$$\n又 $I\\propto A^2$，所以 $A\\propto\\dfrac{1}{r}$，即 $\\dfrac{A_2}{A_1}=\\dfrac{r_1}{r_2}=\\dfrac{1}{3}$。',
  },
  {
    id: 'phy-q7-4',
    subjectId: 'physics',
    chapterId: 'phy-ch7',
    title: '多普勒效应（火车迎面鸣笛）',
    type: 'calc',
    source: '真题',
    sourceDetail: '2011-2012冬A 大学物理1 #18 改编',
    difficulty: 1,
    tags: ['多普勒效应'],
    prompt:
      '一列火车以 $v_S=20\\,\\text{m/s}$ 的速度向静止站在站台上的观察者驶来，汽笛频率为 $\\nu=640\\,\\text{Hz}$（声速 $u=340\\,\\text{m/s}$）。求火车接近时和远离后观察者听到的频率。',
    answer: '接近时 $680\\,\\text{Hz}$；远离时 $604.4\\,\\text{Hz}$',
    analysis:
      '观察者静止（$v_O=0$），套多普勒公式：\n- **接近时**（频率升高，分母取减号）：\n  $$\\nu_1=\\frac{u}{u-v_S}\\nu=\\frac{340}{340-20}\\times 640=680\\,\\text{Hz}.$$\n- **远离时**（频率降低，分母取加号）：\n  $$\\nu_2=\\frac{u}{u+v_S}\\nu=\\frac{340}{340+20}\\times 640=\\frac{340\\times 64}{36}\\approx 604.4\\,\\text{Hz}.$$',
  },
  {
    id: 'phy-q7-5',
    subjectId: 'physics',
    chapterId: 'phy-ch7',
    title: '不同振幅相向传播波的叠加计算',
    type: 'calc',
    source: '真题',
    sourceDetail: '2015-2016冬A 大学物理1 #25',
    difficulty: 2,
    tags: ['波的叠加', '简谐振动合成'],
    prompt:
      '两列波 $y_1=0.04\\cos(4\\pi t-2\\pi x)$ 与 $y_2=0.03\\cos(4\\pi t+2\\pi x)$（SI 制）在绳上相遇。求 $x=\\dfrac{1}{8}\\,\\text{m}$ 处质点的合振动振幅及最大速度。',
    answer: '$A=0.05\\,\\text{m}$；$v_{\\max}=0.2\\pi\\approx 0.628\\,\\text{m/s}$',
    analysis:
      '因为两列波振幅不相等（$0.04\\ne 0.03$），不能直接写成纯驻波！直接代入 $x=\\dfrac{1}{8}\\,\\text{m}$：\n$$y_1=0.04\\cos\\left(4\\pi t-\\frac{\\pi}{4}\\right),\\qquad y_2=0.03\\cos\\left(4\\pi t+\\frac{\\pi}{4}\\right).$$\n两者相位差 $\\Delta\\varphi=\\dfrac{\\pi}{4}-\\left(-\\dfrac{\\pi}{4}\\right)=\\dfrac{\\pi}{2}$（正交！）。\n由同频简谐振动合成公式：\n$$A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos\\frac{\\pi}{2}}=\\sqrt{0.04^2+0.03^2}=0.05\\,\\text{m}.$$\n最大速度 $v_{\\max}=A\\omega=0.05\\times 4\\pi=0.2\\pi\\approx 0.628\\,\\text{m/s}$。',
  },
];
