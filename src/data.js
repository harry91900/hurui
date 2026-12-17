
// Rui Hu / 胡瑞 — Academic Homepage Data
// File: src/data.js
// English first, Chinese second.
// Body text uses normal, upright fonts.
//
// Before deployment:
// 1. Replace src/assets/photo.jpg with your own portrait.
// 2. Put your CV PDF in public/Rui_Hu_CV_Oct2026.pdf.
// 3. Update src/site.config.js separately.

import photo from "./assets/photo.jpg";
import UM from "./assets/logos/UM02.png";
import YMU from "./assets/logos/YMU.png";
import GXNU from "./assets/logos/GXNU.png";

export const CV_URL = "Rui_Hu_CV_Oct2026.pdf";

// ============================================================
// 1. PROFILE
// ============================================================

export const profile = {
  nameEn: "Rui Hu",
  nameCn: "胡瑞",

  role: [
    "Lecturer in Mathematical Biology, Yunnan Minzu University",
    "讲师 云南民族大学",
  ],

  location: "Kunming, Yunnan, China / 中国云南省昆明市",

  photo,

  links: [
    {
      label: "GitHub",
      href: "https://github.com/harry91900",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com.hk/citations?hl=zh-CN&view_op=list_works&gmla=AEk_c1vWRl52X6-79DDA7TMYoOYYzrqPY39ikv9SZ8H-szRcak0nFgI54hMd9W3JLt5jjPT9RX2dvBudZQrEk4iQ5V4&user=lQPHsuYAAAAJ",
    },
    {
      label: "ORCID",
      href: "https://orcid.org/0009-0008-0843-3552",
    },
    {
      label: "Email(Work): hu_rui@ymu.edu.cn",
      href: "hu_rui@ymu.edu.cn",
    },
    {
      label: "Email(Personal): harry919@126.com",
      href: "harry919@126.com",
    },
  ],
};

// ============================================================
// 2. ABOUT
// English first, Chinese second.
// ============================================================

export const about = [
`I am Hu Rui, a Lecturer at Yunnan Minzu University, China. My research spans mathematical biology, mathematical modelling, and infectious disease dynamics, with a focus on multi-pathogen respiratory surveillance, the transferability of epidemic forecasts, and physics-informed machine learning. I received my Ph.D. in Applied Mathematics from <a href="https://www.um.edu.my/">Universiti Malaya</a> in August 2026.<br><br>我是胡瑞，现任云南民族大学讲师。我的研究方向包括数学生物学、数学建模与传染病动力学，重点关注呼吸道多病原体监测、传染病预测的可迁移性与物理信息机器学习。2026 年 8 月，我获得马来亚大学应用数学博士学位。`,
`My research focuses on mathematical models and computational methods for understanding infectious disease dynamics from incomplete observations. My earlier work examined fractional-order epidemic models, media effects, time delays, protective behaviour, and testing, using stability analysis, parameter estimation, numerical simulation, and optimal control. My current work asks when the past activity of one respiratory pathogen can help forecast another, when these predictive signals transfer across surveillance systems, and what aggregate data can tell us about interactions among co-circulating pathogens. I also develop physics-informed neural networks (PINNs) coupled with conservative SEIRS models and study when pooling data across regions improves forecasts of laboratory detections more than adding region-specific parameters.<br><br>我的研究主要围绕不完全观测条件下传染病动力学的数学建模与计算方法展开。早期工作关注分数阶流行病模型中的媒体影响、时滞、个体防护行为与检测机制，涉及稳定性分析、参数估计、数值模拟和最优控制。现阶段，我重点研究一种呼吸道病原体的历史活动在什么条件下能帮助预测另一种病原体，这类预测信号能否跨监测系统迁移，以及汇总数据能够在多大程度上支持对病原体共流行与交互作用的推断。我也将物理信息神经网络（PINNs）与守恒型 SEIRS 模型相结合，研究在预测实验室阳性检测数时，何时跨地区共享数据比增加区域特异参数更有效。`,
`Looking ahead, I plan to investigate how interactions among respiratory pathogens shape their co-circulation, and which features of these dynamics can be identified and recovered from multiple surveillance sources. I am particularly interested in combining clinical, laboratory, and wastewater data to distinguish epidemic dynamics from changes in testing and reporting. I also aim to integrate fractional-order differential equations, physics-informed learning, and spline-based numerical methods for inverse problems and short-term forecasting, and to develop ways to decide when models should share information across regions, seasons, and surveillance systems.<br><br>未来，我计划进一步研究呼吸道多病原体的交互作用如何影响共流行动力学，以及哪些动力学特征能够从多源监测数据中识别并反演。我特别关注如何结合临床、实验室和污水监测数据，区分疫情本身的变化与检测、报告变化造成的波动。我也将探索分数阶微分方程、物理信息学习与样条数值方法在反问题和短期预测中的结合，并研究如何判断模型该在何时跨地区、跨流行季或跨监测系统共享信息。`,
`I welcome academic exchange and collaboration in mathematical epidemiology, fractional differential equations, dynamical systems, inverse problems, and scientific machine learning. I am especially interested in working with researchers in mathematics, epidemiology, public health, and data science on multi-pathogen surveillance, cross-regional forecast validation, and reproducible computational methods. My publications and research materials can be accessed through <a href="https://scholar.google.com.hk/citations?user=V-4PPD0AAAAJ&hl=en">Google Scholar</a>, <a href="https://orcid.org/0009-0008-0843-3552">ORCID</a>, and <a href="https://github.com/harry91900/covid19-malaysia-fractional-thesis-reproducibility">GitHub</a>.<br><br>欢迎围绕数学流行病学、分数阶微分方程、动力系统、反问题与科学机器学习开展学术交流与科研合作。我尤其期待与数学、流行病学、公共卫生和数据科学领域的同行合作，开展多病原体监测、跨地区预测验证及可复现计算方法研究。相关论文及科研资料可通过 <a href="https://scholar.google.com.hk/citations?user=V-4PPD0AAAAJ&hl=en">Google Scholar</a>、<a href="https://orcid.org/0009-0008-0843-3552">ORCID</a> 和 <a href="https://github.com/harry91900/covid19-malaysia-fractional-thesis-reproducibility">GitHub</a> 查看。`,
];

