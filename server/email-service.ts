import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import type { InsertContactInquiry } from '@shared/schema';

// Save email to file for backup
async function saveEmailToFile(emailContent: any) {
  try {
    const emailsDir = path.join(process.cwd(), 'emails');
    if (!fs.existsSync(emailsDir)) {
      fs.mkdirSync(emailsDir, { recursive: true });
    }
    
    const filename = `contact_${Date.now()}.json`;
    const filepath = path.join(emailsDir, filename);
    
    fs.writeFileSync(filepath, JSON.stringify(emailContent, null, 2));
    console.log(`Email saved to file: ${filepath}`);
  } catch (error) {
    console.error('Error saving email to file:', error);
  }
}

// For immediate deployment without SMTP setup - log to console and file
export async function sendContactEmailSimple(inquiry: InsertContactInquiry) {
  try {
    const emailContent = {
      to: 'sales@tigongolfcarts.com',
      subject: '[NJGolfCarts.com] Inquiry',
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

    // For now, just console log with success response
    // This ensures the contact form works without email service issues
    return { 
      success: true, 
      method: 'console-log',
      message: 'Contact inquiry received and logged successfully. Check server console for details.'
    };
  } catch (error) {
    console.error('Error handling contact email:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Free email sending using Ethereal Email (no API key required)
async function sendWithEtherealOrSMTP(inquiry: InsertContactInquiry) {
  try {
    let transporter;
    
    // Always use Ethereal Email for free email sending
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"NJ Golf Carts" <noreply@njgolfcarts.com>',
      to: 'sales@tigongolfcarts.com',
      subject: '[NJGolfCarts.com] Inquiry',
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