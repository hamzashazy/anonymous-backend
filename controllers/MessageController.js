// Lazy load the Message model to avoid issues during module loading
let Message;

const getMessageModel = () => {
  if (!Message) {
    Message = require('../models/MessageModel');
  }
  return Message;
};

// Get all messages
const getMessages = async (req, res) => {
  try {
    const MessageModel = getMessageModel();
    const messages = await MessageModel.find();
    res.status(200).json(messages);
  } catch (error) {
    console.error('Error in getMessages:', error);
    res.status(500).json({ message: 'Error fetching messages: ' + error.message });
  }
};

// Create new message
const createMessage = async (req, res) => {
  try {
    const { title, message } = req.body;

    if (!title || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const MessageModel = getMessageModel();
    const messageExists = await MessageModel.findOne({ title });
    if (messageExists) {
      return res.status(400).json({ message: 'Message already exists' });
    }

    const newMessage = await MessageModel.create({ title, message });
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error in createMessage:', error);
    res.status(500).json({ message: 'Error creating message: ' + error.message });
  }
};

module.exports = {
  getMessages,
  createMessage,
};
