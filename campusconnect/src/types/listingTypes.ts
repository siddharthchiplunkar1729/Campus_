export interface Listing {
  id: number;
  title: string;
  description: string;
  type: string;
  status: string;
  category: string;
  tags?: string;
  reward?: number;
  price?: number;
  location?: string;
  creatorName: string;
  creatorId: number;
  createdAt: string;
}

export interface ListingCreatePayload {
  title: string;
  description: string;
  type: string;
  category: string;
  tags?: string;
  reward?: number;
  price?: number;
  location?: string;
}
