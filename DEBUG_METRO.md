# 修复 "No script URL provided" 错误

## 问题
模拟器显示错误："No script URL provided. Make sure the packager is running..."

## 解决方案

### 方法 1：重启 Expo 开发服务器（推荐）

1. **停止当前运行的进程**：
   - 在运行 Expo 的终端窗口中按 `Ctrl + C`
   - 或者在终端运行：
     ```bash
     lsof -ti:8081 | xargs kill -9
     ```

2. **清除缓存并重新启动**：
   ```bash
   cd /Users/liz/baby-book
   npx expo start --clear --ios
   ```

3. **等待 Metro bundler 启动**
   - 看到 "Metro waiting on..." 消息
   - 等待应用自动在模拟器中重新加载

### 方法 2：手动在模拟器中重新加载

如果 Metro bundler 已经运行，但应用仍然显示错误：

1. **在模拟器中**：
   - 按 `Cmd + R` 重新加载应用
   - 或者摇动设备（在模拟器中按 `Cmd + Ctrl + Z`），选择 "Reload"

2. **在 Expo 开发服务器终端中**：
   - 按 `r` 键重新加载
   - 按 `i` 键重新打开 iOS 模拟器

### 方法 3：完全重置

如果以上方法都不行：

```bash
# 1. 停止所有进程
lsof -ti:8081 | xargs kill -9
killall node

# 2. 清除缓存
cd /Users/liz/baby-book
rm -rf node_modules/.cache
npx expo start --clear

# 3. 在新终端窗口运行（如果需要）
npx expo start --ios
```

### 方法 4：检查网络连接

确保：
- 模拟器可以访问本地网络
- 防火墙没有阻止端口 8081
- 没有 VPN 或代理干扰本地连接

## 常见原因

1. Metro bundler 没有运行或崩溃
2. 应用无法连接到 Metro bundler（网络问题）
3. 缓存损坏
4. 端口 8081 被其他应用占用

## 验证 Metro bundler 是否运行

在浏览器中访问：`http://localhost:8081/status`

如果看到 JSON 响应，说明 Metro bundler 正在运行。

