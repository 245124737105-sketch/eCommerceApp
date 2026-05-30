import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MessageSquare, Trash2 } from 'lucide-react';
import './ProductReview.css';

interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
}

export const ProductReview: React.FC = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      author: 'John D.',
      rating: 5,
      title: 'Excellent product!',
      comment: 'Great quality and fast shipping. Highly recommend!',
      date: '2024-01-20',
      helpful: 15,
    },
    {
      id: '2',
      author: 'Sarah M.',
      rating: 4,
      title: 'Good value for money',
      comment: 'Product is good but packaging could be better.',
      date: '2024-01-18',
      helpful: 8,
    },
    {
      id: '3',
      author: 'Mike T.',
      rating: 5,
      title: 'Perfect!',
      comment: 'Exactly as described. Would buy again.',
      date: '2024-01-15',
      helpful: 22,
    },
  ]);

  const [formData, setFormData] = useState({
    rating: 5,
    title: '',
    comment: '',
  });

  const averageRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  const ratingDistribution = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.comment) {
      const newReview: Review = {
        id: Date.now().toString(),
        author: 'You',
        rating: formData.rating,
        title: formData.title,
        comment: formData.comment,
        date: new Date().toISOString().split('T')[0],
        helpful: 0,
      };
      setReviews([newReview, ...reviews]);
      setFormData({ rating: 5, title: '', comment: '' });
      alert('Review posted successfully!');
    }
  };

  const handleHelpful = (id: string) => {
    setReviews(
      reviews.map((r) =>
        r.id === id ? { ...r, helpful: r.helpful + 1 } : r
      )
    );
  };

  const handleDeleteReview = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div className="product-review-page">
      <button onClick={() => navigate('/products')} className="back-link">
        ← Back to Products
      </button>

      <h1>Customer Reviews & Ratings</h1>

      <div className="review-container">
        <div className="rating-summary">
          <div className="average-rating">
            <div className="rating-number">{averageRating}</div>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i < Math.round(parseFloat(averageRating)) ? '#ffc107' : '#ddd'}
                  color={
                    i < Math.round(parseFloat(averageRating)) ? '#ffc107' : '#ddd'
                  }
                />
              ))}
            </div>
            <p>{reviews.length} reviews</p>
          </div>

          <div className="rating-bars">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="rating-bar-row">
                <span className="rating-label">{rating} Star</span>
                <div className="bar-container">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${
                        (ratingDistribution[rating as keyof typeof ratingDistribution] /
                          reviews.length) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
                <span className="rating-count">
                  {ratingDistribution[rating as keyof typeof ratingDistribution]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="review-form-section">
          <h2>Write a Review</h2>
          <form onSubmit={handleSubmitReview} className="review-form">
            <div className="form-group">
              <label htmlFor="rating">Rating *</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, rating: star })}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="title">Review Title *</label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Brief title for your review"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="comment">Your Review *</label>
              <textarea
                id="comment"
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                placeholder="Share your experience with this product..."
                rows={5}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-review-btn">
              Post Review
            </button>
          </form>
        </div>
      </div>

      <div className="reviews-list">
        <h2>Customer Reviews ({reviews.length})</h2>

        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div className="reviewer-info">
                <h4>{review.author}</h4>
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < review.rating ? '#ffc107' : '#ddd'}
                      color={i < review.rating ? '#ffc107' : '#ddd'}
                    />
                  ))}
                  <span className="rating-value">{review.rating}.0</span>
                </div>
              </div>
              <span className="review-date">
                {new Date(review.date).toLocaleDateString()}
              </span>
            </div>

            <h3 className="review-title">{review.title}</h3>
            <p className="review-comment">{review.comment}</p>

            <div className="review-footer">
              <button
                onClick={() => handleHelpful(review.id)}
                className="helpful-btn"
              >
                <MessageSquare size={16} />
                Helpful ({review.helpful})
              </button>
              <button
                onClick={() => handleDeleteReview(review.id)}
                className="delete-btn"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
