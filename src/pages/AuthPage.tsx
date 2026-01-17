import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Upload, ArrowRight, MapPin, GraduationCap, CheckCircle2, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const AuthPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "otp" | "verify">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [studentIdUploaded, setStudentIdUploaded] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
      toast.success("OTP sent to " + phone);
    }, 1000);
  };

  const handleVerifyOTP = () => {
    if (otp.length < 4) {
      toast.error("Please enter the complete OTP");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("verify");
      toast.success("Phone verified successfully!");
    }, 1000);
  };

  const handleComplete = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Welcome to SpotShare!");
      navigate("/dashboard");
    }, 500);
  };

  const handleFileUpload = () => {
    setStudentIdUploaded(true);
    toast.success("Student ID uploaded! Verification pending.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mx-auto mb-4 shadow-lg relative">
              <MapPin className="w-8 h-8 text-primary-foreground" />
              <GraduationCap className="w-5 h-5 text-primary-foreground absolute -top-1 -right-1" />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-display">
              Welcome to SpotShare
            </h1>
            <p className="text-muted-foreground mt-2">
              University parking made easy
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {["Phone", "OTP", "Verify"].map((label, index) => {
              const stepIndex = index + 1;
              const currentStep = step === "phone" ? 1 : step === "otp" ? 2 : 3;
              const isActive = stepIndex <= currentStep;
              return (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      isActive
                        ? "hero-gradient text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {stepIndex}
                  </div>
                  {index < 2 && (
                    <div
                      className={`w-8 h-0.5 ${
                        stepIndex < currentStep ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Auth Card */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-6"
          >
            {/* Step 1: Phone Number */}
            {step === "phone" && (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div className="text-center mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Enter Mobile Number</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    We'll send you a verification code
                  </p>
                </div>

                <div>
                  <Label htmlFor="phone">Mobile Number</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Send OTP"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}

            {/* Step 2: OTP Verification */}
            {step === "otp" && (
              <div className="space-y-6">
                <div className="text-center mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Verify OTP</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Enter the 4-digit code sent to {phone}
                  </p>
                </div>

                <div className="flex justify-center">
                  <InputOTP maxLength={4} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="w-14 h-14 text-xl" />
                      <InputOTPSlot index={1} className="w-14 h-14 text-xl" />
                      <InputOTPSlot index={2} className="w-14 h-14 text-xl" />
                      <InputOTPSlot index={3} className="w-14 h-14 text-xl" />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                  Didn't receive code?{" "}
                  <button className="text-primary hover:underline">Resend</button>
                </p>

                <Button
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={handleVerifyOTP}
                  disabled={isLoading || otp.length < 4}
                >
                  {isLoading ? "Verifying..." : "Verify"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Step 3: Student ID Verification */}
            {step === "verify" && (
              <div className="space-y-6">
                <div className="text-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground">Phone Verified!</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload your Student ID for verified badge
                  </p>
                </div>

                <div
                  onClick={handleFileUpload}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                    studentIdUploaded
                      ? "border-success bg-success/5"
                      : "border-border hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  {studentIdUploaded ? (
                    <div className="flex flex-col items-center gap-2">
                      <Shield className="w-10 h-10 text-success" />
                      <p className="font-medium text-success">Student ID Uploaded</p>
                      <p className="text-xs text-muted-foreground">Verification in progress</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-10 h-10 text-muted-foreground" />
                      <p className="font-medium text-foreground">Upload Student ID</p>
                      <p className="text-xs text-muted-foreground">
                        Get the verified badge and priority access
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={handleComplete}
                  >
                    Skip for now
                  </Button>
                  <Button
                    variant="hero"
                    size="lg"
                    className="flex-1"
                    onClick={handleComplete}
                    disabled={!studentIdUploaded}
                  >
                    Continue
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

export default AuthPage;
