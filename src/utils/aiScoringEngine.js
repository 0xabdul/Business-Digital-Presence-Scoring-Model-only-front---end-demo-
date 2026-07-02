/**
 * AI Scoring & Recommendation Engine
 * Transforms raw backend score data and business profile into SaaS-grade insights,
 * enriched 7-metric breakdowns, prioritized roadmap items, and predictive scoring.
 */

export const getScoreLevelInfo = (score) => {
  if (score >= 90) {
    return {
      level: 'Excellent',
      colorText: 'text-emerald-500 dark:text-emerald-400',
      colorBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 dark:text-emerald-400',
      gradient: 'from-emerald-500 to-teal-400',
      barColor: '#10b981',
      description: 'Your digital presence is elite. Focus on advanced growth ideas and market dominance.',
      actionLabel: 'Advanced Growth Ideas'
    };
  } else if (score >= 75) {
    return {
      level: 'Good',
      colorText: 'text-emerald-500 dark:text-emerald-400',
      colorBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 dark:text-emerald-400',
      gradient: 'from-emerald-400 to-green-500',
      barColor: '#10b981',
      description: 'Strong foundation across major channels. Check optimization suggestions to reach elite status.',
      actionLabel: 'Optimization Suggestions'
    };
  } else if (score >= 50) {
    return {
      level: 'Average',
      colorText: 'text-amber-500 dark:text-amber-400',
      colorBg: 'bg-amber-500/10 border-amber-500/20 text-amber-500 dark:text-amber-400',
      gradient: 'from-amber-400 to-orange-500',
      barColor: '#f59e0b',
      description: 'Your business is visible but missing key opportunities. Execute important improvements to grow.',
      actionLabel: 'Important Improvements'
    };
  } else if (score >= 25) {
    return {
      level: 'Poor',
      colorText: 'text-orange-500 dark:text-orange-400',
      colorBg: 'bg-orange-500/10 border-orange-500/20 text-orange-500 dark:text-orange-400',
      gradient: 'from-orange-500 to-red-500',
      barColor: '#f97316',
      description: 'Customers may struggle to find or trust your business online. Review high-priority fixes.',
      actionLabel: 'High-Priority Fixes'
    };
  } else {
    return {
      level: 'Critical',
      colorText: 'text-rose-600 dark:text-rose-400',
      colorBg: 'bg-rose-500/10 border-rose-500/20 text-rose-500 dark:text-rose-400',
      gradient: 'from-rose-600 to-red-500',
      barColor: '#e11d48',
      description: 'Immediate action required. Follow the urgent recovery plan to establish basic digital trust.',
      actionLabel: 'Urgent Recovery Plan'
    };
  }
};

export const getEnrichedBreakdown = (scoreData, business = {}) => {
  const m = scoreData?.metrics || {};
  
  // Normalize 6 backend metrics to out of 100
  const website = Math.min(100, Math.round(((m.websiteScore || 0) / 20) * 100));
  const social = Math.min(100, Math.round(((m.socialMediaScore || 0) / 20) * 100));
  const google = Math.min(100, Math.round(((m.googleBusinessScore || 0) / 20) * 100));
  const seo = Math.min(100, Math.round(((m.seoScore || 0) / 15) * 100));
  const reviews = Math.min(100, Math.round(((m.reviewScore || 0) / 15) * 100));
  const content = Math.min(100, Math.round(((m.contentScore || 0) / 10) * 100));

  // Derive Performance & Security
  let performance = 70;
  if (website >= 80) performance = 92;
  else if (website >= 50) performance = 75;
  else if (website > 0) performance = 55;
  else performance = 30;

  let security = 60;
  if (business?.website?.includes('https://')) security = 98;
  else if (business?.website) security = 45;
  else security = 50;

  const createItem = (name, val, weight) => {
    let status = 'Needs Work';
    let statusColor = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    if (val >= 80) {
      status = 'Optimized';
      statusColor = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    } else if (val < 50) {
      status = 'Critical';
      statusColor = 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    }
    return { name, score: val, status, statusColor, weight };
  };

  return [
    createItem('Website', website, '15%'),
    createItem('SEO', seo, '15%'),
    createItem('Google Business Profile', google, '15%'),
    createItem('Social Media', social, '15%'),
    createItem('Reviews', reviews, '15%'),
    createItem('Content', content, '15%'),
    createItem('Performance', performance, '5%'),
    createItem('Security', security, '5%')
  ];
};

