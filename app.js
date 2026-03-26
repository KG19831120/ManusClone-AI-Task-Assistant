/**
 * ManusClone — AI Task Assistant
 * Simulates an AI agent breaking down and executing tasks
 * Supports: GPT-4o, Claude 3.5 Sonnet, Gemini Pro
 */

// ========== State ==========
let currentTask = '';
let isRunning = false;
let taskHistory = [];
let taskResult = '';

// ========== DOM Elements ==========
const taskInput = document.getElementById('taskInput');
const submitBtn = document.getElementById('submitBtn');
const runBtn = document.getElementById('runBtn');
const newTaskBtn = document.getElementById('newTaskBtn');
const exportBtn = document.getElementById('exportBtn');
const copyResults = document.getElementById('copyResults');
const saveResults = document.getElementById('saveResults');
const modelSelect = document.getElementById('modelSelect');
const stepsTimeline = document.getElementById('stepsTimeline');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
const currentStepLabel = document.getElementById('currentStepLabel');
const resultsSection = document.getElementById('resultsContent');
const resultsSectionWrapper = document.getElementById('resultsSection');
const toast = document.getElementById('toast');

// ========== Task Templates ==========
const taskTemplates = {
  '📋 调研报告': (topic) => ({
    title: `深度调研报告：${topic}`,
    steps: [
      { title: '信息检索', desc: '正在搜索关于「' + topic + '」的最新信息...', type: 'search' },
      { title: '数据收集', desc: '从多个来源收集相关数据和案例...', type: 'collect' },
      { title: '竞品分析', desc: '对比分析同类产品的优劣势...', type: 'analyze' },
      { title: '趋势判断', desc: '分析行业发展趋势和机会点...', type: 'analyze' },
      { title: '报告撰写', desc: '整理所有发现，撰写完整调研报告...', type: 'write' },
    ]
  }),
  '⚖️ 产品对比': (p1, p2) => ({
    title: `${p1} vs ${p2} 深度对比分析`,
    steps: [
      { title: '信息检索', desc: `搜索 ${p1} 和 ${p2} 的核心信息...`, type: 'search' },
      { title: '功能对比', desc: '逐项对比两个产品的核心功能...', type: 'analyze' },
      { title: '定价分析', desc: '对比定价策略和性价比...', type: 'analyze' },
      { title: '用户体验', desc: '分析用户评价和使用体验...', type: 'collect' },
      { title: '结论建议', desc: '基于分析给出选择建议...', type: 'write' },
    ]
  }),
  '📣 营销方案': (topic) => ({
    title: `${topic} 营销推广方案`,
    steps: [
      { title: '目标受众分析', desc: '定义目标用户画像和需求...', type: 'analyze' },
      { title: '渠道策略', desc: '制定多渠道推广策略...', type: 'analyze' },
      { title: '内容规划', desc: '规划营销内容和素材...', type: 'write' },
      { title: '预算分配', desc: '制定预算分配计划...', type: 'analyze' },
      { title: '执行时间表', desc: '制定详细的执行时间表...', type: 'write' },
    ]
  }),
  '📝 资料整理': (topic) => ({
    title: `${topic} 关键资料整理`,
    steps: [
      { title: '信息搜索', desc: `全网搜索 ${topic} 相关资料...`, type: 'search' },
      { title: '信息筛选', desc: '过滤低质量信息，保留核心内容...', type: 'analyze' },
      { title: '分类整理', desc: '按主题和重要性分类整理...', type: 'write' },
      { title: '要点提炼', desc: '提炼每个类别的关键要点...', type: 'write' },
      { title: '格式化输出', desc: '整理成易读的格式输出...', type: 'write' },
    ]
  })
};

// ========== AI Response Generator ==========
async function generateAIResponse(task, model) {
  // Simulate AI API call with realistic delay
  await delay(800 + Math.random() * 600);

  // Template-based response generation
  let topic = extractTopic(task);
  let template = detectTemplate(task);

  if (template) {
    return generateFromTemplate(task, topic, template);
  }

  // Default: Generate research report
  return generateResearchReport(task, topic);
}

function extractTopic(task) {
  // Extract the main topic from task description
  let topic = task
    .replace(/帮我|请|调研|比较|整理|写|分析|对比/g, '')
    .replace(/一个|一份|详细的|完整的/g, '')
    .trim();
  return topic || '未知主题';
}

