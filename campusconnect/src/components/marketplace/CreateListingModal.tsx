import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

import type { ListingCreatePayload } from '../../types/listingTypes';

interface CreateListingModalProps {
  type: string;
  onClose: () => void;
}

const CreateListingModal: React.FC<CreateListingModalProps> = ({ type, onClose }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<ListingCreatePayload>({
    title: '',
    description: '',
    type: type, // Initialize with the prop value
    category: '',
    tags: '',
    reward: 0,
    price: 0,
    location: '',
  });

  const mutation = useMutation({
    mutationFn: async (newListing: ListingCreatePayload) => {
      return axios.post('/api/listings', { ...newListing, type });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['listings', type] });
      onClose();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay">
      <div className="auth-card wide modal-content glass-morphism">
        <div className="modal-header">
          <h2 className="auth-title">Create New {type.replace('_', ' ')}</h2>
          <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Title</label>
            <input 
              name="title" 
              className="form-input" 
              placeholder="e.g. Calculus Tutoring" 
              required 
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              className="form-input" 
              rows={3} 
              placeholder="Describe what you're offering or looking for..." 
              required 
              onChange={handleChange}
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Category</label>
              <input 
                name="category" 
                className="form-input" 
                placeholder="e.g. Academics" 
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Tags / Skills (comma separated)</label>
              <input 
                name="tags" 
                className="form-input" 
                placeholder="e.g. Java, Python, UI/UX" 
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid">
            {(type === 'TASK' || type === 'MENTOR') && (
              <div className="form-group">
                <label>Reward (KP)</label>
                <input 
                  type="number" 
                  name="reward" 
                  className="form-input" 
                  onChange={handleChange}
                />
              </div>
            )}
            {type === 'MARKETPLACE' && (
              <div className="form-group">
                <label>Price ($)</label>
                <input 
                  type="number" 
                  name="price" 
                  className="form-input" 
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary mt-4" disabled={mutation.isPending}>
            {mutation.isPending ? <Loader2 className="animate-spin" /> : 'Post Listing'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateListingModal;
