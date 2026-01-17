import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Share2, GraduationCap, Car, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import LiveStatusTicker from "@/components/LiveStatusTicker";
import heroImage from "@/assets/hero-parking.jpg";

const Index = () => {
  const features = [
    {
      icon: MapPin,
      title: "Real-Time Availability",
      description: "See exactly which spots are open right now on the campus map.",
    },
    {
      icon: Share2,
      title: "Share & Earn Karma",
      description: "Leaving campus? Share your spot and earn karma points for priority access.",
    },
    {
      icon: Zap,
      title: "Instant Matching",
      description: "Get matched with leaving students for the fastest spot access.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar transparent />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="University Parking"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Logo Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-center gap-2 mb-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="relative">
                  <MapPin className="w-7 h-7 text-primary-foreground" />
                  <GraduationCap className="w-4 h-4 text-primary-foreground absolute -top-1 -right-1" />
                </div>
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4 leading-tight font-display">
              Stop Searching.
              <br />
              <span className="text-success">Start Matching.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              The smart parking system for university students. Find spots instantly or share yours to earn karma.
            </p>

            {/* Main CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              <Link to="/search">
                <Button 
                  variant="success" 
                  size="xl" 
                  className="gap-2 min-w-[180px] animate-pulse-glow"
                >
                  <Search className="w-5 h-5" />
                  Find a Spot
                </Button>
              </Link>
              <Link to="/share-spot">
                <Button variant="heroOutline" size="xl" className="gap-2 min-w-[180px]">
                  <Share2 className="w-5 h-5" />
                  Share a Spot
                </Button>
              </Link>
            </motion.div>

            {/* Live Status Ticker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <LiveStatusTicker />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
              How SpotShare Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collaborative parking system designed by students, for students.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8 text-center group hover:scale-[1.02] transition-transform"
              >
                <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 font-display">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
              For Seekers & Sharers
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Seeker Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 border-2 border-success/20"
            >
              <div className="w-12 h-12 rounded-xl success-gradient flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-success-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">
                Looking for Parking?
              </h3>
              <ul className="space-y-3 text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  View real-time available spots on the map
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  Filter by zone, shade, or proximity
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  Get instant booking confirmation
                </li>
              </ul>
              <Link to="/search">
                <Button variant="success" className="w-full gap-2">
                  <MapPin className="w-4 h-4" />
                  Find Spots Now
                </Button>
              </Link>
            </motion.div>

            {/* Sharer Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 border-2 border-primary/20"
            >
              <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-6">
                <Share2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">
                Leaving Campus?
              </h3>
              <ul className="space-y-3 text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Mark your spot as "leaving soon"
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Help fellow students find parking
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Earn 50 Karma Points per share
                </li>
              </ul>
              <Link to="/share-spot">
                <Button variant="default" className="w-full gap-2">
                  <Share2 className="w-4 h-4" />
                  Share My Spot
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Daily Matches", icon: Users },
              { value: "12", label: "Avg. Minutes Saved", icon: Zap },
              { value: "2.5K+", label: "Active Students", icon: GraduationCap },
              { value: "98%", label: "Success Rate", icon: Car },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary-foreground/60 mx-auto mb-2" />
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground font-display">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/70 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
              Ready to Join SpotShare?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Sign up with your university ID and start finding parking in seconds.
            </p>
            <Link to="/auth">
              <Button variant="hero" size="xl" className="gap-2">
                <GraduationCap className="w-5 h-5" />
                Get Started Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center relative">
                <MapPin className="w-5 h-5 text-primary-foreground" />
                <GraduationCap className="w-3 h-3 text-primary-foreground absolute -top-0.5 -right-0.5" />
              </div>
              <span className="font-bold text-foreground font-display text-lg">SpotShare</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 SpotShare — University Parking Made Easy
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
