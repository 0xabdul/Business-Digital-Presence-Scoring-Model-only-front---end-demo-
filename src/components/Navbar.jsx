import { FiMenu, FiBell, FiSearch, FiSun, FiMoon } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

export const Navbar = ({ toggleSidebar }) => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/90 dark:bg-[#161B22]/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-[#444444] dark:text-gray-300 hover:bg-[#FFF0ED] dark:hover:bg-white/10 hover:text-[#FF5841] rounded-lg transition-colors duration-200">
          <FiMenu size={20} />
        </button>
        
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-black/20 px-3 py-1.5 rounded-[12px] border border-gray-200 dark:border-white/10 focus-within:border-[#FF5841] transition-colors duration-200">
          <FiSearch className="text-[#FF5841]" />
          <input type="text" placeholder="Search..." className="bg-transparent border-none focus:outline-none ml-2 text-sm text-[#444444] dark:text-gray-200 dark:placeholder-gray-500" />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 text-[#FF5841] dark:text-amber-400 hover:bg-[#FFF0ED] dark:hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {theme === 'dark' ? <FiSun size={20} className="animate-spin-slow" /> : <FiMoon size={20} />}
        </motion.button>

        <button className="p-2 text-[#FF5841] hover:bg-[#FFF0ED] dark:hover:bg-white/10 hover:text-[#C53678] rounded-lg relative transition-colors duration-200">
          <FiBell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C53678] rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF5841] to-[#C53678] flex items-center justify-center text-white font-bold text-sm shadow-soft">
          {user?.email?.charAt(0).toUpperCase() || 'A'}
        </div>
      </div>
    </header>
  );
};
