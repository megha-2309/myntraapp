import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* MYNTRA Logo Icon */}
            <div className="w-24 h-24 mb-4 relative">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Left stroke - Pink */}
                <path
                  d="M25 75 L35 25 Q40 15 45 25 L55 75"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Middle stroke - Orange */}
                <path
                  d="M40 75 L50 30 L60 75"
                  fill="none"
                  stroke="hsl(38, 92%, 50%)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {/* Right stroke - Pink */}
                <path
                  d="M55 75 L65 25 Q70 15 75 25 L85 75"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            
            {/* Brand Name */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl font-bold tracking-tight text-foreground"
            >
              MYNTRA
            </motion.h1>
          </motion.div>

          {/* Tagline at bottom */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-16 text-xs tracking-[0.3em] text-muted-foreground uppercase"
          >
            Everything You Need To Look Good
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