// ============================================================
// 3. NEWS
// ============================================================

export const news = [

];

// ============================================================
// 4. EDUCATION
// ============================================================

export const education = [
  {
    org: "Universiti Malaya / 马来亚大学",
    role: "Ph.D. in Applied Mathematics / 应用数学博士",
    date: "Oct 2022 – Jun 2026",
    logo: UM,
    url: "https://www.um.edu.my/",
  },
  {
    org: "Yunnan Minzu University / 云南民族大学",
    role: "M.Sc. in Computational Mathematics / 计算数学硕士",
    date: "Sep 2019 – Jun 2022",
    logo: YMU,
    url: "https://www.ymu.edu.cn/",
  },
  {
    org: "Guangxi Normal University / 广西师范大学",
    role: "B.Sc. in Mathematics and Applied Mathematics / 数学与应用数学学士",
    date: "Sep 2015 – Jun 2019",
    logo: GXNU,
    url: "https://www.gxnu.edu.cn/",
  },
];

// ============================================================
// 5. SUPERVISORY TEAM
// ============================================================

export const supervisors = [
  {
    org: "Dr. Elayaraja Aruchunan",
    role: "Principal Supervisor / 主导师",
    desc: "Doctoral supervisor at Universiti Malaya. 马来亚大学博士研究主导师。",
    url: "https://umexpert.um.edu.my/elayarajah.html",
  },
  {
    org: "Dr. Nur Anisah Mohamed",
    role: "Co-supervisor / 联合导师",
    desc: "Doctoral supervisor at Universiti Malaya. 马来亚大学博士研究导师。",
    url: "https://umexpert.um.edu.my/nuranisah_mohamed.html",
  },
  {
    org: "Dr. Muhamad Hifzhudin Noor Aziz",
    role: "Co-supervisor / 联合导师",
    desc: "Doctoral supervisor at Universiti Malaya. 马来亚大学博士研究导师。",
    url: "https://umexpert.um.edu.my/hifz_din.html",
  },
];

// ============================================================
// 6. PUBLICATIONS
// ============================================================

