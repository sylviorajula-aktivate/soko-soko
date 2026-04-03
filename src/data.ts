import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Maize Flour (Unga)',
    brand: 'Dola/Hostess',
    category: 'Pantry',
    unitSize: '2kg Bag',
    marketPrice: 6500,
    poolPrice: 4800,
    savings: 1700,
    weightKg: 2,
    image: 'https://picsum.photos/seed/flour/400/400'
  },
  {
    id: '2',
    name: 'Washing Powder',
    brand: 'Ariel/Toss',
    category: 'Cleaning',
    unitSize: '1kg Pkt',
    marketPrice: 12000,
    poolPrice: 8500,
    savings: 3500,
    weightKg: 1,
    image: 'https://picsum.photos/seed/detergent/400/400'
  },
  {
    id: '3',
    name: 'Cooking Oil',
    brand: 'Pwani/Fresh',
    category: 'Pantry',
    unitSize: '1L Bottle',
    marketPrice: 9500,
    poolPrice: 7200,
    savings: 2300,
    weightKg: 1,
    image: 'https://picsum.photos/seed/oil/400/400'
  },
  {
    id: '4',
    name: 'Margarine',
    brand: 'Blue Band',
    category: 'Breakfast',
    unitSize: '500g Tub',
    marketPrice: 18000,
    poolPrice: 13500,
    savings: 4500,
    weightKg: 0.5,
    image: 'https://picsum.photos/seed/margarine/400/400'
  },
  {
    id: '5',
    name: 'Spaghetti',
    brand: 'Santa Lucia',
    category: 'Pantry',
    unitSize: '500g Pkt',
    marketPrice: 6500,
    poolPrice: 4800,
    savings: 1700,
    weightKg: 0.5,
    image: 'https://picsum.photos/seed/pasta_large/400/400'
  },
  {
    id: '6',
    name: 'Sugar',
    brand: 'Mumias/Local',
    category: 'Pantry',
    unitSize: '1kg Pkt',
    marketPrice: 8500,
    poolPrice: 6200,
    savings: 2300,
    weightKg: 1,
    image: 'https://picsum.photos/seed/sugar/400/400'
  },
  {
    id: '7',
    name: 'Drinking Chocolate',
    brand: 'Cadbury',
    category: 'Breakfast',
    unitSize: '450g Tin',
    marketPrice: 25000,
    poolPrice: 18500,
    savings: 6500,
    weightKg: 0.45,
    image: 'https://picsum.photos/seed/chocolate/400/400'
  },
  {
    id: '8',
    name: 'Bar Soap',
    brand: 'Geisha/White Star',
    category: 'Hygiene',
    unitSize: '200g Bar',
    marketPrice: 3500,
    poolPrice: 2400,
    savings: 1100,
    weightKg: 0.2,
    image: 'https://picsum.photos/seed/soap/400/400'
  },
  {
    id: '9',
    name: 'Toothpaste',
    brand: 'Colgate/Close-Up',
    category: 'Hygiene',
    unitSize: '100ml Tube',
    marketPrice: 8500,
    poolPrice: 6200,
    savings: 2300,
    weightKg: 0.1,
    image: 'https://picsum.photos/seed/toothpaste/400/400'
  },
  {
    id: '10',
    name: 'Powdered Milk',
    brand: 'Pearl/NIDO',
    category: 'Breakfast',
    unitSize: '400g Tin',
    marketPrice: 75000,
    poolPrice: 55000,
    savings: 20000,
    weightKg: 0.4,
    image: 'https://picsum.photos/seed/milk_powder/400/400'
  },
  {
    id: '11',
    name: 'A-One Juice',
    brand: 'A-One',
    category: 'Treat',
    unitSize: '1L Box',
    marketPrice: 9500,
    poolPrice: 7000,
    savings: 2500,
    weightKg: 1,
    image: 'https://picsum.photos/seed/juice/400/400'
  },
  {
    id: '12',
    name: 'Washing Powder',
    brand: 'Toss/Ariel',
    category: 'Cleaning',
    unitSize: '5kg Bag',
    marketPrice: 50000,
    poolPrice: 38000,
    savings: 12000,
    weightKg: 5,
    image: 'https://picsum.photos/seed/detergent_large/400/400'
  },
  {
    id: '13',
    name: 'Snickers Bar',
    brand: 'Snickers',
    category: 'Treat',
    unitSize: 'Single',
    marketPrice: 6500,
    poolPrice: 4500,
    savings: 2000,
    weightKg: 0.05,
    image: 'https://picsum.photos/seed/snickers/400/400'
  },
  {
    id: '14',
    name: 'Body Lotion',
    brand: 'Nivea/Vaseline',
    category: 'Personal Care',
    unitSize: '400ml Bottle',
    marketPrice: 22000,
    poolPrice: 16500,
    savings: 5500,
    weightKg: 0.4,
    image: 'https://picsum.photos/seed/lotion/400/400'
  }
];

export const MOCK_TRUCK = {
  id: 'TRK-001',
  totalWeightCapacity: 20000,
  currentWeight: 14500,
  departureDate: '2026-04-15',
  status: 'Booking' as const
};

export const MOCK_CAPTAIN = {
  id: 'CPT-001',
  name: 'Mama Sarah',
  neighborhood: 'Rohero II',
  tier: 'Silver' as const,
  neighborsCount: 28,
  earningsInKind: ['2x Powdered Milk', '1x Washing Powder']
};
