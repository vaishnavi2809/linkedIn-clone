const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Send connection request
router.post('/send/:userId', auth, async (req, res) => {
  try {
    const targetUserId = req.params.userId;

    if (targetUserId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot connect with yourself' });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already connected
    const currentUser = await User.findById(req.user._id);
    if (currentUser.connections.includes(targetUserId)) {
      return res.status(400).json({ message: 'Already connected' });
    }

    // Check if request already sent
    if (currentUser.pendingConnections.includes(targetUserId)) {
      return res.status(400).json({ message: 'Connection request already sent' });
    }

    // Add to pending connections
    await User.findByIdAndUpdate(req.user._id, {
      $push: { pendingConnections: targetUserId }
    });

    res.json({ message: 'Connection request sent' });
  } catch (error) {
    console.error('Send connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Accept connection request
router.post('/accept/:userId', auth, async (req, res) => {
  try {
    const senderUserId = req.params.userId;

    const currentUser = await User.findById(req.user._id);
    const senderUser = await User.findById(senderUserId);

    if (!senderUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if request exists
    if (!currentUser.pendingConnections.includes(senderUserId)) {
      return res.status(400).json({ message: 'No pending connection request' });
    }

    // Remove from pending and add to connections for both users
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { pendingConnections: senderUserId },
      $push: { connections: senderUserId }
    });

    await User.findByIdAndUpdate(senderUserId, {
      $push: { connections: req.user._id }
    });

    res.json({ message: 'Connection accepted' });
  } catch (error) {
    console.error('Accept connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reject connection request
router.post('/reject/:userId', auth, async (req, res) => {
  try {
    const senderUserId = req.params.userId;

    const currentUser = await User.findById(req.user._id);
    
    if (!currentUser.pendingConnections.includes(senderUserId)) {
      return res.status(400).json({ message: 'No pending connection request' });
    }

    // Remove from pending connections
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { pendingConnections: senderUserId }
    });

    res.json({ message: 'Connection request rejected' });
  } catch (error) {
    console.error('Reject connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove connection
router.delete('/:userId', auth, async (req, res) => {
  try {
    const targetUserId = req.params.userId;

    const currentUser = await User.findById(req.user._id);
    
    if (!currentUser.connections.includes(targetUserId)) {
      return res.status(400).json({ message: 'Not connected' });
    }

    // Remove connection from both users
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { connections: targetUserId }
    });

    await User.findByIdAndUpdate(targetUserId, {
      $pull: { connections: req.user._id }
    });

    res.json({ message: 'Connection removed' });
  } catch (error) {
    console.error('Remove connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pending connection requests
router.get('/pending', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('pendingConnections', 'firstName lastName headline profilePicture');

    res.json(user.pendingConnections);
  } catch (error) {
    console.error('Get pending connections error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get connection suggestions
router.get('/suggestions', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const currentUser = await User.findById(req.user._id);
    const connectedIds = [...currentUser.connections, ...currentUser.pendingConnections, req.user._id];

    const suggestions = await User.find({
      _id: { $nin: connectedIds }
    })
    .select('firstName lastName headline profilePicture location industry')
    .limit(parseInt(limit))
    .skip(skip)
    .sort({ createdAt: -1 });

    const total = await User.countDocuments({
      _id: { $nin: connectedIds }
    });

    res.json({
      suggestions,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get suggestions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 