const Event = require('../models/event');

// Create a new event
exports.createEvent = async (req, res) => {
  try {
    const { eventName, price, startDate, endDate } = req.body;
    const event = new Event({ eventName, price, startDate, endDate });
    const saved = await event.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating event:', err);
    res.status(500).json({ error: 'Server error creating event' });
  }
};

// Get all events
exports.getAllEvent = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ error: 'Server error fetching events' });
  }
};

// Get event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
  } catch (err) {
    console.error('Error fetching event:', err);
    res.status(500).json({ error: 'Server error fetching event' });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
        {returnDocument:"after", runValidators:true}
    );
    if (!updated) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(updated);
  } catch (err) {
    console.error('Error updating event:', err);
    res.status(500).json({ error: 'Server error updating event' });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const removed = await Event.findByIdAndDelete(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error('Error deleting event:', err);
    res.status(500).json({ error: 'Server error deleting event' });
  }
};
