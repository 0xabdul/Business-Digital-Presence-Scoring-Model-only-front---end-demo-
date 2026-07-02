import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export const Input = forwardRef(({ label, error, className, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-bold text-[#111111] dark:text-gray-200">{label}</label>}
      <input
        ref={ref}
        className={cn(
          "w-full px-3.5 py-2.5 bg-white dark:bg-[#1f2633]/80 border rounded-xl text-[#111111] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#FF5841] dark:focus:border-[#FF5841] focus:ring-2 focus:ring-[#FF5841]/20 transition-all duration-200",
          error ? "border-red-500 dark:border-red-500" : "border-gray-200 dark:border-white/10",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500 font-medium">{error.message}</span>}
    </div>
  );
});
Input.displayName = 'Input';
