# Email Setup for NJ Golf Carts Contact Form

## Current Setup

The contact form is configured to send emails to `support@tigongolfcarts.com`. Currently, contact inquiries are logged to the console during development and can be viewed in the server logs.

## Production Email Setup Options

### Option 1: Gmail SMTP (Free)
Set these environment variables in your Replit deployment:

```
ENABLE_EMAIL=true
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM="NJ Golf Carts <your-gmail@gmail.com>"
```

**Steps:**
1. Go to your Gmail account settings
2. Enable 2-factor authentication
3. Generate an "App Password" for this application
4. Use the app password (not your regular Gmail password)

### Option 2: Professional Email Service
For a more professional setup, use a service like:

- **Mailgun** (free tier: 5,000 emails/month)
- **SendGrid** (free tier: 100 emails/day)
- **AWS SES** (pay-as-you-go, very affordable)

### Option 3: Domain-based Email
If you have email hosting with your domain provider:

```
ENABLE_EMAIL=true
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@njgolfcarts.com
SMTP_PASS=your-email-password
EMAIL_FROM="NJ Golf Carts <noreply@njgolfcarts.com>"
```

## Testing Email Setup

To test email functionality during development:

```bash
# Set this environment variable to enable email testing
export ENABLE_EMAIL=true
```

This will use Ethereal Email (a free testing service) that provides preview URLs for sent emails.

## Current Behavior

- **Development**: Contact inquiries are logged to console
- **Production**: If `ENABLE_EMAIL=true` is set, emails are sent via configured SMTP
- **No Setup**: Form still works, inquiries are saved and logged to console

## Monitoring Contact Inquiries

All contact inquiries are logged to the server console with this format:

```
=== NEW CONTACT INQUIRY ===
To: support@tigongolfcarts.com
Subject: New Contact Inquiry from John Doe
Timestamp: 2025-01-14T...
Name: John Doe
Email: john@example.com
Phone: (555) 123-4567
Interest: EVOLUTION
Message: I'm interested in the Evolution D5 Maverick...
========================
```

## Next Steps

1. Choose an email service option above
2. Set the appropriate environment variables in your Replit deployment
3. Test the contact form to ensure emails are being sent
4. Monitor the server logs for any email-related errors