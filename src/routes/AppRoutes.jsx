import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Dashboard } from '../pages/Dashboard';
import { UserDashboard } from '../pages/UserDashboard';
import { Businesses } from '../pages/Businesses';
import { AddBusiness } from '../pages/AddBusiness';
import { EditBusiness } from '../pages/EditBusiness';
import { UploadCSV } from '../pages/UploadCSV';
import { BusinessDetails } from '../pages/BusinessDetails';
import { Reports } from '../pages/Reports';
import { Profile } from '../pages/Profile';
import { Settings } from '../pages/Settings';
import { NotFound } from '../pages/NotFound';
import { useAuth } from '../context/AuthContext';

export const AppRoutes = () => {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<MainLayout />}>
        {/* Render different component for root depending on user role */}
        <Route path="/" element={!user ? <Login /> : user.role === 'admin' ? <Dashboard /> : <UserDashboard />} />
        
        {/* Shared Routes (Users can add/edit businesses too) */}
        {user && (
          <>
            <Route path="/businesses" element={<Businesses />} />
            <Route path="/add-business" element={<AddBusiness />} />
            <Route path="/edit-business/:id" element={<EditBusiness />} />
            <Route path="/import-csv" element={<UploadCSV />} />
            <Route path="/business/:id" element={<BusinessDetails />} />
          </>
        )}

        {/* Admin only routes */}
        {user?.role === 'admin' && (
          <>
            <Route path="/reports" element={<Reports />} />
          </>
        )}
        
        {/* Shared routes */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
