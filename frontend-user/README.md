# Frontend User - Web3 DApp 用戶端

## 簡介

Web3 DApp 用戶端前端應用，提供 MetaMask 錢包連接、餘額查詢、多鏈網絡支持等功能。

## 技術棧

- **框架**: Vue 3 + TypeScript
- **構建工具**: Vite
- **CSS**: UnoCSS
- **狀態管理**: Pinia
- **路由**: Vue Router
- **國際化**: Vue I18n (繁體中文 / English)
- **Web3**: ethers.js

## 開發

```bash
# 安裝依賴
pnpm install

# 啟動開發服務器
pnpm dev

# 構建生產版本
pnpm build

# 預覽生產版本
pnpm preview

# 代碼檢查
pnpm lint
```

## 項目結構

```
src/
├── components/         # 公共組件
│   ├── AppHeader.vue       # 頂部導航
│   ├── LanguageSwitcher.vue # 語言切換
│   ├── Toast.vue           # 消息提示
│   └── WalletButton.vue    # 錢包按鈕
├── composables/        # 組合式函數
│   └── useToast.ts         # Toast 邏輯
├── i18n/               # 國際化
│   ├── index.ts
│   └── locales/
│       ├── en.ts           # 英文
│       └── zh-Hant.ts      # 繁體中文
├── router/             # 路由配置
│   └── index.ts
├── stores/             # 狀態管理
│   └── wallet.ts           # 錢包狀態
├── styles/             # 全局樣式
│   └── animations.css
├── views/              # 頁面組件
│   ├── HomeView.vue        # 首頁
│   └── WalletView.vue      # 錢包頁
├── App.vue             # 根組件
└── main.ts             # 入口文件
```

## 功能特性

- 🔗 MetaMask 錢包連接/斷開
- 💰 ETH 餘額查詢
- 🌐 多鏈網絡支持 (Ethereum, Polygon, BSC 等)
- 🌍 多語言切換 (繁體中文 / English)
- 📱 響應式設計 (移動端 / 桌面端)
- 🎨 深色主題 UI
- 🔔 Toast 消息提示

## 環境變量

如需配置環境變量，創建 `.env.local` 文件：

```env
VITE_APP_TITLE=Web3 DApp
```

## Docker 構建

```bash
# 構建鏡像
docker build -t frontend-user .

# 運行容器
docker run -p 8081:80 frontend-user
```