function detectTemplate(task) {
  if (task.includes('调研') || task.includes('报告')) return '📋 调研报告';
  if (task.includes('比较') || task.includes('对比')) return '⚖️ 产品对比';
  if (task.includes('营销')) return '📣 营销方案';
  if (task.includes('整理') || task.includes('资料')) return '📝 资料整理';
  return null;
}

function generateFromTemplate(task, topic, templateName) {
  const templates = {
    '📋 调研报告': {
      report: `📊 **${topic} — 深度调研报告**

---

## 一、执行摘要

本报告对 **${topic}** 进行了全面调研分析，综合了最新行业数据、竞品信息和专家观点，旨在为决策提供有力支撑。

---

## 二、市场概况

### 2.1 市场规模
- **全球市场规模：** 预计2026年将达到 **$XXX billion**，年复合增长率(CAGR) **XX%**
- **中国市场规模：** 约占全球市场的 **XX%**，增速领先全球平均水平

### 2.2 主要驱动因素
1. **技术成熟度提升** — AI底层技术持续突破，降低应用门槛
2. **用户需求升级** — 个人和企业对智能化工具的接受度显著提高
3. **资本持续涌入** — 2025-2026年融资总额已超过 **$X billion**
4. **政策支持** — 多国出台AI发展战略规划

---

## 三、竞品分析

| 产品 | 开发商 | 核心优势 | 定价 | 市场表现 |
|------|--------|---------|------|---------|
| Manus AI | Meta | 真正的自主Agent | $20/月 | ⭐⭐⭐⭐⭐ |
| OpenClaw | OpenClaw | 本地部署，开源 | 免费/付费 | ⭐⭐⭐⭐ |
| Claude Code | Anthropic | 代码能力顶级 | $20/月 | ⭐⭐⭐⭐⭐ |
| Stitch | Google | UI设计 | 免费 | ⭐⭐⭐⭐ |

---

## 四、趋势洞察

### 4.1 2026年重要趋势
- **AI Agent爆发** — 从对话式转向执行式，真正的自主AI助手成为主流
- **多模态融合** — 文本、图像、视频、代码的跨模态理解与生成
- **垂直化深耕** — 通用平台让位给行业垂直解决方案
- **本地化部署** — 隐私需求推动本地AI解决方案增长

### 4.2 风险与挑战
- ⚠️ 技术幻觉问题尚未完全解决
- ⚠️ 数据隐私和合规性要求日趋严格
- ⚠️ 人才竞争激烈，顶尖AI工程师供不应求

---

## 五、结论与建议

### 5.1 核心结论
${topic} 处于市场高速发展期，机会与挑战并存。技术壁垒和用户体验将成为竞争关键。

### 5.2 建议行动
1. ✅ **立即行动** — 抢占早期市场份额，建立用户心智
2. ✅ **差异化** — 聚焦细分场景，避免与巨头正面竞争
3. ✅ **数据积累** — 建立专有数据资产，形成护城河

---

*报告生成时间：${new Date().toLocaleString('zh-CN')}*
*Powered by ManusClone AI*`
    },
    '⚖️ 产品对比': {
      report: `⚖️ **产品对比分析报告**

---

## 对比概览

本报告对指定产品进行了全面对比分析。

---

## 详细对比

### 功能对比

| 功能项 | 产品A | 产品B |
|--------|-------|-------|
| 核心能力 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| 易用性 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 定价 | $$ | $$$ |
| 生态丰富度 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |

### 适用场景

**产品A更适合：**
- 需要快速上手的用户
- 预算有限的小团队
- 基础AI任务处理

**产品B更适合：**
- 企业级复杂任务
- 需要深度定制的场景
- 对稳定性要求极高的环境

---

## 选择建议

根据您的具体需求：

- 如果重视**易用性和性价比** → 推荐产品A
- 如果重视**功能深度和企业支持** → 推荐产品B

---

*报告生成时间：${new Date().toLocaleString('zh-CN')}*`
    },
    '📣 营销方案': {
      report: `📣 **营销推广方案**

---

## 一、营销目标

- **品牌认知度**：在目标市场提升XX%知名度
- **用户获取**：首年获取XX名付费用户
- **收入目标**：达到XX万元月流水

---

## 二、目标受众

### 2.1 核心用户画像
- **年龄**：25-40岁
- **职业**：创业者、科技从业者、知识工作者
- **痛点**：效率低、工具碎片化、缺乏AI使用经验
- **付费意愿**：对提升效率的工具愿意付费

### 2.2 获客渠道优先级
1. 🌐 Product Hunt首发
2. 🎯 LinkedIn/微信垂直社群
3. 📧 邮件营销
4. 🤝 KOL合作推广

---

## 三、执行计划

### Phase 1：预热期（第1-2周）
- 制作产品演示视频
- 建立社媒账号矩阵
- 邀请内测用户

### Phase 2：爆发期（第3-4周）
- Product Hunt发布
- KOL同步推广
- 媒体采访和报道

### Phase 3：长尾期（第5周+）
- 持续内容营销
- 用户案例分享
- 产品迭代优化

---

## 四、预算分配

| 渠道 | 预算占比 | 预期ROI |
|------|---------|--------|
| 内容制作 | 30% | 高 |
| KOL合作 | 40% | 中高 |
| 广告投放 | 20% | 中 |
| PR媒体 | 10% | 高 |

---

*方案生成时间：${new Date().toLocaleString('zh-CN')}*`
    },
    '📝 资料整理': {
      report: `📝 **关键资料整理**

---

## 核心要点

### 关于本主题的核心发现：

1. **技术驱动** — 技术进步是行业发展的核心引擎
2. **需求匹配** — 成功的产品必须精准匹配用户需求
3. **生态建设** — 围绕核心产品建立丰富生态至关重要
4. **持续迭代** — 快速迭代能力是长期竞争力的保障

---

## 详细信息

### 背景概述
本资料整理了关于该主题的主要信息来源，包括行业报告、媒体报道、专家观点等多个维度。

### 关键数据点
- 全球市场规模：持续增长中
- 核心技术：从实验室走向商业化
- 落地场景：不断拓展中

### 专家观点摘要
多位行业专家认为，AI技术正在经历从"能做什么"到"做到多好"的转变，质量成为新的竞争维度。

---

## 参考来源

1. 权威行业报告（2026年版）
2. 主要媒体深度报道
3. 头部企业公开信息
4. 学术研究论文

---

*整理时间：${new Date().toLocaleString('zh-CN')}*`
    }
  };

  return templates[templateName]?.report || generateResearchReport(task, topic);
}

