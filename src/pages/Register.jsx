import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiLock, FiMail, FiUser, FiPhone } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { Card } from '../components/Common/Card';

export const Register = () => {
  const { register: registerForm, handleSubmit, formState: { errors }, watch } = useForm();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Force light mode on register page so all text and styling are crisp and visible in pure light mode
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.classList.add('light');
    return () => {
      const savedTheme = localStorage.getItem('theme') || 'dark';
      root.classList.remove('light', 'dark');
      root.classList.add(savedTheme);
    };
  }, []);

  const password = watch("password");

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await registerUser(data.name, data.email, data.password);
      toast.success('Registration successful!');
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to register';
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF0ED] p-4">
      <Card className="w-full max-w-md shadow-soft border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#FF5841]">ScoreAI</h1>
          <p className="text-[#444444] mt-2">Create a new account</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-[12px] text-sm text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <div className="relative">
              <FiUser className="absolute left-3 top-3 text-[#FF5841]" />
              <Input
                type="text"
                placeholder="Full Name"
                className="pl-10"
                {...registerForm("name", { required: "Name is required" })}
                error={errors.name}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <FiMail className="absolute left-3 top-3 text-[#FF5841]" />
              <Input
                type="email"
                placeholder="Email address"
                className="pl-10"
                {...registerForm("email", { required: "Email is required" })}
                error={errors.email}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <FiPhone className="absolute left-3 top-3 text-[#FF5841]" />
              <Input
                type="text"
                placeholder="Mobile Number"
                className="pl-10"
                {...registerForm("mobile")}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-3 text-[#FF5841]" />
              <Input
                type="password"
                placeholder="Password"
                className="pl-10"
                {...registerForm("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
                error={errors.password}
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <FiLock className="absolute left-3 top-3 text-[#FF5841]" />
              <Input
                type="password"
                placeholder="Confirm Password"
                className="pl-10"
                {...registerForm("confirmPassword", { 
                  required: "Confirm Password is required",
                  validate: value => value === password || "Passwords do not match"
                })}
                error={errors.confirmPassword}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Registering...' : 'Register as User'}
          </Button>

          <div className="mt-4 text-center text-sm">
            <span className="text-[#444444]">Already have an account? </span>
            <Link to="/login" className="text-[#FF5841] hover:text-[#C53678] font-bold transition-colors duration-200">
              Sign In
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
};
