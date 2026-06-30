import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiGlobe, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Badge } from '../components/Common/Badge';
import { Button } from '../components/Common/Button';
import { ProgressBar } from '../components/ProgressBar';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import api from '../services/api';

export const BusinessDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);

  useEffect(() => {
    const fetchBusiness = async () => {
      const res = await api.getBusinessById(id);
      setBusiness(res.data);
    };
    fetchBusiness();
  }, [id]);

  if (!business) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  const radarData = [
    { subject: 'Website', A: business.metrics.websiteScore, fullMark: 100 },
    { subject: 'Social Media', A: business.metrics.socialMediaScore, fullMark: 100 },
    { subject: 'Google Biz', A: business.metrics.googleBusinessScore, fullMark: 100 },
    { subject: 'SEO', A: business.metrics.seoScore, fullMark: 100 },
    { subject: 'Reviews', A: business.metrics.reviewScore, fullMark: 100 },
    { subject: 'Content', A: business.metrics.contentScore, fullMark: 100 },
  ];

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
        <FiArrowLeft /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{business.name}</h1>
              <p className="text-gray-500 dark:text-gray-400 text-lg">{business.industry}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black text-primary-600 mb-1">{business.digitalPresenceScore}</div>
              <Badge variant={business.leadPriority === 'High' ? 'red' : business.leadPriority === 'Medium' ? 'orange' : 'green'}>
                {business.leadPriority} Priority
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-y dark:border-gray-700">
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiGlobe className="text-gray-400" />
              <a href={business.website} target="_blank" rel="noreferrer" className="hover:text-primary-600">{business.website.replace('https://', '')}</a>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiMapPin className="text-gray-400" />
              <span>{business.address}, {business.city}, {business.state}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiPhone className="text-gray-400" />
              <span>{business.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiMail className="text-gray-400" />
              <span>{business.email}</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Score Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {[
                { label: 'Website Score', val: business.metrics.websiteScore },
                { label: 'Social Media', val: business.metrics.socialMediaScore },
                { label: 'Google Business', val: business.metrics.googleBusinessScore },
                { label: 'SEO Score', val: business.metrics.seoScore },
                { label: 'Review Score', val: business.metrics.reviewScore },
                { label: 'Content Score', val: business.metrics.contentScore },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{item.val}/100</span>
                  </div>
                  <ProgressBar progress={item.val} />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Analysis Radar</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#374151" opacity={0.3} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recommendations</h3>
            <div className="space-y-4">
              {business.recommendations.map((rec, idx) => (
                <div key={idx} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{rec.title}</h4>
                    <Badge variant={rec.priority === 'High' ? 'red' : 'blue'} className="text-[10px]">
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{rec.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
