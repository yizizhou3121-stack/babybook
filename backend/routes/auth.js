const express = require('express');
const router = express.Router();
const { sendWhatsAppOTP } = require('../ycloudService');
const { generateOTP, saveOTP, verifyOTP } = require('../otpService');

/**
 * 发送 WhatsApp 验证码
 * POST /api/auth/send-otp-whatsapp
 */
router.post('/send-otp-whatsapp', async (req, res) => {
  try {
    const { phone } = req.body;

    // 验证手机号码
    if (!phone || phone.length < 10) {
      return res.status(400).json({
        success: false,
        message: '请输入有效的手机号码'
      });
    }

    // 格式化手机号码
    let formattedPhone = phone.replace(/\D/g, ''); // 移除非数字字符
    if (!formattedPhone.startsWith('+')) {
      // 如果是中国号码（11位且以1开头），添加 +86
      if (formattedPhone.length === 11 && formattedPhone.startsWith('1')) {
        formattedPhone = '+86' + formattedPhone;
      } else {
        formattedPhone = '+' + formattedPhone;
      }
    }

    // 生成验证码
    const code = generateOTP();
    
    // 保存验证码（5分钟过期）
    saveOTP(formattedPhone, code);

    // 通过 YCloud 发送 WhatsApp 验证码
    await sendWhatsAppOTP(formattedPhone, code);

    // 返回成功响应
    res.json({
      success: true,
      message: '验证码已通过 WhatsApp 发送'
    });

  } catch (error) {
    console.error('发送验证码错误:', error);
    
    // 处理 YCloud API 错误
    const errorMessage = error.response?.data?.message || error.message;
    
    if (error.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'API 认证失败，请检查 API Key 是否正确'
      });
    }
    
    if (error.response?.status === 400) {
      return res.status(400).json({
        success: false,
        message: errorMessage || '请求参数错误'
      });
    }

    res.status(500).json({
      success: false,
      message: '发送验证码失败，请稍后重试'
    });
  }
});

/**
 * 验证 OTP 验证码
 * POST /api/auth/verify-otp
 */
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, code } = req.body;

    if (!phone || !code) {
      return res.status(400).json({
        success: false,
        message: '请提供手机号码和验证码'
      });
    }

    // 格式化手机号码（与发送时保持一致）
    let formattedPhone = phone.replace(/\D/g, '');
    if (!formattedPhone.startsWith('+')) {
      if (formattedPhone.length === 11 && formattedPhone.startsWith('1')) {
        formattedPhone = '+86' + formattedPhone;
      } else {
        formattedPhone = '+' + formattedPhone;
      }
    }

    // 验证验证码
    const result = verifyOTP(formattedPhone, code);

    if (!result.valid) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }

    // 验证成功，生成用户 token（这里简化处理，实际应使用 JWT）
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 创建或获取用户（这里简化处理，实际应从数据库查询/创建）
    const user = {
      id: 'user_' + Date.now(),
      phone: formattedPhone,
      name: '用户',
      role: 'user'
    };

    res.json({
      success: true,
      token: token,
      user: user
    });

  } catch (error) {
    console.error('验证 OTP 错误:', error);
    res.status(500).json({
      success: false,
      message: '验证失败，请稍后重试'
    });
  }
});

module.exports = router;