export const getEnrichedRecommendations = (scoreData, business = {}) => {
  const baseRecs = scoreData?.recommendations || [];
  const enriched = [];

  // Convert existing backend recommendations
  baseRecs.forEach((rec, idx) => {
    const isHigh = rec.priority === 'High';
    const isMedium = rec.priority === 'Medium';
    
    enriched.push({
      id: `base-${idx}`,
      title: rec.title,
      description: rec.description,
      priority: rec.priority || 'Medium',
      scoreIncrease: isHigh ? 10 : isMedium ? 6 : 3,
      difficulty: isHigh ? 'Medium' : isMedium ? 'Easy' : 'Hard',
      estimatedTime: isHigh ? '1-2 days' : isMedium ? '45 mins' : '1 week',
      businessImpact: isHigh 
        ? 'Directly increases customer conversion and local search ranking by up to 40%.'
        : 'Enhances brand credibility and social discovery among potential leads.',
      roadmapCategory: isHigh ? 'Today' : isMedium ? 'This Week' : 'This Month',
      completed: false
    });
  });

  // Ensure we always have comprehensive AI recommendations across tiers
  if (!enriched.some(r => r.title.toLowerCase().includes('ssl') || r.title.toLowerCase().includes('https'))) {
    if (business?.website && !business.website.includes('https://')) {
      enriched.push({
        id: 'ai-ssl',
        title: 'Enable SSL Security (HTTPS)',
        description: 'Your domain lacks an active SSL certificate. Search engines penalize non-secure HTTP websites.',
        priority: 'High',
        scoreIncrease: 8,
        difficulty: 'Easy',
        estimatedTime: '20 mins',
        businessImpact: 'Protects visitor data, removes browser security warnings, and instantly lifts SEO score.',
        roadmapCategory: 'Today',
        completed: false
      });
    }
  }

  if (!enriched.some(r => r.title.toLowerCase().includes('schema') || r.title.toLowerCase().includes('seo'))) {
    enriched.push({
      id: 'ai-schema',
      title: 'Implement Local Business Schema Markup',
      description: 'Add structured JSON-LD data to help AI bots and Google maps understand your exact opening hours and services.',
      priority: 'Medium',
      scoreIncrease: 5,
      difficulty: 'Medium',
      estimatedTime: '1 hour',
      businessImpact: 'Increases likelihood of appearing in rich snippets and the Google Local 3-Pack.',
      roadmapCategory: 'This Week',
      completed: false
    });
  }

  if (!enriched.some(r => r.title.toLowerCase().includes('review') || r.title.toLowerCase().includes('reputation'))) {
    enriched.push({
      id: 'ai-reviews',
      title: 'Launch Automated Review Collection Campaign',
      description: 'Set up automated SMS/Email follow-ups asking recent customers to leave a review on Google.',
      priority: 'High',
      scoreIncrease: 12,
      difficulty: 'Easy',
      estimatedTime: '30 mins',
      businessImpact: 'High review velocity is the #1 driver of organic local inquiries and trust.',
      roadmapCategory: 'Today',
      completed: false
    });
  }

  if (!enriched.some(r => r.title.toLowerCase().includes('speed') || r.title.toLowerCase().includes('performance'))) {
    enriched.push({
      id: 'ai-perf',
      title: 'Optimize Asset Caching & Core Web Vitals',
      description: 'Compress hero images to WebP and enable Cloudflare Edge Caching for instant sub-second loading.',
      priority: 'Low',
      scoreIncrease: 4,
      difficulty: 'Hard',
      estimatedTime: '3-4 hours',
      businessImpact: 'Reduces mobile bounce rates and improves Google PageSpeed quality scores.',
      roadmapCategory: 'This Month',
      completed: false
    });
  }

  return enriched;
};

export const generateAIInsights = (scoreData, breakdown, recommendations, business = {}) => {
  const strengths = [];
  const weaknesses = [];

  breakdown.forEach((item) => {
    if (item.score >= 80) {
      strengths.push(`${item.name} is performing excellently (${item.score}/100)`);
    } else if (item.score < 60) {
      weaknesses.push(`${item.name} requires optimization (${item.score}/100)`);
    }
  });

  if (business?.website?.includes('https://')) {
    strengths.push('Website connection is secured with SSL encryption');
  }
  if (business?.phone && business?.email) {
    strengths.push('Direct customer contact information is verified');
  }

  if (strengths.length === 0) {
    strengths.push('Business profile is initialized and ready for digital scaling');
  }
  if (weaknesses.length === 0) {
    weaknesses.push('No major weaknesses detected. Maintain consistent content publishing');
  }

  // Sort top improvements by scoreIncrease descending
  const topImprovements = [...recommendations]
    .sort((a, b) => b.scoreIncrease - a.scoreIncrease)
    .slice(0, 5);

  const quickWins = recommendations.filter(r => r.difficulty === 'Easy');
  const longTerm = recommendations.filter(r => r.difficulty === 'Hard' || r.roadmapCategory === 'This Month');

  const maxPotentialIncrease = recommendations.reduce((acc, r) => acc + r.scoreIncrease, 0);
  const predictedScore = Math.min(100, (scoreData?.totalScore || 0) + maxPotentialIncrease);

  return {
    strengths,
    weaknesses,
    topImprovements,
    quickWins,
    longTerm,
    predictedScore
  };
};
