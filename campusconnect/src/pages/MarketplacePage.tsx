import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Search, Plus, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import ListingCard from '../components/marketplace/ListingCard';
import CreateListingModal from '../components/marketplace/CreateListingModal';

import type { Listing } from '../types/listingTypes';

interface MarketplacePageProps {
  type: 'TASK' | 'MENTOR' | 'COLLAB' | 'MARKETPLACE' | 'EXCHANGE' | 'LOST_FOUND' | 'PROJECT';
  title: string;
  subtitle: string;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ type, title, subtitle }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const { data: listings, isLoading, error } = useQuery<Listing[]>({
    queryKey: ['listings', type],
    queryFn: async () => {
      const res = await axios.get(`/api/listings/type/${type}`);
      return res.data;
    },
  });

  const categories = ['All', ...new Set(listings?.map(l => l.category).filter(Boolean) as string[])];

  const filteredListings = listings?.filter(l => {
    const matchesSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         l.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         l.tags?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || l.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <AuthLayout heading={title} subheading={subtitle}>
      <div className="auth-card dashboard-card">
        <div className="marketplace-header">
          <div className="search-bar-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder={`Search in ${title.toLowerCase()}...`}
              className="form-input search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="marketplace-actions">
            <select 
              className="btn-secondary category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <button 
              className="btn-primary create-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={18} />
              <span>Create Post</span>
            </button>
          </div>
        </div>

        {isModalOpen && (
          <CreateListingModal 
            type={type} 
            onClose={() => setIsModalOpen(false)} 
          />
        )}

        {isLoading ? (
          <div className="loading-state">
            <Loader2 className="animate-spin" />
            <p>Loading {title.toLowerCase()}...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p>Failed to load listings. Please try again.</p>
          </div>
        ) : filteredListings?.length === 0 ? (
          <div className="empty-state">
            <p>No listings found. Be the first to post!</p>
          </div>
        ) : (
          <div className="listings-grid">
            {filteredListings?.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </AuthLayout>
  );
};

export default MarketplacePage;
