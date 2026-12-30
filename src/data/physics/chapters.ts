import { Chapter, SubjectInfo } from '../../types';

export const PHYSICS_CHAPTERS: Chapter[] = [
  {
    id: 'phy-ch1',
    subjectId: 'physics',
    number: '第1章',
    title: '质点运动学',
    shortTitle: '质点运动学',
    examWeight: '高频必考',
    summary:
      '位矢、位移、速度、加速度的微积分描述，两类运动学问题（求导与分离变量积分），自然坐标系下的切向/法向加速度与曲率半径，以及相对运动与约束关联速度。',
    knowledgePoints: [
      {
        title: '位矢、速度与加速度的矢量与微积分关系',
        content:
          '直角坐标系中 $\\vec{r}=x(t)\\vec{i}+y(t)\\vec{j}$。速度 $\\vec{v}=\\dfrac{d\\vec{r}}{dt}$，加速度 $\\vec{a}=\\dfrac{d\\vec{v}}{dt}=\\dfrac{d^2\\vec{r}}{dt^2}$。\n**速率** $v=|\\vec{v}|=\\dfrac{ds}{dt}$，注意 **$\\left|\\dfrac{d\\vec{v}}{dt}\\right|\\ne\\dfrac{dv}{dt}$**！前者是总加速度大小 $a$，后者只是切向加速度 $a_t$。',
        highlights: [
          '已知 $a=f(v)$ 或 $a=f(x)$ 时，务必利用 $a=\\dfrac{dv}{dt}=v\\dfrac{dv}{dx}$ 分离变量积分。',
          '求路程 $s$ 时要先检查速度 $v(t)$ 是否在区间内变号；若变号须分段对 $|v(t)|$ 积分。',
        ],
      },
      {
        title: '自然坐标系与圆周运动',
        content:
          '任意平面曲线运动中，加速度分解为：\n$$\\vec{a}=a_t\\vec{e}_t+a_n\\vec{e}_n=\\frac{dv}{dt}\\vec{e}_t+\\frac{v^2}{\\rho}\\vec{e}_n,$$\n其中 $\\rho$ 为轨道**曲率半径**，总加速度大小 $a=\\sqrt{a_t^2+a_n^2}$。',
        highlights: [
          '斜抛运动**最高点**处 $a_t=0$、$a_n=g$、$v=v_0\\cos\\theta_0$，故曲率半径 $\\rho=\\dfrac{v_0^2\\cos^2\\theta_0}{g}$！',
          '任意圆周运动角量与线量关系：$v=r\\omega$，$a_t=r\\alpha$，$a_n=r\\omega^2$。',
        ],
      },
      {
        title: '运动约束（如岸上拉船）与相对运动',
        content:
          '涉及不可伸长绳子约束的问题，先写出**几何长度关系**（如 $l=\\sqrt{x^2+h^2}$），再对时间 $t$ 求导！注意收绳速率是 $-\\dfrac{dl}{dt}=v_0$，而船速 $v_\\text{船}=-\\dfrac{dx}{dt}=\\dfrac{v_0}{\\cos\\theta}$。',
        warning:
          '切勿把船速误写成 $v_0\\cos\\theta$！正确投影关系是**船速在绳方向上的分量等于收绳速率**：$v_\\text{船}\\cos\\theta=v_0$。',
      },
    ],
    formulas: [
      { name: '速度与加速度定义', latex: '\\vec{v}=\\frac{d\\vec{r}}{dt},\\quad \\vec{a}=\\frac{d\\vec{v}}{dt}=v\\frac{dv}{dx}\\text{（一维）}' },
      { name: '自然坐标加速度', latex: 'a_t=\\frac{dv}{dt},\\quad a_n=\\frac{v^2}{\\rho},\\quad a=\\sqrt{a_t^2+a_n^2}' },
      { name: '抛体最高点曲率半径', latex: '\\rho_{\\text{顶}}=\\frac{v_0^2\\cos^2\\theta_0}{g}' },
      { name: '角量运动学关系', latex: '\\omega=\\frac{d\\theta}{dt},\\quad \\alpha=\\frac{d\\omega}{dt},\\quad v=r\\omega' },
      { name: '伽利略速度变换', latex: '\\vec{v}_{\\text{绝}}=\\vec{v}_{\\text{相}}+\\vec{v}_{\\text{牵}}' },
    ],
    pitfalls: [
      '混淆“平均速度大小” $|\\Delta\\vec{r}|/\\Delta t$ 与“平均速率” $\\Delta s/\\Delta t$。',
      '斜拉小船问题中船速是 $v_0/\\cos\\theta$（越靠近岸越快，变加速！），不是 $v_0\\cos\\theta$。',
      '遇到 $a=f(x)$ 求 $v(x)$ 时忘记用 $a=v\\frac{dv}{dx}$。',
    ],
  },
  {
    id: 'phy-ch2',
    subjectId: 'physics',
    number: '第2章',
    title: '牛顿运动定律',
    shortTitle: '牛顿运动定律',
    examWeight: '重点掌握',
    summary:
      '牛顿三定律、常见力（重力、弹力、摩擦力、万有引力）与隔离体受力分析、连接体与圆锥摆动力学、曲线运动切法向方程及非惯性系惯性力。',
    knowledgePoints: [
      {
        title: '牛顿第二定律的分量形式',
        content:
          '$\\vec{F}=\\dfrac{d\\vec{p}}{dt}$，当质量恒定时 $\\vec{F}=m\\vec{a}$。\n- 直角坐标：$F_x=ma_x,\\; F_y=ma_y$；\n- 自然坐标：$F_t=m\\dfrac{dv}{dt},\\; F_n=m\\dfrac{v^2}{\\rho}$。',
      },
      {
        title: '连接体、滑轮与弹簧秤读数',
        content:
          '对每个物体分别画隔离体受力图，注意轻绳张力处处相等、轻弹簧两端弹力相等、弹簧秤读数等于其所受**单端拉力**（绝不是两端拉力相加！）。\n阿特伍德机（光滑轻滑轮挂 $m_1,m_2$）：$a=\\dfrac{|m_1-m_2|}{m_1+m_2}g$，$T=\\dfrac{2m_1m_2}{m_1+m_2}g$，挂钩处弹簧秤示数 $2T=\\dfrac{4m_1m_2}{m_1+m_2}g$。',
      },
      {
        title: '静摩擦与滑动摩擦的临界判定',
        content:
          '物体受力随时间变化时，先判断物体何时开始滑动：令外力等于最大静摩擦力 $f_{\\max}=\\mu_s N$ 求出启动时刻 $t_0$。在 $t<t_0$ 时加速度 $a=0$，静摩擦力等于外力；$t>t_0$ 后才按动摩擦 $f=\\mu_k N$ 列牛顿第二定律并积分！',
      },
      {
        title: '非惯性系与惯性力',
        content:
          '相对于以加速度 $\\vec{a}_0$ 运动的参考系，需给研究对象虚拟一个**惯性力** $\\vec{F}_i=-m\\vec{a}_0$，即可沿用 $\\vec{F}+\\vec{F}_i=m\\vec{a}\'$（电梯失重/超重问题秒杀！）。',
      },
    ],
    formulas: [
      { name: '牛顿第二定律', latex: '\\sum\\vec{F}=m\\vec{a}' },
      { name: '滑动摩擦力', latex: 'f=\\mu N' },
      { name: '阿特伍德机张力与秤示数', latex: 'T=\\frac{2m_1m_2}{m_1+m_2}g,\\quad F_{\\text{秤}}=2T=\\frac{4m_1m_2}{m_1+m_2}g' },
      { name: '圆锥摆周期', latex: 'T=2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}' },
      { name: '惯性力', latex: '\\vec{F}_i=-m\\vec{a}_0' },
    ],
    pitfalls: [
      '不要忘记“法向力”指向曲率中心，且大小等于 $m v^2/\\rho$（有时需先求 $\\vec{v}$ 与 $\\vec{a}$ 再投影）。',
      '变力拉物体从静止开始运动时，**不要从 $t=0$ 直接积分动摩擦方程**，必须先求启动时刻 $t_0$！',
      '弹簧秤读数等于一端的拉力 $T$，而滑轮上方悬挂的秤受到两段绳向下拉，读数是 $2T$。',
    ],
  },
  {
    id: 'phy-ch3',
    subjectId: 'physics',
    number: '第3章',
    title: '功和能',
    shortTitle: '功和能',
    examWeight: '高频必考',
    summary:
      '变力做功的线积分、功率、动能定理、保守力与势能（重力、弹性、万有引力势能）、功能原理与机械能守恒定律，以及典型综合模型（链条滑落、圆环轨道、陨石落向地球）。',
    knowledgePoints: [
      {
        title: '变力做功与动能定理',
        content:
          '功定义为曲线积分 $W=\\int_A^B \\vec{F}\\cdot d\\vec{r}$。对质点或质点系：\n$$W_{\\text{外}}+W_{\\text{内}}=\\Delta E_k=\\frac{1}{2}mv_2^2-\\frac{1}{2}mv_1^2.$$',
        highlights: [
          '质点系中**内力总功不一定为零**（如一对滑动摩擦力做的总功 $W_f=-f\\cdot s_{\\text{相对}}<0$）。',
        ],
      },
      {
        title: '保守力、势能与功能原理',
        content:
          '保守力做功与路径无关，等于势能增量的负值：$W_保=-\\Delta E_p$。\n三大常见势能：\n- 重力势能：$E_p=mgh$；\n- 弹性势能：$E_p=\\frac{1}{2}kx^2$；\n- 万有引力势能（取无穷远为零点）：$E_p=-G\\dfrac{Mm}{r}$。\n**功能原理**：$W_{\\text{外}}+W_{\\text{非保内}}=\\Delta(E_k+E_p)=\\Delta E$。\n当 $W_{\\text{外}}+W_{\\text{非保内}}=0$ 时，**机械能守恒**：$E_{k1}+E_{p1}=E_{k2}+E_{p2}$。',
      },
      {
        title: '竖直圆环轨道与弹簧能量模型',
        content:
          '竖直光滑圆环轨道内滑行，由机械能守恒和最高/最低点牛顿第二定律，最低点与最高点的轨道弹力之差恒为 **$N_{\\text{底}}-N_{\\text{顶}}=6mg$**（只要能完整通过最高点！）。\n物体自由落体撞击竖直弹簧时，**动能最大位置不是刚接触弹簧瞬间，而是合力为零（$kx=mg$）的平衡位置！**',
      },
    ],
    formulas: [
      { name: '变力做功与功率', latex: 'W=\\int_A^B\\vec{F}\\cdot d\\vec{r},\\quad P=\\vec{F}\\cdot\\vec{v}' },
      { name: '动能定理', latex: 'W_{\\text{总}}=\\Delta E_k' },
      { name: '功能原理', latex: 'W_{\\text{外}}+W_{\\text{非保内}}=\\Delta E_k+\\Delta E_p' },
      { name: '万有引力势能', latex: 'E_p=-G\\frac{Mm}{r}\\quad(E_p(\\infty)=0)' },
      { name: '地球表面重力加速度代换', latex: 'GM=gR^2' },
    ],
    pitfalls: [
      '拉链条或缓慢提起物体时，“缓慢”意味着动能变化 $\\Delta E_k=0$，外力功等于势能增量（+克服摩擦功）。',
      '用动能定理分析曲面摩擦功时，重力功只与高度差有关，支持力始终垂直速度不做功。',
      '处理陨石落向地球等大尺度运动，绝不能用 $mgh$，必须用 $-GMm/r$ 配合 $GM=gR^2$！',
    ],
  },
  {
    id: 'phy-ch4',
    subjectId: 'physics',
    number: '第4章',
    title: '动量',
    shortTitle: '动量与质心',
    examWeight: '高频必考',
    summary:
      '冲量与动量定理、质点系动量守恒定律（含分方向守恒与反冲）、碰撞（完全弹性/非弹性）、变质量问题（砂子落传送带）以及质心运动与人船模型。',
    knowledgePoints: [
      {
        title: '冲量与动量定理',
        content:
          '冲量 $\\vec{I}=\\int_{t_1}^{t_2}\\vec{F}\\,dt$（矢量！）。质点动量定理：$\\vec{I}=\\vec{p}_2-\\vec{p}_1=m\\vec{v}_2-m\\vec{v}_1$。\n计算二维问题时务必先建立坐标系并**注意正负号**，总冲量大小 $I=\\sqrt{I_x^2+I_y^2}$。',
      },
      {
        title: '动量守恒与分方向守恒',
        content:
          '当合外力为零（$\\sum\\vec{F}_{\\text{外}}=0$）或某方向合外力为零（如水平方向光滑）时，系统总动量（或该方向分量）守恒。\n在碰撞、爆炸等极短时间内，内力远大于外力（如重力/普通摩擦），可近似认为动量守恒。',
      },
      {
        title: '人船模型与反冲（质心位置不变）',
        content:
          '系统初始静止且水平方向合外力为零时，质心水平位置保持不变：$m_1x_1+m_2x_2=\\text{const}$，故**位移关系**：$m_1\\Delta x_1+m_2\\Delta x_2=0$（反向移动）。\n常用技巧：设船后退距离为 $x$，则人（或狗、炮弹）相对地面的位移为 $L-x$（其中 $L$ 为相对船的位移）！',
      },
      {
        title: '连续变质量问题（砂子落传送带）',
        content:
          '传送带以恒速 $v$ 运动，砂子以质量流率 $\\mu=\\dfrac{dm}{dt}$ 垂直落下并随带共速。在时间 $dt$ 内砂子获得动量 $dp=v\\,dm$，所需水平外力为 $F=v\\dfrac{dm}{dt}$；外力功率 $P_{\\text{外}}=Fv=v^2\\dfrac{dm}{dt}$，其中**一半**转化为砂子动能 $\\frac{1}{2}v^2\\frac{dm}{dt}$，另一半因摩擦生热耗散！',
      },
    ],
    formulas: [
      { name: '动量定理', latex: '\\vec{I}=\\int_{t_1}^{t_2}\\vec{F}\\,dt=m\\vec{v}_2-m\\vec{v}_1' },
      { name: '动量守恒定律', latex: '\\sum m_i\\vec{v}_{i0}=\\sum m_i\\vec{v}_i' },
      { name: '质心位置', latex: '\\vec{r}_c=\\frac{\\sum m_i\\vec{r}_i}{\\sum m_i}' },
      { name: '人船模型反冲位移', latex: 'm_1\\Delta x_1+m_2\\Delta x_2=0' },
      { name: '传送带落砂推力与功率', latex: 'F=v\\frac{dm}{dt},\\quad P_{\\text{外}}=v^2\\frac{dm}{dt}' },
    ],
    pitfalls: [
      '炮车/斜面滑道反冲问题中，**相对速度必须先换成对地速度**再列水平动量守恒！',
      '子弹射木块这类非弹性碰撞过程中**机械能不守恒**（损失大量热能），只能用动量守恒求共速，再用功能原理求相对滑行距离。',
      '变质量传送带题中，**外力做功有一半变成内能**，切勿直接用动能增量算电机功率！',
    ],
  },
  {
    id: 'phy-ch5',
    subjectId: 'physics',
    number: '第5章',
    title: '刚体的定轴转动',
    shortTitle: '刚体定轴转动',
    examWeight: '高频必考',
    summary:
      '转动惯量（积分与平行轴定理）、力矩与转动定律、转动动能与力矩做功、角动量与角动量守恒（子弹打棒/滑块碰杆/滑冰者），是力学大题压轴重镇。',
    knowledgePoints: [
      {
        title: '转动惯量与平行轴定理',
        content:
          '刚体绕定轴的转动惯量 $J=\\int r^2\\,dm$。\n**平行轴定理**：若质心轴转动惯量为 $J_c$，平行且相距 $d$ 的新轴转动惯量为 **$J=J_c+md^2$**。\n**必背常用值**：\n- 细棒（长 $l$）：绕中心 $\\frac{1}{12}ml^2$；绕端点 $\\frac{1}{3}ml^2$。\n- 均匀圆盘/实心圆柱（半径 $R$）：绕中心轴 $\\frac{1}{2}mR^2$。\n- 薄圆环/圆柱壳：绕中心轴 $mR^2$。\n- 实心球：绕直径 $\\frac{2}{5}mR^2$。',
      },
      {
        title: '力矩与定轴转动定律',
        content:
          '力矩 $M=rF\\sin\\theta$。定轴转动定律：$M=J\\beta$（其中 $\\beta=\\dfrac{d\\omega}{dt}$ 为角加速度）。\n**连接体综合**（如滑轮/组合轮挂重物）：对重物列 $mg-T=ma$，对轮列 $TR=J\\beta$，补充绳不打滑条件 **$a=R\\beta$**，联立秒解！',
      },
      {
        title: '角动量定理与角动量守恒',
        content:
          '质点对转轴的角动量 $L=mrv\\sin\\theta$；刚体角动量 $L=J\\omega$。\n冲量矩与角动量定理：$\\int_{t_1}^{t_2}M\\,dt=J\\omega_2-J\\omega_1$。\n当合外力矩 $M_{\\text{外}}=0$ 时，系统总角动量守恒：$J_1\\omega_1=J_2\\omega_2$。',
        highlights: [
          '质点（子弹/滑块）与绕轴转动的棒/盘碰撞瞬间，合外力矩为零（转轴支持力过轴、力矩为零），**角动量守恒**，但**动量不守恒**（转轴有未知冲力）！',
          '若随后存在恒定摩擦力矩 $M_f$ 使系统减速停止，直接套角动量定理 $M_f t = L_0$ 即可秒求停止时间 $t$！',
        ],
      },
    ],
    formulas: [
      { name: '平行轴定理', latex: 'J=J_c+md^2' },
      { name: '转动定律', latex: 'M=J\\beta=J\\frac{d\\omega}{dt}' },
      { name: '转动动能与力矩功', latex: 'E_k=\\frac{1}{2}J\\omega^2,\\quad W=\\int_{\\theta_1}^{\\theta_2}M\\,d\\theta' },
      { name: '角动量与守恒', latex: 'L=J\\omega+\\sum m_ir_iv_{i\\perp},\\quad \\sum M_{\\text{外}}=0\\Rightarrow L=\\text{const}' },
      { name: '角动量定理（恒力矩制动）', latex: '\\int M\\,dt=\\Delta L \\implies M_f t=J\\omega_0' },
      { name: '均匀圆盘滑动摩擦力矩', latex: 'M_f=\\int_0^R r(\\mu\\sigma g\\,2\\pi r\\,dr)=\\frac{2}{3}\\mu MgR' },
    ],
    pitfalls: [
      '粗糙桌面上均匀圆盘的摩擦力矩是 **$\\frac{2}{3}\\mu MgR$**（积分得出），绝不是 $\\mu MgR$ 或 $\\frac{1}{2}\\mu MgR$！',
      '子弹射入细棒瞬间动量**不守恒**（轴心有反冲力），应列**角动量守恒**；若棒是自由静止在光滑水平面，则绕质心同时守恒动量与角动量。',
      '有质量的滑轮两侧绳张力 **$T_1\\ne T_2$**！不要习惯性写成相等。',
    ],
  },
  {
    id: 'phy-ch6',
    subjectId: 'physics',
    number: '第6章',
    title: '机械振动',
    shortTitle: '机械振动',
    examWeight: '高频必考',
    summary:
      '简谐振动动力学方程与运动学表达式、旋转矢量法求初相与时间、简谐振动的能量及变化频率、同方向同频率简谐振动的合成（含多振动矢量叠加）。',
    knowledgePoints: [
      {
        title: '简谐振动的特征与方程',
        content:
          '动力学方程：$\\dfrac{d^2x}{dt^2}+\\omega^2x=0$。\n运动学方程：$x=A\\cos(\\omega t+\\varphi_0)$；速度 $v=-A\\omega\\sin(\\omega t+\\varphi_0)$；加速度 $a=-\\omega^2x$。\n弹簧振子：$\\omega=\\sqrt{\\dfrac{k}{m}}$，$T=2\\pi\\sqrt{\\dfrac{m}{k}}$。',
      },
      {
        title: '旋转矢量法求初相 $\\varphi_0$ 与最短时间',
        content:
          '1. 在圆周上找 $t=0$ 时投影在 $x_0$ 的两个点（上半圆对应 $v_0<0$，即 $\\varphi_0\\in(0,\\pi)$；下半圆对应 $v_0>0$，即 $\\varphi_0\\in(-\\pi,0)$）！\n2. 记忆口诀：**“正半负速度，相位一二象限；正速度在下半圆，相位三四象限（取负角）。”**\n3. 求两位置间最短时间 $\\Delta t=\\dfrac{\\Delta\\varphi}{\\omega}$。',
      },
      {
        title: '简谐振动的能量',
        content:
          '动能 $E_k=\\frac{1}{2}m\\omega^2A^2\\sin^2(\\omega t+\\varphi_0)$，势能 $E_p=\\frac{1}{2}kA^2\\cos^2(\\omega t+\\varphi_0)$，总机械能 **$E=\\frac{1}{2}kA^2$**。\n因为 $\\cos^2\\theta=\\frac{1+\\cos 2\\theta}{2}$，动能和势能的周期是振动周期的**一半**（$T/2$），频率是振动频率的 **2 倍（$2\\nu$）**！',
      },
      {
        title: '同方向同频率简谐振动的合成',
        content:
          '利用旋转矢量平行四边形法则：$A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos(\\varphi_2-\\varphi_1)}$，初相 $\\tan\\varphi=\\dfrac{A_1\\sin\\varphi_1+A_2\\sin\\varphi_2}{A_1\\cos\\varphi_1+A_2\\cos\\varphi_2}$。\n特例：三个等幅、相位依次差 $\\frac{2\\pi}{3}$ 的简谐振动合成，矢量构成等边三角形，合振幅为 **$0$**！',
      },
    ],
    formulas: [
      { name: '简谐振动方程', latex: 'x=A\\cos(\\omega t+\\varphi_0),\\quad \\omega=2\\pi\\nu=\\frac{2\\pi}{T}' },
      { name: '振幅与初相计算', latex: 'A=\\sqrt{x_0^2+\\frac{v_0^2}{\\omega^2}},\\quad \\tan\\varphi_0=-\\frac{v_0}{\\omega x_0}' },
      { name: '振动能量', latex: 'E=E_k+E_p=\\frac{1}{2}kA^2=\\frac{1}{2}m\\omega^2A^2' },
      { name: '两同频同向合成振幅', latex: 'A=\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\varphi}' },
    ],
    pitfalls: [
      '用 $\\tan\\varphi_0=-\\frac{v_0}{\\omega x_0}$ 算完反正切后，**一定要用 $x_0$ 和 $v_0$ 的符号检查象限**（旋转矢量法最不易出错！）。',
      '读图写振动方程时，注意看清楚纵坐标单位（cm 还是 m）以及 $t=0$ 时刻切线斜率正负（代表 $v_0$ 正负）。',
      '动能/势能变化频率是 **$2\\nu$**，不要误答为 $\\nu$。',
    ],
  },
  {
    id: 'phy-ch7',
    subjectId: 'physics',
    number: '第7章',
    title: '机械波',
    shortTitle: '机械波',
    examWeight: '高频必考',
    summary:
      '平面简谐波方程（正负方向判定）、相位差与波程差、波的能量与平均能流密度、波的干涉与驻波（含固定端/自由端反射与半波损失）、以及多普勒效应。',
    knowledgePoints: [
      {
        title: '平面简谐波方程与波形平移',
        content:
          '已知原点处振动 $y_0(t)=A\\cos(\\omega t+\\varphi_0)$：\n- 沿 **$+x$ 方向**传播：$y(x,t)=A\\cos\\left[\\omega\\left(t-\\dfrac{x}{u}\\right)+\\varphi_0\\right]=A\\cos\\left[2\\pi\\left(\\dfrac{t}{T}-\\dfrac{x}{\\lambda}\\right)+\\varphi_0\\right]$；\n- 沿 **$-x$ 方向**传播：$y(x,t)=A\\cos\\left[\\omega\\left(t+\\dfrac{x}{u}\\right)+\\varphi_0\\right]$。\n波速 $u=\\lambda\\nu=\\dfrac{\\omega}{k}$。同一时刻两点相位差：$|\\Delta\\varphi|=\\dfrac{2\\pi}{\\lambda}|x_2-x_1|$。',
      },
      {
        title: '波的能量与能流密度（波强）',
        content:
          '体积元内动能与势能**同相增减**（和机械振动相反！），同时达到最大、同时为零，故机械能不守恒。\n平均能流密度（波强）：$I=\\dfrac{1}{2}\\rho A^2\\omega^2 u$。球面波在无吸收介质中，平均能流 $P$ 恒定，故 **$I=\\dfrac{P}{4\\pi r^2}\\propto\\dfrac{1}{r^2}$**，振幅 $A\\propto\\dfrac{1}{r}$！',
      },
      {
        title: '驻波与反射半波损失',
        content:
          '两列振幅相同、频率相同、相向传播的波叠加形成驻波：\n$$y=2A\\cos\\left(\\frac{2\\pi x}{\\lambda}\\right)\\cos(\\omega t).$$\n- 相邻两波节（或两波腹）间距均为 **$\\dfrac{\\lambda}{2}$**；波节与相邻波腹间距为 $\\dfrac{\\lambda}{4}$。\n- **反射规律**：波疏 $\\to$ 波密介质（或**固定端**）反射发生**半波损失**（相位突变 $\\pi$，反射点为**波节**）；波密 $\\to$ 波疏（或**自由端**）反射无半波损失（反射点为**波腹**）。',
      },
      {
        title: '多普勒效应',
        content:
          '统一公式：$\\nu\'=\\dfrac{u\\pm v_O}{u\\mp v_S}\\nu$。\n记忆铁律：**“互相靠近频率升高（分子取 $+$，分母取 $-$）；互相远离频率降低（分子取 $-$，分母取 $+$）。”**',
      },
    ],
    formulas: [
      { name: '平面简谐波方程（±x）', latex: 'y=A\\cos\\left[\\omega\\left(t\\mp\\frac{x}{u}\\right)+\\varphi_0\\right]' },
      { name: '相位差与间距', latex: '\\Delta\\varphi=\\frac{2\\pi}{\\lambda}\\Delta x,\\quad u=\\lambda\\nu' },
      { name: '波强（平均能流密度）', latex: 'I=\\frac{1}{2}\\rho A^2\\omega^2 u,\\quad I_{\\text{球}}=\\frac{P}{4\\pi r^2}' },
      { name: '多普勒效应', latex: '\\nu\'=\\frac{u\\pm v_O}{u\\mp v_S}\\nu' },
      { name: '干涉加强/减弱条件', latex: '\\Delta\\varphi=2k\\pi\\text{（加强）},\\quad (2k+1)\\pi\\text{（减弱）}' },
    ],
    pitfalls: [
      '波动方程中，**$t$ 与 $x$ 同号向 $-x$ 传，异号向 $+x$ 传**！读图确定质点速度方向可用“沿波传播方向上坡向下、下坡向上”。',
      '波的反射写反射波方程时，不仅传播方向符号反转，而且固定端反射还需加上 $\\pi$（或整体加负号）！',
      '判断两波相加某点合振动时，若两列波振幅**不相等**，不能直接套纯驻波公式，而是把该点坐标 $x_0$ 代入两波方程做同频简谐振动合成！',
    ],
  },
  {
    id: 'phy-ch14',
    subjectId: 'physics',
    number: '第14章',
    title: '气体分子运动论',
    shortTitle: '气体分子运动论',
    examWeight: '高频必考',
    summary:
      '理想气体状态方程与压强/温度统计公式、自由度与能量均分定理、理想气体内能、麦克斯韦速率分布函数与三种特征速率、以及平均自由程与平均碰撞频率。',
    knowledgePoints: [
      {
        title: '理想气体压强、温度与能量均分',
        content:
          '状态方程：$pV=\\nu RT=\\dfrac{m}{M}RT$，且 $p=nkT$（$k=R/N_A$ 为玻尔兹曼常数）。\n压强统计公式：$p=\\dfrac{1}{3}nm\\overline{v^2}=\\dfrac{2}{3}n\\bar{\\varepsilon}_t$。\n温度统计意义：$\\bar{\\varepsilon}_t=\\dfrac{3}{2}kT$（**平均平动动能只与温度 $T$ 有关，与气体种类无关！**）。\n能量均分定理：分子每个自由度分配平均动能 $\\frac{1}{2}kT$。单原子 $i=3$（He, Ar），刚性双原子 $i=5$（H₂, O₂, N₂），刚性多原子 $i=6$（H₂O, CH₄）。',
      },
      {
        title: '麦克斯韦速率分布与三种速率',
        content:
          '分布函数 $f(v)=\\dfrac{dN}{N\\,dv}$ 表示速率在 $v$ 附近的单位速率间隔内分子数占总分子数的比率。归一化条件：$\\int_0^\\infty f(v)\\,dv=1$。\n三种速率大小顺序：**$v_p < \\bar{v} < v_{\\text{rms}}$**（最概然速率 $<$ 平均速率 $<$ 方均根速率），比例约 $1.41 : 1.60 : 1.73$。',
      },
      {
        title: '平均自由程与平均碰撞频率',
        content:
          '$\\bar{\\lambda}=\\dfrac{1}{\\sqrt{2}\\pi d^2 n}=\\dfrac{kT}{\\sqrt{2}\\pi d^2 p}$，$\\bar{Z}=\\dfrac{\\bar{v}}{\\bar{\\lambda}}=\\sqrt{2}\\pi d^2 n\\bar{v}$。\n**高频判断结论**：\n- **等容过程**（$n$ 不变）：$\\bar{\\lambda}$ 不变，$\\bar{Z}\\propto\\sqrt{T}$；\n- **等压过程**（$p$ 不变，$n\\propto T^{-1}$）：$\\bar{\\lambda}\\propto T$，$\\bar{Z}\\propto T^{-1/2}$！',
      },
    ],
    formulas: [
      { name: '压强与平均平动动能', latex: 'p=nkT=\\frac{1}{3}nm\\overline{v^2}=\\frac{2}{3}n\\bar{\\varepsilon}_t' },
      { name: '理想气体内能', latex: 'E=\\frac{i}{2}\\nu RT=\\frac{i}{2}\\frac{m}{M}RT' },
      { name: '三种特征速率', latex: 'v_p=\\sqrt{\\frac{2RT}{M}},\\; \\bar{v}=\\sqrt{\\frac{8RT}{\\pi M}},\\; v_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}' },
      { name: '平均自由程与碰撞频率', latex: '\\bar{\\lambda}=\\frac{kT}{\\sqrt{2}\\pi d^2 p},\\quad \\bar{Z}=\\sqrt{2}\\pi d^2 n\\bar{v}' },
      { name: '摩尔热容关系', latex: 'C_V=\\frac{i}{2}R,\\quad C_p=\\frac{i+2}{2}R,\\quad \\gamma=\\frac{C_p}{C_V}=\\frac{i+2}{i}' },
    ],
    pitfalls: [
      '混合气体处于热平衡时，不同种分子的**平均平动动能**相同（都是 $\\frac{3}{2}kT$），但**总平均动能** $\\frac{i}{2}kT$ 和**方均根速率** $\\sqrt{3RT/M}$ 不同！',
      '速度分量平方平均值是 $\\overline{v_x^2}=\\dfrac{kT}{m}$（不是 $\\frac{3kT}{m}$），因为三个方向均分。',
      '题给 $C_p=29.1\\,\\text{J/(mol}\\cdot\\text{K)}$ 时，说明 $i=5$（双原子分子），其平均**转动**动能是 $\\frac{2}{2}kT=kT$，不要和平均平动动能 $\\frac{3}{2}kT$ 混淆！',
    ],
  },
  {
    id: 'phy-ch15',
    subjectId: 'physics',
    number: '第15章',
    title: '热力学基础',
    shortTitle: '热力学基础',
    examWeight: '高频必考',
    summary:
      '准静态过程与热力学第一定律、四大等值/绝热过程计算、循环效率与卡诺循环、热力学第二定律（开尔文/克劳修斯表述）以及熵与熵增加原理。',
    knowledgePoints: [
      {
        title: '热力学第一定律与四大典型过程',
        content:
          '热力学第一定律：**$Q=\\Delta E+W$**（规定吸热 $Q>0$，系统对外做功 $W>0$，内能增加 $\\Delta E>0$）。注意内能是状态函数，任何过程只要是理想气体都有 $\\Delta E=\\nu C_V\\Delta T$！\n- **等容过程** ($V=\\text{const}$)：$W=0,\\; Q=\\Delta E=\\nu C_V\\Delta T$；\n- **等压过程** ($p=\\text{const}$)：$W=p\\Delta V=\\nu R\\Delta T,\\; Q=\\nu C_p\\Delta T$；\n- **等温过程** ($T=\\text{const}$)：$\\Delta E=0,\\; Q=W=\\nu RT\\ln\\dfrac{V_2}{V_1}$；\n- **绝热过程** ($Q=0$)：$\\Delta E=-W=\\nu C_V\\Delta T$，过程方程 $pV^\\gamma=\\text{const},\\; TV^{\\gamma-1}=\\text{const},\\; p^{1-\\gamma}T^\\gamma=\\text{const}$。',
      },
      {
        title: '循环过程与卡诺热机效率',
        content:
          '$p$-$V$ 图上顺时针循环为热机（$W_{\\text{净}}>0$，面积为净功），逆时针为制冷机。\n**热机效率**：$\\eta=\\dfrac{W_{\\text{净}}}{Q_{\\text{吸}}}=1-\\dfrac{|Q_{\\text{放}}|}{Q_{\\text{吸}}}$。\n**卡诺循环**（两等温 + 两绝热）：\n$$\\eta_C=1-\\frac{T_2}{T_1}=1-\\left(\\frac{V_1}{V_2}\\right)^{\\gamma-1}=1-\\left(\\frac{p_2}{p_1}\\right)^{\\frac{\\gamma-1}{\\gamma}}$$\n（其中 $V_2/V_1$ 为绝热膨胀体积倍数，$p_1/p_2$ 为绝热膨胀压强衰减倍数！）。',
      },
      {
        title: '热力学第二定律与熵变计算',
        content:
          '热力学第二定律判定过程方向：孤立系统内一切自发过程都朝**熵增加**（$\\Delta S\\ge 0$）方向进行。注意单一热源等温膨胀对外做功不违反第二定律（因为它引起了气体体积增大的其他变化，不是循环！）。\n**理想气体熵变通用公式**（选可逆路径连接初末态）：\n$$\\Delta S=\\nu C_V\\ln\\frac{T_2}{T_1}+\\nu R\\ln\\frac{V_2}{V_1}.$$',
      },
    ],
    formulas: [
      { name: '热力学第一定律', latex: 'Q=\\Delta E+W,\\quad W=\\int_{V_1}^{V_2}p\\,dV' },
      { name: '绝热过程方程', latex: 'pV^\\gamma=C,\\quad TV^{\\gamma-1}=C,\\quad p^{1-\\gamma}T^\\gamma=C' },
      { name: '热机效率', latex: '\\eta=\\frac{W_{\\text{净}}}{Q_{\\text{吸}}}=1-\\frac{|Q_{\\text{放}}|}{Q_{\\text{吸}}}' },
      { name: '卡诺循环效率', latex: '\\eta_C=1-\\frac{T_2}{T_1}' },
      { name: '理想气体熵变', latex: '\\Delta S=\\nu C_V\\ln\\frac{T_2}{T_1}+\\nu R\\ln\\frac{V_2}{V_1}' },
    ],
    pitfalls: [
      '计算循环效率时，分母必须是**所有吸热过程热量之和 $Q_{\\text{吸}}$**，绝不是净吸热 $Q_{\\text{净}}$！',
      '绝热自由膨胀中 $Q=0,\\; W=0\\implies\\Delta E=0$（温度不变），但因为是**不可逆**过程，**熵增大** $\\Delta S=\\nu R\\ln(V_2/V_1)>0$！',
      '非等值直线过程（如 $p$-$V$ 图斜直线）的功用**梯形面积**求，热量必须用 $Q=\\Delta E+W$ 计算，注意直线中间可能出现最高温度点导致前吸热后放热！',
    ],
  },
  {
    id: 'phy-ch16',
    subjectId: 'physics',
    number: '第16章',
    title: '波动光学',
    shortTitle: '波动光学',
    examWeight: '高频必考',
    summary:
      '杨氏双缝干涉（含光源偏移与插薄片）、薄膜干涉（劈尖、牛顿环、半波损失）、单缝夫琅禾费衍射、光栅衍射（含缺级与白光光谱重叠），以及光的偏振（马吕斯定律、布儒斯特定律）。',
    knowledgePoints: [
      {
        title: '杨氏双缝干涉与光程差',
        content:
          '光程 $L=nd$。条纹间距 $\\Delta x=\\dfrac{D}{d}\\lambda$。\n- **插入厚度 $e$、折射率 $n$ 的薄片**：该光路光程增加 $(n-1)e$，零级明纹及所有条纹向**插片一侧**移动 $\\Delta l=\\dfrac{D}{d}(n-1)e$（移动条纹数 $k=\\dfrac{(n-1)e}{\\lambda}$）。\n- **光源 S 偏离中心轴下移**：两缝之间产生初始光程差，零级明纹（中央亮纹）向**相反方向（上移）**移动！',
      },
      {
        title: '薄膜干涉：劈尖与牛顿环',
        content:
          '垂直入射时，上下表面反射光程差 $\\Delta=2ne+\\dfrac{\\lambda}{2}$（考虑是否存在半波损失！常见空气劈尖/空气牛顿环：$n_{\\text{玻璃}}>n_{\\text{空}}>n_{\\text{玻璃}}$，存在一次半波损失）。\n- **劈尖**：相邻明（暗）纹厚度差 $\\Delta e=\\dfrac{\\lambda}{2n}$，条纹间距 **$l=\\dfrac{\\lambda}{2n\\theta}$**。棱边处 $e=0$ 为暗纹。表面凹槽处，**条纹向棱边（薄膜薄处）弯曲**！\n- **牛顿环**：暗环半径 $r_k=\\sqrt{kR\\lambda/n}$；透镜上移时，同一级环对应空气膜厚度 $e$ 需移向中心处，故**条纹向中心收缩**！浸入水中（$n$ 增大）条纹变密。',
      },
      {
        title: '单缝衍射与光栅衍射',
        content:
          '- **单缝衍射**（缝宽 $a$）：暗纹 $a\\sin\\theta=\\pm k\\lambda$（$k=1,2,\\dots$）；中央明纹角宽度 $2\\theta_1=\\dfrac{2\\lambda}{a}$，线宽度 $\\Delta x_0=\\dfrac{2f\\lambda}{a}$（其余明纹宽度的一半）。\n- **光栅衍射**（光栅常数 $d=a+b$）：明纹 $d\\sin\\theta=\\pm k\\lambda$（$k=0,1,2,\\dots$）。\n- **缺级条件**：$\\dfrac{k}{k\'}=\\dfrac{d}{a}$（$k\'=1,2,\\dots$），即 $k$ 是 $d/a$ 的整数倍时缺级！',
      },
      {
        title: '光的偏振（马吕斯定律 & 布儒斯特定律）',
        content:
          '- 自然光通过第一偏振片光强变为 **$I_1=\\dfrac{1}{2}I_0$**；\n- **马吕斯定律**：线偏振光通过夹角为 $\\alpha$ 的检偏器后，$I=I_1\\cos^2\\alpha$；\n- **布儒斯特定律**：当入射角满足 **$\\tan i_B=\\dfrac{n_2}{n_1}$** 时，反射光为**完全偏振光**（垂直入射面振动），且此时反射光线与折射光线**互相垂直**（$i_B+\\gamma=\\dfrac{\\pi}{2}$）。',
      },
    ],
    formulas: [
      { name: '杨氏双缝条纹间距与插片移动', latex: '\\Delta x=\\frac{D}{d}\\lambda,\\quad k=\\frac{(n-1)e}{\\lambda}' },
      { name: '劈尖条纹间距', latex: 'l=\\frac{\\lambda}{2n\\theta},\\quad \\Delta e=\\frac{\\lambda}{2n}' },
      { name: '牛顿环暗环半径', latex: 'r_k=\\sqrt{\\frac{kR\\lambda}{n}}\\quad(k=0,1,2,\\dots)' },
      { name: '单缝暗纹与光栅主极大', latex: 'a\\sin\\theta=\\pm k\'\\lambda\\text{（暗）},\\quad d\\sin\\theta=\\pm k\\lambda\\text{（明）}' },
      { name: '光栅缺级条件', latex: 'k=\\frac{d}{a}k\'\\quad(k\'=1,2,\\dots)' },
      { name: '马吕斯与布儒斯特定律', latex: 'I=I_1\\cos^2\\alpha,\\quad \\tan i_B=\\frac{n_2}{n_1}' },
    ],
    pitfalls: [
      '空气劈尖检测缺陷时，记住口诀：**“向薄处（棱边）弯为凹槽，向厚处弯为凸起。”**',
      '单缝衍射方程是**暗纹**条件，光栅方程是**明纹**条件，千万不要混反！',
      '三偏振片组合中，自然光经过第一片先乘 $\\frac{1}{2}$，再连续乘 $\\cos^2\\alpha_1\\cos^2\\alpha_2$（如 $45^\\circ$ 再 $45^\\circ$ 得 $\\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{8}$）。',
      '牛顿环“上移”透镜使空气膜变厚，同级暗环要保持厚度 $e=r^2/2R$ 不变，半径 $r$ 必须**减小**（向中心收缩）！',
    ],
  },
];

export const PHYSICS_SUBJECT: SubjectInfo = {
  id: 'physics',
  name: '大学物理 A(1)',
  shortName: '大物 A(1)',
  textbook: '《大学物理学习指导（第3版）》宋小龙、白丽华等 编著配套教材（清华大学出版社）',
  scopeDesc: '第1~7章（力学、机械振动、机械波）与第14~16章（气体动理论、热力学基础、波动光学）',
  excludeNotice: '考纲排除：电磁学(8~13章)、相对论与量子物理(17~19章)不考',
  chapters: PHYSICS_CHAPTERS,
};
