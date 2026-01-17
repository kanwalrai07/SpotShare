import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { getAvailableSpotsByBlock } from "@/data/universitySpots";

const LiveStatusTicker = () => {
  const availableByBlock = getAvailableSpotsByBlock();
  const totalAvailable = Object.values(availableByBlock).reduce((a, b) => a + b, 0);

  const tickerItems = [
    { text: `${totalAvailable} Spots Open Now`, highlight: true },
    { text: `Block A: ${availableByBlock.A} available`, highlight: false },
    { text: `Block B: ${availableByBlock.B} available`, highlight: false },
    { text: `Block C: ${availableByBlock.C} available`, highlight: false },
    { text: `Block D: ${availableByBlock.D} available`, highlight: false },
    { text: "New spot opening in Block B!", highlight: true },
  ];

  // Double the items for seamless loop
  const allItems = [...tickerItems, ...tickerItems];

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-full py-3 px-6 border border-white/20 max-w-xl mx-auto overflow-hidden">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-medium text-primary-foreground/80 uppercase tracking-wider">
            Live
          </span>
        </div>
        
        <div className="h-4 w-px bg-white/20 shrink-0" />
        
        <div className="overflow-hidden flex-1">
          <motion.div
            className="flex gap-8 whitespace-nowrap ticker-scroll"
            style={{ width: "200%" }}
          >
            {allItems.map((item, index) => (
              <span
                key={index}
                className={`inline-flex items-center gap-2 text-sm ${
                  item.highlight
                    ? "text-success font-semibold"
                    : "text-primary-foreground/80"
                }`}
              >
                {item.highlight && <MapPin className="w-3 h-3" />}
                {item.text}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LiveStatusTicker;
