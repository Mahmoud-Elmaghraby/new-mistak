import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import axios from 'axios';

export interface BookingNotificationPayload {
  studentName: string;
  studentPhone: string;
  grade: string;
  preferredMode: string;
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  private readonly mailer: nodemailer.Transporter;

  constructor() {
    this.mailer = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  async notifyNewBooking(payload: BookingNotificationPayload): Promise<void> {
    const modeLabel = payload.preferredMode === 'ONLINE' ? 'أونلاين 🖥' : 'حضوري 📍';
    const text =
      `📚 حجز جديد على New Mistak!\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `👤 الاسم: ${payload.studentName}\n` +
      `📞 الرقم: ${payload.studentPhone}\n` +
      `📖 السنة: ${payload.grade}\n` +
      `🎯 النوع: ${modeLabel}\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `تواصل مع الطالب عشان تحدد الميعاد.`;

    await Promise.allSettled([
      this.sendWhatsApp(text),
      this.sendEmail(payload, modeLabel),
    ]);
  }

  private async sendWhatsApp(text: string): Promise<void> {
    const phone = process.env.CALLMEBOT_PHONE;
    const apiKey = process.env.CALLMEBOT_APIKEY;

    if (!phone || !apiKey) {
      this.logger.warn('WhatsApp notification skipped — CALLMEBOT_PHONE or CALLMEBOT_APIKEY missing');
      return;
    }

    try {
      await axios.get('https://api.callmebot.com/whatsapp.php', {
        params: { phone, text, apikey: apiKey },
        timeout: 10000,
      });
      this.logger.log('✅ WhatsApp notification sent');
    } catch (err) {
      this.logger.error('❌ WhatsApp notification failed', err?.message);
    }
  }

  private async sendEmail(
    payload: BookingNotificationPayload,
    modeLabel: string,
  ): Promise<void> {
    const to = process.env.NOTIFY_EMAIL;
    const from = process.env.GMAIL_USER;

    if (!to || !from) {
      this.logger.warn('Email notification skipped — GMAIL_USER or NOTIFY_EMAIL missing');
      return;
    }

    try {
      await this.mailer.sendMail({
        from: `"New Mistak 📚" <${from}>`,
        to,
        subject: `📚 حجز جديد — ${payload.studentName}`,
        html: `
          <div dir="rtl" style="font-family:Arial,sans-serif;max-width:480px;margin:auto;background:#0a0e1c;color:#eef0fb;border-radius:16px;padding:32px">
            <h2 style="color:#f5a623;margin-top:0">📚 حجز جديد على New Mistak</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:10px 0;border-bottom:1px solid #ffffff15;color:#9aa2c9">👤 الاسم</td><td style="padding:10px 0;border-bottom:1px solid #ffffff15;font-weight:bold">${payload.studentName}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #ffffff15;color:#9aa2c9">📞 الرقم</td><td style="padding:10px 0;border-bottom:1px solid #ffffff15;font-weight:bold;direction:ltr;text-align:right">${payload.studentPhone}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #ffffff15;color:#9aa2c9">📖 السنة</td><td style="padding:10px 0;border-bottom:1px solid #ffffff15;font-weight:bold">${payload.grade}</td></tr>
              <tr><td style="padding:10px 0;color:#9aa2c9">🎯 النوع</td><td style="padding:10px 0;font-weight:bold">${modeLabel}</td></tr>
            </table>
            <a href="https://wa.me/${payload.studentPhone.replace(/^0/, '20')}" style="display:inline-block;margin-top:24px;background:#f5a623;color:#05070f;padding:12px 28px;border-radius:10px;font-weight:bold;text-decoration:none">
              تواصل مع الطالب على واتساب ↗
            </a>
          </div>
        `,
      });
      this.logger.log('✅ Email notification sent');
    } catch (err) {
      this.logger.error('❌ Email notification failed', err?.message);
    }
  }
}
