const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Mongo URI (with DB name)
const uri = "mongodb+srv://benadict2771_db_user:angelina1234@collegeevents.e2p7hy0.mongodb.net/eventDB";

mongoose.connect(uri)
  .then(() => console.log("MongoDB connected!"))
  .catch(err => console.log("Connection error:", err));

const Event = require('./models/Event');

// Routes
app.post('/events', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.send("Event added!");
  } catch (err) {
    res.status(400).send(err.message);
  }
});

app.get('/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
