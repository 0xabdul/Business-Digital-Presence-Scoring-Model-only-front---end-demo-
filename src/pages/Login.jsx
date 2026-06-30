import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiLock, FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { Card } from '../components/Common/Card';

export const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    // Mock login delay
    setTimeout(() => {
      login({ email: data.email, role: 'admin' });
      toast.success('Login successful!');
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 dark:text-primary-400">ScoreAI</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Sign in to your dashboard</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <div className="relative">
              <FiMail className="absolute left-3 top-3 text-gray-400" />
              <Input
                type="email"
                placeholder="Email address"
                className="pl-10"
                {...register("email", { required: "Email is required" })}
                error={errors.email}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-3 text-gray-400" />
              <Input
                type="password"
                placeholder="Password"
                className="pl-10"
                {...register("password", { required: "Password is required" })}
                error={errors.password}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500 dark:bg-gray-800" />
              <span className="text-gray-600 dark:text-gray-300">Remember me</span>
            </label>
            <a href="#" className="text-primary-600 hover:text-primary-700 dark:text-primary-400">Forgot password?</a>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      </Card>
    </div>
  );
};
