import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Icon, divIcon } from "leaflet";
import { Link } from "react-router-dom";
import { Star, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParkingSpot } from "@/types/parking";
import "leaflet/dist/leaflet.css";

interface ParkingMapProps {
  spots: ParkingSpot[];
  selectedSpot: ParkingSpot | null;
  onSpotSelect: (spot: ParkingSpot | null) => void;
  userLocation: { lat: number; lng: number } | null;
}

// Custom hook to fly to location
const FlyToLocation = ({ location }: { location: { lat: number; lng: number } | null }) => {
  const map = useMap();
  
  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 15, { duration: 1.5 });
    }
  }, [location, map]);
  
  return null;
};

// Custom marker icon creator
const createPriceMarker = (price: number, isSelected: boolean) => {
  return divIcon({
    className: "custom-price-marker",
    html: `
      <div class="price-marker ${isSelected ? 'selected' : ''}">
        <span>$${price}</span>
      </div>
    `,
    iconSize: [50, 30],
    iconAnchor: [25, 30],
  });
};

// User location marker
const userLocationIcon = divIcon({
  className: "user-location-marker",
  html: `
    <div class="user-marker-pulse"></div>
    <div class="user-marker-dot"></div>
  `,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const ParkingMap = ({ spots, selectedSpot, onSpotSelect, userLocation }: ParkingMapProps) => {
  const defaultCenter = { lat: 40.7128, lng: -74.006 };
  const center = userLocation || defaultCenter;

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={14}
      scrollWheelZoom={true}
      className="h-full w-full rounded-lg"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <FlyToLocation location={selectedSpot ? { lat: selectedSpot.lat, lng: selectedSpot.lng } : null} />
      
      {/* User location marker */}
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userLocationIcon}>
          <Popup>
            <div className="text-center p-1">
              <p className="font-medium text-sm">You are here</p>
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Parking spot markers */}
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          position={[spot.lat, spot.lng]}
          icon={createPriceMarker(spot.pricePerHour, selectedSpot?.id === spot.id)}
          eventHandlers={{
            click: () => onSpotSelect(spot),
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <img
                src={spot.image}
                alt={spot.title}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
              <h3 className="font-semibold text-foreground text-sm">{spot.title}</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" />
                {spot.address}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-primary">${spot.pricePerHour}/hr</span>
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 fill-accent text-accent" />
                  {spot.rating}
                </div>
              </div>
              <Link to={`/spot/${spot.id}`}>
                <Button size="sm" className="w-full mt-2">View Details</Button>
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default ParkingMap;
