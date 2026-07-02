import { NavLink } from 'react-router-dom';
import { FiHome, FiBriefcase, FiPlusSquare, FiPieChart, FiUser, FiSettings, FiLogOut, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const adminNavItems = [
  { name: 'Dashboard', path: '/', icon: FiHome },
  { name: 'Businesses', path: '/businesses', icon: FiBriefcase },
  { name: 'Add Business', path: '/add-business', icon: FiPlusSquare },
  { name: 'Reports', path: '/reports', icon: FiPieChart },
  { name: 'Profile', path: '/profile', icon: FiUser },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

const userNavItems = [
  { name: 'My Dashboard', path: '/', icon: FiHome },
  { name: 'My Profile', path: '/profile', icon: FiUser },
  { name: 'Settings', path: '/settings', icon: FiSettings },
];

export const Sidebar = ({ isOpen, closeSidebar }) => {
  const { user, logout } = useAuth();
  
  const navItems = user?.role === 'admin' ? adminNavItems : userNavItems;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={closeSidebar} />
      )}
      
      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-white dark:bg-[#161B22] border-r border-gray-200 dark:border-white/10 z-50 transition-all duration-300 ease-in-out flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-white/10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#FF5841] to-[#C53678] bg-clip-text text-transparent">ScoreAI</h1>
          <button onClick={closeSidebar} className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white">
            <FiX size={24} />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            {user?.role === 'admin' ? 'Admin Portal' : 'User Portal'}
          </p>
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
                "flex items-center gap-3 px-3 py-2.5 rounded-[12px] font-medium transition-all duration-200",
                isActive 
                  ? "bg-gradient-to-r from-[#FF5841] to-[#E04832] text-white shadow-soft" 
                  : "text-[#444444] dark:text-gray-300 hover:bg-[#FFF0ED] dark:hover:bg-white/5 hover:text-[#FF5841] dark:hover:text-[#FF5841]"
              )}
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-white/10">
          <button 
            onClick={logout}
            className="flex w-full items-center gap-3 px-3 py-2.5 text-[#C53678] hover:bg-[#FBEBEE] dark:hover:bg-white/5 rounded-[12px] font-medium transition-colors duration-200"
          >
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};
