import { NavLink } from 'react-router-dom';
import { FiHome, FiBriefcase, FiPlusSquare, FiPieChart, FiUser, FiSettings, FiLogOut, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const navItems = [
  { name: 'Dashboard', path: '/', icon: FiHome },
  { name: 'Businesses', path: '/businesses', icon: FiBriefcase },
  { name: 'Add Business', path: '/add-business', icon: FiPlusSquare },
  { name: 'Reports', path: '/reports', icon: FiPieChart },
  { name: 'Profile', path: '/profile', icon: FiUser },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

export const Sidebar = ({ isOpen, closeSidebar }) => {
  const { logout } = useAuth();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={closeSidebar} />
      )}
      
      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transition-transform duration-300 ease-in-out flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">ScoreAI</h1>
          <button onClick={closeSidebar} className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400">
            <FiX size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) closeSidebar();
              }}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors",
                isActive 
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300" 
                  : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              )}
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button 
            onClick={logout}
            className="flex w-full items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 rounded-lg font-medium transition-colors"
          >
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};
