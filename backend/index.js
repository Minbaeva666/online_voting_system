const express = require('express');
const mongoose = require('mongoose');
const surveyRoutes = require('./routes/survey');
const bodyParser = require('body-parser');
const app = express();
const path = require('path');

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI || 'mongodb://mongo-service:27017/surveyapp';

console.log('MONGO_URI from env:', process.env.MONGO_URI);

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB connected successfully');
})
.catch((err) => {
  console.error('MongoDB connection error:', err.message || err);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'create.html'));
});
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend'))); 
app.use('/qr-codes', express.static(path.join(__dirname, '..', 'qr-codes')));
app.use('/', surveyRoutes);

app.listen(port, '0.0.0.0', () => {
  console.log(`Server started on port ${port}`);
});