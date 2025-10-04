const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    questionText: String,
    options: [String],
    correctAnswerIndex: Number,
});

const QuizSchema = new mongoose.Schema({
    quizId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    questions: [QuestionSchema],
});

module.exports = mongoose.model('Quiz', QuizSchema);
