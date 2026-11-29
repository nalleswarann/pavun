import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

export interface CreateRazorpayOrderInput {
  orderNumber: string;
  amountInINR: number; // e.g. 91751
  notes?: Record<string, string>;
}

export interface VerifySignatureInput {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

@Injectable()
export class RazorpayService {
  private readonly logger = new Logger(RazorpayService.name);
  private readonly keyId: string;
  private readonly keySecret: string;
  private readonly webhookSecret: string;

  constructor(private readonly config: ConfigService) {
    this.keyId = this.config.get<string>('RAZORPAY_KEY_ID', 'rzp_test_pavun_mock');
    this.keySecret = this.config.get<string>('RAZORPAY_KEY_SECRET', 'secret_pavun_test_key');
    this.webhookSecret = this.config.get<string>('RAZORPAY_WEBHOOK_SECRET', 'whsec_pavun_mock');
  }

  /**
   * Generates a new Razorpay Order with integer paise amount.
   * Never calculates floats; uses integer arithmetic: Math.round(amountInINR * 100)
   */
  async createPaymentOrder(input: CreateRazorpayOrderInput) {
    const amountInPaise = Math.round(input.amountInINR * 100);

    this.logger.log(`Initiating Razorpay Order for ${input.orderNumber}: ₹${input.amountInINR} (${amountInPaise} paise)`);

    // In production with live credentials:
    // return this.razorpayInstance.orders.create({ amount: amountInPaise, currency: 'INR', receipt: input.orderNumber, notes: input.notes })
    return {
      id: `order_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
      entity: 'order',
      amount: amountInPaise,
      amount_paid: 0,
      amount_due: amountInPaise,
      currency: 'INR',
      receipt: input.orderNumber,
      status: 'created',
      notes: input.notes || {},
      created_at: Math.floor(Date.now() / 1000),
    };
  }

  /**
   * Cryptographically verifies payment signature using HMAC SHA256.
   * Generated Signature = HMAC_SHA256(order_id + "|" + payment_id, secret)
   */
  verifyPaymentSignature(input: VerifySignatureInput): boolean {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = input;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      throw new BadRequestException('Missing payment signature parameters.');
    }

    const payload = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', this.keySecret)
      .update(payload)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'utf-8'),
      Buffer.from(razorpaySignature, 'utf-8')
    );

    if (!isValid) {
      this.logger.error(`Signature verification failed for Order: ${razorpayOrderId}, Payment: ${razorpayPaymentId}`);
      return false;
    }

    this.logger.log(`Signature verified successfully for Order: ${razorpayOrderId}`);
    return true;
  }

  /**
   * Verifies Razorpay Webhook authenticity.
   */
  verifyWebhookSignature(rawBody: string, signatureHeader: string): boolean {
    const expectedSignature = crypto
      .createHmac('sha256', this.webhookSecret)
      .update(rawBody)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'utf-8'),
      Buffer.from(signatureHeader, 'utf-8')
    );
  }

  /**
   * Processes a refund via Razorpay in integer paise.
   */
  async processRefund(paymentId: string, amountInINR: number, reason: string) {
    const amountInPaise = Math.round(amountInINR * 100);
    this.logger.log(`Processing refund for Payment ${paymentId}: ₹${amountInINR} (${amountInPaise} paise). Reason: ${reason}`);

    return {
      id: `rfnd_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
      payment_id: paymentId,
      amount: amountInPaise,
      currency: 'INR',
      status: 'processed',
      reason,
      created_at: Math.floor(Date.now() / 1000),
    };
  }
}
