import { useState, useEffect } from 'react';
import { FiTrendingUp, FiUsers, FiAlertCircle, FiCheckCircle, FiPieChart } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Badge } from '../components/Common/Badge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';

const COLORS = ['#ef4444', '#f97316', '#10b981'];

export const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, avgScore: 0, high: 0, medium: 0, low: 0 });
  const [businesses, setBusinesses] = useState([]);
  
  const pieData = [
    { name: 'High Priority', value: stats.high },
    { name: 'Medium Priority', value: stats.medium },
    { name: 'Low Priority', value: stats.low },
  ];

  const chartData = [
    { name: 'Jan', score: 65 }, { name: 'Feb', score: 59 }, { name: 'Mar', score: 80 },
    { name: 'Apr', score: 81 }, { name: 'May', score: 56 }, { name: 'Jun', score: 55 },
    { name: 'Jul', score: 70 },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.getBusinesses();
      const data = res.data;
      setBusinesses(data.slice(0, 5));
      
      let high = 0, medium = 0, low = 0, totalScore = 0;
      data.forEach(b => {
        totalScore += b.digitalPresenceScore;
        if (b.leadPriority === 'High') high++;
        else if (b.leadPriority === 'Medium') medium++;
        else low++;
      });
      
      setStats({
        total: data.length,
        avgScore: Math.round(totalScore / data.length),
        high, medium, low
      });
    };
    fetchData();
  }, []);

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <Card className="flex items-center gap-4">
      <div className={`p-4 rounded-full ${color} bg-opacity-10 dark:bg-opacity-20`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Businesses" value={stats.total} icon={FiUsers} color="bg-blue-500" />
        <StatCard title="Average Score" value={`${stats.avgScore}/100`} icon={FiTrendingUp} color="bg-primary-500" />
        <StatCard title="High Priority Leads" value={stats.high} icon={FiAlertCircle} color="bg-red-500" />
        <StatCard title="Low Priority Leads" value={stats.low} icon={FiCheckCircle} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Score Trend</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        <Card>
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Lead Priority</h2>
          <div className="h-72 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recent Businesses</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                <th className="py-3 px-4 font-medium">Business Name</th>
                <th className="py-3 px-4 font-medium">Industry</th>
                <th className="py-3 px-4 font-medium">Score</th>
                <th className="py-3 px-4 font-medium">Priority</th>
              </tr>
            </thead>
            <tbody>
              {businesses.map((b) => (
                <tr key={b.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{b.name}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{b.industry}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900 dark:text-white">{b.digitalPresenceScore}</span>
                      <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                        <div 
                          className={`h-2 rounded-full ${b.digitalPresenceScore >= 80 ? 'bg-green-500' : b.digitalPresenceScore >= 50 ? 'bg-orange-500' : 'bg-red-500'}`}
                          style={{ width: `${b.digitalPresenceScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={b.leadPriority === 'High' ? 'red' : b.leadPriority === 'Medium' ? 'orange' : 'green'}>
                      {b.leadPriority}
                    </Badge>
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
