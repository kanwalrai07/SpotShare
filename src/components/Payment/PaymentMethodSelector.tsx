import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Smartphone, Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type PaymentMethod = "card" | "jazzcash" | "easypaisa";

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

const paymentMethods = [
  {
    id: "card" as PaymentMethod,
    name: "Credit/Debit Card",
    icon: CreditCard,
    color: "bg-blue-500",
    description: "Pay with Visa, Mastercard",
  },
  {
    id: "jazzcash" as PaymentMethod,
    name: "JazzCash",
    icon: Smartphone,
    color: "bg-red-500",
    description: "Pay with JazzCash wallet",
  },
  {
    id: "easypaisa" as PaymentMethod,
    name: "Easypaisa",
    icon: Smartphone,
    color: "bg-green-500",
    description: "Pay with Easypaisa wallet",
  },
];

const PaymentMethodSelector = ({ selectedMethod, onMethodChange }: PaymentMethodSelectorProps) => {
  return (
    <div className="space-y-4">
      <Label className="text-base font-semibold">Select Payment Method</Label>
      
      <div className="grid gap-3">
        {paymentMethods.map((method) => (
          <motion.div
            key={method.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onMethodChange(method.id)}
            className={cn(
              "relative flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
              selectedMethod === method.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", method.color)}>
              <method.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{method.name}</h4>
              <p className="text-sm text-muted-foreground">{method.description}</p>
            </div>
            {selectedMethod === method.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 rounded-full bg-primary flex items-center justify-center"
              >
                <Check className="w-4 h-4 text-primary-foreground" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodSelector;
