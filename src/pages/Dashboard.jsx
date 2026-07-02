import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTrendingUp, FiUsers, FiAlertCircle, FiCheckCircle, FiEdit3, FiDownload } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Badge } from '../components/Common/Badge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Button } from '../components/Common/Button';
import api from '../services/api';
import { exportToPDF, exportToExcel } from '../utils/export';

const COLORS = ['#FF5841', '#C53678', '#10b981'];

export const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, avgScore: 0, high: 0, medium: 0, low: 0 });
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const businessesData = await api.getBusinesses();
        setBusinesses(businessesData || []);

        if (businessesData && businessesData.length > 0) {
          const total = businessesData.length;
          const avgScore = Math.round(businessesData.reduce((acc, b) => acc + (b.latestScore || 0), 0) / total);
          const high = businessesData.filter(b => b.priority === 'High Lead').length;
          const medium = businessesData.filter(b => b.priority === 'Medium Lead').length;
          const low = businessesData.filter(b => b.priority === 'Low Lead').length;

          setStats({ total, avgScore, high, medium, low });
        }
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const scoreDistribution = [
    { name: 'High Priority (0-49)', value: stats.high },
    { name: 'Medium Priority (50-79)', value: stats.medium },
    { name: 'Low Priority (80-100)', value: stats.low },
  ];

  const trendData = [
    { month: 'Jan', avgScore: 45 },
    { month: 'Feb', avgScore: 52 },
    { month: 'Mar', avgScore: 49 },
    { month: 'Apr', avgScore: 60 },
    { month: 'May', avgScore: stats.avgScore || 65 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#FFF0ED] to-[#FFF5F2] dark:from-[#161B22] dark:to-[#1f2633] p-6 rounded-2xl border border-[#FF5841]/10 dark:border-white/10 shadow-soft">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight">Admin Portal Dashboard</h1>
          <p className="text-sm text-[#444444] dark:text-gray-300 mt-1">Real-time overview of AI lead scoring, client priorities, and system performance.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto mt-2 sm:mt-0">
          <Button variant="outline" onClick={() => exportToExcel(businesses, 'Dashboard_Report')} className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white dark:bg-[#1f2633] text-[#444444] dark:text-gray-200 hover:text-[#FF5841] dark:hover:text-[#FF5841] border-gray-200 dark:border-white/10 shadow-soft font-bold text-xs">
            <FiDownload /> Export Excel
          </Button>
          <Button onClick={() => exportToPDF(businesses, 'Dashboard_Report')} className="flex items-center justify-center gap-2 w-full sm:w-auto shadow-soft font-bold text-xs">
            <FiDownload /> Export PDF
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#FF5841] glass-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#444444] dark:text-gray-400 uppercase tracking-wider">Total Businesses</p>
              <h3 className="text-3xl font-extrabold text-[#111111] dark:text-white mt-1">{stats.total}</h3>
            </div>
            <div className="p-3 bg-[#FFF0ED] dark:bg-white/5 rounded-xl text-[#FF5841]"><FiUsers size={24} /></div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-[#C53678] glass-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#444444] dark:text-gray-400 uppercase tracking-wider">Average AI Score</p>
              <h3 className="text-3xl font-extrabold text-[#111111] dark:text-white mt-1">{stats.avgScore}<span className="text-sm font-normal text-gray-400">/100</span></h3>
            </div>
            <div className="p-3 bg-[#FFF0ED] dark:bg-white/5 rounded-xl text-[#C53678]"><FiTrendingUp size={24} /></div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-[#FF5841] glass-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#444444] dark:text-gray-400 uppercase tracking-wider">High Priority Leads</p>
              <h3 className="text-3xl font-extrabold text-[#FF5841] mt-1">{stats.high}</h3>
            </div>
            <div className="p-3 bg-[#FFF0ED] dark:bg-white/5 rounded-xl text-[#FF5841]"><FiAlertCircle size={24} /></div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 glass-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#444444] dark:text-gray-400 uppercase tracking-wider">Optimized Profiles</p>
              <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{stats.low}</h3>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400"><FiCheckCircle size={24} /></div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
          <h2 className="text-lg font-bold mb-4 text-[#111111] dark:text-white">Average Score Trend</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF5841" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF5841" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" opacity={0.2} />
                <XAxis dataKey="month" stroke="#888888" />
                <YAxis stroke="#888888" />
                <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#333', color: '#fff', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="avgScore" stroke="#FF5841" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="glass-card">
          <h2 className="text-lg font-bold mb-4 text-[#111111] dark:text-white">Priority Distribution</h2>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={scoreDistribution} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {scoreDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#161B22', borderColor: '#333', color: '#fff', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="glass-card">
        <h2 className="text-lg font-bold mb-4 text-[#111111] dark:text-white">Recent Businesses</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-white/10 text-[#444444] dark:text-gray-400 text-xs uppercase tracking-wider font-bold">
                <th className="py-3 px-4">Business Name</th>
                <th className="py-3 px-4">Industry</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
              {businesses.map((b) => (
                <tr key={b._id} className="hover:bg-[#FFF0ED] dark:hover:bg-white/5 transition-colors duration-200">
                  <td className="py-3 px-4 font-bold text-[#111111] dark:text-white">{b.name}</td>
                  <td className="py-3 px-4 text-[#444444] dark:text-gray-300">{b.industry}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#111111] dark:text-white">{b.latestScore || 0}</span>
                      <div className="w-16 h-2 bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-2 rounded-full ${(b.latestScore || 0) >= 80 ? 'bg-emerald-500' : (b.latestScore || 0) >= 50 ? 'bg-[#FF5841]' : 'bg-[#C53678]'}`}
                          style={{ width: `${b.latestScore || 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={b.priority === 'High Lead' ? 'red' : b.priority === 'Medium Lead' ? 'orange' : 'green'}>
                      {b.priority || 'Unknown'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button 
                      onClick={() => navigate(`/edit-business/${b._id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-white/10 text-[#FF5841] dark:text-amber-400 border border-[#FF5841]/30 dark:border-white/10 hover:bg-[#FF5841] hover:text-white dark:hover:bg-[#FF5841] dark:hover:text-white transition-all shadow-sm"
                    >
                      <FiEdit3 /> Edit Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
