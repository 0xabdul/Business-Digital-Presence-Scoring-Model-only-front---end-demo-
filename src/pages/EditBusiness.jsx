import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiEdit3 } from 'react-icons/fi';
import api from '../services/api';
import { Card } from '../components/Common/Card';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';

export const EditBusiness = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const res = await api.getBusinessById(id);
        if (res) {
          reset({
            name: res.name || '',
            industry: res.industry || '',
            ownerName: res.ownerName || '',
            email: res.email || '',
            phone: res.phone || '',
            address: res.address || '',
            city: res.city || '',
            state: res.state || '',
            country: res.country || '',
            pinCode: res.pinCode || '',
            website: res.website || '',
            facebook: res?.socialMedia?.facebook || '',
            instagram: res?.socialMedia?.instagram || '',
            linkedin: res?.socialMedia?.linkedin || '',
            youtube: res?.socialMedia?.youtube || '',
            googleBusiness: res?.googleBusiness?.url || (typeof res?.googleBusiness === 'string' ? res.googleBusiness : '')
          });
        }
      } catch (error) {
        toast.error('Failed to load business details for editing');
        navigate('/businesses');
      } finally {
        setFetching(false);
      }
    };
    fetchBusiness();
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        socialMedia: {
          facebook: data.facebook,
          instagram: data.instagram,
          linkedin: data.linkedin,
          youtube: data.youtube
        },
        googleBusiness: {
          verified: !!data.googleBusiness,
          url: data.googleBusiness
        }
      };
      await api.updateBusiness(id, payload);
      toast.success('Business profile updated successfully!');
      navigate(`/business/${id}`);
    } catch (error) {
      toast.error('Failed to update business. ' + (error.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF5841]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 font-bold text-sm text-[#444444] dark:text-gray-300 hover:text-[#FF5841] dark:hover:text-amber-400 transition-colors"
        >
          <FiArrowLeft className="text-[#FF5841] text-lg" /> Back
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-[#FF5841]/10 text-[#FF5841] text-xl">
          <FiEdit3 />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111] dark:text-white">Edit Business Profile</h1>
          <p className="text-sm text-[#444444] dark:text-gray-400">Update company details, contact information, and digital channel URLs.</p>
        </div>
      </div>
      
      <Card className="glass-card p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#111111] dark:text-white border-b border-gray-200 dark:border-white/10 pb-2">Basic Information</h3>
              <Input label="Business Name" {...register("name", { required: "Name is required" })} error={errors.name} />
              <Input label="Industry" {...register("industry", { required: "Industry is required" })} error={errors.industry} />
              <Input label="Owner Name" {...register("ownerName")} />
              <Input label="Email" type="email" {...register("email")} />
              <Input label="Phone" type="tel" {...register("phone")} />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#111111] dark:text-white border-b border-gray-200 dark:border-white/10 pb-2">Location</h3>
              <Input label="Address" {...register("address")} />
              <Input label="City" {...register("city")} />
              <Input label="State" {...register("state")} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Country" {...register("country")} />
                <Input label="Pin Code" {...register("pinCode")} />
              </div>
            </div>
            
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-bold text-[#111111] dark:text-white border-b border-gray-200 dark:border-white/10 pb-2">Digital Assets & Social URLs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input label="Website URL" placeholder="https://" {...register("website")} />
                <Input label="Facebook URL" {...register("facebook")} />
                <Input label="Instagram URL" {...register("instagram")} />
                <Input label="LinkedIn URL" {...register("linkedin")} />
                <Input label="YouTube URL" {...register("youtube")} />
                <Input label="Google Business URL" {...register("googleBusiness")} />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-4 pt-4 border-t border-gray-200 dark:border-white/10">
            <Button type="button" variant="secondary" onClick={() => navigate(-1)} className="w-full sm:w-auto justify-center">Cancel</Button>
            <Button type="submit" disabled={loading} className="w-full sm:w-auto justify-center shadow-lg px-6 font-bold">
              {loading ? 'Saving Changes...' : 'Update Business Profile'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
