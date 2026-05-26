const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Akses folder uploads agar foto lampiran bisa diakses via URL oleh Admin & Mahasiswa
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.send('Backend Pengaduan Mahasiswa Politeknik Negeri Manado berjalan');
});

app.get('/api/health', (req, res) => {
  res.json({ message: 'API berjalan dengan baik' });
});

// Registrasi Route Global
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/pengaduan', require('./routes/pengaduanRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});