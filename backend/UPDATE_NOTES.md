# YCloud v2 API 更新说明

## ✅ 已更新内容

根据您提供的 API 文档，代码已更新为使用 **YCloud v2 API**：

### API 端点
- **端点**: `https://api.ycloud.com/v2/whatsapp/messages/sendDirectly`
- **方法**: POST
- **Headers**:
  - `accept: application/json`
  - `content-type: application/json`
  - `X-API-Key: <您的API密钥>`

### 请求格式
```json
{
  "to": "+8615757699799",
  "type": "text",
  "text": {
    "body": "您的 BabyBook 验证码是：123456\n验证码5分钟内有效。请勿泄露给他人。"
  }
}
```

## 📋 下一步操作

1. **确保 .env 文件配置正确**：
   ```env
   YCLOUD_API_KEY=你的API_KEY
   YCLOUD_API_ENDPOINT=https://api.ycloud.com/v2
   YCLOUD_WHATSAPP_NUMBER=你的WhatsApp号码（可选）
   PORT=3000
   ```

2. **重新启动后端服务器**：
   ```bash
   cd backend
   npm start
   ```

3. **测试 API**：
   ```bash
   curl -X POST http://localhost:3000/api/auth/send-otp-whatsapp \
     -H "Content-Type: application/json" \
     -d '{"phone": "15757699799"}'
   ```

## 🔍 关键变化

- ✅ 使用 v2 API 端点（`/v2/whatsapp/messages/sendDirectly`）
- ✅ 添加 `accept: application/json` header
- ✅ 保持正确的请求体格式（type: text, text.body）
- ✅ 手机号码自动添加 +86 前缀（如果输入的是 15757699799，会自动转换为 +8615757699799）

