/**
 * OTP Service
 * Handles generation and verification of One-Time Passwords for order pickups.
 */

export class OTPService {
  /**
   * Generates a unique 6-digit OTP
   */
  static generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Formats a WhatsApp message with the OTP
   */
  static getWhatsAppLink(phoneNumber: string, otp: string, productName: string): string {
    // Remove any non-digit characters from phone number
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    
    // Default to Burundi country code if not present (assuming 257)
    const formattedPhone = cleanPhone.startsWith('257') ? cleanPhone : `257${cleanPhone}`;
    
    const message = `Hello! Your Market-Pulse OTP for picking up your ${productName} is: *${otp}*. Please show this to your Captain to verify your pickup.`;
    
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Simulates sending an OTP via WhatsApp (in a real app, this would be a server-side API call)
   */
  static async sendOTP(phoneNumber: string, otp: string, productName: string): Promise<boolean> {
    console.log(`[WhatsApp Simulation] Sending OTP ${otp} to ${phoneNumber} for ${productName}`);
    
    // For the demo, we'll open the WhatsApp link in a new tab if possible, 
    // or just return true to simulate success.
    const link = this.getWhatsAppLink(phoneNumber, otp, productName);
    
    // We don't want to force-open a tab every time, so we'll just log it 
    // and let the UI provide the button to the user.
    return true;
  }
}
