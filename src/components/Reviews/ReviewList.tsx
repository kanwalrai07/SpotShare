import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ReviewCard, { Review } from "./ReviewCard";

interface ReviewListProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

const ReviewList = ({ reviews, averageRating, totalReviews }: ReviewListProps) => {
  const [sortBy, setSortBy] = useState<"recent" | "highest" | "lowest">("recent");
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const sortedReviews = [...reviews]
    .filter((r) => (filterRating ? r.rating === filterRating : true))
    .sort((a, b) => {
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  const ratingCounts = reviews.reduce((acc, r) => {
    acc[r.rating] = (acc[r.rating] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-xl p-6"
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Overall Rating */}
          <div className="text-center">
            <p className="text-5xl font-bold text-foreground">{averageRating.toFixed(1)}</p>
            <div className="flex items-center gap-1 justify-center my-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(averageRating)
                      ? "fill-accent text-accent"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{totalReviews} reviews</p>
          </div>

          {/* Rating Breakdown */}
          <div className="flex-1 w-full space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = ratingCounts[rating] || 0;
              const percentage = totalReviews ? (count / totalReviews) * 100 : 0;
              return (
                <button
                  key={rating}
                  onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                  className={`w-full flex items-center gap-3 hover:bg-muted/50 p-1 rounded transition-colors ${
                    filterRating === rating ? "bg-primary/10" : ""
                  }`}
                >
                  <span className="text-sm w-3">{rating}</span>
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className="h-full hero-gradient"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filterRating ? `Showing ${filterRating}-star reviews` : `${sortedReviews.length} reviews`}
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Sort by
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setSortBy("recent")}>Most Recent</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("highest")}>Highest Rated</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("lowest")}>Lowest Rated</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Review Cards */}
      <div className="space-y-4">
        {sortedReviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ReviewCard review={review} />
          </motion.div>
        ))}
        {sortedReviews.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Star className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No reviews yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewList;
