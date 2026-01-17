import { motion } from "framer-motion";
import { Star, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { ParkingSpot } from "@/types/parking";
import { Badge } from "@/components/ui/badge";

interface SpotCardProps {
  spot: ParkingSpot;
  compact?: boolean;
}

const SpotCard = ({ spot, compact = false }: SpotCardProps) => {
  const typeColors = {
    driveway: "bg-success/10 text-success",
    garage: "bg-primary/10 text-primary",
    street: "bg-accent/10 text-accent",
  };

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-xl p-3 card-shadow w-72"
      >
        <div className="flex gap-3">
          <img
            src={spot.image}
            alt={spot.title}
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground text-sm truncate">
              {spot.title}
            </h4>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              {spot.distance} mi away
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 fill-accent text-accent" />
              <span className="text-xs font-medium">{spot.rating}</span>
            </div>
            <p className="text-sm font-bold text-primary mt-1">
              ${spot.pricePerHour}/hr
            </p>
          </div>
        </div>
        <Link
          to={`/spot/${spot.id}`}
          className="block mt-3 text-center text-sm font-medium text-primary hover:underline"
        >
          View Details →
        </Link>
      </motion.div>
    );
  }

  return (
    <Link to={`/spot/${spot.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group"
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={spot.image}
            alt={spot.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <Badge className={`absolute top-3 left-3 ${typeColors[spot.type]}`}>
            {spot.type.charAt(0).toUpperCase() + spot.type.slice(1)}
          </Badge>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground text-lg line-clamp-1">
              {spot.title}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{spot.rating}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
            <MapPin className="w-4 h-4" />
            {spot.address} • {spot.distance} mi
          </p>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-primary">${spot.pricePerHour}</span>
              <span className="text-sm text-muted-foreground">/hour</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {spot.reviews} reviews
            </p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default SpotCard;
