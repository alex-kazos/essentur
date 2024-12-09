import { Users, TrendingUp, DollarSign } from 'lucide-react';

export const metrics = [
  {
    label: 'Active Users',
    value: '50,000+',
    icon: Users,
    description: 'Trusted by developers worldwide'
  },
  {
    label: 'Monthly Revenue',
    value: '$2.5M+',
    icon: DollarSign,
    description: 'Generated for our clients'
  },
  {
    label: 'Growth Rate',
    value: '127%',
    icon: TrendingUp,
    description: 'Year over year growth'
  }
] as const;