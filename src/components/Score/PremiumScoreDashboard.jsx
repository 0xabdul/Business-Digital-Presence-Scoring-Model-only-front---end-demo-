import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  FiRefreshCw, FiCheckCircle, FiAlertCircle, FiClock, 
  FiTrendingUp, FiZap, FiAward, FiShield, FiGlobe, 
  FiShare2, FiStar, FiFileText, FiActivity, FiArrowUpRight, FiCheck
} from 'react-icons/fi';
import { Card } from '../Common/Card';
import { Badge } from '../Common/Badge';
import { Button } from '../Common/Button';
import { 
  getScoreLevelInfo, 
  getEnrichedBreakdown, 
  getEnrichedRecommendations, 
  generateAIInsights 
} from '../../utils/aiScoringEngine';

// Smooth count-up number animation component
const CountUpNumber = ({ end, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Ease out cubic
      const easePercentage = 1 - Math.pow(1 - percentage, 3);
      setCount(Math.round(easePercentage * end));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}</span>;
};

export const PremiumScoreDashboard = ({ business, scoreData, onRegenerateScore, loading }) => {
  const [activeTab, setActiveTab] = useState('recommendations'); // recommendations, breakdown, insights, roadmap
  const [recFilter, setRecFilter] = useState('All'); // All, High, Medium, Low, Completed
  const [completedIds, setCompletedIds] = useState([]);
  const [isRecalculating, setIsRecalculating] = useState(false);

  const totalScore = scoreData?.totalScore || 0;
  const levelInfo = getScoreLevelInfo(totalScore);
  const breakdown = getEnrichedBreakdown(scoreData, business);
  const recommendations = getEnrichedRecommendations(scoreData, business);
  const insights = generateAIInsights(scoreData, breakdown, recommendations, business);

  // Trigger confetti if score is excellent
  useEffect(() => {
    if (totalScore >= 90) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899']
      });
    }
  }, [totalScore]);

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    if (onRegenerateScore) {
      await onRegenerateScore();
    }
    setTimeout(() => {
      setIsRecalculating(false);
      if (totalScore >= 90) {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      }
    }, 800);
  };

  const toggleTaskCompleted = (id) => {
    setCompletedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Calculate dynamic predicted score based on completed tasks
  const completedScoreIncrease = recommendations
    .filter(r => completedIds.includes(r.id))
    .reduce((sum, r) => sum + r.scoreIncrease, 0);

  const currentPredictedScore = Math.min(100, totalScore + completedScoreIncrease);

  // Filter recommendations
  const filteredRecs = recommendations.filter(r => {
    if (recFilter === 'Completed') return completedIds.includes(r.id);
    if (recFilter === 'All') return !completedIds.includes(r.id);
    return r.priority === recFilter && !completedIds.includes(r.id);
  });

  // Roadmap grouping
  const roadmapToday = recommendations.filter(r => r.roadmapCategory === 'Today');
  const roadmapWeek = recommendations.filter(r => r.roadmapCategory === 'This Week');
  const roadmapMonth = recommendations.filter(r => r.roadmapCategory === 'This Month');

  const getMetricIcon = (name) => {
    switch(name) {
      case 'Website': return <FiGlobe className="text-[#FF5841]" />;
      case 'SEO': return <FiTrendingUp className="text-[#C53678]" />;
      case 'Google Business Profile': return <FiStar className="text-amber-500" />;
      case 'Social Media': return <FiShare2 className="text-blue-500" />;
      case 'Reviews': return <FiAward className="text-purple-500" />;
      case 'Performance': return <FiActivity className="text-emerald-500" />;
      case 'Security': return <FiShield className="text-teal-500" />;
      default: return <FiFileText className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HERO ANIMATED SCORE DASHBOARD SECTION */}
      <Card className="glass-card relative overflow-hidden p-6 md:p-8 border-2 border-gray-200/80 dark:border-white/10 shadow-xl dark:shadow-glow-purple/10 bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 dark:from-[#161B22]/95 dark:via-[#1c222c]/90 dark:to-[#161B22]/95">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FF5841]/10 via-[#C53678]/10 to-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          {/* Left: Business metadata & AI level summary */}
          <div className="space-y-4 text-center lg:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFF0ED] dark:bg-white/5 text-[#FF5841] dark:text-amber-400 border border-[#FFDbd3] dark:border-white/10 shadow-sm">
              <FiZap className="animate-pulse" /> AI Presence Analysis
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#111111] dark:text-white tracking-tight">
              {business?.name || 'Digital Presence Score'}
            </h1>
            
            <p className="text-base md:text-lg text-[#444444] dark:text-gray-300 max-w-xl leading-relaxed">
              {levelInfo.description}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Badge className={`px-4 py-1.5 text-sm font-bold border ${levelInfo.colorBg}`}>
                ● Status: {levelInfo.level}
              </Badge>
              
              <Button 
                onClick={handleRecalculate} 
                disabled={loading || isRecalculating}
                className="flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <FiRefreshCw className={`transition-transform duration-500 ${(loading || isRecalculating) ? 'animate-spin' : ''}`} />
                {isRecalculating ? 'Recalculating AI Score...' : 'Recalculate Score'}
              </Button>
            </div>
          </div>

          {/* Right: Circular Score Gauge with count-up animation */}
          <div className="flex flex-col items-center justify-center relative">
            <div className="relative w-52 h-52 md:w-60 md:h-60 flex items-center justify-center">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FF5841]/20 via-[#C53678]/20 to-emerald-500/20 blur-xl animate-pulse"></div>
              
              {/* SVG Gauge */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                {/* Track Circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-gray-100 dark:text-white/10 fill-transparent"
                />
                {/* Animated Value Circle */}
                <motion.circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke={levelInfo.barColor}
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="fill-transparent drop-shadow-md"
                  initial={{ strokeDasharray: 314, strokeDashoffset: 314 }}
                  animate={{ strokeDashoffset: 314 - (totalScore / 100) * 314 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>

              {/* Center Content */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <div className="text-4xl md:text-5xl font-black text-[#111111] dark:text-white tracking-tighter">
                  <CountUpNumber end={totalScore} />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-widest text-gray-400 dark:text-gray-400 mt-0.5">
                  out of 100
                </div>
                <div className={`mt-2 text-xs font-bold px-2.5 py-0.5 rounded-full ${levelInfo.colorBg}`}>
                  {levelInfo.level}
                </div>
              </div>
            </div>

            {/* Live progress impact pill */}
            {completedIds.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5 shadow-sm animate-bounce"
              >
                <FiTrendingUp /> Predicted Score Gain: +{completedScoreIncrease} pts (Now: {currentPredictedScore})
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-t border-gray-200/80 dark:border-white/10 mt-8 pt-6 gap-2 md:gap-4 overflow-x-auto pb-2">
          {[
            { id: 'recommendations', label: 'AI Recommendations', count: recommendations.length - completedIds.length },
            { id: 'breakdown', label: '7-Metric Breakdown' },
            { id: 'insights', label: 'AI Insights & Strategy' },
            { id: 'roadmap', label: 'Improvement Roadmap' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-[12px] font-bold text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-[#FF5841] text-white shadow-md'
                  : 'text-[#444444] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-white/10 text-[#444444] dark:text-gray-300'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* 2. TAB CONTENT: AI RECOMMENDATIONS */}
      {activeTab === 'recommendations' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#111111] dark:text-white">AI-Powered Growth Recommendations</h2>
              <p className="text-sm text-[#444444] dark:text-gray-400">Custom tailored actions designed to increase your score and drive local customers.</p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 bg-gray-100 dark:bg-white/5 p-1 rounded-xl border border-gray-200 dark:border-white/10">
              {['All', 'High', 'Medium', 'Low', 'Completed'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setRecFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    recFilter === filter
                      ? 'bg-white dark:bg-[#161B22] text-[#FF5841] dark:text-amber-400 shadow-sm'
                      : 'text-[#444444] dark:text-gray-400 hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  {filter} {filter === 'Completed' && `(${completedIds.length})`}
                </button>
              ))}
            </div>
          </div>

          {filteredRecs.length === 0 ? (
            <Card className="text-center py-12 glass-panel">
              <FiCheckCircle className="mx-auto text-4xl text-emerald-500 mb-3" />
              <h3 className="text-lg font-bold text-[#111111] dark:text-white">No recommendations found in this view!</h3>
              <p className="text-sm text-[#444444] dark:text-gray-400 mt-1">
                {recFilter === 'Completed' ? "You haven't marked any tasks as completed yet." : "All tasks in this priority category have been addressed!"}
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence>
                {filteredRecs.map((rec) => {
                  const isDone = completedIds.includes(rec.id);
                  return (
                    <motion.div
                      key={rec.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.01, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className={`glass-card rounded-2xl p-6 border transition-all relative flex flex-col justify-between ${
                        isDone 
                          ? 'bg-emerald-500/5 border-emerald-500/30 opacity-75' 
                          : 'hover:border-[#FF5841]/50 dark:hover:border-amber-400/50'
                      }`}
                    >
                      <div>
                        {/* Card Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <Badge variant={rec.priority === 'High' ? 'red' : rec.priority === 'Medium' ? 'orange' : 'violet'}>
                              {rec.priority} Priority
                            </Badge>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-[#444444] dark:text-gray-300">
                              Difficulty: {rec.difficulty}
                            </span>
                          </div>
                          
                          {/* Score Gain Pill */}
                          <div className="flex items-center gap-1 font-black text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-sm">
                            <FiArrowUpRight /> +{rec.scoreIncrease} pts
                          </div>
                        </div>

                        {/* Title & Description */}
                        <h3 className={`text-base font-extrabold mb-2 ${isDone ? 'line-through text-gray-400 dark:text-gray-500' : 'text-[#111111] dark:text-white'}`}>
                          {rec.title}
                        </h3>
                        <p className="text-sm text-[#444444] dark:text-gray-300 leading-relaxed mb-4">
                          {rec.description}
                        </p>

                        {/* Metadata grid */}
                        <div className="grid grid-cols-2 gap-3 py-3 border-t border-gray-100 dark:border-white/5 text-xs text-[#444444] dark:text-gray-400 mb-4">
                          <div className="flex items-center gap-2">
                            <FiClock className="text-[#FF5841]" />
                            <span>Time: <strong className="text-[#111111] dark:text-white">{rec.estimatedTime}</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FiZap className="text-amber-500" />
                            <span>Roadmap: <strong className="text-[#111111] dark:text-white">{rec.roadmapCategory}</strong></span>
                          </div>
                        </div>

                        {/* Business Impact Banner */}
                        <div className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/5 text-xs text-[#444444] dark:text-gray-300 mb-4 flex items-start gap-2">
                          <FiTrendingUp className="text-[#C53678] mt-0.5 flex-shrink-0" />
                          <span><strong>Business Impact:</strong> {rec.businessImpact}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100 dark:border-white/5">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleTaskCompleted(rec.id)}
                          className={`flex-1 py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                            isDone
                              ? 'bg-emerald-500 text-white shadow-md'
                              : 'bg-gray-100 dark:bg-white/10 hover:bg-[#FF5841] hover:text-white text-[#444444] dark:text-white'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <FiCheck className="text-sm" /> Completed (+{rec.scoreIncrease} pts gained)
                            </>
                          ) : (
                            <>
                              <FiCheckCircle className="text-sm" /> Mark as Completed
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      )}

      {/* 3. TAB CONTENT: 7-METRIC SCORE BREAKDOWN */}
      {activeTab === 'breakdown' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-[#111111] dark:text-white">7-Metric Digital Presence Breakdown</h2>
            <p className="text-sm text-[#444444] dark:text-gray-400">Comprehensive evaluation across your entire website, SEO, Google Profile, social media, and security infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {breakdown.map((item, idx) => (
              <Card key={idx} className="glass-card flex flex-col justify-between hover:border-[#FF5841]/40 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5">
                        {getMetricIcon(item.name)}
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[#111111] dark:text-white">{item.name}</h3>
                        <span className="text-xs text-gray-400">Weight: {item.weight}</span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${item.statusColor}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-6 mb-2 flex justify-between items-baseline">
                    <span className="text-xs font-bold text-[#444444] dark:text-gray-400 uppercase tracking-wider">Score Value</span>
                    <div className="text-2xl font-black text-[#111111] dark:text-white">
                      {item.score}<span className="text-xs text-gray-400 font-normal">/100</span>
                    </div>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full rounded-full ${
                        item.score >= 80 ? 'bg-emerald-500' : item.score >= 50 ? 'bg-[#FF5841]' : 'bg-[#C53678]'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 text-xs text-[#444444] dark:text-gray-400 flex items-center justify-between">
                  <span>Target: <strong>80+/100</strong></span>
                  <span className="text-[#FF5841] dark:text-amber-400 font-bold hover:underline cursor-pointer" onClick={() => setActiveTab('recommendations')}>View Fixes →</span>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      )}

      {/* 4. TAB CONTENT: AI INSIGHTS & STRATEGY */}
      {activeTab === 'insights' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Predictive Score Banner */}
          <Card className="glass-card bg-gradient-to-r from-[#FF5841]/10 via-purple-500/10 to-blue-500/10 border-2 border-[#FF5841]/30 dark:border-amber-400/30 p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5841] dark:text-amber-400">
                  <FiTrendingUp /> AI Predictive Simulator
                </div>
                <h3 className="text-xl font-bold text-[#111111] dark:text-white">
                  Predicted Score After Improvements: <span className="text-3xl font-black text-emerald-500">{insights.predictedScore}/100</span>
                </h3>
                <p className="text-sm text-[#444444] dark:text-gray-300">
                  Executing all top growth recommendations will boost your business by <strong className="text-emerald-500">+{insights.predictedScore - totalScore} points</strong>.
                </p>
              </div>

              <div className="w-full md:w-64 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Current ({totalScore})</span>
                  <span className="text-emerald-500">Potential ({insights.predictedScore})</span>
                </div>
                <div className="w-full h-3 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden relative">
                  <div className="absolute top-0 left-0 h-full bg-[#FF5841] rounded-full" style={{ width: `${totalScore}%` }}></div>
                  <motion.div 
                    initial={{ width: `${totalScore}%` }}
                    animate={{ width: `${insights.predictedScore}%` }}
                    transition={{ duration: 1.5 }}
                    className="h-full bg-emerald-500/50 rounded-full" 
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Strengths and Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-card border-l-4 border-l-emerald-500">
              <div className="flex items-center gap-2 mb-4">
                <FiCheckCircle className="text-emerald-500 text-xl" />
                <h3 className="text-lg font-bold text-[#111111] dark:text-white">Digital Strengths ({insights.strengths.length})</h3>
              </div>
              <ul className="space-y-3">
                {insights.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#444444] dark:text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="glass-card border-l-4 border-l-rose-500">
              <div className="flex items-center gap-2 mb-4">
                <FiAlertCircle className="text-rose-500 text-xl" />
                <h3 className="text-lg font-bold text-[#111111] dark:text-white">Key Areas for Improvement ({insights.weaknesses.length})</h3>
              </div>
              <ul className="space-y-3">
                {insights.weaknesses.map((wk, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#444444] dark:text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 flex-shrink-0"></span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Quick Wins vs Long Term */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base text-[#111111] dark:text-white flex items-center gap-2">
                  <FiZap className="text-amber-500" /> Quick Wins (Fastest Impact)
                </h3>
                <Badge variant="green">Easy Difficulty</Badge>
              </div>
              <div className="space-y-3">
                {insights.quickWins.map((qw) => (
                  <div key={qw.id} className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/5 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-[#111111] dark:text-white">{qw.title}</h4>
                      <span className="text-xs text-gray-400">Est: {qw.estimatedTime}</span>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-emerald-500/10 text-emerald-500">
                      +{qw.scoreIncrease} pts
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="glass-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base text-[#111111] dark:text-white flex items-center gap-2">
                  <FiTrendingUp className="text-[#C53678]" /> Long-Term Strategic Goals
                </h3>
                <Badge variant="violet">High ROI</Badge>
              </div>
              <div className="space-y-3">
                {insights.longTerm.map((lt) => (
                  <div key={lt.id} className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/5 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-[#111111] dark:text-white">{lt.title}</h4>
                      <span className="text-xs text-gray-400">Est: {lt.estimatedTime}</span>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-purple-500/10 text-purple-500">
                      +{lt.scoreIncrease} pts
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      )}

      {/* 5. TAB CONTENT: IMPROVEMENT ROADMAP */}
      {activeTab === 'roadmap' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-[#111111] dark:text-white">Actionable Improvement Roadmap</h2>
            <p className="text-sm text-[#444444] dark:text-gray-400">Step-by-step execution timeline organized by immediate priority and expected point gains.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Today */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-sm">
                <span className="flex items-center gap-2"><FiClock /> TODAY (Immediate Fixes)</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-700 dark:text-rose-300">
                  +{roadmapToday.reduce((a, b) => a + b.scoreIncrease, 0)} pts
                </span>
              </div>
              {roadmapToday.map(task => {
                const isDone = completedIds.includes(task.id);
                return (
                  <Card key={task.id} className={`glass-card p-4 border-l-4 border-l-rose-500 ${isDone ? 'opacity-60' : ''}`}>
                    <div className="flex items-start justify-between gap-2">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={isDone} 
                          onChange={() => toggleTaskCompleted(task.id)}
                          className="mt-1 w-4 h-4 rounded text-[#FF5841] focus:ring-[#FF5841]" 
                        />
                        <div>
                          <h4 className={`font-bold text-sm ${isDone ? 'line-through text-gray-400' : 'text-[#111111] dark:text-white'}`}>{task.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{task.estimatedTime} • {task.difficulty}</p>
                        </div>
                      </label>
                      <span className="text-xs font-black px-2 py-1 rounded bg-emerald-500/10 text-emerald-500">
                        +{task.scoreIncrease}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* This Week */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-sm">
                <span className="flex items-center gap-2"><FiZap /> THIS WEEK (Optimization)</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  +{roadmapWeek.reduce((a, b) => a + b.scoreIncrease, 0)} pts
                </span>
              </div>
              {roadmapWeek.map(task => {
                const isDone = completedIds.includes(task.id);
                return (
                  <Card key={task.id} className={`glass-card p-4 border-l-4 border-l-amber-500 ${isDone ? 'opacity-60' : ''}`}>
                    <div className="flex items-start justify-between gap-2">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={isDone} 
                          onChange={() => toggleTaskCompleted(task.id)}
                          className="mt-1 w-4 h-4 rounded text-[#FF5841] focus:ring-[#FF5841]" 
                        />
                        <div>
                          <h4 className={`font-bold text-sm ${isDone ? 'line-through text-gray-400' : 'text-[#111111] dark:text-white'}`}>{task.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{task.estimatedTime} • {task.difficulty}</p>
                        </div>
                      </label>
                      <span className="text-xs font-black px-2 py-1 rounded bg-emerald-500/10 text-emerald-500">
                        +{task.scoreIncrease}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* This Month */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <span className="flex items-center gap-2"><FiTrendingUp /> THIS MONTH (Scaling)</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  +{roadmapMonth.reduce((a, b) => a + b.scoreIncrease, 0)} pts
                </span>
              </div>
              {roadmapMonth.map(task => {
                const isDone = completedIds.includes(task.id);
                return (
                  <Card key={task.id} className={`glass-card p-4 border-l-4 border-l-blue-500 ${isDone ? 'opacity-60' : ''}`}>
                    <div className="flex items-start justify-between gap-2">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={isDone} 
                          onChange={() => toggleTaskCompleted(task.id)}
                          className="mt-1 w-4 h-4 rounded text-[#FF5841] focus:ring-[#FF5841]" 
                        />
                        <div>
                          <h4 className={`font-bold text-sm ${isDone ? 'line-through text-gray-400' : 'text-[#111111] dark:text-white'}`}>{task.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{task.estimatedTime} • {task.difficulty}</p>
                        </div>
                      </label>
                      <span className="text-xs font-black px-2 py-1 rounded bg-emerald-500/10 text-emerald-500">
                        +{task.scoreIncrease}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
