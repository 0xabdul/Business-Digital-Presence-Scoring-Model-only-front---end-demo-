import { FiBell, FiGlobe } from 'react-icons/fi';
import { Card } from '../components/Common/Card';

export const Settings = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[#111111]">Settings</h1>

      <Card className="space-y-6">
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#FFF0ED] rounded-[12px] text-[#FF5841]">
              <FiBell size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#111111]">Notifications</h3>
              <p className="text-sm text-[#444444]">Enable or disable email alerts</p>
            </div>
          </div>
          <button className="w-12 h-6 rounded-full bg-[#FF5841] relative transition-colors">
            <span className="absolute top-1 left-1 bg-white w-4 h-4 rounded-full translate-x-6 transition-transform shadow-sm" />
          </button>
        </div>

        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#FFF0ED] rounded-[12px] text-[#FF5841]">
              <FiGlobe size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#111111]">Language</h3>
              <p className="text-sm text-[#444444]">Select application language</p>
            </div>
          </div>
          <select className="bg-gray-300 border border-gray-200 rounded-[12px] px-3 py-2 text-sm text-[#000000] focus:outline-none focus:ring-2 focus:ring-[#FF5841] shadow-soft">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </Card>
    </div>
  );
};
