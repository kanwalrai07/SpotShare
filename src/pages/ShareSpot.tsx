import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Clock, Award, MapPin, CheckCircle2, GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import { currentUser } from "@/data/universitySpots";

const ShareSpot = () => {
  const navigate = useNavigate();
  const [leavingIn, setLeavingIn] = useState<number | null>(null);
  const [spotNumber, setSpotNumber] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const [isShared, setIsShared] = useState(false);

  const timeOptions = [5, 10, 15, 20, 30];

  const handleShare = () => {
    if (!leavingIn || !spotNumber) {
      toast.error("Please select leaving time and enter spot number");
      return;
    }
    setIsSharing(true);
    setTimeout(() => {
      setIsSharing(false);
      setIsShared(true);
      toast.success("Spot shared successfully! +50 Karma Points");
    }, 1500);
  };

  if (isShared) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 rounded-full success-gradient flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-success-foreground" />
              </motion.div>

              <h2 className="text-2xl font-bold text-foreground mb-2 font-display">
                Thanks for Sharing!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your spot {spotNumber} is now visible to other students.
              </p>

              {/* Karma Reward */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-warning/10 border border-warning/20 rounded-xl p-4 mb-6"
              >
                <div className="flex items-center justify-center gap-2 text-warning">
                  <Award className="w-6 h-6" />
                  <span className="text-2xl font-bold">+50 Karma Points</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  New Balance: {currentUser.karmaPoints + 50} points
                </p>
              </motion.div>

              <div className="flex flex-col gap-3">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => navigate("/dashboard")}
                >
                  Go to Dashboard
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setIsShared(false);
                    setLeavingIn(null);
                    setSpotNumber("");
                  }}
                >
                  Share Another Spot
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Share2 className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-display">
              Share Your Spot
            </h1>
            <p className="text-muted-foreground mt-2">
              Leaving campus? Help a fellow student find parking!
            </p>
          </motion.div>

          {/* Share Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6 space-y-6"
          >
            {/* Spot Number */}
            <div>
              <Label className="text-base font-medium">Your Spot Number</Label>
              <div className="relative mt-2">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="e.g., A-12, B-05"
                  value={spotNumber}
                  onChange={(e) => setSpotNumber(e.target.value.toUpperCase())}
                  className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            {/* Leaving Time */}
            <div>
              <Label className="text-base font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" />
                I'm leaving in...
              </Label>
              <div className="grid grid-cols-5 gap-2 mt-3">
                {timeOptions.map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setLeavingIn(mins)}
                    className={`py-3 rounded-lg font-medium text-sm transition-all ${
                      leavingIn === mins
                        ? "hero-gradient text-primary-foreground shadow-md"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            {/* Karma Info */}
            <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-warning" />
                <div>
                  <p className="font-semibold text-foreground">Earn 50 Karma Points</p>
                  <p className="text-sm text-muted-foreground">
                    Use karma for priority booking!
                  </p>
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-bold">
                  {currentUser.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{currentUser.name}</span>
                  {currentUser.verified && (
                    <div className="verified-badge">
                      <GraduationCap className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">{currentUser.studentId}</span>
              </div>
            </div>

            {/* Share Button */}
            <Button
              variant="success"
              size="xl"
              className="w-full gap-2"
              onClick={handleShare}
              disabled={isSharing || !leavingIn || !spotNumber}
            >
              {isSharing ? (
                "Sharing..."
              ) : (
                <>
                  <Share2 className="w-5 h-5" />
                  Share My Spot
                </>
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ShareSpot;
