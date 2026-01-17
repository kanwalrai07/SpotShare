import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, MapPin, Clock, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";
import UniversityMap from "@/components/Map/UniversityMap";
import LocationButton from "@/components/Map/LocationButton";
import { universitySpots, CAMPUS_CENTER } from "@/data/universitySpots";
import { UniversitySpot } from "@/types/parking";
import { Link } from "react-router-dom";

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedSpot, setSelectedSpot] = useState<UniversitySpot | null>(null);
  const [showSpotModal, setShowSpotModal] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const zones = [
    { id: "main-gate", label: "Near Main Gate" },
    { id: "cs-block", label: "CS Block" },
    { id: "library", label: "Library" },
    { id: "cafeteria", label: "Cafeteria" },
    { id: "sports", label: "Sports Complex" },
  ];

  const spotTypes = [
    { id: "shaded", label: "Shaded Spots" },
    { id: "covered", label: "Covered" },
    { id: "regular", label: "Regular" },
  ];

  const toggleZone = (zone: string) => {
    setSelectedZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filteredSpots = useMemo(() => {
    return universitySpots.filter((spot) => {
      const matchesZone = selectedZones.length === 0 || selectedZones.includes(spot.zone);
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(spot.type);
      const matchesSearch =
        spot.spotNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spot.zone.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesZone && matchesType && matchesSearch;
    });
  }, [selectedZones, selectedTypes, searchQuery]);

  const availableCount = filteredSpots.filter(
    (s) => s.status === "available" || s.status === "leaving-soon"
  ).length;

  const handleSpotClick = (spot: UniversitySpot) => {
    setSelectedSpot(spot);
    if (spot.status === "available" || spot.status === "leaving-soon") {
      setShowSpotModal(true);
    }
  };

  const handleLocationFound = (location: { lat: number; lng: number }) => {
    setUserLocation(location);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16 flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full lg:w-80 bg-card border-r border-border p-4 overflow-y-auto"
        >
          {/* Header */}
          <div className="mb-4">
            <h1 className="text-xl font-bold text-foreground font-display">Find Parking</h1>
            <p className="text-sm text-muted-foreground">University Campus Map</p>
          </div>

          {/* Location & Filter Toggle */}
          <div className="mb-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by spot number or zone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <LocationButton onLocationFound={handleLocationFound} />
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex-1 justify-between"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </span>
                {(selectedZones.length > 0 || selectedTypes.length > 0) && (
                  <Badge variant="secondary" className="ml-2">
                    {selectedZones.length + selectedTypes.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="bg-muted/50 rounded-xl p-4 mb-4 space-y-4"
            >
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Zone
                </label>
                <div className="flex flex-wrap gap-2">
                  {zones.map((zone) => (
                    <Badge
                      key={zone.id}
                      variant={selectedZones.includes(zone.id) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleZone(zone.id)}
                    >
                      {zone.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Spot Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {spotTypes.map((type) => (
                    <Badge
                      key={type.id}
                      variant={selectedTypes.includes(type.id) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleType(type.id)}
                    >
                      {type.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedZones([]);
                  setSelectedTypes([]);
                }}
                className="text-muted-foreground"
              >
                Clear all filters
              </Button>
            </motion.div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-success">{availableCount}</p>
              <p className="text-xs text-muted-foreground">Available</p>
            </div>
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-destructive">
                {filteredSpots.length - availableCount}
              </p>
              <p className="text-xs text-muted-foreground">Occupied</p>
            </div>
          </div>

          {/* Legend */}
          <div className="bg-muted/30 rounded-lg p-3 mb-4">
            <p className="text-xs font-medium text-muted-foreground mb-2">Map Legend</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-sm text-foreground">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-warning" />
                <span className="text-sm text-foreground">Leaving Soon</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <span className="text-sm text-foreground">Occupied</span>
              </div>
            </div>
          </div>

          {/* Available Spots List */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Available Now</p>
            {filteredSpots
              .filter((s) => s.status === "available" || s.status === "leaving-soon")
              .map((spot) => (
                <motion.div
                  key={spot.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => handleSpotClick(spot)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedSpot?.id === spot.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white ${spot.status === "leaving-soon" ? "bg-warning" : "bg-success"
                          }`}
                      >
                        {spot.spotNumber}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground capitalize">
                          {spot.zone.replace("-", " ")}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize">{spot.type}</p>
                      </div>
                    </div>
                    {spot.status === "leaving-soon" && (
                      <Badge variant="outline" className="text-warning border-warning">
                        <Clock className="w-3 h-3 mr-1" />
                        {spot.leavingIn}m
                      </Badge>
                    )}
                  </div>
                </motion.div>
              ))}
          </div>
        </motion.aside>

        {/* Map Area */}
        <div className="flex-1 relative">
          <UniversityMap
            spots={filteredSpots}
            selectedSpot={selectedSpot}
            onSpotSelect={handleSpotClick}
            userLocation={userLocation}
            center={CAMPUS_CENTER}
          />
        </div>
      </div>

      {/* Spot Detail Modal */}
      <Dialog open={showSpotModal} onOpenChange={setShowSpotModal}>
        <DialogContent className="sm:max-w-md">
          {selectedSpot && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{selectedSpot.spotNumber}</span>
                  <Badge
                    className={
                      selectedSpot.status === "leaving-soon"
                        ? "bg-warning text-warning-foreground"
                        : "bg-success text-success-foreground"
                    }
                  >
                    {selectedSpot.status === "leaving-soon" ? "Leaving Soon" : "Available"}
                  </Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <img
                  src={selectedSpot.image}
                  alt={selectedSpot.spotNumber}
                  className="w-full h-40 object-cover rounded-lg"
                />

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Zone</p>
                    <p className="font-medium text-foreground capitalize">
                      {selectedSpot.zone.replace("-", " ")}
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Type</p>
                    <p className="font-medium text-foreground capitalize">{selectedSpot.type}</p>
                  </div>
                </div>

                {selectedSpot.status === "leaving-soon" && selectedSpot.sharerName && (
                  <div className="flex items-center gap-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <Clock className="w-5 h-5 text-warning" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedSpot.sharerName} is leaving in {selectedSpot.leavingIn} mins
                      </p>
                      {selectedSpot.sharerVerified && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <GraduationCap className="w-3 h-3" />
                          Verified Student
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <Link to={`/booking/${selectedSpot.id}`}>
                  <Button variant="success" size="lg" className="w-full gap-2">
                    <MapPin className="w-4 h-4" />
                    Book This Spot
                  </Button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SearchPage;
