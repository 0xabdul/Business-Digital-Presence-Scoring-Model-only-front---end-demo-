import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiGlobe, FiMapPin, FiPhone, FiMail, FiActivity, FiArrowRight, FiEdit3 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Card } from '../components/Common/Card';
import { Badge } from '../components/Common/Badge';
import { Button } from '../components/Common/Button';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PremiumScoreDashboard } from '../components/Score/PremiumScoreDashboard';

export const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [latestScore, setLatestScore] = useState(null);
  const [scoreHistory, setScoreHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const businessesRes = await api.getBusinesses();
      const businesses = businessesRes || [];
      if (businesses.length > 0) {
        setBusiness(businesses[0]);
        
        const scores = await api.getScoreHistory(businesses[0]._id);
        setScoreHistory(scores || []);
        if (scores && scores.length > 0) {
          setLatestScore(scores[0]);
        }
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleGenerateScore = async () => {
    if (!business) return;
    setLoading(true);
    try {
      await api.generateScore(business._id);
      toast.success('Digital Score Generated Successfully!');
      await fetchDashboardData(); // Refresh data
    } catch (error) {
      toast.error('Failed to generate score');
      setLoading(false);
    }
  };

  if (loading && !business) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF5841]"></div>
      </div>
    );
  }

  if (!business) {
    return (
      <Card className="text-center py-16 glass-card max-w-xl mx-auto my-8">
        <div className="w-16 h-16 bg-[#FF5841]/10 text-[#FF5841] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          AI
        </div>
        <h3 className="text-2xl font-extrabold text-[#111111] dark:text-white mb-2">Welcome to Your AI Score Hub</h3>
        <p className="text-sm text-[#444444] dark:text-gray-300 max-w-md mx-auto mb-6">
          Connect your business profile to start generating SaaS-grade digital presence audits, predictive scores, and automated growth roadmaps.
        </p>
        <Button onClick={() => navigate('/add-business')} className="shadow-lg px-8 py-3 font-bold flex items-center gap-2 mx-auto">
          Add Business Profile <FiArrowRight />
        </Button>
      </Card>
    );
  }

  const radarData = latestScore ? [
    { subject: 'Website', A: Math.min(100, Math.round((latestScore.metrics.websiteScore / 20) * 100)), fullMark: 100 },
    { subject: 'Social Media', A: Math.min(100, Math.round((latestScore.metrics.socialMediaScore / 20) * 100)), fullMark: 100 },
    { subject: 'Google Biz', A: Math.min(100, Math.round((latestScore.metrics.googleBusinessScore / 20) * 100)), fullMark: 100 },
    { subject: 'SEO', A: Math.min(100, Math.round((latestScore.metrics.seoScore / 15) * 100)), fullMark: 100 },
    { subject: 'Reviews', A: Math.min(100, Math.round((latestScore.metrics.reviewScore / 15) * 100)), fullMark: 100 },
    { subject: 'Content', A: Math.min(100, Math.round((latestScore.metrics.contentScore / 10) * 100)), fullMark: 100 },
  ] : [];

  return (
    <div className="space-y-8">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#111111] dark:text-white">
            Welcome back, {user?.name || user?.email?.split('@')[0] || 'Leader'}!
          </h1>
          <p className="text-sm text-[#444444] dark:text-gray-400 mt-0.5">
            Here is your executive AI presence dashboard and real-time optimization roadmap.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate(`/edit-business/${business._id}`)}
            className="flex items-center gap-1.5 font-bold text-xs"
          >
            <FiEdit3 /> Edit Profile
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate(`/business/${business._id}`)}
            className="flex items-center gap-1.5 font-bold text-xs"
          >
            View Full Business Profile <FiArrowRight />
          </Button>
        </div>
      </div>

      {/* Profile Overview & Radar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Profile Card */}
        <Card className="lg:col-span-2 glass-card flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF5841] dark:text-amber-400 bg-[#FF5841]/10 dark:bg-white/5 px-3 py-1 rounded-full border border-[#FF5841]/20 dark:border-white/10">
                    {business.industry || 'Active Business Entity'}
                  </span>
                  <button 
                    onClick={() => navigate(`/edit-business/${business._id}`)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF5841] text-white hover:bg-[#e04832] shadow-soft transition-all"
                  >
                    <FiEdit3 /> Edit Business
                  </button>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#111111] dark:text-white mt-2 mb-1">
                  {business.name}
                </h2>
                <p className="text-sm text-[#444444] dark:text-gray-300">
                  Primary Dashboard Profile • {business.city || 'United States'}
                </p>
              </div>

              {latestScore && (
                <div className="text-right">
                  <div className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Current AI Score</div>
                  <div className="text-3xl font-black text-[#FF5841] dark:text-emerald-400">
                    {latestScore.totalScore}<span className="text-sm font-normal text-gray-400">/100</span>
                  </div>
                </div>
              )}
            </div>

            {/* Contact & Location Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-y border-gray-200/80 dark:border-white/10 text-sm">
              <div className="flex items-center gap-3 text-[#444444] dark:text-gray-300">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/5"><FiGlobe className="text-[#FF5841]" /></div>
                {business.website ? (
                  <a href={business.website} target="_blank" rel="noreferrer" className="font-medium hover:text-[#FF5841] dark:hover:text-amber-400 transition-colors truncate max-w-[200px]">
                    {business.website.replace('https://', '').replace('http://', '')}
                  </a>
                ) : <span className="text-gray-400">No Website Listed</span>}
              </div>

              <div className="flex items-center gap-3 text-[#444444] dark:text-gray-300">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/5"><FiMapPin className="text-[#FF5841]" /></div>
                <span className="truncate">{business.address || 'No Address'}, {business.city}</span>
              </div>

              <div className="flex items-center gap-3 text-[#444444] dark:text-gray-300">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/5"><FiPhone className="text-[#FF5841]" /></div>
                <span>{business.phone || 'No Phone Verified'}</span>
              </div>

              <div className="flex items-center gap-3 text-[#444444] dark:text-gray-300">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/5"><FiMail className="text-[#FF5841]" /></div>
                <span className="truncate">{business.email || 'No Email Verified'}</span>
              </div>
            </div>
          </div>

          {!latestScore && (
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-[#FF5841]/10 via-purple-500/10 to-blue-500/10 border border-[#FF5841]/30 text-center flex flex-col items-center justify-center">
              <FiActivity className="text-3xl text-[#FF5841] mb-2 animate-pulse" />
              <h3 className="font-bold text-lg text-[#111111] dark:text-white">Run Your First AI Score Diagnostic</h3>
              <p className="text-sm text-[#444444] dark:text-gray-300 max-w-md mt-1 mb-4">
                Our AI scoring engine evaluates your website, local SEO, Google Business profile, and social channels in seconds.
              </p>
              <Button onClick={handleGenerateScore} disabled={loading} className="shadow-lg px-6 py-3 font-bold">
                {loading ? 'Analyzing Digital Presence...' : 'Generate Digital Presence Score'}
              </Button>
            </div>
          )}
        </Card>

        {/* Right 1 Col: Radar Chart */}
        {latestScore && (
          <Card className="glass-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-base text-[#111111] dark:text-white">Omni-Channel Footprint</h3>
                <span className="text-xs text-gray-400">Normalized (%)</span>
              </div>
              <p className="text-xs text-gray-400 mb-2">Pillar distribution of your current score.</p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="rgba(156, 163, 175, 0.2)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#888888', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                    <Radar name="Score" dataKey="A" stroke="#FF5841" fill="#FF5841" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="mt-2 pt-3 border-t border-gray-100 dark:border-white/5 text-center">
              <span className="text-xs text-[#444444] dark:text-gray-400 font-semibold">
                ● Balanced digital ecosystem
              </span>
            </div>
          </Card>
        )}
      </div>

      {/* Main Premium Score Dashboard */}
      {latestScore && (
        <div className="pt-4">
          <PremiumScoreDashboard 
            business={business} 
            scoreData={latestScore} 
            onRegenerateScore={handleGenerateScore} 
            loading={loading} 
          />
        </div>
      )}

      {/* AI Score Diagnostic History Section */}
      {scoreHistory && scoreHistory.length > 0 && (
        <Card className="glass-card p-6 md:p-8 space-y-6 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200 dark:border-white/10">
            <div>
              <h2 className="text-xl font-bold text-[#111111] dark:text-white flex items-center gap-2">
                <FiActivity className="text-[#FF5841]" /> AI Score Diagnostic History
              </h2>
              <p className="text-xs text-[#444444] dark:text-gray-400 mt-1">
                Chronological record of digital presence evaluations and priority rankings for {business.name}.
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate(`/edit-business/${business._id}`)}
              className="flex items-center gap-2 font-bold shadow-sm border-[#FF5841]/30 text-[#FF5841] hover:bg-[#FF5841]/10"
            >
              <FiEdit3 /> Edit Business Profile
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 text-xs uppercase text-[#444444] dark:text-gray-400 font-bold tracking-wider">
                  <th className="py-3 px-4">Evaluation Date</th>
                  <th className="py-3 px-4">Total Score</th>
                  <th className="py-3 px-4">Priority Tier</th>
                  <th className="py-3 px-4">Key Pillar Breakdown</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
                {scoreHistory.map((score, index) => (
                  <tr key={score._id || index} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#111111] dark:text-white">
                      {new Date(score.createdAt || Date.now()).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                      {index === 0 && <span className="ml-2 text-[10px] bg-[#FF5841]/10 text-[#FF5841] px-2 py-0.5 rounded-full font-bold">LATEST</span>}
                    </td>
                    <td className="py-3 px-4 font-black text-base text-[#111111] dark:text-white">
                      <span className={score.totalScore >= 80 ? 'text-emerald-500' : score.totalScore >= 50 ? 'text-[#FF5841]' : 'text-[#C53678]'}>
                        {score.totalScore}
                      </span>
                      <span className="text-xs text-gray-400 font-normal">/100</span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={score.priority === 'High Lead' ? 'red' : score.priority === 'Medium Lead' ? 'orange' : 'green'}>
                        {score.priority || 'Scored'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#444444] dark:text-gray-300">
                      <span className="inline-block mr-3">🌐 Web: {score?.metrics?.websiteScore || 0}/20</span>
                      <span className="inline-block mr-3">🔍 SEO: {score?.metrics?.seoScore || 0}/15</span>
                      <span className="inline-block">📍 Google: {score?.metrics?.googleBusinessScore || 0}/20</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end items-center gap-2">
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="p-2 text-xs flex items-center gap-1 hover:text-[#FF5841]" 
                          onClick={() => navigate(`/edit-business/${business._id}`)}
                          title="Edit Business Profile"
                        >
                          <FiEdit3 /> Edit
                        </Button>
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
