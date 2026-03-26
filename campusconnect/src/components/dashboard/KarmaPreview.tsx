import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Zap, Shield, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURED_PERKS = [
  { id: 1, name: 'Priority Listing', cost: 500, icon: Zap, color: 'text-yellow-400' },
  { id: 2, name: 'Verified Badge', cost: 1000, icon: Shield, color: 'text-blue-400' },
];

interface KarmaPreviewProps {
  karmaPoints: number;
}

const KarmaPreview: React.FC<KarmaPreviewProps> = ({ karmaPoints }) => {
  const queryClient = useQueryClient();
  
  // Calculate progress to next "tier" or perk
  const nextTarget = FEATURED_PERKS.find(p => p.cost > karmaPoints)?.cost || 2000;
  const progressPercent = Math.min((karmaPoints / nextTarget) * 100, 100);

  const mutation = useMutation({
    mutationFn: (perkId: number) => axios.post('/api/karma/redeem', { perkId }),
    onMutate: async (perkId) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ['dashboardData'] });
      const previousData = queryClient.getQueryData(['dashboardData']);
      
      const perk = FEATURED_PERKS.find(p => p.id === perkId);
      if (perk && previousData) {
        queryClient.setQueryData(['dashboardData'], (old: any) => ({
          ...old,
          karmaPoints: old.karmaPoints - perk.cost
        }));
      }
      return { previousData };
    },
    onError: (_err, _perkId, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['dashboardData'], context.previousData);
      }
      alert('Insufficient Karma or redemption failed.');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboardData'] });
    },
  });

  return (
    <div className="glass-card p-6 flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Your Karma</h2>
          <p className="text-sm text-slate-400">Next perk at {nextTarget} KP</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-yellow-400">{karmaPoints}</span>
          <span className="text-sm text-slate-500 ml-1">pts</span>
        </div>
      </div>

      <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
        <div 
          className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 transition-all duration-1000 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300 uppercase letter-spacing-wider">Featured Perks</h3>
        <div className="grid grid-cols-1 gap-3">
          {FEATURED_PERKS.map(perk => {
            const Icon = perk.icon;
            const canAfford = karmaPoints >= perk.cost;
            return (
              <div key={perk.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-white/5 ${perk.color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{perk.name}</p>
                    <p className="text-xs text-slate-500">{perk.cost} KP</p>
                  </div>
                </div>
                <button
                  onClick={() => mutation.mutate(perk.id)}
                  disabled={!canAfford || mutation.isPending}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    canAfford 
                      ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500 hover:text-white' 
                      : 'bg-white/5 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  {mutation.isPending ? <Loader2 size={14} className="animate-spin" /> : 'Redeem'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <Link to="/karma-store" className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors group">
        Visit Karma Store <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default KarmaPreview;
