import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewsTab = ({ reviews, averageRating, totalReviews, onAddReview }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    wouldMakeAgain: true
  });

  const handleSubmitReview = (e) => {
    e?.preventDefault();
    onAddReview({
      ...newReview,
      id: Date.now(),
      author: "You",
      date: new Date()?.toISOString(),
      verified: true,
      helpful: 0
    });
    setNewReview({ rating: 5, title: '', comment: '', wouldMakeAgain: true });
    setShowReviewForm(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews?.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Reviews ({totalReviews})
        </h3>
        <Button
          variant="default"
          onClick={() => setShowReviewForm(!showReviewForm)}
          iconName="Plus"
          iconPosition="left"
        >
          Write Review
        </Button>
      </div>
      {/* Rating Summary */}
      <div className="bg-muted rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">
              {averageRating?.toFixed(1)}
            </div>
            <div className="flex items-center justify-center mb-2">
              {[1, 2, 3, 4, 5]?.map((star) => (
                <Icon
                  key={star}
                  name="Star"
                  size={20}
                  color={star <= Math.round(averageRating) ? "#FF6B35" : "#E8E0D6"}
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              Based on {totalReviews} reviews
            </div>
          </div>
          
          <div className="flex-1 ml-8">
            {[5, 4, 3, 2, 1]?.map((rating) => {
              const count = ratingDistribution?.[rating];
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              return (
                <div key={rating} className="flex items-center space-x-3 mb-2">
                  <span className="text-sm text-muted-foreground w-8">
                    {rating}★
                  </span>
                  <div className="flex-1 bg-border rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h4 className="text-md font-semibold text-foreground mb-4">
            Write Your Review
          </h4>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Rating
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5]?.map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                    className="hover:scale-110 transition-transform"
                  >
                    <Icon
                      name="Star"
                      size={24}
                      color={star <= newReview?.rating ? "#FF6B35" : "#E8E0D6"}
                    />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Review Title
              </label>
              <input
                type="text"
                value={newReview?.title}
                onChange={(e) => setNewReview(prev => ({ ...prev, title: e?.target?.value }))}
                className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Summarize your experience..."
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Your Review
              </label>
              <textarea
                value={newReview?.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e?.target?.value }))}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Share your cooking experience, tips, or modifications..."
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newReview?.wouldMakeAgain}
                  onChange={(e) => setNewReview(prev => ({ ...prev, wouldMakeAgain: e?.target?.checked }))}
                  className="rounded border-border text-primary focus:ring-primary"
                />
                <span className="text-sm text-foreground">
                  I would make this recipe again
                </span>
              </label>
            </div>
            
            <div className="flex space-x-3">
              <Button type="submit" variant="default">
                Submit Review
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowReviewForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
      {/* Reviews List */}
      <div className="space-y-6">
        {reviews?.map((review) => (
          <div key={review?.id} className="border border-border rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Image
                  src={review?.avatar}
                  alt={review?.author}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h5 className="font-medium text-foreground">{review?.author}</h5>
                    {review?.verified && (
                      <div className="flex items-center space-x-1 text-success">
                        <Icon name="CheckCircle" size={14} />
                        <span className="text-xs">Verified</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5]?.map((star) => (
                        <Icon
                          key={star}
                          name="Star"
                          size={14}
                          color={star <= review?.rating ? "#FF6B35" : "#E8E0D6"}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(review?.date)}
                    </span>
                  </div>
                </div>
              </div>
              
              {review?.wouldMakeAgain && (
                <div className="flex items-center space-x-1 text-success bg-success/10 px-2 py-1 rounded-full">
                  <Icon name="RefreshCw" size={12} />
                  <span className="text-xs font-medium">Would make again</span>
                </div>
              )}
            </div>
            
            <h6 className="font-medium text-foreground mb-2">{review?.title}</h6>
            <p className="text-foreground leading-relaxed mb-4">{review?.comment}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                  <Icon name="ThumbsUp" size={14} />
                  <span>Helpful ({review?.helpful})</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                  <Icon name="MessageCircle" size={14} />
                  <span>Reply</span>
                </button>
              </div>
              
              {review?.cookingTime && (
                <div className="text-sm text-muted-foreground">
                  Cooking time: {review?.cookingTime} min
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {reviews?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="MessageCircle" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">
            No reviews yet
          </h4>
          <p className="text-muted-foreground mb-4">
            Be the first to share your cooking experience with this recipe!
          </p>
          <Button
            variant="default"
            onClick={() => setShowReviewForm(true)}
            iconName="Plus"
            iconPosition="left"
          >
            Write First Review
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsTab;