require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/data', require('./src/routes/dataRoutes'));

app.get('/', (req, res) => {
  res.json({
    RC: 200, RCM: 'OK',
    message: 'REST API Adhivasindo berjalan!',
    endpoints: {
      login:       'POST   /api/auth/login',
      users:       'GET    /api/users',
      userById:    'GET    /api/users/:id',
      createUser:  'POST   /api/users',
      updateUser:  'PUT    /api/users/:id',
      deleteUser:  'DELETE /api/users/:id',
      cariNama:    'GET    /api/data/nama/:nama',
      cariNim:     'GET    /api/data/nim/:nim',
      cariYmd:     'GET    /api/data/ymd/:ymd',
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});

module.exports = app;