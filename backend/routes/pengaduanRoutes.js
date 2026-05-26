const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const multer = require('multer');
const path = require('path');

// --- Konfigurasi Multer ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, 'uploads/'); },
  filename: function (req, file, cb) { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage: storage });

// ==========================================
// 1. RUTE POST: BUAT PENGADUAN BARU (SUDAH DIPERBAIKI)
// ==========================================
router.post('/', upload.single('foto'), async (req, res) => {
  try {
    const { judul, kategori, deskripsi, userId } = req.body;
    const fotoPath = req.file ? req.file.filename : null;

    // Validasi input dasar
    if (!judul || judul.trim().length < 5) {
      return res.status(400).json({ success: false, message: "Judul minimal 5 karakter." });
    }
    if (!deskripsi || deskripsi.trim().length < 15) {
      return res.status(400).json({ success: false, message: "Isi laporan minimal 15 karakter." });
    }

    const idUserAngka = parseInt(userId);
    if (isNaN(idUserAngka)) {
      return res.status(400).json({ success: false, message: "Sesi login kedaluwarsa. Silakan login ulang." });
    }

    // 🔥 VERSI BARU: Anti-Spam Ringan (Tanpa filter waktu gte yang bikin database hang)
    const pengaduanMirip = await prisma.pengaduan.findFirst({
      where: {
        userId: idUserAngka,
        judul: judul.trim(),
        deskripsi: deskripsi.trim()
      }
    });

    if (pengaduanMirip) {
      return res.status(400).json({ 
        success: false,
        message: "Anda sudah pernah mengirimkan laporan dengan judul dan isi yang sama persis." 
      });
    }

    // Simpan data pengaduan ke database
    const pengaduanBaru = await prisma.pengaduan.create({
      data: {
        judul: judul.trim(),
        kategori: kategori,
        deskripsi: deskripsi.trim(),
        userId: idUserAngka,
        foto: fotoPath,
        status: "BARU"
      }
    });

    return res.status(201).json({
      success: true,
      message: "Pengaduan berhasil disimpan!",
      data: pengaduanBaru
    });

  } catch (error) {
    console.error("Error Simpan Pengaduan:", error);
    return res.status(500).json({ 
      success: false,
      message: "Gagal menyimpan ke database. Pastikan kapasitas tabel judul sudah diperbesar." 
    });
  }
});

// ==========================================
// 2. RUTE GET ALL: UNTUK DASHBOARD ADMIN
// ==========================================
router.get('/', async (req, res) => {
  try {
    const semuaPengaduan = await prisma.pengaduan.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json(semuaPengaduan);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Gagal mengambil data." });
  }
});

// ==========================================
// 3. RUTE GET USER SPECIFIC: DASHBOARD MAHASISWA
// ==========================================
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const idUserAngka = parseInt(userId);
    const dataMahasiswa = await prisma.pengaduan.findMany({
      where: { userId: idUserAngka },
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json(dataMahasiswa);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Gagal mengambil data." });
  }
});

// ==========================================
// 4. RUTE GET DETAIL BY ID: HALAMAN DETAIL ADMIN
// ==========================================
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const idAngka = parseInt(id);

    if (isNaN(idAngka)) {
      return res.status(400).json({ message: "ID tidak valid." });
    }

    const pengaduan = await prisma.pengaduan.findUnique({
      where: { id: idAngka },
      include: {
        user: true 
      }
    });

    if (!pengaduan) {
      return res.status(404).json({ message: "Data tidak ditemukan." });
    }

    return res.status(200).json(pengaduan);
  } catch (error) {
    console.error("Gagal get detail backend:", error);
    return res.status(500).json({ message: "Server error saat mengambil detail." });
  }
});

// ==========================================
// 5. RUTE PATCH STATUS: UNTUK ADMIN UBAH STATUS (PERBAIKAN KANONIKAL HURUF BESAR)
// ==========================================
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const idAngka = parseInt(id);

    if (isNaN(idAngka)) {
      return res.status(400).json({ message: "ID tidak valid." });
    }

    // 🔥 SOLUSI: Paksa string status menjadi HURUF BESAR (BARU / DIPROSES / SELESAI)
    // agar cocok dengan format data yang ada di phpMyAdmin
    const statusKapital = String(status).toUpperCase();

    const pengaduanDiperbarui = await prisma.pengaduan.update({
      where: { id: idAngka },
      data: { 
        status: statusKapital 
      }
    });

    return res.status(200).json({
      success: true,
      message: "Status pengaduan berhasil diperbarui!",
      data: pengaduanDiperbarui
    });
  } catch (error) {
    console.error("Error Detail Patch Status:", error);
    return res.status(500).json({ message: "Gagal memperbarui status di database." });
  }
});

// ⚠️ WAJIB DI BARIS PALING BAWAH
module.exports = router;