import React from 'react';
import { Calendar, MapPin, User, Coins, DollarSign } from 'lucide-react';

import type { Listing } from '../../types/listingTypes';

const ListingCard: React.FC<{ listing: Listing }> = ({ listing }) => {
  const contactSeller = () => {
    window.dispatchEvent(new CustomEvent('openChat', { 
        detail: { id: listing.creatorId, name: listing.creatorName } 
    }));
  };

  return (
    <div className="listing-card premium-hover">
      <div className="listing-card-header">
        <span className={`category-tag ${listing.type.toLowerCase()}`}>
          {listing.category || listing.type}
        </span>
        <span className={`status-badge ${listing.status.toLowerCase()}`}>
          {listing.status}
        </span>
      </div>
      
      <h3 className="listing-title">{listing.title}</h3>
      <p className="listing-description">{listing.description}</p>
      
      {listing.tags && (
        <div className="listing-tags">
          {listing.tags.split(',').map((tag, i) => (
            <span key={i} className="tag-pill">#{tag.trim()}</span>
          ))}
        </div>
      )}
      
      <div className="listing-meta-grid">
        <div className="meta-item">
          <User size={14} />
          <span>{listing.creatorName}</span>
        </div>
        <div className="meta-item">
          <Calendar size={14} />
          <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
        </div>
        {listing.location && (
          <div className="meta-item">
            <MapPin size={14} />
            <span>{listing.location}</span>
          </div>
        )}
      </div>
      
      <div className="listing-card-footer">
        {listing.reward ? (
          <div className="price-tag karma">
            <Coins size={16} />
            <span>{listing.reward} KP</span>
          </div>
        ) : listing.price ? (
          <div className="price-tag cash">
            <DollarSign size={16} />
            <span>${listing.price}</span>
          </div>
        ) : (
          <div className="price-tag free">
            <span>Free / Swap</span>
          </div>
        )}
        <button className="btn-view-details" onClick={contactSeller}>Chat →</button>
      </div>
    </div>
  );
};

export default ListingCard;
