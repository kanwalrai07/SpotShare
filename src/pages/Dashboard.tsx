import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Car,
  MapPin,
  Clock,
  Award,
  History,
  CheckCircle2,
  QrCode,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { currentUser, karmaHistory, bookingHistory, universitySpots } from "@/data/universitySpots";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("bookings");

  const availableSpots = universitySpots.filter(s => s.status === 'available').slice(0, 3);

  const statusColors = {
    active: "bg-success/10 text-success border-success/20",
    upcoming: "bg-primary/10 text-primary border-primary/20",
    completed: "bg-muted text-muted-foreground border-border",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  } as const;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6 mb-6"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-20 h-20 rounded-full hero-gradient flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-primary-foreground">
                  {currentUser.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div className="text-center sm:text-left flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl font-bold text-foreground font-display">
                    {currentUser.name}
                  </h1>
                  {currentUser.verified && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center" title="Verified Student">
                      <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground">{currentUser.studentId}</p>
                <p className="text-sm text-muted-foreground">{currentUser.mobile}</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-warning/10 rounded-full border border-warning/20">
                <Award className="w-5 h-5 text-warning" />
                <span className="font-bold text-foreground">{currentUser.karmaPoints}</span>
                <span className="text-sm text-muted-foreground">Karma</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
          >
            {[
              { label: "Active Booking", value: "1", icon: Calendar, color: "text-success" },
              { label: "Total Bookings", value: "12", icon: History, color: "text-primary" },
              { label: "Spots Shared", value: "8", icon: MapPin, color: "text-warning" },
              { label: "Vehicles", value: currentUser.vehicles.length.toString(), icon: Car, color: "text-muted-foreground" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Available Spots Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Available Spots</h2>
              <Link to="/search">
                <Button variant="link" className="text-primary">View All</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {availableSpots.map((spot) => (
                <div key={spot.id} className="glass-card rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center text-primary-foreground font-bold">
                        {spot.spotNumber}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Block {spot.block}</p>
                        <p className="text-sm text-muted-foreground capitalize">{spot.type}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-success border-success/30 bg-success/10">
                      Available
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="capitalize">{spot.zone.replace("-", " ")}</span>
                  </div>

                  <Link to={`/booking/${spot.id}`} className="w-full mt-auto">
                    <Button className="w-full gap-2" variant="outline">
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 w-full justify-start overflow-x-auto">
              <TabsTrigger value="bookings" className="gap-2">
                <Calendar className="w-4 h-4" />
                Bookings
              </TabsTrigger>
              <TabsTrigger value="vehicles" className="gap-2">
                <Car className="w-4 h-4" />
                Vehicles
              </TabsTrigger>
              <TabsTrigger value="karma" className="gap-2">
                <Award className="w-4 h-4" />
                Karma
              </TabsTrigger>
            </TabsList>

            {/* Bookings Tab */}
            <TabsContent value="bookings">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {bookingHistory.map((booking) => (
                  <div key={booking.id} className="glass-card rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center">
                          <span className="text-primary-foreground font-bold text-sm">
                            {booking.spotNumber}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">Spot {booking.spotNumber}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {booking.arrivalTime} • {booking.duration}h
                          </p>
                        </div>
                      </div>
                      <Badge className={statusColors[booking.status]}>{booking.status}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{booking.date}</span>
                      {booking.status === "active" && (
                        <Button variant="success" size="sm" className="gap-1">
                          <QrCode className="w-4 h-4" />
                          Gate Pass
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            </TabsContent>

            {/* Vehicles Tab */}
            <TabsContent value="vehicles">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {currentUser.vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="glass-card rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Car className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{vehicle.name}</p>
                        {vehicle.isDefault && (
                          <Badge variant="outline" className="text-xs">Default</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{vehicle.plateNumber}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  Add Vehicle
                </Button>
              </motion.div>
            </TabsContent>

            {/* Karma Tab */}
            <TabsContent value="karma">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="glass-card rounded-xl p-6 text-center mb-6">
                  <Award className="w-12 h-12 text-warning mx-auto mb-2" />
                  <p className="text-4xl font-bold text-foreground">{currentUser.karmaPoints}</p>
                  <p className="text-muted-foreground">Total Karma Points</p>
                </div>

                <h3 className="font-semibold text-foreground">History</h3>
                {karmaHistory.map((tx) => (
                  <div key={tx.id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{tx.reason}</p>
                      <p className="text-sm text-muted-foreground">{tx.date}</p>
                    </div>
                    <span className={`font-bold ${tx.type === "earned" ? "text-success" : "text-destructive"}`}>
                      {tx.type === "earned" ? "+" : "-"}{tx.amount}
                    </span>
                  </div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
