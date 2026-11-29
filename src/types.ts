export type NavigationTab = 
  | 'home'
  | 'explore'
  | 'government'
  | 'travel'
  | 'agriculture'
  | 'marketplace'
  | 'business'
  | 'community'
  | 'workspace'
  | 'admin'
  | 'pulse'
  | 'properties'
  | 'vehicles'
  | 'election'
  | 'antifraud'
  | 'publicsafety'
  | 'health'
  | 'integrity'
  | 'creates'
  | 'lostfound'
  | 'career'
  | 'kenyaoneshop';

export interface Commodity {
  name: string;
  price: string;
  change: string;
  market: string;
}

export interface AgriService {
  title: string;
  desc: string;
  status: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  calories: string;
  ingredients: string[];
  instructions: string;
  image: string;
}

export interface Workout {
  title: string;
  level: string;
  duration: string;
  focus: string;
  calories: string;
}

export interface GovService {
  code: string;
  name: string;
  category: string;
  desc: string;
  link: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  type: string;
  priceFrom: string;
  image: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  vendor: string;
  rating: number;
  image: string;
}

export interface Business {
  id: string;
  name: string;
  sector: string;
  location: string;
  employees: string;
  verified: boolean;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  venue: string;
  category: string;
  price: string;
}

export interface Sacco {
  name: string;
  type: string;
  route: string;
  fleet: string;
}

export interface FeatureProposal {
  id: string;
  title: string;
  submitter: string;
  sector: string;
  status: string;
  votes: number;
  date: string;
  description?: string;
}

export interface Transaction {
  id: string;
  service: string;
  amount: string;
  method: string;
  status: string;
  timestamp: string;
}
