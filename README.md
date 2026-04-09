# Web3 DApp

## How to Run

### 使用 Docker Compose（推薦）

```bash
# 構建並啟動所有服務
docker-compose up --build -d

# 查看服務狀態
docker-compose ps

# 查看日誌
docker-compose logs -f

# 停止服務
docker-compose down
```

### 本地開發

```bash
# 進入前端用戶端目錄
cd frontend-user

# 安裝依賴
pnpm install

# 啟動開發服務器
pnpm dev

# 構建生產版本
pnpm build
```

## Services

| 服務 | 端口 | 說明 |
|------|------|------|
| frontend-user | 8081 | 用戶端前端 |

### 訪問地址

- 用戶端：http://localhost:8081

## 測試賬號

本項目使用 MetaMask 錢包連接，無需測試賬號。

### 使用步驟

1. 安裝 [MetaMask](https://metamask.io/) 瀏覽器擴展
2. 創建或導入錢包
3. 訪問應用並點擊「連接錢包」按鈕
4. 在 MetaMask 中確認連接

## 題目內容

項目類型：區塊鏈項目

要求：
- ✅ 需要能連接 MetaMask
- ✅ pnpm 做項目管理
- ✅ 支持響應式
- ✅ 支持多語言（繁體中文和英文）
- ✅ Vue 3
- ✅ UnoCSS
- ✅ 有設計 Token

---

## 項目介紹

這是一個基於 Vue 3 的 Web3 DApp 項目，提供 MetaMask 錢包連接功能，支持多鏈網絡。

### 技術棧

- **前端框架**: Vue 3 + TypeScript
- **構建工具**: Vite
- **CSS 框架**: UnoCSS
- **狀態管理**: Pinia
- **路由**: Vue Router
- **國際化**: Vue I18n
- **Web3**: ethers.js

### 功能特性

- 🔗 MetaMask 錢包連接
- 💰 餘額查詢
- 🌐 多鏈網絡支持（Ethereum、Polygon、BSC 等）
- 🌍 多語言支持（繁體中文、English）
- 📱 響應式設計
- 🎨 深色主題 UI

### 項目結構

```
.
├── frontend-user/          # 用戶端前端
│   ├── src/
│   │   ├── components/     # 組件
│   │   ├── composables/    # 組合式函數
│   │   ├── i18n/           # 國際化
│   │   ├── router/         # 路由
│   │   ├── stores/         # 狀態管理
│   │   ├── styles/         # 樣式
│   │   └── views/          # 頁面
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .gitignore
└── README.md
```
