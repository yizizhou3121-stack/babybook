// 临时存储验证码（生产环境应使用 Redis）
const otpStorage = new Map(); // { phone: { code, expiresAt } }

/**
 * 生成6位随机验证码
 */
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * 保存验证码（5分钟过期）
 */
function saveOTP(phone, code) {
  otpStorage.set(phone, {
    code,
    expiresAt: Date.now() + 5 * 60 * 1000 // 5分钟后过期
  });
}

/**
 * 验证 OTP
 */
function verifyOTP(phone, code) {
  const stored = otpStorage.get(phone);
  
  if (!stored) {
    return { valid: false, message: '验证码不存在或已过期' };
  }

  if (Date.now() > stored.expiresAt) {
    otpStorage.delete(phone);
    return { valid: false, message: '验证码已过期，请重新获取' };
  }

  if (stored.code !== code) {
    return { valid: false, message: '验证码错误' };
  }

  // 验证成功，删除验证码
  otpStorage.delete(phone);
  return { valid: true };
}

/**
 * 删除过期的验证码
 */
function cleanupExpiredOTPs() {
  const now = Date.now();
  for (const [phone, data] of otpStorage.entries()) {
    if (now > data.expiresAt) {
      otpStorage.delete(phone);
    }
  }
}

// 定期清理过期验证码（每5分钟）
setInterval(cleanupExpiredOTPs, 5 * 60 * 1000);

module.exports = {
  generateOTP,
  saveOTP,
  verifyOTP
};


