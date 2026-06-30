import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Card } from '../components/Common/Card';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';

export const AddBusiness = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);
    toast.success('Business added successfully!');
    navigate('/businesses');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Business</h1>
      
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2 dark:border-gray-700">Basic Information</h3>
              <Input label="Business Name" {...register("name", { required: "Name is required" })} error={errors.name} />
              <Input label="Industry" {...register("industry", { required: "Industry is required" })} error={errors.industry} />
              <Input label="Owner Name" {...register("ownerName")} />
              <Input label="Email" type="email" {...register("email")} />
              <Input label="Phone" type="tel" {...register("phone")} />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2 dark:border-gray-700">Location</h3>
              <Input label="Address" {...register("address")} />
              <Input label="City" {...register("city")} />
              <Input label="State" {...register("state")} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Country" {...register("country")} />
                <Input label="Pin Code" {...register("pinCode")} />
              </div>
            </div>
            
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-semibold border-b pb-2 dark:border-gray-700">Digital Assets</h3>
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
          
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-gray-700">
            <Button type="button" variant="outline" onClick={() => reset()}>Reset</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/businesses')}>Cancel</Button>
            <Button type="submit">Save Business</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
