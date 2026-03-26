import React, { useState } from 'react';
import { Star, X, Loader2 } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface RatingModalProps {
  listingId: number;
  reviewerId: number;
  revieweeId: number;
  onClose: () => void;
}

const RatingModal: React.FC<RatingModalProps> = ({ listingId, reviewerId, revieweeId, onClose }) => {
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState('');
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const mutation = useMutation({
    mutationFn: (data: any) => axios.post('/api/ratings', data),
    onSuccess: () => onClose(),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ listingId, reviewerId, revieweeId, score, comment });
  };

  return (
    <div className="modal-overlay">
      <div className="auth-card modal-content glass-morphism">
        <div className="modal-header">
          <h2 className="auth-title">Rate Experience</h2>
          <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="star-rating-container">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={40}
                className={`star-icon ${(hoveredStar || score) >= star ? 'filled' : ''}`}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(null)}
                onClick={() => setScore(star)}
              />
            ))}
          </div>

          <div className="form-group mt-6">
            <label>Optional Review</label>
            <textarea
              className="form-input"
              rows={3}
              placeholder="What went well?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={mutation.isPending}>
            {mutation.isPending ? <Loader2 className="animate-spin" /> : 'Submit Rating'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RatingModal;
