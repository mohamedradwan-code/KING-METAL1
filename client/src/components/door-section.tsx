import { motion } from "framer-motion";
import { useState } from "react";

interface DoorSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function DoorSection({ id, title, subtitle, children }: DoorSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDoor = () => {
    setIsOpen(!isOpen);
  };

  return (
    <section id={id} className="py-10 sm:py-14">
      <div className="relative overflow-hidden rounded-2xl shadow-metal border border-white/10 bg-metal-800 p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold metallic-text" data-testid={`text-section-title-${id}`}>{title}</h2>
            {subtitle && (
              <p className="mt-2 text-zinc-400 text-lg" data-testid={`text-section-subtitle-${id}`}>{subtitle}</p>
            )}
          </div>
          <button 
            className="px-6 py-3 text-sm font-semibold border border-white/15 bg-black/30 hover:bg-black/50 transition-all rounded-xl hover:shadow-metal-glow" 
            onClick={toggleDoor}
            data-testid={`button-door-toggle-${id}`}
          >
            {isOpen ? "اقفل الباب" : "افتح الباب"}
          </button>
        </div>

        <div className="relative min-h-[280px] sm:min-h-[320px]">
          {/* Door Glow Effect */}
          <motion.div 
            className="absolute inset-0 door-glow pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Left Door Panel (Right side in RTL) */}
          <motion.div
            className="door-panel absolute top-0 bottom-0 right-1/2 w-1/2 rounded-r-2xl"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "-90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          />
          
          {/* Right Door Panel (Left side in RTL) */}
          <motion.div
            className="door-panel absolute top-0 bottom-0 left-1/2 w-1/2 rounded-l-2xl"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          />
          
          {/* Content */}
          <motion.div
            className="relative z-10 p-6 sm:p-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ 
              opacity: isOpen ? 1 : 0, 
              y: isOpen ? 0 : 16 
            }}
            transition={{ 
              duration: 0.5,
              delay: isOpen ? 0.3 : 0 
            }}
            data-testid={`content-section-${id}`}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
