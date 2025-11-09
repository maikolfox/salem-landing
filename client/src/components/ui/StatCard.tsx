import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  value: number;
  suffix: string;
  label: string;
  delay?: number;
  inView: boolean;
}

export default function StatCard({ value, suffix, label, delay = 0, inView }: StatCardProps) {
  const [count, setCount] = useState(0);
  const countingDone = useRef(false);
  
  useEffect(() => {
    if (!inView || countingDone.current) return;
    
    let start = 0;
    const duration = 1500; // ms
    const increment = value / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
        countingDone.current = true;
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [inView, value]);

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: delay
      }
    }
  };

  return (
    <motion.div
      className="p-8 text-center bg-white/10 backdrop-blur-sm rounded-xl"
      variants={itemVariants}
    >
      <motion.div 
        className="font-bold text-5xl mb-2 text-white"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.3 }}
      >
        {count}{suffix}
      </motion.div>
      <p className="text-white/80">{label}</p>
    </motion.div>
  );
}
