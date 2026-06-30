import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Common/Button';

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      <h1 className="text-9xl font-black text-gray-200 dark:text-gray-800">404</h1>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8">The page you are looking for doesn't exist or has been moved.</p>
      <Button onClick={() => navigate('/')}>Return Home</Button>
    </div>
  );
};
