import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Coins, Zap, Shield, Gift, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const PERKS = [
  { id: 1, name: 'Priority Listing', description: 'Your tasks appear at the top of the feed for 24 hours.', cost: 500, icon: Zap },
  { id: 2, name: 'Verified Badge', description: 'Get a blue checkmark next to your name for 30 days.', cost: 1000, icon: Shield },
  { id: 3, name: 'Low Commission', description: 'Reduce transaction fees by 50% on your next 5 sales.', cost: 300, icon: Coins },
  { id: 4, name: 'Campus Coupon', description: 'Redeem for a free coffee at the student union cafe.', cost: 200, icon: Gift },
];

const KarmaStore: React.FC = () => {
  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: (perk: any) => axios.post('/api/karma/redeem', { perkId: perk.id }),
    onSuccess: () => {
      // Refresh user profile/karma points
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      alert('Perk redeemed successfully!');
    },
    onError: () => alert('Insufficient Karma or error occurred.'),
  });

  return (
    <AuthLayout heading="Karma Store" subheading="Redeem your hard-earned points for exclusive perks.">
      <div className="auth-card dashboard-card">
        <div className="perks-grid">
          {PERKS.map(perk => (
            <div key={perk.id} className="perk-card">
              <div className="perk-icon-wrapper">
                <perk.icon size={32} />
              </div>
              <h3 className="perk-title">{perk.name}</h3>
              <p className="perk-description">{perk.description}</p>
              <div className="perk-cost">
                <Coins size={20} />
                <span>{perk.cost} KP</span>
              </div>
              <button 
                className="btn-redeem"
                onClick={() => mutation.mutate(perk)}
                disabled={mutation.isPending}
              >
                {mutation.isPending ? <Loader2 className="animate-spin" /> : 'Redeem Perk'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
};

export default KarmaStore;
