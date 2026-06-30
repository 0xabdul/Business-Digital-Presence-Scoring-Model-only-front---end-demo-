import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiGrid, FiList, FiSearch, FiFilter, FiDownload, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Button } from '../components/Common/Button';
import { Badge } from '../components/Common/Badge';
import { Input } from '../components/Common/Input';
import { ProgressBar } from '../components/ProgressBar';
import api from '../services/api';

export const Businesses = () => {
  const [businesses, setBusinesses] = useState([]);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBusinesses = async () => {
      const res = await api.getBusinesses();
      setBusinesses(res.data);
    };
    fetchBusinesses();
  }, []);

  const filteredBusinesses = businesses.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) || 
    b.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Businesses</h1>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <Input 
              placeholder="Search businesses..." 
              className="pl-10 w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <FiFilter /> Filter
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <FiDownload /> Export
          </Button>
          <div className="flex items-center bg-gray-200 dark:bg-gray-700 p-1 rounded-lg ml-2">
            <button onClick={() => setView('grid')} className={`p-1.5 rounded-md ${view === 'grid' ? 'bg-white dark:bg-gray-800 shadow-sm text-primary-600' : 'text-gray-500'}`}>
              <FiGrid size={18} />
            </button>
            <button onClick={() => setView('list')} className={`p-1.5 rounded-md ${view === 'list' ? 'bg-white dark:bg-gray-800 shadow-sm text-primary-600' : 'text-gray-500'}`}>
              <FiList size={18} />
            </button>
          </div>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBusinesses.map(b => (
            <Card key={b.id} className="flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1">{b.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{b.industry}</p>
                </div>
                <Badge variant={b.leadPriority === 'High' ? 'red' : b.leadPriority === 'Medium' ? 'orange' : 'green'}>
                  {b.leadPriority}
                </Badge>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-1">
                <p>📍 {b.city}</p>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Score</span>
                  <span className="font-bold text-gray-900 dark:text-white">{b.digitalPresenceScore}/100</span>
                </div>
                <ProgressBar progress={b.digitalPresenceScore} colorClass={b.digitalPresenceScore >= 80 ? 'bg-green-500' : b.digitalPresenceScore >= 50 ? 'bg-orange-500' : 'bg-red-500'} />
              </div>
              <div className="flex justify-end gap-2 mt-auto border-t border-gray-100 dark:border-gray-700 pt-4">
                <Button variant="secondary" className="p-2" onClick={() => navigate(`/business/${b.id}`)}><FiEye /></Button>
                <Button variant="secondary" className="p-2"><FiEdit2 /></Button>
                <Button variant="danger" className="p-2 bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30"><FiTrash2 /></Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                  <th className="py-3 px-4 font-medium">Business Name</th>
                  <th className="py-3 px-4 font-medium">Industry</th>
                  <th className="py-3 px-4 font-medium">City</th>
                  <th className="py-3 px-4 font-medium">Score</th>
                  <th className="py-3 px-4 font-medium">Priority</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBusinesses.map((b) => (
                  <tr key={b.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{b.name}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{b.industry}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{b.city}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white">{b.digitalPresenceScore}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={b.leadPriority === 'High' ? 'red' : b.leadPriority === 'Medium' ? 'orange' : 'green'}>
                        {b.leadPriority}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => navigate(`/business/${b.id}`)} className="text-gray-500 hover:text-primary-600"><FiEye size={18} /></button>
                        <button className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                        <button className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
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
