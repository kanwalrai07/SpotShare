import { motion } from "framer-motion";
import { Star, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  spotId?: string;
}

interface ReviewCardProps {
  review: Review;
  onHelpful?: (id: string) => void;
}

const ReviewCard = ({ review, onHelpful }: ReviewCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-xl p-5"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center flex-shrink-0">
          {review.userAvatar ? (
            <img
              src={review.userAvatar}
              alt={review.userName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span className="text-primary-foreground font-bold text-sm">
              {review.userName.charAt(0)}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-semibold text-foreground">{review.userName}</h4>
            <span className="text-sm text-muted-foreground">{review.date}</span>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < review.rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                )}
              />
            ))}
          </div>

          {/* Comment */}
          {review.comment && (
            <p className="text-muted-foreground text-sm mb-3">{review.comment}</p>
          )}

          {/* Helpful */}
          {onHelpful && (
            <button
              onClick={() => onHelpful(review.id)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>Helpful ({review.helpful})</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