export const publications = [
  {
    title:
      "Modeling and analysis of dynamical behavior in a fractional-order COVID-19 epidemic model with media coverage: A case study of Malaysia / 媒体报道影响下分数阶 COVID-19 流行病模型的动力学行为建模与分析：马来西亚案例研究",

    authors:
      "<strong>Rui Hu</strong>, Muhamad Hifzhudin Noor Aziz, Nur Anisah Mohamed, and Elayaraja Aruchunan",

    venue:
      "Alexandria Engineering Journal, Volume 127 (2025), pp. 1081–1095",

    abstract:
      "English summary: Develops a fractional-order COVID-19 model incorporating media coverage and analyses Malaysian data to investigate the effects of media interventions on epidemic dynamics.<br><br>中文摘要：建立考虑媒体报道影响的分数阶 COVID-19 模型，并利用马来西亚疫情数据分析媒体干预对疾病传播动态的影响。",

    bibtex: `@article{hu2025media,
  title   = {Modeling and analysis of dynamical behavior in a fractional-order COVID-19 epidemic model with media coverage: A case study of Malaysia},
  author  = {Hu, Rui and Aziz, Muhamad Hifzhudin Noor and Mohamed, Nur Anisah and Aruchunan, Elayaraja},
  journal = {Alexandria Engineering Journal},
  volume  = {127},
  pages   = {1081--1095},
  year    = {2025},
  doi     = {10.1016/j.aej.2025.06.057}
}`,

    links: [
      {
        label: "Paper / DOI",
        href: "https://doi.org/10.1016/j.aej.2025.06.057",
      },
    ],
  },

  {
    title:
      "Modeling and analysis of a delayed fractional order COVID-19 SEIHRM model with media coverage in Malaysia / 媒体报道影响下具有时滞的分数阶 COVID-19 SEIHRM 模型的建模与分析：马来西亚案例研究",

    authors:
      "<strong>Rui Hu</strong>, Muhamad Hifzhudin Noor Aziz, Elayaraja Aruchunan, and Nur Anisah Mohamed",

    venue:
      "Scientific Reports, Volume 15 (2025), Article 25305",

    abstract:
      "English summary: Develops a delayed fractional-order SEIHRM epidemic model with media coverage and investigates equilibrium stability and delay-induced dynamics.<br><br>中文摘要：构建考虑媒体影响与时滞机制的分数阶 SEIHRM 流行病模型，研究平衡点稳定性与时滞引起的动力学变化。",

    bibtex: `@article{hu2025delayed,
  title   = {Modeling and analysis of a delayed fractional order COVID-19 SEIHRM model with media coverage in Malaysia},
  author  = {Hu, Rui and Aziz, Muhamad Hifzhudin Noor and Aruchunan, Elayaraja and Mohamed, Nur Anisah},
  journal = {Scientific Reports},
  volume  = {15},
  pages   = {25305},
  year    = {2025},
  doi     = {10.1038/s41598-025-99389-8}
}`,

    links: [
      {
        label: "Paper / DOI",
        href: "https://doi.org/10.1038/s41598-025-99389-8",
      },
    ],
  },

  {
    title:
      "Dynamic analysis and optimal control of a fractional-order epidemic model with nucleic acid detection and individual protective awareness: A Malaysian case study / 考虑核酸检测与个体防护意识的分数阶流行病模型动力学分析与最优控制：马来西亚案例研究",

    authors:
      "<strong>Rui Hu</strong>, Elayaraja Aruchunan, Muhamad Hifzhudin Noor Aziz, Cheng Cheng, and Benchawan Wiwatanapataphee",

    venue:
      "AIMS Mathematics, Volume 10, Issue 7 (2025), pp. 16157–16199",

    abstract:
      "English summary: Studies a fractional-order epidemic model incorporating testing and individual protective awareness, with emphasis on stability analysis, optimal control, and cost-effectiveness.<br><br>中文摘要：研究同时考虑检测机制与个体防护意识的分数阶流行病模型，重点分析模型稳定性、最优控制及不同干预策略的成本效果。",

    bibtex: `@article{hu2025optimalcontrol,
  title   = {Dynamic analysis and optimal control of a fractional-order epidemic model with nucleic acid detection and individual protective awareness: A Malaysian case study},
  author  = {Hu, Rui and Aruchunan, Elayaraja and Aziz, Muhamad Hifzhudin Noor and Cheng, Cheng and Wiwatanapataphee, Benchawan},
  journal = {AIMS Mathematics},
  volume  = {10},
  number  = {7},
  pages   = {16157--16199},
  year    = {2025},
  doi     = {10.3934/math.2025724}
}`,

    links: [
      {
        label: "Paper / DOI",
        href: "https://doi.org/10.3934/math.2025724",
      },
    ],
  },
];

// ============================================================
// 7. WORKING PAPERS
// ============================================================

export const workingPapers = [];

