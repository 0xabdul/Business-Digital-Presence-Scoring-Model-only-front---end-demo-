import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
  const baseClass = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50";
  const variants = {
    primary: "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",
    secondary: "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-gray-800"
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
