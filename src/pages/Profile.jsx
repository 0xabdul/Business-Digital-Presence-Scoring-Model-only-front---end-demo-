import { FiCamera } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { useAuth } from '../context/AuthContext';

export const Profile = () => {
  const { user } = useAuth();
  
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Profile</h1>
      
      <Card>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-4xl font-bold text-primary-600 dark:text-primary-400">
                {user?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm text-gray-600 dark:text-gray-300 hover:text-primary-600">
                <FiCamera size={16} />
              </button>
            </div>
          </div>
          
          <div className="flex-1 w-full space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="Admin" />
              <Input label="Last Name" defaultValue="User" />
              <Input label="Email" defaultValue={user?.email || "admin@scoreai.com"} disabled />
              <Input label="Phone" defaultValue="+1-555-0100" />
              <Input label="Company" defaultValue="ScoreAI Inc." className="md:col-span-2" />
            </div>
            
            <div className="pt-4 flex gap-4 border-t dark:border-gray-700">
              <Button>Update Profile</Button>
              <Button variant="outline">Change Password</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
