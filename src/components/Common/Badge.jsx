import { cn } from '../../utils/cn';

export const Badge = ({ children, variant = 'blue', className }) => {
  const variants = {
    green: "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
    red: "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
    orange: "bg-[#FFF0ED] text-[#FF5841] border border-[#FFDbd3] dark:bg-[#FF5841]/10 dark:text-[#FF5841] dark:border-[#FF5841]/20",
    blue: "bg-[#FFF0ED] text-[#FF5841] border border-[#FFDbd3] dark:bg-[#FF5841]/10 dark:text-[#FF5841] dark:border-[#FF5841]/20",
    violet: "bg-[#FBEBEE] text-[#C53678] border border-[#F5D0DD] dark:bg-[#C53678]/10 dark:text-[#C53678] dark:border-[#C53678]/20",
    gray: "bg-gray-100 text-[#444444] border border-gray-200 dark:bg-white/10 dark:text-gray-300 dark:border-white/10",
  };
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-colors duration-200", variants[variant] || variants.blue, className)}>
      {children}
    </span>
  );
};
