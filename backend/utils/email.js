const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const emailTemplates = {
  verifyEmail: (name, url) => ({
    subject: '✅ Verify Your CryptoTrack Email',
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin:0;padding:0;background:#0a0e1a;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#0d1117,#161b2e);border:1px solid #00d4ff22;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#00d4ff,#7b2ff7);padding:40px 30px;text-align:center;">
            <h1 style="color:white;margin:0;font-size:28px;font-weight:800;letter-spacing:2px;">CRYPTOTRACK</h1>
            <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;">Real-Time Market Intelligence</p>
          </div>
          <div style="padding:40px 30px;">
            <h2 style="color:#e2e8f0;margin:0 0 16px;">Hello, ${name}! 👋</h2>
            <p style="color:#94a3b8;line-height:1.6;margin:0 0 24px;">Welcome to CryptoTrack! Please verify your email address to unlock all features and start tracking your portfolio.</p>
            <div style="text-align:center;margin:32px 0;">
              <a href="${url}" style="background:linear-gradient(135deg,#00d4ff,#7b2ff7);color:white;padding:16px 40px;border-radius:50px;text-decoration:none;font-weight:700;font-size:16px;display:inline-block;">Verify Email Address</a>
            </div>
            <p style="color:#64748b;font-size:14px;text-align:center;">This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.</p>
          </div>
          <div style="background:#0a0e1a;padding:20px 30px;text-align:center;border-top:1px solid #1e293b;">
            <p style="color:#475569;font-size:12px;margin:0;">© 2024 CryptoTrack. All rights reserved. | <a href="#" style="color:#00d4ff;text-decoration:none;">Privacy Policy</a> | <a href="#" style="color:#00d4ff;text-decoration:none;">Terms of Service</a></p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  resetPassword: (name, url) => ({
    subject: '🔐 Reset Your CryptoTrack Password',
    html: `
      <!DOCTYPE html>
      <html>
      <body style="margin:0;padding:0;background:#0a0e1a;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#0d1117,#161b2e);border:1px solid #ff474722;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#ff4747,#ff8c00);padding:40px 30px;text-align:center;">
            <h1 style="color:white;margin:0;font-size:28px;font-weight:800;letter-spacing:2px;">CRYPTOTRACK</h1>
          </div>
          <div style="padding:40px 30px;">
            <h2 style="color:#e2e8f0;margin:0 0 16px;">Password Reset Request</h2>
            <p style="color:#94a3b8;line-height:1.6;">Hi ${name}, we received a request to reset your password. Click below to create a new one:</p>
            <div style="text-align:center;margin:32px 0;">
              <a href="${url}" style="background:linear-gradient(135deg,#ff4747,#ff8c00);color:white;padding:16px 40px;border-radius:50px;text-decoration:none;font-weight:700;font-size:16px;display:inline-block;">Reset Password</a>
            </div>
            <p style="color:#64748b;font-size:14px;text-align:center;">This link expires in 1 hour. If you didn't request this, please ignore this email and your password will remain unchanged.</p>
          </div>
          <div style="background:#0a0e1a;padding:20px 30px;text-align:center;border-top:1px solid #1e293b;">
            <p style="color:#475569;font-size:12px;margin:0;">© 2024 CryptoTrack. For security, never share this link.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  welcomeEmail: (name) => ({
    subject: '🚀 Welcome to CryptoTrack - Your Journey Starts Now!',
    html: `
      <!DOCTYPE html>
      <html>
      <body style="margin:0;padding:0;background:#0a0e1a;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="max-width:600px;margin:40px auto;background:linear-gradient(135deg,#0d1117,#161b2e);border:1px solid #00d4ff22;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#00d4ff,#7b2ff7);padding:40px 30px;text-align:center;">
            <h1 style="color:white;margin:0;font-size:28px;font-weight:800;letter-spacing:2px;">CRYPTOTRACK</h1>
            <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;">You're officially a member 🎉</p>
          </div>
          <div style="padding:40px 30px;">
            <h2 style="color:#e2e8f0;">Welcome aboard, ${name}!</h2>
            <p style="color:#94a3b8;line-height:1.6;">You now have access to:</p>
            <div style="margin:20px 0;">
              ${['📊 Real-time crypto & stock prices', '🔔 Custom price alerts', '💼 Portfolio tracking & analytics', '📰 Market news & insights', '📈 Advanced charting tools'].map(item => `<div style="padding:12px 16px;background:#0a0e1a;border-left:3px solid #00d4ff;border-radius:8px;margin:8px 0;color:#94a3b8;">${item}</div>`).join('')}
            </div>
            <div style="text-align:center;margin:32px 0;">
              <a href="${process.env.CLIENT_URL}/dashboard" style="background:linear-gradient(135deg,#00d4ff,#7b2ff7);color:white;padding:16px 40px;border-radius:50px;text-decoration:none;font-weight:700;font-size:16px;display:inline-block;">Go to Dashboard</a>
            </div>
          </div>
          <div style="background:#0a0e1a;padding:20px 30px;text-align:center;border-top:1px solid #1e293b;">
            <p style="color:#475569;font-size:12px;margin:0;">© 2024 CryptoTrack. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  priceAlert: (name, symbol, condition, targetPrice, currentPrice) => ({
    subject: `🚨 Price Alert: ${symbol} has ${condition} $${targetPrice}`,
    html: `
      <div style="max-width:600px;margin:40px auto;background:#0d1117;border:1px solid #00d4ff22;border-radius:16px;padding:40px;font-family:Arial,sans-serif;">
        <h2 style="color:#00d4ff;">⚡ Price Alert Triggered</h2>
        <p style="color:#94a3b8;">Hi ${name},</p>
        <div style="background:#161b2e;border-radius:12px;padding:24px;margin:20px 0;">
          <div style="font-size:32px;font-weight:800;color:white;">${symbol}</div>
          <div style="color:#22c55e;font-size:24px;font-weight:700;">$${currentPrice.toLocaleString()}</div>
          <div style="color:#94a3b8;margin-top:8px;">Alert: ${condition} $${targetPrice.toLocaleString()}</div>
        </div>
        <a href="${process.env.CLIENT_URL}/dashboard" style="background:linear-gradient(135deg,#00d4ff,#7b2ff7);color:white;padding:12px 32px;border-radius:50px;text-decoration:none;font-weight:700;">View Dashboard</a>
      </div>
    `,
  }),

  accountDeleted: (name) => ({
    subject: '👋 Your CryptoTrack Account Has Been Deleted',
    html: `
      <div style="max-width:600px;margin:40px auto;background:#0d1117;border-radius:16px;padding:40px;font-family:Arial,sans-serif;">
        <h2 style="color:#e2e8f0;">Account Deleted</h2>
        <p style="color:#94a3b8;">Hi ${name}, your CryptoTrack account has been permanently deleted as requested. We're sorry to see you go.</p>
        <p style="color:#94a3b8;">If this was a mistake or you change your mind, you can create a new account at any time.</p>
        <p style="color:#64748b;font-size:14px;">© 2024 CryptoTrack</p>
      </div>
    `,
  }),
};

const sendEmail = async ({ to, subject, html }) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log(`📧 [EMAIL MOCK] To: ${to} | Subject: ${subject}`);
      return { success: true, mock: true };
    }
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME || 'CryptoTrack'}" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error('Email send error:', err);
    return { success: false, error: err.message };
  }
};

const sendVerificationEmail = (user, token) => {
  const url = `${process.env.CLIENT_URL}/verify-email/${token}`;
  const tmpl = emailTemplates.verifyEmail(user.firstName, url);
  return sendEmail({ to: user.email, ...tmpl });
};

const sendPasswordResetEmail = (user, token) => {
  const url = `${process.env.CLIENT_URL}/reset-password/${token}`;
  const tmpl = emailTemplates.resetPassword(user.firstName, url);
  return sendEmail({ to: user.email, ...tmpl });
};

const sendWelcomeEmail = (user) => {
  const tmpl = emailTemplates.welcomeEmail(user.firstName);
  return sendEmail({ to: user.email, ...tmpl });
};

const sendPriceAlertEmail = (user, symbol, condition, targetPrice, currentPrice) => {
  const tmpl = emailTemplates.priceAlert(user.firstName, symbol, condition, targetPrice, currentPrice);
  return sendEmail({ to: user.email, ...tmpl });
};

const sendAccountDeletedEmail = (user) => {
  const tmpl = emailTemplates.accountDeleted(user.firstName);
  return sendEmail({ to: user.email, ...tmpl });
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
  sendPriceAlertEmail,
  sendAccountDeletedEmail,
};
