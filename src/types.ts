export type Category = 'Breakfast' | 'Cleaning' | 'Pantry' | 'Treat' | 'Hygiene' | 'Personal Care';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  unitSize: string;
  marketPrice: number;
  poolPrice: number;
  savings: number;
  weightKg: number;
  image: string;
}

export interface Pool {
  id: string;
  productId: string;
  targetUnits: number;
  currentUnits: number;
  deadline: string;
}

export interface Truck {
  id: string;
  totalWeightCapacity: number;
  currentWeight: number;
  departureDate: string;
  status: 'Booking' | 'Procurement' | 'Border Clearing' | 'Transit' | 'Arriving Tomorrow' | 'Arrived';
}

export interface Captain {
  id: string;
  name: string;
  neighborhood: string;
  tier: 'Bronze' | 'Silver' | 'Gold';
  neighborsCount: number;
  earningsInKind: string[];
}

export interface Order {
  id: string;
  userId: string;
  productId: string;
  units: number;
  depositPaid: boolean;
  status: 'Pending' | 'Locked' | 'Procurement' | 'Transit' | 'Arriving Tomorrow' | 'Arrived' | 'Pending Balance' | 'Delivered' | 'Completed';
  timestamp: string;
  otp?: string;
  otpVerified?: boolean;
  phoneNumber?: string;
  transactionId?: string;
}
