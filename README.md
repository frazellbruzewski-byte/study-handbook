# 零基础通关手册 · 个人学习中心（Study Handbook）

一套纯静态、零后端依赖的多学科零基础通关手册合集，统一采用**柔光极光渐变 + 轻透毛玻璃**视觉风格，支持电脑与手机自适应访问、本地持久化存储，以及**全站 6 科“只配一次”的跨设备云同步**。

> **在线访问（总导航入口）**：https://frazellbruzewski-byte.github.io/study-handbook/

---

## 收录学科一览

| 学科 / 模块 | 在线直达 | 核心内容与亮点 |
| :--- | :--- | :--- |
| **线性代数** | [进入学习 →](https://frazellbruzewski-byte.github.io/study-handbook/linalg/) | 7 章 31 节零基础精讲（人话直觉 + 保姆级 SOP + 踩坑清单 + 3/7 天打卡）、30 道本校真题与作业母题、4 个交互实验室（行变换消元 / 行列式展开 / 特征值几何 / 二次型五步）、36 题演练与考前 2 小时速查表、艾宾浩斯错题本 |
| **概率论与数理统计** | [进入学习 →](https://frazellbruzewski-byte.github.io/study-handbook/prob/) | 前七章 27 节精讲、8 大常用分布与区间估计选型速查表、3 个概率统计交互实验室、往年真题模拟 |
| **数据结构（C语言版）** | [进入学习 →](https://frazellbruzewski-byte.github.io/study-handbook/ds/) | 第 0 章 C 语言指针前置营 + 严蔚敏全 8 章精讲、4 个数据结构动画实验室、5 套往年真题、离线内置 KaTeX |
| **操作系统** | [进入学习 →](https://frazellbruzewski-byte.github.io/study-handbook/os/) | 进程调度、同步死锁、内存管理、文件系统全覆盖，附带考情与刷题演练 |
| **数据采集（Python）** | [进入学习 →](https://frazellbruzewski-byte.github.io/study-handbook/crawler/) | 爬虫原理、请求解析、反爬与实战代码高亮，含全量勘误与题库解析 |
| **黑马进度专属筛选题库** | [进入刷题 →](https://frazellbruzewski-byte.github.io/study-handbook/heima/) | 按「不会 / 冷门 / 易踩坑」精准筛选，支持背题模式与记录导入导出 |

---

## 核心特性

* **统一极光毛玻璃皮肤**：全站 6 门课与总导航页采用一致的设计语言，支持浅色 / 深色（及护眼）主题切换与移动端自适应。
* **纯静态零运维**：所有数据均以静态 `.js` / `.html` 文件组织，不依赖后端服务器，也不强依赖 `fetch()` 本地 JSON——既可托管在 GitHub Pages / Cloudflare Pages，也可克隆到本地直接双击 `index.html` 打开。
* **全站 6 科统一跨设备同步（只填一次 Token）**：
  * 由根目录 [shared-sync.js](./shared-sync.js) 统一驱动，所有学科各自使用独立的 `localStorage` 键名，互不冲突；
  * **GitHub Gist 自动云同步**：支持智能时间戳/并集合并、无变更零写入、防抖与限流退避；Token 仅保存在本机浏览器，上传前自动剥离，绝不写入云端；
  * **免登录快传与备份**：支持 `SH2.` 同步口令复制粘贴与全站 `.json` 文件导入导出。
* **实战辅助功能**：内置考试倒计时、考前冲刺模式（⚡）、全局搜索（`Ctrl + K`）、艾宾浩斯遗忘曲线错题复习与个人笔记。

---

## 目录结构

```text
study-handbook/
├── index.html          # 总导航首页（汇总各科本地进度 + 云同步入口）
├── shared-sync.js      # 全站 6 科统一跨设备同步引擎
├── .nojekyll           # 禁用 Jekyll 解析，加快 GitHub Pages 部署
├── linalg/             # 线性代数（index.html + assets/ + data/）
├── prob/               # 概率论与数理统计（index.html + assets/ + data/）
├── ds/                 # 数据结构（index.html + assets/ + data/，含本地 KaTeX）
├── os/                 # 操作系统（单文件极光换肤版）
├── crawler/            # 数据采集（单文件极光换肤版）
└── heima/              # 黑马专属筛选题库（单文件极光换肤版）
```

---

## 跨设备云同步配置（1 分钟）

1. 打开 [GitHub 新建 Token 页面](https://github.com/settings/tokens/new)，填写备注（如 `study-sync`），过期时间选 `No expiration`，权限**只勾选 `gist`**，点击 `Generate token` 并复制 `ghp_...` 密钥。
2. 在**电脑端**打开总导航首页 → 点击右上角 **☁️ 云同步** → 粘贴 Token → 点击 **新建私有 Gist** → 勾选 **自动同步**。
3. 在**手机端**打开同一网址 → 点击 **☁️ 云同步** → 填入**同一个 Token 与 Gist ID** → 勾选 **自动同步** → 点击 **立即同步（合并全部6科）**。

> 手机浏览器建议将总导航首页「添加到主屏幕」，体验接近原生学习 App。

---

## 本地使用与扩展新学科

* **本地预览**：直接双击根目录 `index.html` 或任意子目录下的 `index.html` 即可在浏览器中打开。
* **新增学科**：
  1. 在根目录新建英文子目录（如 `cn/`），放入静态手册文件（确保内部资源使用相对路径，并设置独立的 `localStorage` 键名）；
  2. 在 `index.html` 中新增一张学科卡片，并在 `shared-sync.js` 的 `MANAGED_KEYS` 中注册该学科的存储键名；
  3. 提交并推送至 `main` 分支，GitHub Pages 将在 30–60 秒内自动完成更新。
