const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/quizzes/:quizId
// @access  Private
router.get('/:quizId', protect, async (req, res) => {
    try {
        const quiz = await Quiz.findOne({ quizId: req.params.quizId });
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.json(quiz);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
