export interface ServiceOption {
  id: string;
  label: string;
  basePrice: number;
}

export interface ComplexityOption {
  value: string; // '1', '2', '3'
  label: string;
  multiplier: number;
}

export type Universe = 'WoW' | 'BG3' | 'D&D' | 'Adventurers';
export type Category = 'FanArt' | 'OfficialArt' | 'OCs';

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
  span: 'large' | 'small';
  universe: Universe;
  tab: Category;
}

export interface NavLink {
  label: string;
  href: string;
}