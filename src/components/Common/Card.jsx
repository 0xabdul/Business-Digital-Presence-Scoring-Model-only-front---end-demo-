import { cn } from '../../utils/cn';

export const Card = ({ children, className }) => {
  return (
    <div className={cn("bg-white dark:bg-[#161B22]/90 rounded-2xl shadow-soft dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-gray-200/80 dark:border-white/10 backdrop-blur-xl p-6 transition-all duration-300 text-[#111111] dark:text-gray-100", className)}>
      {children}
    </div>
  );
};
