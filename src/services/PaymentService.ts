/**
 * Payment Service
 * Handles payment confirmation messages via WhatsApp.
 */

export class PaymentService {
  /**
   * Formats a WhatsApp message for payment confirmation
   */
  static getPaymentConfirmationLink(phoneNumber: string, productName: string, amount: number, transactionId: string): string {
    // Remove any non-digit characters from phone number
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    
    // Default to Burundi country code if not present (assuming 257)
    const formattedPhone = cleanPhone.startsWith('257') ? cleanPhone : `257${cleanPhone}`;
    
    const message = `✅ *Payment Confirmed!* \n\nYour payment of *${amount.toLocaleString()} BIF* for *${productName}* has been received.\n\n*Transaction ID:* ${transactionId}\n*Status:* Secured\n\nThank you for using Market-Pulse! We'll notify you when the truck arrives. 🚀`;
    
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Simulates sending a payment confirmation via WhatsApp
   */
  static async sendPaymentConfirmation(phoneNumber: string, productName: string, amount: number, transactionId: string): Promise<boolean> {
    console.log(`[WhatsApp Simulation] Sending Payment Confirmation for ${productName} to ${phoneNumber}. Amount: ${amount}, TX: ${transactionId}`);
    return true;
  }
}
