import nodemailer from 'nodemailer';

interface EmailParams {
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  message: string;
}

export async function sendContactEmail(params: EmailParams): Promise<boolean> {
  try {
    // Create a transporter using SMTP
    const transporter = nodemailer.createTransporter({
      host: 'smtp.gmail.com', // Can be changed to any SMTP provider
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASSWORD || 'your-app-password'
      }
    });

    // Email content for the sales team
    const mailOptions = {
      from: `"Delaware Golf Carts Website" <${process.env.EMAIL_USER || 'noreply@delawaregolfcarts.com'}>`,
      to: 'sales@tigongolfcarts.com',
      subject: `New Contact Form Submission - ${params.interest || 'General Inquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1976d2; border-bottom: 2px solid #fdd835;">New Contact Form Submission</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px;">
            <h3 style="color: #333; margin-top: 0;">Customer Information</h3>
            <p><strong>Name:</strong> ${params.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${params.email}">${params.email}</a></p>
            ${params.phone ? `<p><strong>Phone:</strong> <a href="tel:${params.phone}">${params.phone}</a></p>` : ''}
            ${params.interest ? `<p><strong>Interest:</strong> ${params.interest}</p>` : ''}
          </div>

          <div style="background-color: #fff; padding: 20px; border-left: 4px solid #1976d2;">
            <h3 style="color: #333; margin-top: 0;">Message</h3>
            <p style="line-height: 1.6;">${params.message.replace(/\n/g, '<br>')}</p>
          </div>

          <div style="margin-top: 30px; padding: 15px; background-color: #e3f2fd; border-radius: 8px;">
            <p style="margin: 0; color: #1976d2; font-size: 14px;">
              <strong>Next Steps:</strong> Reply directly to this email to contact the customer, or call them at the phone number provided above.
            </p>
          </div>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px; text-align: center;">
            This email was sent from the Delaware Golf Carts website contact form.<br>
            Delaware Golf Carts | Dover, Delaware | delawaregolfcarts.com
          </p>
        </div>
      `,
      text: `
New Contact Form Submission

Customer Information:
Name: ${params.name}
Email: ${params.email}
${params.phone ? `Phone: ${params.phone}\n` : ''}${params.interest ? `Interest: ${params.interest}\n` : ''}

Message:
${params.message}

---
This email was sent from the Delaware Golf Carts website contact form.
Delaware Golf Carts | Dover, Delaware | delawaregolfcarts.com
      `
    };

    // Send the email
    await transporter.sendMail(mailOptions);
    console.log('Contact email sent successfully to sales@tigongolfcarts.com');
    return true;
  } catch (error) {
    console.error('Error sending contact email:', error);
    return false;
  }
}

// Alternative: Simple fallback that logs the email (for testing)
export function logContactSubmission(params: EmailParams): void {
  console.log('\n=== NEW CONTACT FORM SUBMISSION ===');
  console.log(`Name: ${params.name}`);
  console.log(`Email: ${params.email}`);
  if (params.phone) console.log(`Phone: ${params.phone}`);
  if (params.interest) console.log(`Interest: ${params.interest}`);
  console.log(`Message: ${params.message}`);
  console.log('=====================================\n');
}