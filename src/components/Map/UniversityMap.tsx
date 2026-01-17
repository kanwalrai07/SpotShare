import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { divIcon } from "leaflet";
import { GraduationCap, Clock } from "lucide-react";
import { UniversitySpot } from "@/types/parking";
import "leaflet/dist/leaflet.css";

interface UniversityMapProps {
  spots: UniversitySpot[];
  selectedSpot: UniversitySpot | null;
  onSpotSelect: (spot: UniversitySpot) => void;
  userLocation: { lat: number; lng: number } | null;
  center: { lat: number; lng: number };
}

// Custom hook to fly to location
const FlyToLocation = ({ location }: { location: { lat: number; lng: number } | null }) => {
  const map = useMap();
  
  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 17, { duration: 1.5 });
    }
  }, [location, map]);
  
  return null;
};

// Create spot marker based on status
const createSpotMarker = (spot: UniversitySpot, isSelected: boolean) => {
  const statusColors = {
    available: { bg: "#4CAF50", border: "#388E3C" },
    "leaving-soon": { bg: "#FF9800", border: "#F57C00" },
    occupied: { bg: "#EF4444", border: "#DC2626" },
    reserved: { bg: "#9CA3AF", border: "#6B7280" },
  };

  const colors = statusColors[spot.status];
  const scale = isSelected ? 1.2 : 1;

  return divIcon({
    className: `spot-${spot.status}`,
    html: `
      <div class="spot-marker ${isSelected ? 'selected' : ''}" style="
        background: ${colors.bg};
        color: white;
        padding: 6px 10px;
        border-radius: 20px;
        font-weight: 700;
        font-size: 11px;
        box-shadow: 0 4px 12px ${colors.bg}40;
        border: 2px solid white;
        white-space: nowrap;
        transform: scale(${scale});
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        gap: 4px;
      ">
        ${spot.status === 'leaving-soon' ? '<span style="font-size: 10px;">⏱</span>' : ''}
        <span>${spot.spotNumber}</span>
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [30, 30],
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

const UniversityMap = ({ spots, selectedSpot, onSpotSelect, userLocation, center }: UniversityMapProps) => {
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={17}
      scrollWheelZoom={true}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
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
          icon={createSpotMarker(spot, selectedSpot?.id === spot.id)}
          eventHandlers={{
            click: () => onSpotSelect(spot),
          }}
        >
          <Popup>
            <div className="min-w-[180px] p-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold">{spot.spotNumber}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${
                    spot.status === "available"
                      ? "bg-green-500"
                      : spot.status === "leaving-soon"
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                >
                  {spot.status === "leaving-soon" ? `${spot.leavingIn}m` : spot.status}
                </span>
              </div>
              <img
                src={spot.image}
                alt={spot.spotNumber}
                className="w-full h-20 object-cover rounded-lg mb-2"
              />
              <p className="text-xs text-gray-600 capitalize mb-1">
                {spot.zone.replace("-", " ")} • {spot.type}
              </p>
              {spot.sharerName && (
                <p className="text-xs text-gray-500">
                  Shared by {spot.sharerName}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default UniversityMap;
