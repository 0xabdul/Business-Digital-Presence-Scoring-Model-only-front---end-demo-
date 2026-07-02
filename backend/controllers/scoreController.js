import DigitalScore from '../models/digitalScoreModel.js';
import Business from '../models/businessModel.js';
import { calculateAndSaveScore } from '../utils/scoringEngine.js';

// @desc    Generate a new digital score for a business
// @route   POST /api/scores/generate/:businessId
// @access  Private
const generateScore = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.businessId);

    if (!business) {
      res.status(404);
      throw new Error('Business not found');
    }

    if (business.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized');
    }

    const savedScore = await calculateAndSaveScore(business, req.user);

    res.status(201).json(savedScore);
  } catch (error) {
    next(error);
  }
};

// @desc    Get score history for a business
// @route   GET /api/scores/history/:businessId
// @access  Private
const getScoreHistory = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.businessId);

    if (!business) {
      res.status(404);
      throw new Error('Business not found');
    }

    if (business.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized');
    }

    const scores = await DigitalScore.find({ business: business._id }).sort({ createdAt: -1 });
    res.json(scores);
  } catch (error) {
    next(error);
  }
};

export { generateScore, getScoreHistory };