// ============================================================
// 8. RESEARCH EXPERIENCE
// ============================================================

export const experience = [

];

// ============================================================
// 9. PROJECTS AND SOFTWARE COPYRIGHTS
// ============================================================

export const projects = [
  {
    org: "COVID-19 Malaysia Fractional Thesis Reproducibility / 马来西亚 COVID-19 分数阶建模复现项目",

    desc:
      "Reproducibility code and materials for fractional-order COVID-19 epidemic models developed during doctoral research.<br><br>提供博士研究期间建立的分数阶 COVID-19 流行病模型相关代码与复现材料。",

    role: "Open-Source Research Code / 开源科研代码",

    date: "2025–2026",

    links: [
      {
        label: "Code",
        href: "https://github.com/harry91900/covid19-malaysia-fractional-thesis-reproducibility",
      },
    ],
  },

  {
    org: "Media Influence Integrated PINNs–SEIHR / 媒体影响与 PINNs–SEIHR 建模",

    desc:
      "Explores the integration of media influence into a PINN-based SEIHR epidemic model for disease transmission modelling and forecasting. 探索将媒体影响机制融入基于 PINNs 的 SEIHR 流行病模型，用于疾病传播建模与预测。",

    role:
      "FSICG 2025 Research Collaboration, Universiti Malaya and the University of Adelaide / FSICG 2025 研究合作，马来亚大学与阿德莱德大学",

    date: "2025",
  },

  {
    org: "Software Copyright Registrations (3) / 软件著作权（3 项）",

    desc:
      "Disease Transmission Simulation and Analysis V1.0; Campus Infectious Disease Modelling V1.0; Public Opinion Governance Software V1.0. Registration numbers: 2021SR1383604, 2021SR1383603, and 2021SR1383602. 《疾病传播模拟与分析 V1.0》《校园传染病建模 V1.0》《舆情治理软件 V1.0》。登记号：2021SR1383604、2021SR1383603、2021SR1383602。",

    role: "Software Copyright Registrations / 软件著作权登记",

    date: "2021",
  },
];

// ============================================================
// 10. FUNDING
// Add confirmed funding information here.
// Do not invent funding agencies or grant numbers.
// ============================================================

export const funding = [
    {
    org: "Coming soon",
  },
];

// ============================================================
// 11. AWARDS AND HONOURS
// Add verified awards, scholarships, or honours here.
// Do not list publications or software copyrights as awards.
// ============================================================

export const awards = [];


export const academicService = [
  {
    org: "Peer Reviewer / 期刊审稿人",
    desc: "Discover Applied Sciences; Journal of Nonlinear Mathematical Physics",
  },
];

// ============================================================
// 12. TEACHING
// ============================================================

export const teaching = [
  {
    org: "Linear Algebra / 线性代数",

    desc: "Textbook: Engineering Mathematics: Linear Algebra (7th Edition), compiled by the School of Mathematical Sciences, Tongji University. Course topics include determinants, matrices and matrix operations, elementary transformations and systems of linear equations. | 教材：《工程数学 线性代数》（第七版），同济大学数学科学学院编。课程内容包括行列式、矩阵及其运算、矩阵初等变换与线性方程组。",

    role: "Lecturer, Yunnan Minzu University | 云南民族大学讲师 · 48 Class Periods (45 minutes per period) | 48学时（每学时45分钟）",

    date: "Aug. 2026–Present",
  },
  {
    org: "Probability Theory and Mathematical Statistics / 概率论与数理统计",

    desc: "Textbook: Probability Theory and Mathematical Statistics (5th Edition), by Zhou Sheng, Shiqian Xie, and Chengyi Pan of Zhejiang University. Course topics include conditional probability and independence, random variables and their distributions, expectation and variance, the law of large numbers and the central limit theorem, sampling distributions, parameter estimation, and hypothesis testing. | 教材：《概率论与数理统计》（第五版），浙江大学盛骤、谢式千、潘承毅编。课程内容包括条件概率与独立性、随机变量及其分布、数学期望与方差、大数定律与中心极限定理、抽样分布、参数估计及假设检验。",

    role: "Lecturer, Yunnan Minzu University | 云南民族大学讲师 · 68 Class Periods (45 minutes per period) | 68学时（每学时45分钟）",

    date: "Mar. 2027",
  },
];

// ============================================================
// 13. LAST UPDATED
// ============================================================

export const lastUpdated = "October 2026";
