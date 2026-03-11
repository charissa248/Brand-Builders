export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  lastInteraction: string;
  potentialValue: number;
  score?: number;
  priority?: 'High' | 'Medium' | 'Low';
  aiInsight?: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'Draft' | 'Active' | 'Completed';
  createdAt: string;
  content?: string;
}

export interface SalesPitch {
  id: string;
  prospect: string;
  createdAt: string;
  content?: string;
}
