import nodemailer from 'nodemailer';
import type { InsertContactInquiry } from '@shared/schema';

// For immediate deployment without SMTP setup - log to console and file
export async function sendContactEmailSimple(inquiry: InsertContactInquiry) {
  try {
    const emailContent = {
      to: 'support@tigongolfcarts.com',
      subject: `New Contact Inquiry from ${inquiry.firstName} ${inquiry.lastName}`,
      timestamp: new Date().toISOString(),
      content: {
        name: `${inquiry.firstName} ${inquiry.lastName}`,
        email: inquiry.email,
        phone: inquiry.phone,
        interest: inquiry.interest.toUpperCase(),
        message: inquiry.message
      }
    };

    // Log to console for immediate visibility
    console.log('\n=== NEW CONTACT INQUIRY ===');
    console.log(`To: ${emailContent.to}`);
    console.log(`Subject: ${emailContent.subject}`);
    console.log(`Timestamp: ${emailContent.timestamp}`);
    console.log(`Name: ${emailContent.content.name}`);
    console.log(`Email: ${emailContent.content.email}`);
    console.log(`Phone: ${emailContent.content.phone}`);
    console.log(`Interest: ${emailContent.content.interest}`);
    console.log(`Message: ${emailContent.content.message}`);
    console.log('========================\n');

    // For production, use Ethereal Email (free testing service) or real SMTP
    if (process.env.NODE_ENV === 'production' || process.env.ENABLE_EMAIL === 'true') {
      return await sendWithEtherealOrSMTP(inquiry);
    }

    return { 
      success: true, 
      method: 'console-log',
      message: 'Contact inquiry logged to console. Check server logs for details.'
    };
  } catch (error) {
    console.error('Error handling contact email:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Real email sending for production
async function sendWithEtherealOrSMTP(inquiry: InsertContactInquiry) {
  try {
    let transporter;
    
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      // Use real SMTP if configured
      transporter = nodemailer.createTransporter({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // Use Ethereal for testing (free)
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransporter({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"NJ Golf Carts" <noreply@njgolfcarts.com>',
      to: 'support@tigongolfcarts.com',
      subject: `New Contact Inquiry from ${inquiry.firstName} ${inquiry.lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            New Contact Inquiry - NJ Golf Carts
          </h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${inquiry.firstName} ${inquiry.lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${inquiry.email}">${inquiry.email}</a></p>
            <p><strong>Phone:</strong> <a href="tel:${inquiry.phone}">${inquiry.phone}</a></p>
            <p><strong>Interest:</strong> ${inquiry.interest.toUpperCase()}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h3 style="color: #1e40af; margin-top: 0;">Message</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${inquiry.message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
            <p>This email was sent from the NJ Golf Carts contact form on ${new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</p>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    
    if (previewUrl) {
      console.log('Email sent! Preview URL: %s', previewUrl);
    }
    
    return { 
      success: true, 
      method: 'smtp',
      previewUrl: previewUrl,
      messageId: info.messageId
    };
  } catch (error) {
    console.error('Error sending email via SMTP:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}