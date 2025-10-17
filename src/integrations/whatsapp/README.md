# WhatsApp Business API Integration

Implementasi lengkap WhatsApp Business API menggunakan **Meta Cloud API** (API resmi dari Facebook/Meta).

## 🚀 Features

- ✅ **Official Meta Cloud API** - Menggunakan API resmi dari Meta/Facebook
- 📤 **Send Messages** - Kirim pesan teks, gambar, dokumen, audio, video
- 📥 **Receive Messages** - Handle pesan masuk dengan webhook
- 📋 **Message Templates** - Support template messages yang sudah disetujui
- 📊 **Media Handling** - Download dan proses media files
- 🔄 **Auto Reply** - Sistem auto-reply otomatis
- 📢 **Broadcast** - Kirim pesan ke multiple recipients
- 🏪 **Business Functions** - Order confirmation, appointment reminders, payment notifications
- ⚡ **Rate Limiting** - Built-in rate limiting untuk compliance
- 🛡️ **Error Handling** - Comprehensive error handling dan logging

## 📋 Prerequisites

### 1. Meta Business Account
- Daftar di [Meta Business](https://business.facebook.com/)
- Buat WhatsApp Business Account
- Verify nomor telepon bisnis

### 2. WhatsApp Business API Setup
- Akses ke [Meta Developers](https://developers.facebook.com/)
- Buat App di Facebook Developer Console
- Tambahkan WhatsApp Business API product
- Generate Access Token

### 3. Environment Variables
Tambahkan ke file `.env`:

```env
# WhatsApp Business API Configuration
WHATSAPP_ACCESS_TOKEN=your_permanent_access_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_custom_verify_token
WHATSAPP_API_VERSION=v21.0
```

## 🔧 Setup Instructions

### Step 1: Get Access Token
1. Login ke [Meta Developer Console](https://developers.facebook.com/)
2. Pilih atau buat App
3. Tambahkan "WhatsApp Business API" product
4. Di WhatsApp > Getting Started, copy **Access Token**
5. Copy **Phone Number ID**

### Step 2: Setup Webhook
1. Di WhatsApp > Configuration, set Webhook URL: `https://yourdomain.com/webhooks/whatsapp`
2. Set Verify Token (sama dengan `WHATSAPP_WEBHOOK_VERIFY_TOKEN`)
3. Subscribe ke webhook fields: `messages`

### Step 3: Get Permanent Token
Temporary token dari developer console hanya berlaku 24 jam. Untuk production, gunakan permanent token:

```bash
# Upgrade to permanent token
curl -X POST "https://graph.facebook.com/v21.0/oauth/access_token" \
  -d "grant_type=fb_exchange_token" \
  -d "client_id=YOUR_APP_ID" \
  -d "client_secret=YOUR_APP_SECRET" \
  -d "fb_exchange_token=YOUR_TEMP_TOKEN"
```

## 📖 Usage Examples

### Basic Text Message
```typescript
import { WhatsAppService } from '@/integrations/whatsapp';

const result = await WhatsAppService.sendTextMessage({
  to: '628123456789', // Format: country code + number (no +)
  message: 'Hello from ERP System!',
  previewUrl: true // Enable link preview
});

if (result.success) {
  console.log('Message sent:', result.data?.messages[0]?.id);
} else {
  console.error('Error:', result.error);
}
```

### Send Image
```typescript
const result = await WhatsAppService.sendImage({
  to: '628123456789',
  imageUrl: 'https://example.com/product.jpg',
  caption: 'Check out our new product!'
});
```

### Send Document
```typescript
const result = await WhatsAppService.sendDocument({
  to: '628123456789',
  documentUrl: 'https://example.com/invoice.pdf',
  filename: 'invoice_12345.pdf',
  caption: 'Your invoice is ready!'
});
```

### Template Message (Pre-approved)
```typescript
const result = await WhatsAppService.sendTemplateMessage({
  to: '628123456789',
  templateName: 'order_confirmation', // Must be approved by Meta
  languageCode: 'id', // or 'en_US'
  components: [
    {
      type: 'body',
      parameters: [
        { type: 'text', text: 'John Doe' },
        { type: 'text', text: 'ORD-12345' }
      ]
    }
  ]
});
```

### Business Functions
```typescript
import {
  sendOrderConfirmation,
  sendAppointmentReminder,
  sendPaymentReminder,
  sendBroadcast
} from '@/integrations/whatsapp/utils';

// Order Confirmation
await sendOrderConfirmation({
  to: '628123456789',
  orderNumber: 'ORD-12345',
  orderTotal: 125000,
  orderItems: [
    { name: 'Product A', quantity: 2, price: 50000 },
    { name: 'Product B', quantity: 1, price: 25000 }
  ]
});

// Appointment Reminder  
await sendAppointmentReminder({
  to: '628123456789',
  appointmentDate: '15 September 2025',
  appointmentTime: '10:00',
  service: 'Konsultasi Bisnis'
});

// Broadcast Message
await sendBroadcast({
  recipients: ['628123456789', '628987654321'],
  message: '🎉 Promo spesial! Diskon 20% semua produk!'
});
```

## 🔗 Webhook Integration

### Express.js Setup
```typescript
import express from 'express';
import { handleVerification, handleIncomingMessage } from '@/integrations/whatsapp/utils';

const app = express();
app.use(express.json());

// Webhook verification (GET)
app.get('/webhooks/whatsapp', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  
  const result = handleVerification(mode, token, challenge);
  res.status(result.status).send(result.body);
});

// Handle incoming messages (POST)
app.post('/webhooks/whatsapp', async (req, res) => {
  const result = await handleIncomingMessage(req.body);
  res.status(result.status).send(result.body);
});

app.listen(3000);
```

### Auto-Reply Logic
File `utils.ts` sudah include auto-reply sederhana:
- "hello" / "hi" → Welcome message
- "help" → Menu bantuan  
- Default → Thank you message

Customize sesuai kebutuhan bisnis Anda.

## 📱 Phone Number Format

WhatsApp API menggunakan format E.164 **tanpa** tanda +:
- ✅ Benar: `628123456789` (Indonesia)
- ✅ Benar: `1234567890` (US)
- ❌ Salah: `+628123456789`
- ❌ Salah: `08123456789`

## 🛡️ Rate Limits & Best Practices

### Rate Limits (Meta Cloud API)
- **1000 messages/detik** untuk verified business
- **250 messages/detik** untuk unverified business
- **Broadcast messages**: max 100 recipients/request

### Best Practices
```typescript
// Add delays between messages
for (const recipient of recipients) {
  await WhatsAppService.sendTextMessage({
    to: recipient,
    message: 'Bulk message'
  });
  
  // Wait 100ms between messages
  await new Promise(resolve => setTimeout(resolve, 100));
}
```

## 📝 Message Templates

Untuk menggunakan template messages, Anda harus:

1. **Create Template** di Meta Business Manager
2. **Submit for Review** - Review bisa 1-3 hari
3. **Get Approved** - Template harus disetujui Meta
4. **Use Template Name** yang exact sama

### Template Categories:
- **UTILITY** - OTP, receipts, shipping updates
- **MARKETING** - Promotions (limited to 24-hour window)
- **AUTHENTICATION** - Login codes, verification

## 🔍 Debugging & Troubleshooting

### Common Issues

#### 1. Invalid Phone Number
```
Error: Invalid phone number format
```
**Solution**: Gunakan format E.164 tanpa `+`

#### 2. Template Not Found
```
Error: Template name does not exist
```
**Solution**: Template harus dibuat dan disetujui di Meta Business Manager

#### 3. Rate Limit Exceeded
```
Error: (#100) The parameter recipient is invalid
```
**Solution**: Tambahkan delay antar pesan, max 1000/detik

#### 4. Access Token Expired
```
Error: Invalid access token
```
**Solution**: Generate permanent access token

### Debug Mode
```typescript
// Enable detailed logging
process.env.NODE_ENV = 'development';

const result = await WhatsAppService.sendTextMessage({
  to: '628123456789',
  message: 'Debug test'
});

console.log('Full response:', JSON.stringify(result, null, 2));
```

## 📊 Media Handling

### Download Incoming Media
```typescript
// In webhook handler
if (message.type === 'image') {
  const mediaResult = await WhatsAppService.getMediaUrl(message.image.id);
  
  if (mediaResult.success) {
    const downloadResult = await WhatsAppService.downloadMedia(mediaResult.url);
    
    if (downloadResult.success) {
      // Save file to storage
      const buffer = Buffer.from(downloadResult.data);
      // Process image buffer...
    }
  }
}
```

### Supported Media Types
- **Images**: JPG, PNG, GIF (max 5MB)
- **Documents**: PDF, DOC, XLS, etc (max 100MB)  
- **Audio**: AAC, AMR, MP3, OGG (max 16MB)
- **Video**: MP4, 3GPP (max 16MB)

## 🔒 Security

### Webhook Verification
```typescript
// Always verify webhook signature in production
app.post('/webhooks/whatsapp', (req, res) => {
  const signature = req.headers['x-hub-signature-256'];
  
  // Verify signature with your webhook secret
  const expectedSignature = crypto
    .createHmac('sha256', process.env.WHATSAPP_WEBHOOK_SECRET)
    .update(JSON.stringify(req.body))
    .digest('hex');
    
  if (signature !== `sha256=${expectedSignature}`) {
    return res.status(401).send('Unauthorized');
  }
  
  // Process webhook...
});
```

## 📈 Monitoring & Analytics

### Message Status Tracking
```typescript
const result = await WhatsAppService.sendTextMessage({
  to: '628123456789',
  message: 'Hello'
});

if (result.success) {
  const messageId = result.data.messages[0].id;
  
  // Store message ID for tracking
  await database.messages.create({
    whatsapp_message_id: messageId,
    recipient: '628123456789',
    content: 'Hello',
    status: 'sent',
    sent_at: new Date()
  });
}
```

## 🚀 Production Deployment

### Environment Setup
```env
# Production settings
NODE_ENV=production
WHATSAPP_ACCESS_TOKEN=your_permanent_token
WHATSAPP_WEBHOOK_VERIFY_TOKEN=secure_random_string

# Optional: Custom API version
WHATSAPP_API_VERSION=v21.0
```

### Health Check
```typescript
// Add health check endpoint
app.get('/health/whatsapp', async (req, res) => {
  try {
    // Test with a simple API call
    const testResult = await WhatsAppService.sendTextMessage({
      to: process.env.ADMIN_PHONE,
      message: 'Health check - system OK'
    });
    
    res.json({ 
      status: testResult.success ? 'healthy' : 'error',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      error: error.message 
    });
  }
});
```

## 📚 Additional Resources

- [WhatsApp Business API Documentation](https://developers.facebook.com/docs/whatsapp)
- [Meta Cloud API Reference](https://developers.facebook.com/docs/graph-api)
- [Message Templates Guidelines](https://developers.facebook.com/docs/whatsapp/message-templates/guidelines)
- [Webhook Setup Guide](https://developers.facebook.com/docs/whatsapp/webhooks)

## 📞 Support

Jika mengalami masalah:
1. Check logs untuk error details
2. Verify environment variables
3. Test dengan Meta API Explorer
4. Check Meta Developer Console untuk error codes

---

*Integration ini menggunakan Meta Cloud API yang merupakan solusi resmi dan paling stabil untuk WhatsApp Business.*
