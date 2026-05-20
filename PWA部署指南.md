
# 诗词雅韵 PWA 部署指南

## 🚀 方案1：Vercel 自动部署（最快，推荐）

### 步骤
1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 访问 [vercel.com](https://vercel.com) 注册/登录
3. 点击 "Import Project" 导入你的仓库
4. 等待部署完成（通常1-2分钟）
5. 部署成功后会给你一个链接，比如 `https://poetry-quiz.vercel.app`

### 优势
- ✅ 完全免费
- ✅ HTTPS 自动配置（PWA 必须 HTTPS）
- ✅ 自动部署，推送到 GitHub 自动更新
- ✅ 全球 CDN 加速

---

## 🎯 方案2：Netlify 自动部署

### 步骤
1. 将代码推送到 GitHub/GitLab
2. 访问 [netlify.com](https://netlify.com) 注册/登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择你的仓库
5. 等待部署完成

### 优势
- ✅ 完全免费
- ✅ 拖拽 `dist` 文件夹也可以直接部署
- ✅ HTTPS 自动配置

---

## 💻 本地手机测试（在同一WiFi下）

### 步骤
1. 确保手机和电脑在同一 WiFi 网络
2. 查看电脑的 IP 地址：
   ```bash
   # Windows
   ipconfig
   # macOS/Linux
   ifconfig
   ```
3. 在项目根目录运行：
   ```bash
   npm run preview -- --host 0.0.0.0
   ```
4. 在手机浏览器访问 `http://你的电脑IP:4173`
5. 点击浏览器菜单 → "添加到主屏幕"

---

## 📱 在安卓手机上使用 PWA

### 添加到主屏幕（Chrome）
1. 打开部署好的网址
2. 点击右上角三个点菜单
3. 选择 "安装应用" 或 "添加到主屏幕"
4. 确认添加

### 添加到主屏幕（Edge）
1. 打开网址
2. 点击菜单 → "添加到手机"

### 添加到主屏幕（Safari iOS）
1. 打开网址
2. 点击分享按钮（方框带箭头）
3. 选择 "添加到主屏幕"

---

## ✅ PWA 功能确认

部署后你应该能看到：
- ✅ 浏览器地址栏有安装图标
- ✅ 添加到主屏幕后应用图标显示
- ✅ 全屏打开，没有浏览器地址栏
- ✅ 支持离线使用（第一次加载后）
- ✅ 数据自动保存到本地

---

## 🎨 自定义图标（可选）

当前使用简单的 SVG 图标，如需专业图标：
1. 准备 192x192 和 512x512 的 PNG 图片
2. 替换 `public/icon-192.png` 和 `public/icon-512.png`
3. 更新 `manifest.json` 中的图标引用

---

## 📝 重要提示

1. **HTTPS 必须**：PWA 必须在 HTTPS 环境下（localhost 除外）
2. **数据存储**：数据保存在浏览器本地，清除浏览器数据会丢失
3. **跨设备同步**：如需跨设备同步，需添加后端服务（Firebase/Supabase）
