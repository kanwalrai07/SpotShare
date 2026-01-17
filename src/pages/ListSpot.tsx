import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  MapPin,
  DollarSign,
  Calendar,
  FileText,
  Check,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";

const ListSpot = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    address: "",
    city: "",
    type: "",
    pricePerHour: "",
    pricePerDay: "",
    description: "",
    availability: [] as string[],
    rules: [] as string[],
  });

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rules = [
    "No overnight parking",
    "Compact cars only",
    "No motorcycles",
    "EV charging available",
    "Max height 6ft",
    "24/7 access",
  ];

  const steps = [
    { number: 1, title: "Photos", icon: ImageIcon },
    { number: 2, title: "Location", icon: MapPin },
    { number: 3, title: "Pricing", icon: DollarSign },
    { number: 4, title: "Details", icon: FileText },
    { number: 5, title: "Publish", icon: Check },
  ];

  const handleImageUpload = () => {
    // Simulate image upload
    setUploadedImages([
      ...uploadedImages,
      `https://source.unsplash.com/800x600/?parking,${uploadedImages.length}`,
    ]);
  };

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  const toggleAvailability = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      availability: prev.availability.includes(day)
        ? prev.availability.filter((d) => d !== day)
        : [...prev.availability, day],
    }));
  };

  const toggleRule = (rule: string) => {
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.includes(rule)
        ? prev.rules.filter((r) => r !== rule)
        : [...prev.rules, rule],
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Back Button */}
          {step < 5 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                variant="ghost"
                onClick={() => (step > 1 ? setStep(step - 1) : navigate(-1))}
                className="mb-6"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {step > 1 ? "Back" : "Cancel"}
              </Button>
            </motion.div>
          )}

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all text-sm ${
                    step >= s.number
                      ? "hero-gradient text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <s.icon className="w-3.5 h-3.5" />
                  <span className="font-medium hidden sm:inline">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-6 h-0.5 mx-1 ${
                      step > s.number ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-8"
          >
            {/* Step 1: Photos */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Add Photos
                  </h2>
                  <p className="text-muted-foreground">
                    Show drivers what your parking spot looks like
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {uploadedImages.map((img, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={img}
                        alt={`Spot ${index + 1}`}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={handleImageUpload}
                    className="h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors"
                  >
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Add Photo
                    </span>
                  </button>
                </div>

                <Button
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={() => setStep(2)}
                  disabled={uploadedImages.length === 0}
                >
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Location */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Where is your spot?
                  </h2>
                  <p className="text-muted-foreground">
                    Help drivers find your parking location
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Street Address</Label>
                    <Input
                      placeholder="123 Main Street"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>City</Label>
                    <Input
                      placeholder="San Francisco"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Parking Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(v) =>
                        setFormData({ ...formData, type: v })
                      }
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="driveway">Driveway</SelectItem>
                        <SelectItem value="garage">Garage</SelectItem>
                        <SelectItem value="street">Street Parking</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={() => setStep(3)}
                  disabled={!formData.address || !formData.city || !formData.type}
                >
                  Continue
                </Button>
              </div>
            )}

            {/* Step 3: Pricing */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Set Your Price
                  </h2>
                  <p className="text-muted-foreground">
                    How much do you want to charge for parking?
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Price per Hour ($)</Label>
                    <Input
                      type="number"
                      placeholder="3.00"
                      value={formData.pricePerHour}
                      onChange={(e) =>
                        setFormData({ ...formData, pricePerHour: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Price per Day ($) - Optional</Label>
                    <Input
                      type="number"
                      placeholder="20.00"
                      value={formData.pricePerDay}
                      onChange={(e) =>
                        setFormData({ ...formData, pricePerDay: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  <div className="bg-muted/50 rounded-xl p-4">
                    <p className="text-sm text-muted-foreground">
                      💡 Tip: Check similar spots in your area. The average price
                      is $3-5/hour for driveways.
                    </p>
                  </div>
                </div>

                <Button
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={() => setStep(4)}
                  disabled={!formData.pricePerHour}
                >
                  Continue
                </Button>
              </div>
            )}

            {/* Step 4: Details */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Add Details
                  </h2>
                  <p className="text-muted-foreground">
                    Set availability and parking rules
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Listing Title</Label>
                    <Input
                      placeholder="Spacious driveway near downtown"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe your parking spot..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="mt-2"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label className="mb-3 block">Availability</Label>
                    <div className="flex flex-wrap gap-2">
                      {days.map((day) => (
                        <button
                          key={day}
                          onClick={() => toggleAvailability(day)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            formData.availability.includes(day)
                              ? "hero-gradient text-primary-foreground"
                              : "bg-muted text-muted-foreground hover:bg-muted/80"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="mb-3 block">Parking Rules</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {rules.map((rule) => (
                        <label
                          key={rule}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Checkbox
                            checked={formData.rules.includes(rule)}
                            onCheckedChange={() => toggleRule(rule)}
                          />
                          <span className="text-sm">{rule}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={() => setStep(5)}
                  disabled={
                    !formData.title || formData.availability.length === 0
                  }
                >
                  Review Listing
                </Button>
              </div>
            )}

            {/* Step 5: Publish */}
            {step === 5 && (
              <div className="space-y-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto"
                >
                  <Check className="w-10 h-10 text-success" />
                </motion.div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Ready to Publish!
                  </h2>
                  <p className="text-muted-foreground">
                    Your listing is ready to go live
                  </p>
                </div>

                {/* Preview Card */}
                <div className="bg-muted/30 rounded-xl p-4 text-left">
                  <div className="flex gap-4">
                    {uploadedImages[0] && (
                      <img
                        src={uploadedImages[0]}
                        alt="Preview"
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {formData.title || "Your Parking Spot"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {formData.address}, {formData.city}
                      </p>
                      <p className="text-lg font-bold text-primary mt-2">
                        ${formData.pricePerHour}/hour
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    variant="hero"
                    size="xl"
                    className="w-full"
                    onClick={() => navigate("/dashboard")}
                  >
                    Publish Listing
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setStep(1)}
                  >
                    Edit Listing
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ListSpot;
