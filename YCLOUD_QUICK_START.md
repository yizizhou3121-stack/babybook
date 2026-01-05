# YCloud WhatsApp API 快速部署指南

## ✅ 您已经完成
- [x] 注册 YCloud 账户

## 📋 接下来的步骤

### 步骤 1: 获取 YCloud API 凭证

1. **登录 YCloud 控制台**
   - 访问您的 YCloud 控制台（通常是 https://console.ycloud.com/）
   - 使用您的账户登录

2. **获取 API Key**
   - 找到 "API 管理"、"开发者" 或 "API Keys" 页面
   - 创建一个新的 API Key（如果没有的话）
   - **复制 API Key** - 稍后需要用到

3. **获取 API Endpoint**
   - 查看 API 文档，确认 API 基础地址
   - 通常是：`https://api.ycloud.com/v1` 或类似格式
   - 记录下这个地址

### 步骤 2: 创建后端项目

我已经为您创建了后端代码文件，位于 `backend/` 目录。

1. **进入后端目录**
   ```bash
   cd backend
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   ```bash
   cp .env.example .env
   ```

4. **编辑 .env 文件**
   使用您刚才获取的信息：
   ```env
   YCLOUD_API_KEY=你的API_KEY
   YCLOUD_API_ENDPOINT=https://api.ycloud.com/v1
   YCLOUD_WHATSAPP_NUMBER=你的WhatsApp号码ID（如果有）
   PORT=3000
   ```

### 步骤 3: 根据 YCloud 文档调整代码

**重要**：由于不同服务商的 API 格式可能不同，您需要：

1. **查看 YCloud API 文档**
   - 找到 "发送消息" 或 "Send Message" API 文档
   - 确认：
     - API 端点 URL 格式
     - 认证方式（可能是 `X-API-Key` header 或 `Authorization: Bearer`）
     - 请求 body 格式

2. **调整 `backend/ycloudService.js`**
   - 根据实际 API 文档修改请求格式
   - 调整认证 header
   - 调整请求 body 结构

### 步骤 4: 启动后端服务器

```bash
cd backend
npm start
```

或者开发模式（自动重启）：
```bash
npm run dev
```

### 步骤 5: 测试 API

1. **测试健康检查**
   ```bash
   curl http://localhost:3000/health
   ```

2. **测试发送验证码**
   ```bash
   curl -X POST http://localhost:3000/api/auth/send-otp-whatsapp \
     -H "Content-Type: application/json" \
     -d '{"phone": "13800138000"}'
   ```

3. **检查 WhatsApp**
   - 打开您的 WhatsApp
   - 查看是否收到验证码

4. **测试验证 OTP**
   ```bash
   curl -X POST http://localhost:3000/api/auth/verify-otp \
     -H "Content-Type: application/json" \
     -d '{"phone": "13800138000", "code": "你收到的验证码"}'
   ```

### 步骤 6: 配置前端

1. **更新前端 API URL**
   
   编辑 `src/api/api.ts`：
   ```typescript
   const API_URL = 'http://localhost:3000'; // 本地开发
   // 或
   const API_URL = 'http://your-server.com'; // 生产环境
   ```

2. **禁用测试模式**
   
   编辑 `src/api/api.ts`：
   ```typescript
   const TEST_MODE = false; // 使用真实 API
   ```

3. **测试前端应用**
   - 在应用中输入手机号码
   - 点击"获取验证码"
   - 输入收到的验证码
   - 登录

### 步骤 7: 部署到生产环境

1. **部署后端到服务器**
   - 可以使用 PM2、Docker 或其他方式
   - 确保环境变量正确配置

2. **更新前端 API URL**
   - 指向生产环境的服务器地址

3. **测试生产环境**
   - 确保所有功能正常工作

## 🔧 常见问题

### Q: API 返回 401 错误
**A**: 检查 API Key 是否正确，认证方式是否正确

### Q: 消息发送失败
**A**: 
- 检查手机号码格式（需要包含国家代码，如 +86）
- 查看 YCloud 控制台的错误日志
- 确认账户余额充足

### Q: 如何查看 YCloud API 文档？
**A**: 
- 登录 YCloud 控制台
- 查找"开发者文档"或"API 文档"
- 或访问 YCloud 官网的开发者页面

## 📚 相关文件

- `backend/` - 后端代码目录
- `YCLOUD_WHATSAPP_SETUP.md` - 详细集成文档
- `backend/README.md` - 后端快速开始指南

## 💡 提示

- 如果遇到 API 格式问题，参考 YCloud 官方 API 文档
- 建议先在测试环境验证，再部署到生产环境
- 保存好 API Key，不要泄露

祝您部署顺利！🎉

