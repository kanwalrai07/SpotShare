import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Check,
  QrCode,
  MapPin,
  Car,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { useNotifications } from "@/components/Notifications/NotificationProvider";
import { universitySpots, currentUser } from "@/data/universitySpots";

const BookingFlow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sendBookingConfirmation, sendParkingReminder } = useNotifications();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    arrivalTime: "09:00",
    duration: "2",
  });

  const spot = universitySpots.find((s) => s.id === id);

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

  const timeSlots = Array.from({ length: 12 }, (_, i) => {
    const hour = (8 + i).toString().padStart(2, "0");
    return `${hour}:00`;
  });

  const durations = ["1", "2", "3", "4", "6", "8"];

  const steps = [
    { number: 1, title: "Select Time", icon: Clock },
    { number: 2, title: "Confirm", icon: Check },
    { number: 3, title: "Gate Pass", icon: QrCode },
  ];

  const handleConfirm = () => {
    sendBookingConfirmation(spot.spotNumber, new Date().toLocaleDateString(), bookingData.arrivalTime);
    setTimeout(() => {
      sendParkingReminder(spot.spotNumber, 30);
    }, 2000);
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-lg">
          {/* Back Button */}
          {step < 3 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Button
                variant="ghost"
                onClick={() => (step > 1 ? setStep(step - 1) : navigate(-1))}
                className="mb-6"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {step > 1 ? "Back" : "Back to map"}
              </Button>
            </motion.div>
          )}

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${step >= s.number
                    ? "hero-gradient text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                    }`}
                >
                  <s.icon className="w-4 h-4" />
                  <span className="text-sm font-medium hidden sm:inline">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 ${step > s.number ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>

          {/* Spot Summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-xl p-4 mb-6 flex gap-4"
          >
            <div className="w-16 h-16 rounded-lg hero-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">{spot.spotNumber}</span>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Spot {spot.spotNumber}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {spot.zone.replace("-", " ")} • Block {spot.block}
              </p>
              <p className="text-sm text-muted-foreground capitalize">{spot.type} spot</p>
            </div>
          </motion.div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-6"
          >
            {/* Step 1: Select Time */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-foreground font-display">Select Arrival Time</h2>

                <div>
                  <Label>Arrival Time</Label>
                  <Select
                    value={bookingData.arrivalTime}
                    onValueChange={(v) => setBookingData({ ...bookingData, arrivalTime: v })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Duration (hours)</Label>
                  <Select
                    value={bookingData.duration}
                    onValueChange={(v) => setBookingData({ ...bookingData, duration: v })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {durations.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d} hour{parseInt(d) > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="success" size="xl" className="w-full" onClick={() => setStep(2)}>
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Confirm */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-foreground font-display">Confirm Booking</h2>

                <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Spot</span>
                    <span className="font-medium">{spot.spotNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Zone</span>
                    <span className="font-medium capitalize">{spot.zone.replace("-", " ")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Arrival</span>
                    <span className="font-medium">{bookingData.arrivalTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{bookingData.duration} hour(s)</span>
                  </div>
                </div>

                {/* User Details Confirmation */}
                <div className="space-y-2">
                  <Label>Booked By</Label>
                  <div className="p-3 border rounded-lg bg-card flex items-center justify-between">
                    <div>
                      <p className="font-medium">{currentUser.name}</p>
                      <p className="text-sm text-muted-foreground">{currentUser.studentId}</p>
                    </div>
                    <Check className="w-5 h-5 text-success" />
                  </div>
                </div>

                {/* Vehicle Selection */}
                <div className="space-y-2">
                  <Label>Select Vehicle</Label>
                  <Select defaultValue={currentUser.vehicles.find(v => v.isDefault)?.id || currentUser.vehicles[0].id}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      {currentUser.vehicles.map((v) => (
                        <SelectItem key={v.id} value={v.id}>
                          <div className="flex items-center gap-2">
                            <span>{v.name}</span>
                            <span className="text-muted-foreground text-xs">({v.plateNumber})</span>
                          </div>
                        </SelectItem>
                      ))}
                      <SelectItem value="new">+ Add New Vehicle</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="success" size="xl" className="w-full" onClick={handleConfirm}>
                  Confirm Booking
                </Button>
              </div>
            )}

            {/* Step 3: Gate Pass */}
            {step === 3 && (
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto"
                >
                  <Check className="w-10 h-10 text-success" />
                </motion.div>

                <div>
                  <h2 className="text-xl font-bold text-foreground font-display mb-2">Booking Confirmed!</h2>
                  <p className="text-muted-foreground">Show this pass at the gate</p>
                </div>

                {/* Digital Gate Pass */}
                <div className="bg-foreground rounded-2xl p-6 max-w-xs mx-auto">
                  <div className="bg-background rounded-xl p-4 mb-4">
                    <QrCode className="w-32 h-32 mx-auto text-foreground" />
                  </div>
                  <p className="text-background text-2xl font-bold font-display">
                    Gate Pass: {spot.spotNumber}
                  </p>
                  <p className="text-background/70 text-sm mt-1">
                    {bookingData.arrivalTime} • {bookingData.duration}h
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Link to="/dashboard">
                    <Button variant="default" size="lg" className="w-full gap-2">
                      <Car className="w-4 h-4" />
                      View My Bookings
                    </Button>
                  </Link>
                  <Link to="/search">
                    <Button variant="outline" size="lg" className="w-full">
                      Back to Map
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