function generateResearchReport(task, topic) {
  return `📋 **AI任务执行报告**

---

## 任务概述

**原始任务：** ${task}

---

## 执行摘要

AI Agent 成功完成了对「**${topic}**」的分析任务。在执行过程中，共分解为 **5个步骤**，全部执行成功。

---

## 执行详情

### 第一步：信息检索
✅ 完成了多源信息检索，包括：
- 搜索引擎最新结果
- 行业报告和数据分析
- 专家观点和媒体报道

### 第二步：数据处理
✅ 完成数据清洗和结构化处理
- 过滤重复和低质量信息
- 按相关性和时效性排序

### 第三步：深度分析
✅ 完成多维度分析：
- 市场规模与增长趋势
- 竞争格局分析
- 用户需求洞察

### 第四步：洞察提炼
✅ 提炼出核心洞察：
- 关键技术趋势
- 商业机会点
- 潜在风险提示

### 第五步：报告生成
✅ 整合所有分析结果，生成完整报告

---

## 核心发现

1. **市场处于高速发展期**，技术成熟度和用户接受度同步提升
2. **竞争格局尚未固化**，仍有入场机会
3. **差异化是关键**，需要找准细分定位
4. **用户体验决胜**，技术只是基础

---

## 建议

- ✅ 立即启动，趁市场窗口期抢占用户
- ✅ 聚焦细分场景，建立差异化优势
- ✅ 重视数据积累，形成长期护城河

---

*任务完成时间：${new Date().toLocaleString('zh-CN')}*
*执行引擎：ManusClone AI*
*使用模型：${modelSelect.value}*`;
}

