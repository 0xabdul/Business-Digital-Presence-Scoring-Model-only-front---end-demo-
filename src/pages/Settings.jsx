import { FiMoon, FiSun, FiBell, FiGlobe } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { useTheme } from '../context/ThemeContext';

export const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
      
      <Card className="space-y-6">
        <div className="flex items-center justify-between py-4 border-b dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300">
              {theme === 'dark' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Dark Mode</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle dark mode appearance</p>
            </div>
          </div>
          <button 
            onClick={toggleTheme}
            className={`w-12 h-6 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-primary-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-4 border-b dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300">
              <FiBell size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Enable or disable email alerts</p>
            </div>
          </div>
          <button className="w-12 h-6 rounded-full bg-primary-600 relative transition-colors">
            <span className="absolute top-1 left-1 bg-white w-4 h-4 rounded-full translate-x-6 transition-transform" />
          </button>
        </div>

        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300">
              <FiGlobe size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Language</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Select application language</p>
            </div>
          </div>
          <select className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </Card>
    </div>
  );
};
