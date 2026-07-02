import DigitalScore from '../models/digitalScoreModel.js';
import Notification from '../models/notificationModel.js';
import sendEmail from './sendEmail.js';

/**
 * Calculates the digital score for a business and saves it to the database.
 * @param {Object} business - The business document.
 * @param {Object} user - The user who triggered the scoring (for email notification).
 * @returns {Object} The saved DigitalScore document.
 */
export const calculateAndSaveScore = async (business, user) => {
  // 1. Website (20 Marks)
  let websiteScore = 0;
  let hasWebsite = !!business.website;
  if (hasWebsite) {
    websiteScore += 4; // Website available
    if (business.website.includes('https://')) websiteScore += 4; // HTTPS enabled
    websiteScore += 12; // Simulate Mobile responsive (+4), Fast loading (+4), Professional (+4)
  }

  // 2. Social Media Presence (20 Marks)
  let socialMediaScore = 0;
  if (business.socialLinks) {
    if (business.socialLinks.facebook) socialMediaScore += 4;
    if (business.socialLinks.instagram) socialMediaScore += 4;
    if (business.socialLinks.linkedin) socialMediaScore += 4;
    if (business.socialLinks.twitter) socialMediaScore += 4;
    if (business.socialLinks.youtube || business.socialLinks.tiktok) socialMediaScore += 4;
  }

  // 3. Google Business Profile (20 Marks)
  let googleBusinessScore = 0;
  if (business.googleBusiness?.verified) {
    googleBusinessScore += 5; // Claimed & Verified
  }
  // Simulate Complete Info (+5), Photos/Videos (+5)
  if (business.address && business.phone) {
    googleBusinessScore += 10;
  }
  if (business.googleBusiness?.rating > 4.0) {
    googleBusinessScore += 5; // Google Reviews > 4.0
  }

  // 4. Online Reputation (15 Marks)
  let reviewScore = 0;
  if (business.googleBusiness?.reviews > 50) {
    reviewScore += 5; // Total reviews > 50
  } else if (business.googleBusiness?.reviews > 10) {
    reviewScore += 3; 
  }
  // Simulate Response Rate (+5) and Mentions in directories (+5)
  if (business.googleBusiness?.reviews > 0) {
    reviewScore += 10;
  }

  // 5. SEO & Content (25 Marks)
  let seoScore = 0;
  let contentScore = 0;
  if (hasWebsite) {
    seoScore += 15; // Simulate Local SEO (+5), DA (+5), Keywords (+5)
    contentScore += 10; // Simulate Active Blog (+5), Backlinks (+5)
  }

  const totalScore = websiteScore + socialMediaScore + googleBusinessScore + reviewScore + seoScore + contentScore;

  let priority = 'Medium Lead';
  if (totalScore < 50) priority = 'High Lead'; // Needs a lot of help = high priority for sales
  else if (totalScore >= 80) priority = 'Low Lead';

  const recommendations = [];
  if (websiteScore < 20) {
    if (!hasWebsite) recommendations.push({ title: 'Create Website', description: 'A professional website is critical (20 marks).', priority: 'High' });
    else if (!business.website.includes('https://')) recommendations.push({ title: 'Enable HTTPS', description: 'Secure your website with an SSL certificate.', priority: 'High' });
  }

  if (socialMediaScore < 20) {
    recommendations.push({ title: 'Expand Social Media', description: 'Be active on all 5 major platforms (Facebook, Instagram, LinkedIn, Twitter, YouTube/TikTok).', priority: 'Medium' });
  }

  if (googleBusinessScore < 20) {
    if (!business.googleBusiness?.verified) {
      recommendations.push({ title: 'Verify Google Business', description: 'Claim and verify your Google Business Profile.', priority: 'High' });
    } else {
      recommendations.push({ title: 'Improve Google Profile', description: 'Ensure information is complete and encourage 5-star reviews.', priority: 'Medium' });
    }
  }
  
  if (reviewScore < 15) {
    recommendations.push({ title: 'Boost Online Reputation', description: 'Aim for 50+ reviews and respond to all customer feedback.', priority: 'Medium' });
  }

  if (seoScore + contentScore < 25) {
    recommendations.push({ title: 'Invest in SEO & Content', description: 'Publish active blogs, build backlinks, and optimize for local SEO.', priority: 'High' });
  }

  const digitalScore = new DigitalScore({
    business: business._id,
    metrics: {
      websiteScore,
      socialMediaScore,
      googleBusinessScore,
      seoScore,
      reviewScore,
      contentScore,
    },
    totalScore,
    priority,
    recommendations,
  });

  const savedScore = await digitalScore.save();

  // Update the business with latest score
  business.latestScore = totalScore;
  business.priority = priority;
  await business.save();

  // Create Notification (only if not a bulk import where we don't want to spam notifications, but here we assume it's fine or we can pass a silent flag)
  // We will assume it's fine, but maybe mute emails for bulk?
  try {
    await Notification.create({
      user: business.user,
      title: 'Digital Score Generated',
      message: `A new digital presence score of ${totalScore} has been generated for ${business.name}.`,
      type: 'ScoreUpdate',
      relatedBusiness: business._id,
    });
  } catch (err) {
    console.error('Notification creation failed:', err);
  }

  if (user && user.email) {
    try {
      await sendEmail({
        email: user.email,
        subject: `New Digital Score for ${business.name}`,
        message: `Your business ${business.name} received a score of ${totalScore}/100. Priority: ${priority}. Log in to view detailed recommendations.`,
        html: `<p>Your business <strong>${business.name}</strong> received a score of <strong>${totalScore}/100</strong>.</p><p>Priority: ${priority}</p><p><a href="http://localhost:5173/business/${business._id}">Click here</a> to view detailed recommendations.</p>`
      });
    } catch (err) {
      console.error('Email sending failed:', err);
    }
  }

  return savedScore;
};
