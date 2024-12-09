import { Store, TrendingUp, DollarSign, Users } from 'lucide-react';
import type { Product } from '@/types';

export const stockwise: Product = {
  icon: Store,
  name: 'Stockwise',
  industry: 'E-commerce',
  description: 'Never run out of your best-selling products again. Our AI-powered Inventory Co-Pilot keeps your stock levels lean and efficient with smart alerts and predictive analytics.',
  features: [
    'Smart restock alerts',
    'AI-driven demand forecasting',
    'Real-time cash flow insights',
    'AI Product recommendation',
    'Native Shopify integration'
  ],
  analytics: [
    { icon: Users, value: '---', label: 'Active Stores' },
    { icon: TrendingUp, value: '---', label: 'Stock Efficiency' },
    { icon: DollarSign, value: '---', label: 'Saved in Inventory' }
  ]
};