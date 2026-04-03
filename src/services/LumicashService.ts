/**
 * Lumicash Payment Service
 * Handles integration with Lumitel's mobile money service.
 */

export interface LumicashPaymentRequest {
  phoneNumber: string;
  amount: number;
  orderId: string;
  description: string;
}

export interface LumicashPaymentResponse {
  success: boolean;
  transactionId?: string;
  message: string;
}

class LumicashService {
  private readonly merchantId: string | undefined;
  private readonly apiKey: string | undefined;
  private readonly apiEndpoint: string = 'https://api.lumicash.bi/v1/payment'; // Placeholder for actual Lumicash API

  constructor() {
    // In Vite, client-side env vars must be prefixed with VITE_
    // However, for sensitive keys, we should use a server-side approach.
    // Since this is a client-side demo, we'll check for VITE_ prefix.
    this.merchantId = (import.meta as any).env.VITE_LUMICASH_MERCHANT_ID;
    this.apiKey = (import.meta as any).env.VITE_LUMICASH_API_KEY;
  }

  /**
   * Initiates a payment request (STK Push)
   */
  async initiatePayment(request: LumicashPaymentRequest): Promise<LumicashPaymentResponse> {
    console.log(`Initiating Lumicash payment for ${request.phoneNumber} - Amount: ${request.amount} BIF`);

    // If no API keys are provided, we'll simulate a successful payment for demo purposes
    // but log a warning that real integration requires keys.
    if (!this.merchantId || !this.apiKey) {
      console.warn('Lumicash API keys missing. Simulating payment for demonstration.');
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      return {
        success: true,
        transactionId: `LUMI-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        message: 'Payment simulated successfully (Demo Mode)'
      };
    }

    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Merchant-ID': this.merchantId
        },
        body: JSON.stringify({
          phone: request.phoneNumber,
          amount: request.amount,
          order_id: request.orderId,
          description: request.description,
          callback_url: `${window.location.origin}/api/payment/callback`
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Payment initiation failed');
      }

      const data = await response.json();
      return {
        success: true,
        transactionId: data.transaction_id,
        message: 'Payment initiated. Please check your phone for the USSD prompt.'
      };
    } catch (error) {
      console.error('Lumicash Payment Error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'An unknown error occurred during payment'
      };
    }
  }
}

export const lumicashService = new LumicashService();
