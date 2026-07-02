import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiGrid, FiList, FiSearch, FiFilter, FiDownload, FiEye, FiEdit2, FiTrash2, FiUpload } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Card } from '../components/Common/Card';
import { Button } from '../components/Common/Button';
import { Badge } from '../components/Common/Badge';
import { Input } from '../components/Common/Input';
import { ProgressBar } from '../components/ProgressBar';
import api from '../services/api';
import { exportToPDF, exportToExcel } from '../utils/export';

export const Businesses = () => {
  const [businesses, setBusinesses] = useState([]);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBusinesses = async () => {
    try {
      const res = await api.getBusinesses();
      setBusinesses(res || []);
    } catch (error) {
      toast.error('Failed to load businesses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      try {
        await api.deleteBusiness(id);
        toast.success('Business deleted');
        fetchBusinesses();
      } catch (error) {
        toast.error('Failed to delete business');
      }
    }
  };

  const filteredBusinesses = businesses.filter(b => 
    b.name?.toLowerCase().includes(search.toLowerCase()) || 
    b.industry?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center text-[#444444]">Loading businesses...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#111111]">Businesses</h1>
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="relative w-full sm:w-auto">
            <FiSearch className="absolute left-3 top-3.5 text-[#FF5841]" />
            <Input 
              placeholder="Search businesses..." 
              className="pl-10 w-full sm:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="flex items-center justify-center gap-2 flex-1 sm:flex-initial text-xs sm:text-sm">
            <FiFilter /> Filter
          </Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 flex-1 sm:flex-initial text-xs sm:text-sm" onClick={() => exportToPDF(filteredBusinesses)}>
            <FiDownload /> PDF
          </Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 flex-1 sm:flex-initial text-xs sm:text-sm" onClick={() => exportToExcel(filteredBusinesses)}>
            <FiDownload /> Excel
          </Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm" onClick={() => navigate('/import-csv')}>
            <FiUpload /> Import CSV
          </Button>
          <Button variant="primary" className="flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm" onClick={() => navigate('/add-business')}>
            + Add Business
          </Button>
          <div className="flex items-center justify-center bg-gray-100 p-1 rounded-[12px] ml-0 sm:ml-2 border border-gray-200 w-full sm:w-auto mt-1 sm:mt-0">
            <button onClick={() => setView('grid')} className={`p-1.5 rounded-md transition-colors flex-1 sm:flex-initial flex justify-center ${view === 'grid' ? 'bg-white shadow-soft text-[#FF5841]' : 'text-[#444444] hover:text-[#FF5841]'}`}>
              <FiGrid size={18} />
            </button>
            <button onClick={() => setView('list')} className={`p-1.5 rounded-md transition-colors flex-1 sm:flex-initial flex justify-center ${view === 'list' ? 'bg-white shadow-soft text-[#FF5841]' : 'text-[#444444] hover:text-[#FF5841]'}`}>
              <FiList size={18} />
            </button>
          </div>
        </div>
      </div>

      {businesses.length === 0 ? (
        <Card className="text-center py-12">
          <h3 className="text-xl font-bold text-[#111111] mb-2">No businesses found</h3>
          <p className="text-[#444444] mb-6">Add your first business to start generating scores.</p>
          <Button onClick={() => navigate('/add-business')}>Add Business</Button>
        </Card>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBusinesses.map(b => (
            <Card key={b._id} className="flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-[#111111] line-clamp-1">{b.name}</h3>
                  <p className="text-sm text-[#444444]">{b.industry}</p>
                </div>
                <Badge variant={b.priority === 'High Lead' ? 'red' : b.priority === 'Medium Lead' ? 'orange' : 'green'}>
                  {b.priority === 'Not Scored' ? 'New' : b.priority}
                </Badge>
              </div>
              <div className="text-sm text-[#444444] mb-4 flex-1">
                <p>📍 {b.city || 'No city'}</p>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1 font-medium">
                  <span className="text-[#444444]">Score</span>
                  <span className="font-bold text-[#111111]">{b.latestScore || 0}/100</span>
                </div>
                <ProgressBar progress={b.latestScore || 0} colorClass={(b.latestScore || 0) >= 80 ? 'bg-emerald-500' : (b.latestScore || 0) >= 50 ? 'bg-[#FF5841]' : 'bg-[#C53678]'} />
              </div>
              <div className="flex justify-end gap-2 mt-auto border-t border-gray-100 pt-4">
                <Button variant="secondary" className="p-2" onClick={() => navigate(`/business/${b._id}`)}><FiEye /></Button>
                <Button variant="secondary" className="p-2" onClick={() => navigate(`/edit-business/${b._id}`)}><FiEdit2 /></Button>
                <Button variant="danger" className="p-2 bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 shadow-none" onClick={() => handleDelete(b._id)}><FiTrash2 /></Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-[#444444]">
                  <th className="py-3 px-4 font-bold">Business Name</th>
                  <th className="py-3 px-4 font-bold">Industry</th>
                  <th className="py-3 px-4 font-bold">City</th>
                  <th className="py-3 px-4 font-bold">Score</th>
                  <th className="py-3 px-4 font-bold">Priority</th>
                  <th className="py-3 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBusinesses.map((b) => (
                  <tr key={b._id} className="border-b border-gray-100 hover:bg-[#FFF0ED] transition-colors duration-200">
                    <td className="py-3 px-4 font-bold text-[#111111]">{b.name}</td>
                    <td className="py-3 px-4 text-[#444444]">{b.industry}</td>
                    <td className="py-3 px-4 text-[#444444]">{b.city}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#111111]">{b.latestScore || 0}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={b.priority === 'High Lead' ? 'red' : b.priority === 'Medium Lead' ? 'orange' : 'green'}>
                        {b.priority === 'Not Scored' ? 'New' : b.priority}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => navigate(`/business/${b._id}`)} className="text-[#444444] hover:text-[#FF5841] transition-colors duration-200"><FiEye size={18} /></button>
                        <button onClick={() => navigate(`/edit-business/${b._id}`)} className="text-[#444444] hover:text-[#FF5841] transition-colors duration-200"><FiEdit2 size={18} /></button>
                        <button onClick={() => handleDelete(b._id)} className="text-[#444444] hover:text-[#C53678] transition-colors duration-200"><FiTrash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};
