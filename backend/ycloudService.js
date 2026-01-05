const axios = require('axios');

const YCLOUD_API_KEY = process.env.YCLOUD_API_KEY;
const YCLOUD_API_ENDPOINT = process.env.YCLOUD_API_ENDPOINT || 'https://api.ycloud.com/v2';
const YCLOUD_WHATSAPP_NUMBER = process.env.YCLOUD_WHATSAPP_NUMBER;

/**
 * 通过 YCloud 发送 WhatsApp 验证码
 * API 文档: https://docs.ycloud.com/reference/whatsapp_message-send-directly
 * 端点: POST https://api.ycloud.com/v2/whatsapp/messages/sendDirectly
 * @param {string} toPhone - 接收方手机号码（格式：+8615757699799）
 * @param {string} code - 6位验证码
 * @returns {Promise} API 响应
 */
async function sendWhatsAppOTP(toPhone, code) {
  try {
    // 确保手机号码格式正确（包含 + 和国家代码）
    let formattedPhone = toPhone;
    if (!formattedPhone.startsWith('+')) {
      formattedPhone = '+' + formattedPhone;
    }

    // YCloud API v2 端点
    // 根据文档: POST https://api.ycloud.com/v2/whatsapp/messages/sendDirectly
    const url = `${YCLOUD_API_ENDPOINT}/whatsapp/messages/sendDirectly`;
    
    // 根据 YCloud API v2 文档的请求格式
    const requestBody = {
      to: formattedPhone,
      type: 'text',
      text: {
        body: `您的 BabyBook 验证码是：${code}\n验证码5分钟内有效。请勿泄露给他人。`
      }
    };

    // 如果配置了 WhatsApp 号码，添加到请求中
    if (YCLOUD_WHATSAPP_NUMBER) {
      requestBody.from = YCLOUD_WHATSAPP_NUMBER;
    }

    console.log('📤 发送 WhatsApp 消息:', {
      url,
      to: formattedPhone,
      from: YCLOUD_WHATSAPP_NUMBER || 'default'
    });

    // 发送请求
    // 根据文档，需要 accept 和 content-type headers
    const response = await axios.post(url, requestBody, {
      headers: {
        'accept': 'application/json',
        'content-type': 'application/json',
        'X-API-Key': YCLOUD_API_KEY
      }
    });

    console.log('✅ YCloud WhatsApp 消息发送成功:', response.data);
    return response.data;

  } catch (error) {
    console.error('❌ YCloud WhatsApp 发送失败:');
    console.error('错误详情:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message
    });
    throw error;
  }
}

module.exports = {
  sendWhatsAppOTP
};


