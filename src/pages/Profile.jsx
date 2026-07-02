import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiCamera, FiActivity, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Card } from '../components/Common/Card';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export const Profile = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [activities, setActivities] = useState([]);
  const fileInputRef = useRef(null);
  
  const { register: registerProfile, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      mobile: user?.mobile || '',
      company: user?.company || (user?.role === 'admin' ? 'ScoreAI Inc.' : ''),
    }
  });

  const { register: registerPassword, handleSubmit: handlePasswordSubmit, reset: resetPassword, watch, formState: { errors: passwordErrors } } = useForm();
  
  const newPassword = watch("newPassword");

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const data = await api.getUserActivity();
        setActivities(data || []);
      } catch (error) {
        console.error("Failed to fetch user activity", error);
      }
    };
    fetchActivity();
  }, []);

  const onUpdateProfile = async (data) => {
    setLoading(true);
    try {
      const updatedUser = await api.updateProfile({ ...data, avatar: user?.avatar });
      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
      const newUserInfo = { ...userInfo, ...updatedUser, token: updatedUser.token || userInfo.token };
      localStorage.setItem('userInfo', JSON.stringify(newUserInfo));
      setUser(newUserInfo);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile. ' + (error.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      const avatarUrl = await api.uploadAvatar(formData);
      
      const updatedUser = await api.updateProfile({ 
        name: user?.name, 
        mobile: user?.mobile, 
        company: user?.company, 
        avatar: avatarUrl 
      });

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
      const newUserInfo = { ...userInfo, ...updatedUser, token: updatedUser.token || userInfo.token };
      localStorage.setItem('userInfo', JSON.stringify(newUserInfo));
      setUser(newUserInfo);
      toast.success('Avatar updated successfully!');
    } catch (error) {
      toast.error('Failed to upload avatar. ' + (error.response?.data?.message || ''));
    } finally {
      setUploadingAvatar(false);
      e.target.value = ''; // Reset input
    }
  };

  const onChangePassword = async (data) => {
    setPasswordLoading(true);
    try {
      await api.updatePassword({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword
      });
      toast.success('Password updated successfully!');
      resetPassword();
    } catch (error) {
      toast.error('Failed to update password. ' + (error.response?.data?.message || ''));
    } finally {
      setPasswordLoading(false);
    }
  };
  
  const getAvatarUrl = () => {
    if (user?.avatar) {
      return `http://localhost:5000${user.avatar}`; // Prefix with backend URL in dev
    }
    return null;
  };
  
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[#111111]">
        {user?.role === 'admin' ? 'Admin Profile' : 'My Profile'}
      </h1>
      
      <div className="flex flex-col gap-6">
        <Card>
          <form onSubmit={handleProfileSubmit(onUpdateProfile)} className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-[#FFF0ED] flex items-center justify-center text-4xl font-bold text-[#FF5841] overflow-hidden">
                  {getAvatarUrl() ? (
                     <img src={getAvatarUrl()} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.email?.charAt(0).toUpperCase() || 'A'
                  )}
                  {uploadingAvatar && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-sm">
                       Uploading...
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleAvatarChange} 
                />
                <button 
                  type="button" 
                  onClick={handleAvatarClick} 
                  disabled={uploadingAvatar}
                  className="absolute bottom-0 right-0 p-2 bg-white rounded-full border border-gray-200 shadow-soft text-[#444444] hover:text-[#FF5841] transition-colors duration-200">
                  <FiCamera size={16} />
                </button>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold px-2.5 py-1 bg-gray-100 rounded-md uppercase tracking-wide text-[#444444]">
                  Role: {user?.role}
                </span>
              </div>
            </div>
            
            <div className="flex-1 w-full space-y-4">
              <h2 className="text-lg font-bold text-[#111111] mb-4">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" {...registerProfile("name", { required: "Name is required" })} error={profileErrors.name} />
                <Input label="Email" defaultValue={user?.email || ""} disabled />
                <Input label="Phone" {...registerProfile("mobile")} />
                <Input label="Company" {...registerProfile("company")} className="md:col-span-2" />
              </div>
              
              <div className="pt-4 flex gap-4 border-t border-gray-200">
                <Button type="submit" disabled={loading}>{loading ? 'Updating...' : 'Update Profile'}</Button>
              </div>
            </div>
          </form>
        </Card>

        <Card>
          <form onSubmit={handlePasswordSubmit(onChangePassword)} className="space-y-4">
            <h2 className="text-lg font-bold text-[#111111] mb-4">Change Password</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                type="password" 
                label="Current Password" 
                {...registerPassword("oldPassword", { required: "Current password is required" })} 
                error={passwordErrors.oldPassword} 
              />
              <div className="hidden md:block"></div>
              <Input 
                type="password" 
                label="New Password" 
                {...registerPassword("newPassword", { 
                  required: "New password is required",
                  minLength: { value: 6, message: "Minimum 6 characters" }
                })} 
                error={passwordErrors.newPassword} 
              />
              <Input 
                type="password" 
                label="Confirm New Password" 
                {...registerPassword("confirmPassword", { 
                  required: "Please confirm your password",
                  validate: value => value === newPassword || "Passwords do not match"
                })} 
                error={passwordErrors.confirmPassword} 
              />
            </div>
            <div className="pt-4 flex gap-4 border-t border-gray-200">
              <Button type="submit" variant="secondary" disabled={passwordLoading}>
                {passwordLoading ? 'Changing...' : 'Change Password'}
              </Button>
            </div>
          </form>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-6">
            <FiActivity className="text-[#FF5841]" />
            <h2 className="text-lg font-bold text-[#111111]">Recent Activity</h2>
          </div>
          <div className="space-y-4">
            {activities.length === 0 ? (
              <p className="text-[#444444] text-sm italic">No recent activity found.</p>
            ) : (
              <div className="border-l-2 border-gray-200 ml-3 pl-4 space-y-6">
                {activities.map((activity) => (
                  <div key={activity._id} className="relative">
                    <div className="absolute -left-[23px] mt-1.5 w-3 h-3 bg-[#FF5841] rounded-full border-2 border-white"></div>
                    <div>
                      <p className="text-sm font-bold text-[#111111]">{activity.title}</p>
                      <p className="text-sm text-[#444444] mt-1">{activity.message}</p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                        <FiClock size={12} />
                        <span>{new Date(activity.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

      </div>
    </div>
  );
};
