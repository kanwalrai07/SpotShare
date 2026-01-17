import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Shield,
  Car,
  Calendar,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import Navbar from "@/components/Navbar";
import { parkingSpots } from "@/data/parkingSpots";

const SpotDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const spot = parkingSpots.find((s) => s.id === id);

  if (!spot) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Spot not found</h1>
          <Link to="/search">
            <Button>Back to Search</Button>
          </Link>
        </div>
      </div>
    );
  }

  const typeColors = {
    driveway: "bg-success/10 text-success",
    garage: "bg-primary/10 text-primary",
    street: "bg-accent/10 text-accent",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to search
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="w-full h-80 md:h-96 object-cover"
                />
                <Badge className={`absolute top-4 left-4 ${typeColors[spot.type]}`}>
                  {spot.type.charAt(0).toUpperCase() + spot.type.slice(1)}
                </Badge>
              </div>

              {/* Title & Rating */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {spot.title}
                  </h1>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {spot.address}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-xl">
                  <Star className="w-5 h-5 fill-accent text-accent" />
                  <span className="text-lg font-semibold">{spot.rating}</span>
                  <span className="text-muted-foreground">({spot.reviews} reviews)</span>
                </div>
              </div>

              {/* Host Info */}
              <div className="glass-card rounded-xl p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full hero-gradient flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">
                    {spot.hostName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">Hosted by {spot.hostName}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-3 h-3 fill-accent text-accent" />
                    {spot.hostRating} host rating
                  </div>
                </div>
                <Badge variant="outline" className="gap-1">
                  <Shield className="w-3 h-3" />
                  Verified
                </Badge>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">About this spot</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {spot.description}
                </p>
              </div>

              {/* Availability */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Availability
                </h2>
                <div className="flex flex-wrap gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                    <Badge
                      key={day}
                      variant={spot.availability.includes(day) ? "default" : "secondary"}
                      className={
                        spot.availability.includes(day)
                          ? "bg-success/10 text-success"
                          : "opacity-50"
                      }
                    >
                      {day}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Rules */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary" />
                  Parking Rules
                </h2>
                <ul className="space-y-2">
                  {spot.rules.map((rule, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Booking Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                {/* Price */}
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-4xl font-bold text-primary">${spot.pricePerHour}</span>
                    <span className="text-muted-foreground">/hour</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    or ${spot.pricePerDay}/day
                  </p>
                </div>

                {/* Calendar */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Select Date
                  </label>
                  <div className="bg-muted/30 rounded-xl p-2">
                    <CalendarComponent
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-xl pointer-events-auto"
                    />
                  </div>
                </div>

                {/* Book Button */}
                <Link to={`/booking/${spot.id}`}>
                  <Button variant="hero" size="xl" className="w-full gap-2">
                    <Car className="w-5 h-5" />
                    Book Now
                  </Button>
                </Link>

                {/* Safety note */}
                <p className="text-xs text-center text-muted-foreground mt-4 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  Secure payment • Instant confirmation
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpotDetail;
