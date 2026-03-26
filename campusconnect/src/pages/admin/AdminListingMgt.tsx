import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Flag, Trash2, Loader2, ExternalLink } from 'lucide-react';
import AuthLayout from '../../components/AuthLayout';

import type { Listing } from '../../types/listingTypes';

const AdminListingMgt: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: listings, isLoading } = useQuery<Listing[]>({
    queryKey: ['adminListings'],
    queryFn: async () => {
      // In a real app, this would be a specific admin endpoint
      const res = await axios.get('/api/admin/listings');
      return res.data;
    },
  });

  const flagMut = useMutation({
    mutationFn: (id: number) => axios.post(`/api/admin/listings/${id}/flag`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminListings'] }),
  });

  if (isLoading) return <div className="loading-state"><Loader2 className="animate-spin" /></div>;

  return (
    <AuthLayout heading="Moderation Queue" subheading="Review reported or inappropriate content.">
      <div className="auth-card dashboard-card">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Listing</th>
                <th>Type</th>
                <th>Creator</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings?.map(item => (
                <tr key={item.id}>
                  <td><span className="item-title">{item.title}</span></td>
                  <td><span className="type-tag">{item.type}</span></td>
                  <td>{item.creatorName}</td>
                  <td><span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span></td>
                  <td>
                    <div className="admin-actions">
                      <button className="icon-btn" title="View Details"><ExternalLink size={18} /></button>
                      <button 
                        className="icon-btn warning" 
                        title="Flag"
                        onClick={() => flagMut.mutate(item.id)}
                      >
                        <Flag size={18} />
                      </button>
                      <button className="icon-btn danger" title="Delete"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AuthLayout>
  );
};

export default AdminListingMgt;
