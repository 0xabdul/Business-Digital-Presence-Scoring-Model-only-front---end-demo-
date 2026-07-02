import { cn } from '../utils/cn';

export const ProgressBar = ({ progress, colorClass = "bg-[#FF5841]" }) => {
  return (
    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden border border-gray-200">
      <div 
        className={cn("h-2.5 rounded-full transition-all duration-500", colorClass)} 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};
