import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
});

const digitalScoreSchema = new mongoose.Schema(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Business',
    },
    metrics: {
      websiteScore: { type: Number, default: 0 },
      socialMediaScore: { type: Number, default: 0 },
      googleBusinessScore: { type: Number, default: 0 },
      seoScore: { type: Number, default: 0 },
      reviewScore: { type: Number, default: 0 },
      contentScore: { type: Number, default: 0 },
    },
    totalScore: { type: Number, default: 0 },
    priority: { type: String, enum: ['High Lead', 'Medium Lead', 'Low Lead'] },
    recommendations: [recommendationSchema],
  },
  {
    timestamps: true,
  }
);

const DigitalScore = mongoose.model('DigitalScore', digitalScoreSchema);

export default DigitalScore;
