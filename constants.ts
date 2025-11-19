import { Visitor, Branch } from './types';

export const VISITORS: Visitor[] = [
  { id: 'v1', name: 'Budi Santoso', role: 'Field Engineer' },
  { id: 'v2', name: 'Siti Aminah', role: 'Account Manager' },
  { id: 'v3', name: 'Rudi Hermawan', role: 'Technical Support' },
  { id: 'v4', name: 'Dewi Lestari', role: 'Quality Assurance' },
];

export const BRANCHES: Branch[] = [
  { id: 'b1', name: 'Jakarta Central HQ', region: 'DKI Jakarta' },
  { id: 'b2', name: 'Bandung Branch', region: 'West Java' },
  { id: 'b3', name: 'Surabaya Hub', region: 'East Java' },
  { id: 'b4', name: 'Medan Office', region: 'North Sumatra' },
  { id: 'b5', name: 'Bali Denpasar', region: 'Bali' },
];

export const RATING_LABELS: { [key: number]: string } = {
  1: 'Sangat Buruk (Very Poor)',
  2: 'Buruk (Poor)',
  3: 'Cukup (Neutral)',
  4: 'Baik (Good)',
  5: 'Sangat Baik (Excellent)',
};
