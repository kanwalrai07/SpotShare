import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Smartphone, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PaymentMethodSelector, { PaymentMethod } from "./PaymentMethodSelector";
import { toast } from "sonner";

interface PaymentFormProps {
  totalPrice: number;
  onPaymentSuccess: () => void;
}

const PaymentForm = ({ totalPrice, onPaymentSuccess }: PaymentFormProps) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    phoneNumber: "",
    pin: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const methodNames = {
      card: "Card",
      jazzcash: "JazzCash",
      easypaisa: "Easypaisa",
    };

    toast.success(`Payment of $${totalPrice.toFixed(2)} successful via ${methodNames[paymentMethod]}!`);
    setProcessing(false);
    onPaymentSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentMethodSelector
        selectedMethod={paymentMethod}
        onMethodChange={setPaymentMethod}
      />

      <AnimatePresence mode="wait">
        {paymentMethod === "card" && (
          <motion.div
            key="card-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div>
              <Label>Card Number</Label>
              <Input
                placeholder="4242 4242 4242 4242"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                className="mt-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Expiry</Label>
                <Input
                  placeholder="MM/YY"
                  value={formData.expiry}
                  onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>CVC</Label>
                <Input
                  placeholder="123"
                  value={formData.cvc}
                  onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                  className="mt-2"
                />
              </div>
            </div>
          </motion.div>
        )}

        {(paymentMethod === "jazzcash" || paymentMethod === "easypaisa") && (
          <motion.div
            key="mobile-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className={`p-4 rounded-xl ${paymentMethod === "jazzcash" ? "bg-red-50 dark:bg-red-950/20" : "bg-green-50 dark:bg-green-950/20"}`}>
              <p className="text-sm text-muted-foreground">
                {paymentMethod === "jazzcash"
                  ? "Enter your JazzCash registered mobile number and PIN"
                  : "Enter your Easypaisa registered mobile number and PIN"}
              </p>
            </div>
            <div>
              <Label>Mobile Number</Label>
              <Input
                placeholder="03XX XXXXXXX"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label>PIN</Label>
              <Input
                type="password"
                placeholder="Enter your PIN"
                value={formData.pin}
                onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                className="mt-2"
                maxLength={4}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        variant="hero"
        size="xl"
        className="w-full"
        disabled={processing}
      >
        {processing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            {paymentMethod === "card" ? (
              <CreditCard className="w-5 h-5 mr-2" />
            ) : (
              <Smartphone className="w-5 h-5 mr-2" />
            )}
            Pay ${totalPrice.toFixed(2)}
          </>
        )}
      </Button>
    </form>
  );
};

export default PaymentForm;
