import Guard from '../models/Guard.js';

// @desc    Get all active guard parameters
// @route   GET /api/guards
export const getGuards = async (req, res) => {
  try {
    const guards = await Guard.find();
    res.status(200).json(guards);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve guard system data.' });
  }
};

// @desc    Register a new system guard status
// @route   POST /api/guards
export const createGuard = async (req, res) => {
  try {
    const { name, wingSector, status } = req.body;
    const newGuard = await Guard.create({ name, wingSector, status });
    res.status(201).json(newGuard);
  } catch (error) {
    res.status(400).json({ message: 'Invalid guard data provided.' });
  }
};
