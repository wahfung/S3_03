# 数字卡密发卡网 - CardKey

## 项目简介

纯前端数字卡密自动发卡平台，支持商品展示、在线购买、卡密自动生成与订单查询。

## 技术栈

- React 18
- TypeScript
- Vite 5

## 功能特性

- 📦 商品展示（游戏点卡、会员充值、软件激活等）
- 🛒 在线购买流程
- 🔑 卡密自动生成
- 🔍 订单查询
- 📱 响应式设计

## 项目结构

```
S3_03/
├── src/
│   ├── components/       # 组件目录
│   │   ├── BuyModal.tsx      # 购买弹窗
│   │   ├── Footer.tsx        # 页脚
│   │   ├── Hero.tsx          # 英雄区
│   │   ├── Modal.tsx         # 通用弹窗
│   │   ├── Navbar.tsx        # 导航栏
│   │   ├── OrderQueryModal.tsx # 订单查询弹窗
│   │   ├── ProductCard.tsx   # 商品卡片
│   │   └── Toast.tsx         # 提示组件
│   ├── store/            # 数据存储
│   │   └── data.ts           # 商品与订单数据
│   ├── types/            # 类型定义
│   │   └── index.ts          # TypeScript类型
│   ├── App.tsx           # 主应用组件
│   ├── App.css           # 应用样式
│   ├── index.css         # 全局样式
│   └── main.tsx          # 入口文件
├── index.html            # HTML模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
├── tsconfig.node.json    # Node TypeScript配置
└── vite.config.ts        # Vite配置
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 测试说明

无需登录，可直接购买测试。

预置订单号用于查询测试：`ORD20240209001`

## 许可证

MIT
