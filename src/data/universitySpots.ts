import { UniversitySpot, User, Vehicle, KarmaTransaction } from "@/types/parking";
import spot1 from "@/assets/spot-1.jpg";
import spot2 from "@/assets/spot-2.jpg";
import spot3 from "@/assets/spot-3.jpg";

// University campus center coordinates (mock - Pakistan university location)
export const CAMPUS_CENTER = { lat: 31.5204, lng: 74.3587 };

export const universitySpots: UniversitySpot[] = [
  // Block A - Near Main Gate
  {
    id: "a1",
    spotNumber: "A-01",
    block: "A",
    zone: "main-gate",
    type: "shaded",
    status: "available",
    image: spot1,
    lat: 31.5210,
    lng: 74.3580,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "a2",
    spotNumber: "A-02",
    block: "A",
    zone: "main-gate",
    type: "regular",
    status: "occupied",
    image: spot2,
    lat: 31.5212,
    lng: 74.3582,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "a3",
    spotNumber: "A-03",
    block: "A",
    zone: "main-gate",
    type: "regular",
    status: "leaving-soon",
    leavingIn: 10,
    image: spot3,
    lat: 31.5214,
    lng: 74.3584,
    sharerName: "Ahmed K.",
    sharerVerified: true,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "a4",
    spotNumber: "A-04",
    block: "A",
    zone: "main-gate",
    type: "shaded",
    status: "available",
    image: spot1,
    lat: 31.5208,
    lng: 74.3578,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "a5",
    spotNumber: "A-05",
    block: "A",
    zone: "main-gate",
    type: "regular",
    status: "occupied",
    image: spot2,
    lat: 31.5206,
    lng: 74.3576,
    lastUpdated: new Date().toISOString(),
  },

  // Block B - CS Block
  {
    id: "b1",
    spotNumber: "B-01",
    block: "B",
    zone: "cs-block",
    type: "covered",
    status: "available",
    image: spot2,
    lat: 31.5198,
    lng: 74.3590,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "b2",
    spotNumber: "B-02",
    block: "B",
    zone: "cs-block",
    type: "shaded",
    status: "available",
    image: spot3,
    lat: 31.5200,
    lng: 74.3592,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "b3",
    spotNumber: "B-03",
    block: "B",
    zone: "cs-block",
    type: "regular",
    status: "occupied",
    image: spot1,
    lat: 31.5202,
    lng: 74.3594,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "b4",
    spotNumber: "B-04",
    block: "B",
    zone: "cs-block",
    type: "shaded",
    status: "leaving-soon",
    leavingIn: 5,
    image: spot2,
    lat: 31.5196,
    lng: 74.3588,
    sharerName: "Sara M.",
    sharerVerified: true,
    lastUpdated: new Date().toISOString(),
  },

  // Block C - Library
  {
    id: "c1",
    spotNumber: "C-01",
    block: "C",
    zone: "library",
    type: "regular",
    status: "available",
    image: spot3,
    lat: 31.5190,
    lng: 74.3575,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "c2",
    spotNumber: "C-02",
    block: "C",
    zone: "library",
    type: "shaded",
    status: "occupied",
    image: spot1,
    lat: 31.5188,
    lng: 74.3577,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "c3",
    spotNumber: "C-03",
    block: "C",
    zone: "library",
    type: "covered",
    status: "available",
    image: spot2,
    lat: 31.5186,
    lng: 74.3579,
    lastUpdated: new Date().toISOString(),
  },

  // Block D - Cafeteria/Sports
  {
    id: "d1",
    spotNumber: "D-01",
    block: "D",
    zone: "cafeteria",
    type: "regular",
    status: "available",
    image: spot1,
    lat: 31.5218,
    lng: 74.3598,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "d2",
    spotNumber: "D-02",
    block: "D",
    zone: "sports",
    type: "regular",
    status: "occupied",
    image: spot3,
    lat: 31.5220,
    lng: 74.3600,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "d3",
    spotNumber: "D-03",
    block: "D",
    zone: "sports",
    type: "shaded",
    status: "available",
    image: spot2,
    lat: 31.5222,
    lng: 74.3602,
    lastUpdated: new Date().toISOString(),
  },
];

// Helper function to count available spots by block
export const getAvailableSpotsByBlock = () => {
  const blocks = ["A", "B", "C", "D"] as const;
  return blocks.reduce((acc, block) => {
    acc[block] = universitySpots.filter(
      (s) => s.block === block && (s.status === "available" || s.status === "leaving-soon")
    ).length;
    return acc;
  }, {} as Record<string, number>);
};

// Mock current user
export const currentUser: User = {
  id: "u1",
  name: "Kanwal Rai",
  studentId: "2023-CS-101",
  mobile: "+92 300 1234567",
  email: "kanwal.rai@university.edu",
  verified: true,
  karmaPoints: 450,
  vehicles: [
    {
      id: "v1",
      name: "Honda Civic",
      plateNumber: "LHR-1234",
      type: "car",
      isDefault: true,
    },
    {
      id: "v2",
      name: "Yamaha YBR",
      plateNumber: "LHR-5678",
      type: "motorcycle",
      isDefault: false,
    },
  ],
};

// Mock karma history
export const karmaHistory: KarmaTransaction[] = [
  {
    id: "k1",
    type: "earned",
    amount: 50,
    reason: "Shared spot at B-04",
    date: "2026-01-15",
  },
  {
    id: "k2",
    type: "earned",
    amount: 50,
    reason: "Shared spot at A-12",
    date: "2026-01-14",
  },
  {
    id: "k3",
    type: "spent",
    amount: 100,
    reason: "Priority booking",
    date: "2026-01-13",
  },
  {
    id: "k4",
    type: "earned",
    amount: 50,
    reason: "Shared spot at C-02",
    date: "2026-01-12",
  },
];

// Mock booking history
export const bookingHistory = [
  {
    id: "bk1",
    spotNumber: "A-12",
    date: "2026-01-16",
    arrivalTime: "09:00",
    duration: 4,
    status: "active" as const,
  },
  {
    id: "bk2",
    spotNumber: "B-05",
    date: "2026-01-15",
    arrivalTime: "10:30",
    duration: 3,
    status: "completed" as const,
  },
  {
    id: "bk3",
    spotNumber: "C-01",
    date: "2026-01-14",
    arrivalTime: "14:00",
    duration: 2,
    status: "completed" as const,
  },
];
