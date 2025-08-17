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
          
          {/* Left Door Panel (Right side in RTL) - Ornate Iron Door */}
          <motion.div
            className="absolute top-0 bottom-0 right-1/2 w-1/2 rounded-r-2xl overflow-hidden iron-door ornate-border"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "-90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 200 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`ironGradient-${id}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3a3a3a" />
                  <stop offset="20%" stopColor="#4a4a4a" />
                  <stop offset="40%" stopColor="#2a2a2a" />
                  <stop offset="60%" stopColor="#5a5a5a" />
                  <stop offset="80%" stopColor="#1a1a1a" />
                  <stop offset="100%" stopColor="#3a3a3a" />
                </linearGradient>
                <linearGradient id={`ornamentGradient-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="50%" stopColor="#b8941f" />
                  <stop offset="100%" stopColor="#8b7355" />
                </linearGradient>
                <pattern id={`metalTexture-${id}`} patternUnits="userSpaceOnUse" width="4" height="4">
                  <rect width="4" height="4" fill="#2a2a2a"/>
                  <circle cx="2" cy="2" r="0.5" fill="#4a4a4a" opacity="0.3"/>
                </pattern>
              </defs>
              
              {/* Door Base */}
              <rect x="0" y="0" width="200" height="400" fill={`url(#ironGradient-${id}-left)`} stroke="#1a1a1a" strokeWidth="2"/>
              <rect x="0" y="0" width="200" height="400" fill={`url(#metalTexture-${id})`} opacity="0.3"/>
              
              {/* Ornate Border */}
              <rect x="10" y="10" width="180" height="380" fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="3"/>
              <rect x="20" y="20" width="160" height="360" fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="1.5"/>
              
              {/* Central Crown Ornament */}
              <g transform="translate(100, 80)">
                <path d="M-30,0 L-15,-25 L0,-30 L15,-25 L30,0 L20,10 L-20,10 Z" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="-15" r="4" fill="#ffd700"/>
                <circle cx="-15" cy="-5" r="2" fill="#ffd700"/>
                <circle cx="15" cy="-5" r="2" fill="#ffd700"/>
              </g>
              
              {/* Decorative Scrollwork */}
              <g transform="translate(100, 160)">
                <path d="M-40,0 Q-20,-20 0,0 Q20,-20 40,0 Q20,20 0,0 Q-20,20 -40,0" 
                      fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="2"/>
                <circle cx="0" cy="0" r="5" fill="url(#ornamentGradient-${id})"/>
              </g>
              
              {/* Lower Ornament */}
              <g transform="translate(100, 280)">
                <path d="M-25,0 L-10,-15 L10,-15 L25,0 L10,15 L-10,15 Z" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <path d="M-35,0 Q0,-25 35,0 Q0,25 -35,0" 
                      fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="1.5"/>
              </g>
              
              {/* Door Handle Area */}
              <g transform="translate(160, 200)" className="door-handle-glow">
                <rect x="-8" y="-15" width="16" height="30" rx="8" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="0" r="3" fill="#ffd700"/>
                <circle cx="0" cy="0" r="1" fill="#ffffff" opacity="0.8"/>
              </g>
              
              {/* Rivets/Bolts */}
              <circle cx="30" cy="30" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="170" cy="30" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="30" cy="370" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="170" cy="370" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              
              {/* Vertical Decorative Lines */}
              <line x1="50" y1="40" x2="50" y2="360" stroke="url(#ornamentGradient-${id})" strokeWidth="1" opacity="0.7"/>
              <line x1="150" y1="40" x2="150" y2="360" stroke="url(#ornamentGradient-${id})" strokeWidth="1" opacity="0.7"/>
            </svg>
          </motion.div>
          
          {/* Right Door Panel (Left side in RTL) - Ornate Iron Door */}
          <motion.div
            className="absolute top-0 bottom-0 left-1/2 w-1/2 rounded-l-2xl overflow-hidden iron-door ornate-border"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 200 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`ironGradient-${id}-right`} x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3a3a3a" />
                  <stop offset="20%" stopColor="#4a4a4a" />
                  <stop offset="40%" stopColor="#2a2a2a" />
                  <stop offset="60%" stopColor="#5a5a5a" />
                  <stop offset="80%" stopColor="#1a1a1a" />
                  <stop offset="100%" stopColor="#3a3a3a" />
                </linearGradient>
              </defs>
              
              {/* Door Base */}
              <rect x="0" y="0" width="200" height="400" fill={`url(#ironGradient-${id}-right)`} stroke="#1a1a1a" strokeWidth="2"/>
              <rect x="0" y="0" width="200" height="400" fill={`url(#metalTexture-${id})`} opacity="0.3"/>
              
              {/* Ornate Border */}
              <rect x="10" y="10" width="180" height="380" fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="3"/>
              <rect x="20" y="20" width="160" height="360" fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="1.5"/>
              
              {/* Central Crown Ornament (mirrored) */}
              <g transform="translate(100, 80)">
                <path d="M-30,0 L-15,-25 L0,-30 L15,-25 L30,0 L20,10 L-20,10 Z" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="-15" r="4" fill="#ffd700"/>
                <circle cx="-15" cy="-5" r="2" fill="#ffd700"/>
                <circle cx="15" cy="-5" r="2" fill="#ffd700"/>
              </g>
              
              {/* Decorative Scrollwork (mirrored) */}
              <g transform="translate(100, 160)">
                <path d="M-40,0 Q-20,-20 0,0 Q20,-20 40,0 Q20,20 0,0 Q-20,20 -40,0" 
                      fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="2"/>
                <circle cx="0" cy="0" r="5" fill="url(#ornamentGradient-${id})"/>
              </g>
              
              {/* Lower Ornament (mirrored) */}
              <g transform="translate(100, 280)">
                <path d="M-25,0 L-10,-15 L10,-15 L25,0 L10,15 L-10,15 Z" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <path d="M-35,0 Q0,-25 35,0 Q0,25 -35,0" 
                      fill="none" stroke="url(#ornamentGradient-${id})" strokeWidth="1.5"/>
              </g>
              
              {/* Door Handle Area (left side for right panel) */}
              <g transform="translate(40, 200)" className="door-handle-glow">
                <rect x="-8" y="-15" width="16" height="30" rx="8" 
                      fill="url(#ornamentGradient-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="0" r="3" fill="#ffd700"/>
                <circle cx="0" cy="0" r="1" fill="#ffffff" opacity="0.8"/>
              </g>
              
              {/* Rivets/Bolts (mirrored) */}
              <circle cx="30" cy="30" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="170" cy="30" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="30" cy="370" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              <circle cx="170" cy="370" r="2" fill="#4a4a4a" stroke="#6a6a6a"/>
              
              {/* Vertical Decorative Lines (mirrored) */}
              <line x1="50" y1="40" x2="50" y2="360" stroke="url(#ornamentGradient-${id})" strokeWidth="1" opacity="0.7"/>
              <line x1="150" y1="40" x2="150" y2="360" stroke="url(#ornamentGradient-${id})" strokeWidth="1" opacity="0.7"/>
            </svg>
          </motion.div>
          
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
