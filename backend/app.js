require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/auth', authRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    service: 'BabyBook API',
    ycloud: process.env.YCLOUD_API_KEY ? 'configured' : 'not configured'
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({
    success: false,
    message: '服务器内部错误'
  });
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ 服务器运行在端口 ${PORT}`);
  console.log(`📱 YCloud API Endpoint: ${process.env.YCLOUD_API_ENDPOINT || 'https://api.ycloud.com/v2'}`);
  console.log(`🔑 YCloud API Key: ${process.env.YCLOUD_API_KEY ? '已配置' : '未配置'}`);
});


