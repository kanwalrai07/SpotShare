import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ReviewFormProps {
  spotTitle: string;
  spotId: string;
  onSubmit: (rating: number, comment: string) => void;
  onCancel?: () => void;
}

const ReviewForm = ({ spotTitle, spotId, onSubmit, onCancel }: ReviewFormProps) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onSubmit(rating, comment);
    toast.success("Review submitted successfully! Thank you for your feedback.");
    setSubmitting(false);
  };

  const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="glass-card rounded-2xl p-6 space-y-6"
    >
      <div className="text-center">
        <h3 className="text-xl font-bold text-foreground mb-2">Rate Your Experience</h3>
        <p className="text-sm text-muted-foreground">at {spotTitle}</p>
      </div>

      {/* Star Rating */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.button
              key={star}
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              onClick={() => setRating(star)}
              className="p-1"
            >
              <Star
                className={cn(
                  "w-10 h-10 transition-colors",
                  (hoveredRating || rating) >= star
                    ? "fill-accent text-accent"
                    : "text-muted-foreground/30"
                )}
              />
            </motion.button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground h-5">
          {ratingLabels[hoveredRating || rating]}
        </p>
      </div>

      {/* Comment */}
      <div>
        <Textarea
          placeholder="Share your experience (optional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="resize-none"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {onCancel && (
          <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="hero"
          className="flex-1 gap-2"
          disabled={submitting || rating === 0}
        >
          <Send className="w-4 h-4" />
          {submitting ? "Submitting..." : "Submit Review"}
        </Button>
      </div>
    </motion.form>
  );
};

export default ReviewForm;