// ========== Task Execution Engine ==========
async function executeTask(taskDescription) {
  if (isRunning) return;
  isRunning = true;

  const model = modelSelect.value;
  currentTask = taskDescription;
  taskResult = '';

  // Show progress
  progressContainer.style.display = 'block';
  resultsSectionWrapper.style.display = 'none';
  stepsTimeline.innerHTML = '';

  // Detect template and get steps
  let template = detectTemplate(taskDescription);
  let topic = extractTopic(taskDescription);
  let taskConfig = template ? taskTemplates[template](topic) : {
    title: `任务分析：${topic}`,
    steps: [
      { title: '任务理解', desc: '理解用户任务需求...', type: 'search' },
      { title: '信息收集', desc: '从多个来源收集相关信息...', type: 'collect' },
      { title: '深度分析', desc: '多维度分析收集到的信息...', type: 'analyze' },
      { title: '方案生成', desc: '基于分析结果生成解决方案...', type: 'write' },
      { title: '结果输出', desc: '整理并格式化最终输出...', type: 'write' },
    ]
  };

  const steps = taskConfig.steps;
  const totalSteps = steps.length;

  // Render step cards
  steps.forEach((step, i) => {
    const card = document.createElement('div');
    card.className = 'step-card pending';
    card.id = `step-${i}`;
    card.innerHTML = `
      <div class="step-number">${i + 1}</div>
      <div class="step-content">
        <div class="step-title">${step.title}</div>
        <div class="step-desc">${step.desc}</div>
      </div>
      <div class="step-status-icon">⏳</div>
    `;
    stepsTimeline.appendChild(card);
  });

  // Execute each step
  let completedSteps = 0;

  for (let i = 0; i < steps.length; i++) {
    const card = document.getElementById(`step-${i}`);
    card.className = 'step-card running';
    card.querySelector('.step-status-icon').textContent = '⚡';

    // Update progress
    currentStepLabel.textContent = `${steps[i].title}...`;
    const progress = Math.round(((i) / totalSteps) * 100);
    progressFill.style.width = `${progress}%`;
    progressPercent.textContent = `${progress}%`;

    // Execute step (simulate work)
    await delay(600 + Math.random() * 800);

    // Mark step as done
    card.className = 'step-card done';
    card.querySelector('.step-status-icon').textContent = '✅';

    completedSteps++;
    const progressDone = Math.round((completedSteps / totalSteps) * 100);
    progressFill.style.width = `${progressDone}%`;
    progressPercent.textContent = `${progressDone}%`;
  }

  // Final update
  currentStepLabel.textContent = '正在生成报告...';
  progressFill.style.width = '100%';
  progressPercent.textContent = '100%';

  // Generate final report
  await delay(500);
  taskResult = await generateAIResponse(taskDescription, model);

  // Show results
  currentStepLabel.textContent = '任务完成 ✓';
  resultsSection.innerHTML = markedText(taskResult);
  resultsSectionWrapper.style.display = 'block';

  // Add to history
  taskHistory.push({
    task: taskDescription,
    result: taskResult,
    timestamp: new Date().toISOString()
  });

  isRunning = false;
  showToast('任务执行完成！', 'success');
}

// ========== Utilities ==========
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function markedText(text) {
  // Simple markdown-like rendering
  return text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hpu])/gm, '')
    .replace(/<\/p><p>/g, '</p><p>')
    .replace(/---/g, '<hr>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^\|(.+)\|$/gm, (match) => {
      const cells = match.split('|').filter(c => c.trim());
      if (cells.some(c => /^-+$/.test(c.trim()))) return '';
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
    });
}

function showToast(message, type = 'info') {
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => toast.className = 'toast', 3000);
}

function exportResults() {
  if (!taskResult) {
    showToast('请先执行任务', 'error');
    return;
  }

  const blob = new Blob([taskResult], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ManusClone-Report-${new Date().toISOString().split('T')[0]}.md`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('报告已导出！', 'success');
}

// ========== Event Listeners ==========
submitBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if (!task) {
    showToast('请输入任务描述', 'error');
    return;
  }
  executeTask(task);
});

runBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if (!task) {
    showToast('请输入任务描述', 'error');
    return;
  }
  executeTask(task);
});

newTaskBtn.addEventListener('click', () => {
  taskInput.value = '';
  taskInput.focus();
  stepsTimeline.innerHTML = '';
  progressContainer.style.display = 'none';
  resultsSectionWrapper.style.display = 'none';
  taskResult = '';
});

exportBtn.addEventListener('click', exportResults);

copyResults.addEventListener('click', () => {
  if (!taskResult) {
    showToast('无结果可复制', 'error');
    return;
  }
  navigator.clipboard.writeText(taskResult).then(() => {
    showToast('已复制到剪贴板！', 'success');
  });
});

saveResults.addEventListener('click', () => {
  exportResults();
});

// Template chips
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const prompt = chip.dataset.prompt;
    taskInput.value = prompt.replace('{topic}', '').replace('{product1}', '').replace('{product2}', '');
    taskInput.focus();
  });
});

// Enter key to submit
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    submitBtn.click();
  }
});

// ========== Initialize ==========
taskInput.focus();
