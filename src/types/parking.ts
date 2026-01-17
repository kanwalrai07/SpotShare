export interface UniversitySpot {
  id: string;
  spotNumber: string; // e.g., "A-12", "B-05"
  block: "A" | "B" | "C" | "D";
  zone: "main-gate" | "cs-block" | "library" | "cafeteria" | "sports";
  type: "regular" | "shaded" | "covered";
  status: "available" | "occupied" | "reserved" | "leaving-soon";
  leavingIn?: number; // minutes until spot becomes available
  image: string;
  lat: number;
  lng: number;
  sharerName?: string;
  sharerVerified?: boolean;
  lastUpdated: string;
}

export interface ParkingSpot {
  id: string;
  title: string;
  address: string;
  type: "driveway" | "garage" | "street";
  pricePerHour: number;
  pricePerDay: number;
  rating: number;
  reviews: number;
  distance: number;
  image: string;
  hostName: string;
  hostRating: number;
  lat: number;
  lng: number;
  availability: string[];
  rules: string[];
  description: string;
}

export interface Booking {
  id: string;
  spotId: string;
  spotNumber: string;
  date: string;
  arrivalTime: string;
  duration: number;
  status: "active" | "upcoming" | "completed" | "cancelled";
  qrCode?: string;
}

export interface User {
  id: string;
  name: string;
  studentId: string;
  mobile: string;
  email?: string;
  avatar?: string;
  verified: boolean;
  karmaPoints: number;
  vehicles: Vehicle[];
}

export interface Vehicle {
  id: string;
  name: string;
  plateNumber: string;
  type: "car" | "motorcycle" | "bicycle";
  isDefault: boolean;
}

export interface KarmaTransaction {
  id: string;
  type: "earned" | "spent";
  amount: number;
  reason: string;
  date: string;
}
