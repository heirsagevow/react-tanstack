# Zenziva SMS Integration for ERP System

Complete SMS integration using Zenziva API for the ERP system, providing reliable SMS delivery for business communications in Indonesia.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Configuration](#configuration)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
- [Business Use Cases](#business-use-cases)
- [Utilities](#utilities)
- [Examples](#examples)
- [Error Handling](#error-handling)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Features

✅ **Complete Zenziva API Integration**
- Support for reguler, GSM, and masking SMS types
- Balance checking and connection testing
- Comprehensive error handling and retry logic

✅ **Business-Ready Templates**
- OTP verification messages
- Transaction notifications
- Appointment reminders
- Payment reminders
- Promotional campaigns

✅ **Indonesian Phone Number Support**
- Automatic format conversion (08xxx → 628xxx)
- Validation for Indonesian mobile numbers
- Display formatting utilities

✅ **Bulk Messaging**
- Progress tracking for large campaigns
- Rate limiting and delay management
- Individual message status tracking

✅ **Advanced Utilities**
- Cost calculation for SMS campaigns
- Employee notification systems
- Emergency alert broadcasting
- Customer satisfaction surveys

## Installation

The integration is already included in your ERP system. No additional installation required.

### Required Dependencies

```json
{
  "node-fetch": "^2.6.0 || ^3.0.0",
  "zod": "^3.22.0"
}
```

## Configuration

Add the following environment variables to your `.env` file:

```env
# Zenziva Configuration
ZENZIVA_USERKEY=your_userkey_here
ZENZIVA_PASSKEY=your_passkey_here
ZENZIVA_SUBDOMAIN=reguler
ZENZIVA_SMS_TYPE=reguler

# Optional: Custom configuration
ZENZIVA_API_TIMEOUT=30000
ZENZIVA_RETRY_ATTEMPTS=3
```

### Configuration Options

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `ZENZIVA_USERKEY` | Your Zenziva user key | - | Yes |
| `ZENZIVA_PASSKEY` | Your Zenziva pass key | - | Yes |
| `ZENZIVA_SUBDOMAIN` | API subdomain (`reguler`, `gsm`, `masking`) | `reguler` | No |
| `ZENZIVA_SMS_TYPE` | Default SMS type (`reguler`, `masking`) | `reguler` | No |

### Getting Zenziva Credentials

1. Register at [Zenziva.net](https://zenziva.net/)
2. Complete verification and deposit
3. Get your `userkey` and `passkey` from the dashboard
4. Choose your SMS type:
   - **reguler**: Standard SMS with random sender number
   - **masking**: Branded SMS with your company name as sender

## Quick Start

```typescript
import { ZenzivaService } from '@/integrations/sms/zenziva';

// Send basic SMS
const result = await ZenzivaService.sendSMS({
  to: '08123456789', // Will be converted to 628123456789
  message: 'Hello from ERP System!'
});

if (result.success) {
  console.log('SMS sent successfully:', result.data?.messageId);
} else {
  console.error('Failed to send SMS:', result.error);
}
```

## API Reference

### ZenzivaService

#### `sendSMS(options)`

Send a single SMS message.

```typescript
interface SendSMSOptions {
  to: string;           // Phone number (08xxx or 628xxx format)
  message: string;      // Message content (max 1000 chars)
  smsType?: 'reguler' | 'masking';  // Optional override
}
```

#### `sendOTP(options)`

Send OTP verification message.

```typescript
interface SendOTPOptions {
  to: string;
  otpCode: string;
  companyName?: string;
  expiryMinutes?: number;
}
```

#### `sendTransactionNotification(options)`

Send transaction notification.

```typescript
interface TransactionNotificationOptions {
  to: string;
  transactionType: string;
  amount: number;
  transactionId: string;
  timestamp: Date;
}
```

#### `sendAppointmentReminder(options)`

Send appointment reminder.

```typescript
interface AppointmentReminderOptions {
  to: string;
  customerName: string;
  appointmentDate: string;
  appointmentTime: string;
  service: string;
  location: string;
}
```

#### `sendPaymentReminder(options)`

Send payment reminder.

```typescript
interface PaymentReminderOptions {
  to: string;
  customerName: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
}
```

#### `sendPromotion(options)`

Send promotional campaign.

```typescript
interface PromotionOptions {
  recipients: string[];
  promoTitle: string;
  promoDescription: string;
  validUntil: string;
  promoCode?: string;
}
```

#### `checkBalance()`

Check your Zenziva account balance.

```typescript
const result = await ZenzivaService.checkBalance();
console.log('Balance:', result.balance);
```

#### `testConnection()`

Test connection to Zenziva API.

```typescript
const result = await ZenzivaService.testConnection();
console.log('Connection:', result.success ? 'OK' : 'Failed');
```

## Business Use Cases

### 1. Customer Communication

```typescript
import { sendWelcomeSMS, sendOrderStatusSMS } from '@/integrations/sms/utils';

// Welcome new customers
await sendWelcomeSMS({
  to: '628123456789',
  customerName: 'John Doe',
  companyName: 'Your Company'
});

// Order status updates
await sendOrderStatusSMS({
  to: '628123456789',
  customerName: 'John Doe',
  orderNumber: 'ORD-12345',
  status: 'sedang dikirim',
  trackingNumber: 'JNE123456789'
});
```

### 2. Staff Management

```typescript
import { sendShiftReminder, sendEmergencyAlert } from '@/integrations/sms/utils';

// Shift reminders
await sendShiftReminder({
  to: '628123456789',
  employeeName: 'Ahmad Santoso',
  shiftDate: '12 September 2025',
  shiftTime: '08:00-17:00',
  location: 'Toko Cabang Surabaya'
});

// Emergency alerts
await sendEmergencyAlert({
  staffPhones: ['628111222333', '628444555666'],
  alertMessage: 'Kebakaran di gudang lantai 2',
  location: 'Gudang Utama Jakarta',
  contactPerson: 'Pak Security (08111222333)'
});
```

### 3. Administrative Notifications

```typescript
import { sendStockAlertSMS, sendDailySalesReport } from '@/integrations/sms/utils';

// Stock alerts
await sendStockAlertSMS({
  adminPhones: ['628111222333', '628444555666'],
  productName: 'Laptop ASUS ROG',
  currentStock: 2,
  minStock: 5
});

// Daily reports
await sendDailySalesReport({
  managementPhones: ['628777888999', '628111222333'],
  date: '11 September 2025',
  totalSales: 15750000,
  totalOrders: 47,
  topProduct: 'Laptop Gaming ASUS'
});
```

### 4. Marketing Campaigns

```typescript
import { sendBulkSMSWithProgress, sendFlashSaleNotification } from '@/integrations/sms/utils';

// Bulk promotional SMS
await sendBulkSMSWithProgress({
  recipients: ['628123456789', '628234567890'],
  message: 'Promo spesial! Diskon 25% untuk semua produk. Berlaku sampai akhir bulan!',
  onProgress: (progress) => {
    console.log(`Progress: ${progress.percentage}%`);
  }
});

// Flash sale notifications
await sendFlashSaleNotification({
  recipients: vipCustomers,
  productName: 'iPhone 15 Pro',
  originalPrice: 20000000,
  salePrice: 17000000,
  endTime: '23:59 hari ini',
  linkOrCode: 'bit.ly/flash-iphone'
});
```

## Utilities

### Phone Number Validation

```typescript
import { validatePhoneNumbers, formatPhoneForDisplay } from '@/integrations/sms/utils';

const phoneNumbers = ['08123456789', '628234567890', '12345'];
const validation = validatePhoneNumbers(phoneNumbers);

console.log('Valid:', validation.valid);     // ['628123456789', '628234567890']
console.log('Invalid:', validation.invalid); // ['12345']

// Format for display
console.log(formatPhoneForDisplay('628123456789')); // "0812-3456-789"
```

### Cost Calculation

```typescript
import { calculateSMSCost } from '@/integrations/sms/utils';

const cost = calculateSMSCost({
  messageLength: 150,
  recipientCount: 1000,
  costPerSMS: 150 // IDR per SMS
});

console.log(`Total cost: IDR ${cost.totalCost.toLocaleString('id-ID')}`);
console.log(`SMS count: ${cost.smsCount}`);
```

### Bulk Messaging with Progress

```typescript
import { sendBulkSMSWithProgress } from '@/integrations/sms/utils';

const result = await sendBulkSMSWithProgress({
  recipients: phoneNumbers,
  message: 'Your message here',
  onProgress: (progress) => {
    console.log(`Sent ${progress.current}/${progress.total} (${progress.percentage}%)`);
  },
  delayMs: 1000, // 1 second delay between messages
  maxRetries: 3
});

console.log(`Success: ${result.success}, Failed: ${result.failed}`);
```

## Examples

### Basic Usage Examples

```typescript
import { ZenzivaService } from '@/integrations/sms/zenziva';

// Test connection
const connectionTest = await ZenzivaService.testConnection();

// Check balance
const balance = await ZenzivaService.checkBalance();

// Send OTP
const otpResult = await ZenzivaService.sendOTP({
  to: '628123456789',
  otpCode: '123456',
  companyName: 'ERP System',
  expiryMinutes: 5
});
```

### Business Workflow Examples

```typescript
// Customer registration workflow
async function customerRegistrationWorkflow(customerData) {
  // Send welcome SMS
  await sendWelcomeSMS({
    to: customerData.phone,
    customerName: customerData.name,
    companyName: 'ERP System'
  });
  
  // Send OTP for verification
  const otpCode = generateOTP();
  await ZenzivaService.sendOTP({
    to: customerData.phone,
    otpCode,
    companyName: 'ERP System'
  });
  
  return otpCode;
}

// Order fulfillment workflow
async function orderFulfillmentWorkflow(order) {
  // Confirmation
  await sendOrderStatusSMS({
    to: order.customerPhone,
    customerName: order.customerName,
    orderNumber: order.id,
    status: 'dikonfirmasi'
  });
  
  // Shipping notification
  await sendOrderStatusSMS({
    to: order.customerPhone,
    customerName: order.customerName,
    orderNumber: order.id,
    status: 'sedang dikirim',
    trackingNumber: order.trackingNumber
  });
}
```

For more examples, see [`examples.ts`](./examples.ts).

## Error Handling

### Response Format

All SMS methods return a standardized response:

```typescript
interface SMSResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  details?: any;
}
```

### Common Error Codes

| Error | Description | Solution |
|-------|-------------|----------|
| `INVALID_PHONE` | Invalid phone number format | Use Indonesian format (08xxx or 628xxx) |
| `EMPTY_MESSAGE` | Message is empty | Provide message content |
| `MESSAGE_TOO_LONG` | Message exceeds 1000 characters | Split into multiple messages |
| `INSUFFICIENT_BALANCE` | Not enough Zenziva balance | Top up your account |
| `INVALID_CREDENTIALS` | Wrong userkey/passkey | Check your credentials |
| `RATE_LIMIT_EXCEEDED` | Too many requests | Implement delays between messages |

### Error Handling Examples

```typescript
// Basic error handling
const result = await ZenzivaService.sendSMS({
  to: '628123456789',
  message: 'Hello World'
});

if (!result.success) {
  console.error('SMS failed:', result.error);
  
  // Handle specific errors
  switch (result.error) {
    case 'INVALID_PHONE':
      // Show user-friendly error
      break;
    case 'INSUFFICIENT_BALANCE':
      // Notify admin
      break;
    default:
      // Log for investigation
      break;
  }
}

// Bulk messaging error handling
const bulkResult = await sendBulkSMSWithProgress({
  recipients: phoneNumbers,
  message: 'Bulk message',
  onProgress: (progress) => console.log(`Progress: ${progress.percentage}%`),
  onError: (phone, error) => {
    console.error(`Failed to send to ${phone}: ${error}`);
  }
});

// Check individual results
for (const result of bulkResult.results) {
  if (!result.success) {
    console.log(`${result.to}: ${result.error}`);
  }
}
```

## Best Practices

### 1. Phone Number Handling

```typescript
// Always validate phone numbers before sending
import { validatePhoneNumbers } from '@/integrations/sms/utils';

const phoneNumbers = ['08123456789', '08234567890'];
const validation = validatePhoneNumbers(phoneNumbers);

if (validation.invalid.length > 0) {
  console.warn('Invalid phone numbers found:', validation.invalid);
}

// Use only valid numbers
const results = await sendBulkSMSWithProgress({
  recipients: validation.valid,
  message: 'Your message'
});
```

### 2. Message Content

```typescript
// Keep messages concise and clear
const message = `
Halo ${customerName},
Pesanan ${orderNumber} telah dikonfirmasi.
Estimasi pengiriman: ${estimatedDelivery}
Terima kasih!
`.trim();

// Check message length
if (message.length > 160) {
  console.warn('Message will be split into multiple SMS');
}
```

### 3. Rate Limiting

```typescript
// For bulk messaging, use appropriate delays
await sendBulkSMSWithProgress({
  recipients: largeRecipientList,
  message: 'Bulk message',
  delayMs: 1000, // 1 second between messages
  batchSize: 50   // Process in batches of 50
});
```

### 4. Error Recovery

```typescript
// Implement retry logic for critical messages
async function sendCriticalSMS(to: string, message: string, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const result = await ZenzivaService.sendSMS({ to, message });
    
    if (result.success) {
      return result;
    }
    
    if (attempt < maxRetries) {
      // Wait before retry (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
    }
  }
  
  throw new Error(`Failed to send SMS after ${maxRetries} attempts`);
}
```

### 5. Cost Management

```typescript
import { calculateSMSCost } from '@/integrations/sms/utils';

// Calculate cost before sending bulk messages
const cost = calculateSMSCost({
  messageLength: message.length,
  recipientCount: recipients.length,
  costPerSMS: 150
});

console.log(`Estimated cost: IDR ${cost.totalCost.toLocaleString('id-ID')}`);

// Confirm before sending expensive campaigns
if (cost.totalCost > 100000) { // More than IDR 100,000
  const confirmation = await askUserConfirmation(
    `This campaign will cost approximately IDR ${cost.totalCost.toLocaleString('id-ID')}. Continue?`
  );
  
  if (!confirmation) {
    return;
  }
}
```

## Troubleshooting

### Common Issues

#### 1. SMS Not Delivered

**Problem**: SMS sent successfully but not received

**Solutions**:
- Check if the phone number is active
- Verify the phone number format (should be 628xxx)
- Check if the recipient's phone supports SMS
- Contact Zenziva support for delivery status

#### 2. Invalid Phone Number Error

**Problem**: Getting "INVALID_PHONE" error

**Solutions**:
```typescript
// Correct formats
const validFormats = [
  '08123456789',   // Indonesian format
  '628123456789',  // International format
  '+628123456789'  // With country code
];

// Invalid formats
const invalidFormats = [
  '812345678',     // Missing leading zero
  '0812345',       // Too short
  '08123456789012' // Too long
];
```

#### 3. Balance Issues

**Problem**: "INSUFFICIENT_BALANCE" error

**Solutions**:
- Check your balance: `await ZenzivaService.checkBalance()`
- Top up your Zenziva account
- Monitor balance regularly for business continuity

#### 4. Connection Timeout

**Problem**: API requests timing out

**Solutions**:
```typescript
// Increase timeout in configuration
ZENZIVA_API_TIMEOUT=60000

// Or implement custom timeout handling
const controller = new AbortController();
setTimeout(() => controller.abort(), 30000);

const result = await ZenzivaService.sendSMS({
  to: '628123456789',
  message: 'Test message'
}, { signal: controller.signal });
```

### Debug Mode

Enable debug logging to troubleshoot issues:

```typescript
// Set environment variable
DEBUG_SMS=true

// Or programmatically
process.env.DEBUG_SMS = 'true';

// This will log:
// - API requests and responses
// - Phone number conversions
// - Error details
// - Performance metrics
```

### Testing in Development

```typescript
// Use test mode to avoid sending real SMS in development
const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
  // Mock SMS sending in development
  console.log('DEV MODE: Would send SMS to', to, 'with message:', message);
  return { success: true, data: { messageId: 'dev-' + Date.now() } };
}

// Send real SMS in production
return await ZenzivaService.sendSMS({ to, message });
```

### Performance Monitoring

```typescript
// Monitor SMS performance
async function monitoredSendSMS(to: string, message: string) {
  const startTime = Date.now();
  
  try {
    const result = await ZenzivaService.sendSMS({ to, message });
    const duration = Date.now() - startTime;
    
    // Log metrics
    console.log('SMS Performance:', {
      duration: `${duration}ms`,
      success: result.success,
      recipient: to.replace(/\d{4}$/, '****') // Mask phone number
    });
    
    return result;
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error('SMS Error:', { duration: `${duration}ms`, error });
    throw error;
  }
}
```

## Support

- **Zenziva Documentation**: [https://zenziva.net/dokumentasi/](https://zenziva.net/dokumentasi/)
- **Zenziva Support**: support@zenziva.net
- **API Status**: Check Zenziva website for service status

---

For more examples and advanced usage, see the [`examples.ts`](./examples.ts) file in this directory.
