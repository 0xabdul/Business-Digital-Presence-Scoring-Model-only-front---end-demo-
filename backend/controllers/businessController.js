import Business from '../models/businessModel.js';
import { calculateAndSaveScore } from '../utils/scoringEngine.js';

// @desc    Get all businesses for logged in user (or all if admin)
// @route   GET /api/businesses
// @access  Private
const getBusinesses = async (req, res, next) => {
  try {
    const businesses = req.user.role === 'admin' 
      ? await Business.find({}) 
      : await Business.find({ user: req.user._id });
    res.json(businesses);
  } catch (error) {
    next(error);
  }
};

// @desc    Get business by ID
// @route   GET /api/businesses/:id
// @access  Private
const getBusinessById = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (business) {
      // Check if user is owner or admin
      if (business.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        res.status(403);
        throw new Error('Not authorized to access this business');
      }
      res.json(business);
    } else {
      res.status(404);
      throw new Error('Business not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a business
// @route   POST /api/businesses
// @access  Private
const createBusiness = async (req, res, next) => {
  try {
    const { name, industry, website, address, city, state, zip, phone, email, socialLinks, googleBusiness } = req.body;

    const business = new Business({
      user: req.user._id,
      name,
      industry,
      website,
      address,
      city,
      state,
      zip,
      phone,
      email,
      socialLinks,
      googleBusiness,
    });

    const createdBusiness = await business.save();
    res.status(201).json(createdBusiness);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a business
// @route   PUT /api/businesses/:id
// @access  Private
const updateBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (business) {
      if (business.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        res.status(403);
        throw new Error('Not authorized to update this business');
      }

      business.name = req.body.name || business.name;
      business.industry = req.body.industry || business.industry;
      business.website = req.body.website || business.website;
      business.address = req.body.address || business.address;
      business.city = req.body.city || business.city;
      business.state = req.body.state || business.state;
      business.zip = req.body.zip || business.zip;
      business.phone = req.body.phone || business.phone;
      business.email = req.body.email || business.email;
      business.socialLinks = req.body.socialLinks || business.socialLinks;
      business.googleBusiness = req.body.googleBusiness || business.googleBusiness;

      const updatedBusiness = await business.save();
      res.json(updatedBusiness);
    } else {
      res.status(404);
      throw new Error('Business not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a business
// @route   DELETE /api/businesses/:id
// @access  Private
const deleteBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (business) {
      if (business.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        res.status(403);
        throw new Error('Not authorized to delete this business');
      }

      await Business.deleteOne({ _id: business._id });
      res.json({ message: 'Business removed' });
    } else {
      res.status(404);
      throw new Error('Business not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Bulk create businesses from CSV
// @route   POST /api/businesses/bulk
// @access  Private
const bulkCreateBusinesses = async (req, res, next) => {
  try {
    const businesses = req.body.businesses; // Expect array of businesses
    if (!businesses || !Array.isArray(businesses)) {
      res.status(400);
      throw new Error('Please provide an array of businesses');
    }

    const createdBusinesses = [];
    for (const b of businesses) {
      const business = new Business({
        user: req.user._id,
        name: b.name,
        industry: b.industry || '',
        website: b.website || '',
        address: b.address || '',
        city: b.city || '',
        state: b.state || '',
        zip: b.zip || '',
        phone: b.phone || '',
        email: b.email || '',
        socialLinks: b.socialLinks || {},
        googleBusiness: b.googleBusiness || {},
      });

      const savedBusiness = await business.save();
      // Calculate score instantly
      await calculateAndSaveScore(savedBusiness, req.user);
      
      createdBusinesses.push(savedBusiness);
    }

    res.status(201).json({ message: `${createdBusinesses.length} businesses imported successfully`, count: createdBusinesses.length });
  } catch (error) {
    next(error);
  }
};

export { getBusinesses, getBusinessById, createBusiness, updateBusiness, deleteBusiness, bulkCreateBusinesses };
