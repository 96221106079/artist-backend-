const express = require('express');
const router = express.Router();

const {
  createEvent,
  getAllEvent,
  getEventById,
  updateEvent,
  deleteEvent
} = require('../controllers/event-controllers');

// create
router.post('/', createEvent);
// read all
router.get('/', getAllEvent);
// read one
router.get('/:id', getEventById);
// update
router.put('/:id', updateEvent);
// delete
router.delete('/:id', deleteEvent);

module.exports = router;
