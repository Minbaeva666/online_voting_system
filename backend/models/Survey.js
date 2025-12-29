const mongoose = require('mongoose');

const SurveySchema = new mongoose.Schema({
  question: String,
  votes: {
    yes: { type: Number, default: 0 },
    no: { type: Number, default: 0 }
  }
});

module.exports = mongoose.model('Survey', SurveySchema);
