export type ProfileLink = {
  label: string
  href: string
  kind: 'email' | 'github' | 'scholar' | 'linkedin'
}

export type ResearchArea = {
  title: string
  signal: string
  description: string
}

export type Project = {
  title: string
  status: string
  description: string
  tags: string[]
  href: string
}

export type ProfileStat = {
  label: string
  value: string
}

export type ProfileNow = {
  label: string
  value: string
}

export type TimelineItem = {
  year: string
  title: string
  description: string
}

export const profile = {
  name: '范君然',
  role: '计算科学与智能材料研究者',
  tagline:
    '关注 AI for Science、计算材料与数据驱动模拟，把复杂系统里的微弱信号转化为可验证的研究路径。',
  location: 'Shanghai / Remote',
  cvPath: '/cv.pdf',
  availability: 'Open to research collaboration',
  stats: [
    {
      label: 'Focus',
      value: 'AI for Science',
    },
    {
      label: 'Medium',
      value: 'Simulation + Data',
    },
    {
      label: 'Status',
      value: 'Open to collaborate',
    },
  ] satisfies ProfileStat[],
  now: [
    {
      label: 'Now',
      value: '整理高熵合金辐照损伤与机器学习势函数研究路线',
    },
    {
      label: 'Method',
      value: '把文献、模拟和数据分析压缩成可复现的工作流',
    },
    {
      label: 'Best fit',
      value: '科研协作、工具原型、AI for Science 方向讨论',
    },
  ] satisfies ProfileNow[],
  links: [
    {
      label: 'Email',
      href: 'mailto:hello@example.com',
      kind: 'email',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/example',
      kind: 'github',
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com',
      kind: 'scholar',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      kind: 'linkedin',
    },
  ] satisfies ProfileLink[],
  researchAreas: [
    {
      title: 'AI for Science',
      signal: 'modeling signal',
      description:
        '构建可解释的机器学习流程，把实验、模拟与文献数据连接成稳定的研究假设生成系统。',
    },
    {
      title: 'Computational Materials',
      signal: 'atomic scale',
      description:
        '围绕多组元合金、缺陷演化与辐照损伤，设计从原子尺度到统计规律的计算研究框架。',
    },
    {
      title: 'Research Automation',
      signal: 'workflow design',
      description:
        '用自动化脚本、可复现实验记录和结构化知识库，降低科研协作里的重复摩擦。',
    },
  ] satisfies ResearchArea[],
  projects: [
    {
      title: '高熵合金辐照损伤模拟路线',
      status: 'Research Blueprint',
      description:
        '整理势函数、级联碰撞、缺陷统计与验证指标，形成可扩展的模拟研究路线。',
      tags: ['MD', 'LAMMPS', 'Defect Analysis'],
      href: '#contact',
    },
    {
      title: '机器学习势函数文献矩阵',
      status: 'Knowledge System',
      description:
        '比较 MTP、NEP、DP、GAP、MACE 等方法在训练数据、泛化与物理约束上的差异。',
      tags: ['MLIP', 'Literature Review', 'Evaluation'],
      href: '#contact',
    },
    {
      title: '科研工作流自动化工具箱',
      status: 'Prototype',
      description:
        '把检索、摘录、标签、实验记录与报告生成串联起来，让研究过程更可追踪。',
      tags: ['Automation', 'TypeScript', 'Research Ops'],
      href: '#contact',
    },
  ] satisfies Project[],
  timeline: [
    {
      year: '01',
      title: '问题建模',
      description: '从研究问题、物理机制和可获得数据出发，先定义可检验的最小假设。',
    },
    {
      year: '02',
      title: '模拟与验证',
      description: '用分子动力学、缺陷分析和统计指标连接原子尺度过程与宏观解释。',
    },
    {
      year: '03',
      title: '知识系统化',
      description: '把文献矩阵、脚本和实验记录沉淀成可复用的研究资产。',
    },
  ] satisfies TimelineItem[],
  skills: [
    'Molecular Dynamics',
    'Machine Learning Potentials',
    'Python / TypeScript',
    'Scientific Visualization',
    'Literature Systems',
    'Reproducible Workflows',
  ],
}
