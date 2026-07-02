import { useState, useEffect } from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Button } from '../components/Common/Button';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import { exportToPDF, exportToExcel } from '../utils/export';

export const Reports = () => {
  const [businesses, setBusinesses] = useState([]);
  const [stats, setStats] = useState({ avgScore: 0, highest: 0, lowest: 0, count: 0 });
  const [chartData, setChartData] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getBusinesses();
        if (!data || !Array.isArray(data) || data.length === 0) return;
        
        setBusinesses(data);

        // 1. Calculate general stats
        const scores = data.filter(d => d.latestScore !== undefined).map(d => d.latestScore);
        
        if (scores.length > 0) {
          setStats({
            avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
            highest: Math.max(...scores),
            lowest: Math.min(...scores),
            count: data.length
          });
        } else {
          setStats(s => ({ ...s, count: data.length }));
        }

        // 2. Calculate average score by industry
        const industryMap = {};
        data.forEach(b => {
          if (!b.industry || b.latestScore === undefined) return;
          if (!industryMap[b.industry]) industryMap[b.industry] = { total: 0, count: 0 };
          industryMap[b.industry].total += b.latestScore;
          industryMap[b.industry].count += 1;
        });

        const industryData = Object.keys(industryMap).map(ind => ({
          name: ind,
          score: Math.round(industryMap[ind].total / industryMap[ind].count)
        }));

        setChartData(industryData);

      } catch (error) {
        console.error("Failed to fetch report data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#111111]">Reports Dashboard</h1>
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 w-full md:w-auto">
          <Button variant="outline" className="flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm" onClick={() => exportToExcel(businesses, 'Full_Report')}><FiFileText /> Export Excel</Button>
          <Button variant="outline" className="flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm" onClick={() => exportToPDF(businesses, 'Full Comprehensive Report')}><FiFileText /> Export PDF</Button>
          <Button variant="primary" className="flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm" onClick={() => exportToPDF(businesses, 'Full Comprehensive Report')}><FiDownload /> Download Full Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center py-8">
          <p className="text-sm text-[#444444] mb-2 font-medium">Average Score</p>
          <h3 className="text-3xl font-black text-[#FF5841]">{stats.avgScore}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-[#444444] mb-2 font-medium">Highest Score</p>
          <h3 className="text-3xl font-black text-emerald-600">{stats.highest}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-[#444444] mb-2 font-medium">Lowest Score</p>
          <h3 className="text-3xl font-black text-[#C53678]">{stats.lowest}</h3>
        </Card>
        <Card className="text-center py-8">
          <p className="text-sm text-[#444444] mb-2 font-medium">Total Businesses</p>
          <h3 className="text-3xl font-black text-[#111111]">{stats.count}</h3>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-bold mb-4 text-[#111111]">Average Score by Industry</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#444444" />
                <YAxis stroke="#444444" />
                <Tooltip />
                <Bar dataKey="score" fill="#FF5841" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-4 text-[#111111]">Score Growth</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#444444" />
                <YAxis stroke="#444444" />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#C53678" strokeWidth={3} dot={{ r: 4, fill: '#FF5841' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
