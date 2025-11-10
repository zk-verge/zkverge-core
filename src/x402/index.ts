/**
 * X402 Payment Standard Implementation
 * Universal payment protocol for multi-chain interoperability
 */

import { X402Payment, ChainId } from '../types';

export class X402Standard {
  private readonly version = '1.0.0';

  /**
   * Creates an X402-compliant payment object
   */
  createPayment(
    from: string,
    to: string,
    amount: string,
    token: string,
    chainId: ChainId,
    metadata?: Record<string, unknown>
  ): X402Payment {
    const paymentId = this.generatePaymentId();

    return {
      version: this.version,
      paymentId,
      from,
      to,
      amount,
      token,
      chainId,
      metadata,
    };
  }

  /**
   * Validates an X402 payment object
   */
  validatePayment(payment: X402Payment): boolean {
    if (!payment.version || !payment.paymentId) {
      return false;
    }

    if (!payment.from || !payment.to) {
      return false;
    }

    if (!payment.amount || isNaN(Number(payment.amount))) {
      return false;
    }

    if (!payment.token) {
      return false;
    }

    if (!Object.values(ChainId).includes(payment.chainId)) {
      return false;
    }

    return true;
  }

  /**
   * Serializes X402 payment to JSON string
   */
  serialize(payment: X402Payment): string {
    return JSON.stringify(payment);
  }

  /**
   * Deserializes JSON string to X402 payment
   */
  deserialize(data: string): X402Payment {
    return JSON.parse(data) as X402Payment;
  }

  /**
   * Generates a unique payment ID
   */
  private generatePaymentId(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return `x402_${timestamp}_${random}`;
  }
}

