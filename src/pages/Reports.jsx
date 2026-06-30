import { useState, useEffect } from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Button } from '../components/Common/Button';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

export const Reports = () => {
  const [stats, setStats] = useState({ avgScore: 0, highest: 0, lowest: 0, count: 0 });
  
  useEffect(() => {
    const fetchData = async () => {
      const res = await api.getBusinesses();
      const data = res.data;
      if (!data.length) return;
      
      const scores = data.map(d => d.digitalPresenceScore);
      setStats({
        avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
        highest: Math.max(...scores),
        lowest: Math.min(...scores),
        count: data.length
      });
    };
    fetchData();
  }, []);

  const chartData = [
    { name: 'Technology', score: 75 },
    { name: 'Retail', score: 62 },
    { name: 'Healthcare', score: 85 },
    { name: 'Finance', score: 78 },
    { name: 'Education', score: 60 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2"><FiFileText /> Export CSV</Button>
          <Button variant="outline" className="flex items-center gap-2"><FiFileText /> Export PDF</Button>
          <Button className="flex items-center gap-2"><FiDownload /> Download Full Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center py-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Average Score</p>
          <h3 className="text-3xl font-bold text-primary-600">{stats.avgScore}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Highest Score</p>
          <h3 className="text-3xl font-bold text-green-500">{stats.highest}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Lowest Score</p>
          <h3 className="text-3xl font-bold text-red-500">{stats.lowest}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Total Businesses</p>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{stats.count}</h3>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Average Score by Industry</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Score Growth</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
