import { cn } from '../utils/cn';

export const ProgressBar = ({ progress, colorClass = "bg-primary-600" }) => {
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
      <div 
        className={cn("h-2.5 rounded-full transition-all duration-500", colorClass)} 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};
