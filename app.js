const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/timetravel';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connecté à MongoDB');
  })
  .catch((err) => {
    console.error('❌ Erreur de connexion à MongoDB :', err);
    process.exit(1);
  });

mongoose.connection.on('error', (err) => {
  console.error('❌ Erreur MongoDB :', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB déconnecté');
});

app.get('/', (req, res) => {
  res.json({ message: 'TimeTravel Museum API opérationnelle' });
});

app.use('/api/v1/timelines', require('./routes/timelines'));
app.use('/api/v1/characters', require('./routes/characters'));
app.use('/api/v1/artefacts', require('./routes/artefacts'));
app.use('/api/v1/voyages', require('./routes/voyages'));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Une erreur interne est survenue',
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});

module.exports = app;
