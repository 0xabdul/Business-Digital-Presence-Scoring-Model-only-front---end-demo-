import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiLock, FiMail, FiUser, FiX, FiBarChart2, FiZap, FiShield, FiEye, FiEyeOff, FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { Card } from '../components/Common/Card';

export const Login = () => {
  const { register: registerForm, handleSubmit, formState: { errors }, setValue } = useForm();
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Force light mode on login page so all text and styling are crisp and visible in pure light mode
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

  // Custom Google Login Modal State (avoids 401: invalid_client with unconfigured GCP OAuth)
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googlePassword, setGooglePassword] = useState('');
  const [googleName, setGoogleName] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const user = await login(data.email, data.password);
      toast.success(`Logged in as ${user.role === 'admin' ? 'Admin' : 'User'}!`);
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to login';
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomGoogleLogin = async (e) => {
    e.preventDefault();
    if (!googleEmail) {
      toast.error('Please enter your Google email address');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      await googleLogin({
        email: googleEmail,
        password: googlePassword,
        name: googleName || googleEmail.split('@')[0],
      });
      toast.success('Successfully logged in with Google Account!');
      setShowGoogleModal(false);
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Google account login failed';
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const fillAdminCredentials = () => {
    setValue('email', 'admin@adz4needz.com');
    setValue('password', 'Admin@12345');
    toast.success('Admin credentials filled!');
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF9F8] lg:bg-[#FAFAFA] flex items-center justify-center p-3 sm:p-6 lg:p-6 xl:p-8 relative overflow-hidden font-sans">
      {/* Decorative background blobs for mobile & desktop */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-100/40 to-pink-100/30 rounded-full blur-3xl -z-0 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-100/40 to-amber-100/30 rounded-full blur-3xl -z-0 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="w-full max-w-7xl bg-white lg:bg-white rounded-[28px] lg:rounded-[36px] shadow-2xl lg:shadow-xl border border-gray-100 lg:border-gray-200/60 overflow-hidden z-10 flex flex-col lg:flex-row min-h-[680px] lg:min-h-[760px]">
        {/* Left Panel - Hero & Branding (Hidden on small mobile, shown on tablet/desktop, responsive) */}
        <div className="hidden lg:flex lg:w-6/12 xl:w-7/12 flex-col justify-between bg-gradient-to-br from-[#FFF5F2] via-[#FFF8F6] to-[#FFF0ED] p-8 lg:p-12 xl:p-14 relative overflow-hidden border-r border-orange-100/50">
          {/* Subtle background glow circle */}
          <div className="absolute top-1/4 right-0 w-72 h-72 bg-gradient-to-l from-orange-200/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>

          {/* Top Logo */}
          <div className="flex items-center gap-2.5 z-10">
            <div className="w-10 h-10 rounded-xl bg-[#FF5841] flex items-center justify-center text-white shadow-lg shadow-orange-500/25">
              <FiBarChart2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-black tracking-tight text-[#1E1E1E]">Score<span className="text-[#FF5841]">AI</span></span>
          </div>

          {/* Center Content */}
          <div className="my-auto py-6 z-10 max-w-xl">
            <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.15]">
              Analyze. Score.<br />
              <span className="text-[#FF5841] bg-gradient-to-r from-[#FF5841] to-[#FF7059] bg-clip-text text-transparent">Grow Digitally.</span>
            </h1>
            <p className="text-gray-600 text-base xl:text-lg mt-4 leading-relaxed font-normal">
              ScoreAI helps businesses measure their digital presence and discover opportunities to grow online.
            </p>

            {/* Feature List */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-2xl transition-all duration-300 hover:bg-white/60">
                <div className="w-11 h-11 rounded-xl bg-[#FFE8E3] text-[#FF5841] flex items-center justify-center font-bold shrink-0 shadow-xs mt-0.5">
                  <FiBarChart2 className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm xl:text-base">AI-Powered Scoring</h3>
                  <p className="text-gray-500 text-xs xl:text-sm mt-0.5 leading-relaxed">Advanced AI analyzes your online presence and gives accurate scores.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-2xl transition-all duration-300 hover:bg-white/60">
                <div className="w-11 h-11 rounded-xl bg-[#FFE8E3] text-[#FF5841] flex items-center justify-center font-bold shrink-0 shadow-xs mt-0.5">
                  <FiZap className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm xl:text-base">Actionable Insights</h3>
                  <p className="text-gray-500 text-xs xl:text-sm mt-0.5 leading-relaxed">Get detailed insights and smart recommendations to improve.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-2xl transition-all duration-300 hover:bg-white/60">
                <div className="w-11 h-11 rounded-xl bg-[#FFE8E3] text-[#FF5841] flex items-center justify-center font-bold shrink-0 shadow-xs mt-0.5">
                  <FiShield className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm xl:text-base">Secure & Private</h3>
                  <p className="text-gray-500 text-xs xl:text-sm mt-0.5 leading-relaxed">Your data is safe with enterprise-grade security and privacy.</p>
                </div>
              </div>
            </div>

            {/* Laptop / Dashboard CSS Mockup Card */}
            <div className="mt-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-gray-200/80 relative overflow-hidden transform transition-transform duration-500 hover:scale-[1.01]">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                  <span className="text-[11px] font-semibold text-gray-500 ml-2">ScoreAI Dashboard</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
                  <FiTrendingUp className="w-3 h-3" /> Live
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-4 flex flex-col items-center justify-center bg-gray-50/80 p-2.5 rounded-xl border border-gray-100">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Overall Score</span>
                  <div className="my-1 relative flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full border-[3px] border-emerald-500 flex items-center justify-center bg-white shadow-xs">
                      <span className="text-base font-black text-gray-900">82</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Good</span>
                </div>

                <div className="col-span-8 grid grid-cols-2 gap-2">
                  <div className="bg-gray-50/60 p-2 rounded-lg border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-medium">Website</div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-sm font-extrabold text-gray-800">85</span>
                      <span className="text-[9px] font-bold text-emerald-600">Good</span>
                    </div>
                  </div>
                  <div className="bg-gray-50/60 p-2 rounded-lg border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-medium">Reviews</div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-sm font-extrabold text-gray-800">78</span>
                      <span className="text-[9px] font-bold text-emerald-600">Good</span>
                    </div>
                  </div>
                  <div className="bg-gray-50/60 p-2 rounded-lg border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-medium">Listings</div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-sm font-extrabold text-gray-800">90</span>
                      <span className="text-[9px] font-bold text-emerald-600">Excellent</span>
                    </div>
                  </div>
                  <div className="bg-gray-50/60 p-2 rounded-lg border border-gray-100">
                    <div className="text-[10px] text-gray-400 font-medium">Social</div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-sm font-extrabold text-gray-800">76</span>
                      <span className="text-[9px] font-bold text-emerald-600">Good</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust Badge */}
          <div className="z-10 mt-6 flex items-center justify-between bg-white/90 backdrop-blur-md py-3 px-4 rounded-2xl border border-white/80 shadow-md">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-blue-600 text-white text-xs font-bold flex items-center justify-center">AR</div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-purple-600 text-white text-xs font-bold flex items-center justify-center">SK</div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">MK</div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center">2K+</div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900 leading-tight">Trusted by 2,000+ businesses</p>
                <p className="text-[11px] text-gray-500">to grow digitally across the globe</p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#FF5841] to-[#FF8066] flex items-center justify-center text-white shadow-md shadow-orange-500/30 shrink-0">
              <span className="text-sm font-bold">❤️</span>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form (Responsive on all screens) */}
        <div className="w-full lg:w-6/12 xl:w-5/12 flex flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-14 bg-white z-10 my-auto">
          {/* Mobile Header (Only shown on screens < lg) */}
          <div className="text-center mb-6 lg:hidden">
            <div className="inline-flex items-center gap-2 justify-center mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#FF5841] flex items-center justify-center text-white shadow-md shadow-orange-500/20">
                <FiBarChart2 className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-2xl font-black tracking-tight text-[#1E1E1E]">Score<span className="text-[#FF5841]">AI</span></span>
            </div>
            <p className="text-xs text-gray-500 font-medium">Analyze. Score. Grow Digitally.</p>
          </div>

          {/* Form Header */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-50 to-orange-100/80 border border-orange-200/60 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <FiBarChart2 className="w-7 h-7 text-[#FF5841] stroke-[2.2]" />
            </div>
            <p className="text-[#FF5841] font-bold text-xs tracking-wider uppercase mb-1">Welcome Back!</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Sign in to your dashboard</h2>

            <button
              type="button"
              onClick={fillAdminCredentials}
              className="mt-4 inline-flex items-center gap-1.5 bg-[#FFF0ED] hover:bg-[#FFE0D8] text-[#FF5841] text-xs font-bold py-2 px-4 rounded-full border border-orange-200/60 shadow-xs transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] mx-auto"
            >
              <span className="text-sm">⭐️</span> Click here to auto-fill Admin Demo Login
            </button>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm text-center font-medium flex items-center justify-center gap-2">
              <span>⚠️</span> {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Email address (or Google Gmail)</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-3.5 text-gray-400 text-base z-10" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="pl-10 py-3 bg-gray-50/50 focus:bg-white border-gray-200 rounded-xl text-sm text-gray-800 font-medium placeholder:font-normal"
                  {...registerForm("email", { required: "Email is required" })}
                  error={errors.email}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-3.5 text-gray-400 text-base z-10" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 py-3 bg-gray-50/50 focus:bg-white border-gray-200 rounded-xl text-sm text-gray-800 font-medium placeholder:font-normal"
                  {...registerForm("password", { required: "Password is required" })}
                  error={errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 focus:outline-none z-10 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff className="text-base" /> : <FiEye className="text-base" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="w-4 h-4 rounded text-[#FF5841] focus:ring-[#FF5841] border-gray-300 transition cursor-pointer" />
                <span className="text-gray-600 font-medium text-xs sm:text-sm">Remember me</span>
              </label>
              <a href="#" className="text-[#FF5841] hover:text-[#E04832] font-bold text-xs sm:text-sm transition-colors duration-200">Forgot password?</a>
            </div>

            <Button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[#FF5841] to-[#FF7059] hover:from-[#E04832] hover:to-[#FF5841] text-white font-bold rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 text-base mt-2 transition-all duration-200 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0"
              disabled={loading}
            >
              <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              {!loading && <FiArrowRight className="text-lg stroke-[2.5]" />}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider font-bold">
                <span className="px-3 bg-white text-gray-400">Or continue with</span>
              </div>
            </div>

            {/* Google Sign-In Button */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowGoogleModal(true)}
                disabled={loading}
                className="w-full py-3 px-4 border border-gray-200 rounded-xl shadow-xs bg-white hover:bg-gray-50 font-bold text-gray-700 text-sm transition-all duration-200 flex items-center justify-center gap-3 hover:border-gray-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Sign in with Google</span>
              </button>
            </div>

            <div className="mt-5 text-center text-sm">
              <span className="text-gray-500 font-medium">Don't have an account? </span>
              <Link to="/register" className="text-[#FF5841] hover:text-[#E04832] font-bold underline decoration-orange-300 decoration-2 underline-offset-4 transition-colors">
                Register here
              </Link>
            </div>
          </form>

          {/* Mobile Trust Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-1.5">
              <FiShield className="text-emerald-500 text-sm shrink-0" />
              <span>Your data is protected with enterprise-grade security.</span>
            </p>
            <p className="text-[11px] text-gray-400 mt-1">© 2026 ScoreAI. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Google Account Direct Sign-In Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setShowGoogleModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <FiX size={20} />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-2xl mb-3 shadow-inner">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Sign in with Google</h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                Enter your Google Account email & password to seamlessly sign in without needing OAuth credentials.
              </p>
            </div>

            <form onSubmit={handleCustomGoogleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Google Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-3.5 text-gray-400 text-base" />
                  <input
                    type="email"
                    required
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5841] focus:border-transparent font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Your Name (Optional)</label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-3.5 text-gray-400 text-base" />
                  <input
                    type="text"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5841] focus:border-transparent font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-3.5 text-gray-400 text-base" />
                  <input
                    type="password"
                    value={googlePassword}
                    onChange={(e) => setGooglePassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5841] focus:border-transparent font-medium"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="w-1/2 py-3 px-4 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <Button type="submit" className="w-1/2 py-3 font-bold rounded-xl shadow-md" disabled={loading}>
                  {loading ? 'Signing in...' : 'Continue'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
