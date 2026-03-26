import React, { useState } from 'react';
import { Star, X, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface RatingModalProps {
  taskId: number;
  revieweeId: number;
  revieweeName: string;
  onClose: () => void;
  onSuccess: () => void;
}

const RatingModal: React.FC<RatingModalProps> = ({ taskId, revieweeId, revieweeName, onClose, onSuccess }) => {
  const { userId } = useAuth();
  const [score, setScore] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hover, setHover] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (score === 0) return;
    setSubmitting(true);
    try {
      await axios.post('/api/ratings', {
        listingId: taskId, // Backend uses listingId for both
        reviewerId: userId,
        revieweeId,
        score,
        comment,
      });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to submit rating', err);
      alert('Could not submit rating. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="auth-card rating-modal">
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <h2 className="auth-title">Rate your experience</h2>
        <p className="auth-subtitle">How was your interaction with <strong>{revieweeName}</strong>?</p>
        
        <form onSubmit={handleSubmit} className="rating-form">
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                className={`star-btn ${(hover || score) >= s ? 'active' : ''}`}
                onMouseEnter={() => setHover(s)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setScore(s)}
              >
                <Star size={32} fill={(hover || score) >= s ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>

          <div className="form-group">
            <label>Comment (optional)</label>
            <textarea
              className="form-input"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us more about the experience..."
              rows={3}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={score === 0 || submitting}>
            {submitting ? <Loader2 className="animate-spin" size={20} /> : 'Submit Rating'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RatingModal;
