import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import NotificationBell from "@/components/Notifications/NotificationBell";

interface NavbarProps {
  transparent?: boolean;
}

const Navbar = ({ transparent = false }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinks = [
    { to: "/search", label: "Find Parking" },
    { to: "/share-spot", label: "Share a Spot" },
    { to: "/dashboard", label: "Dashboard" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        transparent && isHome
          ? "bg-transparent"
          : "bg-card/90 backdrop-blur-xl border-b border-border/50"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center shadow-md relative">
              <MapPin className="w-5 h-5 text-primary-foreground" />
              <GraduationCap className="w-3 h-3 text-primary-foreground absolute -top-0.5 -right-0.5" />
            </div>
            <span
              className={`text-xl font-bold font-display ${
                transparent && isHome ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              SpotShare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  transparent && isHome
                    ? "text-primary-foreground/80 hover:text-primary-foreground"
                    : "text-muted-foreground"
                } ${location.pathname === link.to ? "text-primary" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <NotificationBell />
            <Link to="/auth">
              <Button
                variant={transparent && isHome ? "heroOutline" : "ghost"}
                size="sm"
              >
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button
                variant={transparent && isHome ? "hero" : "default"}
                size="sm"
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <X className={transparent && isHome ? "text-primary-foreground" : "text-foreground"} />
            ) : (
              <Menu className={transparent && isHome ? "text-primary-foreground" : "text-foreground"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t border-border/50 bg-card/95 backdrop-blur-xl -mx-4 px-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-lg"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 px-4 pt-4 border-t border-border mt-2">
                <Link to="/auth" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth" className="flex-1">
                  <Button size="sm" className="w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
