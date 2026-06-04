const User = require('../models/user-model');
const Booking = require('../models/booking-model');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { userRegisterValidationSchema, userLoginValidationSchema } = require('../validators/user-validator');

const usersCltr = {};

// ---------------- REGISTER ----------------
usersCltr.register = async (req, res) => {
  if (!req.body) return res.status(400).json({ error: "Request body is missing" });

  const { error, value } = userRegisterValidationSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: error.details.map(err => err.message) });

  try {
    const existingUser = await User.findOne({ email: value.email });
    if (existingUser) return res.status(400).json({ error: 'Email already taken' });

    const hashedPassword = await bcryptjs.hash(value.password, await bcryptjs.genSalt());
    const user = new User({ ...value, password: hashedPassword });

    const userCount = await User.countDocuments();
    if (userCount === 0) user.role = 'admin';

    await user.save();

    res.status(201).json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ error: 'Something went wrong!' });
  }
};

// ---------------- LOGIN ----------------
usersCltr.login = async (req, res) => {
  const { error, value } = userLoginValidationSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: error.details.map(err => err.message) });

  const user = await User.findOne({ email: value.email });
  if (!user) return res.status(400).json({ error: 'Invalid email or password' });

  const passwordMatch = await bcryptjs.compare(value.password, user.password);
  if (!passwordMatch) return res.status(400).json({ error: 'Invalid email or password' });

  const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.json({
    token,
    user: { id: user._id, username: user.username, email: user.email, role: user.role }
  });
};

// ---------------- ACCOUNT ----------------
usersCltr.account = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const bookings = await Booking.find({ user: req.userId })
      .populate('event', 'eventName startDate endDate price')
      .populate('venue', 'venueName location capacity pricePerHour')
      .sort({ bookedAt: -1 });

    res.json({ user, bookings });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// ---------------- LIST ----------------
usersCltr.list = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// ---------------- REMOVE ----------------
usersCltr.remove = async (req, res) => {
  try {
    const id = req.params.id;
    if (id === req.userId) return res.status(400).json({ error: 'Admin cannot delete their own account' });

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = usersCltr;