# ✦ ManusClone — AI 任务助手

> Inspired by **Manus AI** (Meta-acquired AI agent) — A personal AI task assistant that breaks down and executes complex tasks autonomously.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Platform](https://img.shields.io/badge/platform-web-blue)
![License](https://img.shields.io/badge/license-MIT-purple)

---

## 🎯 产品概述

ManusClone 是一个 AI 原生任务助手，灵感来自 2026 年爆红的 Manus AI。它能够：

- ✅ **理解自然语言任务** — 用户用日常语言描述需求
- 🔄 **自动分解任务步骤** — 将复杂任务拆解为可执行步骤
- ⚡ **模拟执行** — 逐步执行每个子任务，实时展示进度
- 📊 **生成结构化报告** — 输出完整、易读的成果报告

---

## 🚀 功能特性

### 核心功能
- **智能任务分解** — 自动识别任务类型，定制分解策略
- **多步骤进度可视化** — 每一步的执行状态清晰可见
- **模板市场** — 预设Prompt模板，快速启动常见任务
- **多模型支持** — 可切换 GPT-4o / Claude 3.5 Sonnet / Gemini Pro
- **结果导出** — 支持复制和下载 Markdown 格式报告

### 支持的任务类型
| 模板 | 描述 | 示例 |
|------|------|------|
| 📋 调研报告 | 深度调研+报告撰写 | 调研2026年最火的AI产品 |
| ⚖️ 产品对比 | 竞品分析对比 | 比较ChatGPT和Claude |
| 📣 营销方案 | 营销策略规划 | 为新产品制定推广方案 |
| 📝 资料整理 | 信息收集整理 | 整理AI Agent相关资料 |

---

## 🖥️ 界面预览

```
┌─────────────┬────────────────────────────────────┐
│  Sidebar    │  Task Assistant                    │
│             │                                    │
│  ✦ ManusClone│  ┌────────────────────────────┐  │
│  [+ New]     │  │ 输入你的任务...             │  │
│             │  └────────────────────────────┘  │
│  Templates: │                                    │
│  📋 调研报告 │  Progress: ████████░░ 80%       │
│  ⚖️ 产品对比│                                    │
│  📣 营销方案 │  Steps:                           │
│  📝 资料整理 │  ✓ Step 1 - 信息检索            │
│             │  ✓ Step 2 - 数据收集             │
│  Model:     │  → Step 3 - 分析中...            │
│  [GPT-4o ▼] │  ○ Step 4 - 待执行              │
│             │  ○ Step 5 - 待执行              │
└─────────────┴────────────────────────────────────┘
```

---

## 🛠️ 技术架构

| 层级 | 技术 |
|------|------|
| 前端框架 | Vanilla JS (零依赖) |
| 样式 | CSS3 (自定义变量，响应式) |
| 字体 | Inter (Google Fonts) |
| 数据存储 | LocalStorage (浏览器本地) |
| 部署方式 | 纯静态文件，可直接打开 |

---

## 📦 使用方法

### 方法一：直接打开
```bash
# 克隆仓库后，直接用浏览器打开 index.html
open index.html
```

### 方法二：本地服务器
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .

# 然后访问 http://localhost:8080
```

### 方法三：部署到 GitHub Pages
```bash
# 推送后，在仓库 Settings > Pages > Source: main branch
```

---

## 🎮 使用指南

1. **输入任务** — 在文本框中描述你想完成的任务
2. **选择模板（可选）** — 点击模板芯片快速填充
3. **点击「开始分解」** — 观看 AI Agent 分解任务
4. **等待执行** — 每一步的执行状态实时更新
5. **查看结果** — 完整的结构化报告自动生成
6. **导出报告** — 复制或下载 Markdown 格式

---

## 🔮 未来规划

- [ ] 连接真实 AI API（OpenAI / Anthropic / Google）
- [ ] 添加任务历史记录和收藏
- [ ] 支持任务暂停和恢复
- [ ] 导出 PDF / HTML 格式
- [ ] 多语言支持
- [ ] 团队协作功能

---

## 📄 License

MIT © 2026 AI Incubator

---

## 🙏 致谢

- **Manus AI** — 真正的 AI Agent 先驱
- **Meta** — 对 AI Agent 领域的大手笔投入
- **Product Hunt** — 每日发现最好的新产品

---

*Built with ❤️ by AI Incubator — 2026-03-26*
