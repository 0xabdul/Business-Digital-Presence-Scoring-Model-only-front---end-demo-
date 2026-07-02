import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
  const baseClass = "px-4 py-2.5 rounded-[12px] font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 shadow-soft";
  const variants = {
    primary: "bg-[#FF5841] text-white hover:bg-[#E04832] focus:ring-[#FF5841]",
    secondary: "bg-[#C53678] text-white hover:bg-[#A82B64] focus:ring-[#C53678]",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    outline: "border-2 border-[#FF5841] text-[#FF5841] hover:bg-[#FFF0ED] focus:ring-[#FF5841]"
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.98 }}
      className={cn(baseClass, variants[variant], className)} 
      {...props}
    >
      {children}
    </motion.button>
  );
};
