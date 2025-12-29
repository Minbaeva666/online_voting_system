const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Survey = require('../models/Survey');
const path = require('path');
const fs = require('fs');

router.post('/survey', async (req, res) => {
  try {
    const { question } = req.body;
    const survey = await Survey.create({ question });

    const voteUrl = `http://localhost:3000/vote.html?id=${survey._id}`;

    const qrDir = path.join(__dirname, '..', 'qr-codes');
    if (!fs.existsSync(qrDir)) {
      fs.mkdirSync(qrDir, { recursive: true });
    }

    const qrPath = path.join(qrDir, `${survey._id}.png`);
    await QRCode.toFile(qrPath, voteUrl);

    const publicQrPath = `/qr-codes/${survey._id}.png`;

    res.json({
      id: survey._id,
      qrPath: publicQrPath,
      resultUrl: `/results.html?id=${survey._id}`
    });
  } catch (err) {
    console.error('Error while creating question:', err);
    res.status(500).json({ error: 'Error while creating question' });
  }
});

router.get('/survey/:id', async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) {
      return res.status(404).json({ error: 'Survey is not found' });
    }
    res.json(survey);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/vote/:id', async (req, res) => {
  try {
    const { vote } = req.body; // yes / no
    const survey = await Survey.findById(req.params.id);
    if (!survey || !['yes', 'no'].includes(vote)) {
      return res.status(400).json({ error: 'Invalid answer' });
    }
    survey.votes[vote]++;
    await survey.save();
    res.json({ success: true });
  } catch (err) {
    console.error('Error during survey:', err);
    res.status(500).json({ error: 'Error during survey' });
  }
});

router.get('/results/:id', async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) {
      return res.status(404).json({ error: 'Survey is not found' });
    }
    res.json(survey);
  } catch (err) {
    console.error('Error while getting results:', err);
    res.status(500).json({ error: 'Error while getting results' });
  }
});

module.exports = router;
