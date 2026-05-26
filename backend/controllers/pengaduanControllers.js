// Memanggil konfigurasi prisma dari folder config kamu
const prisma = require('../config/prisma'); 

const buatPengaduan = async (req, res) => {
  try {
    const { judul, kategori, deskripsi, userId } = req.body;

    // 1. VALIDASI DATA MASUK (Memastikan laporan sesuai standar)
    if (!judul || judul.trim().length < 5) {
      return res.status(400).json({ 
        message: "Judul laporan terlalu pendek! Mohon berikan judul yang informatif (minimal 5 karakter)." 
      });
    }
    if (!kategori || kategori === "-- Pilih Kategori --" || kategori === "") {
      return res.status(400).json({ 
        message: "Silakan pilih kategori keluhan yang valid." 
      });
    }
    if (!deskripsi || deskripsi.trim().length < 15) {
      return res.status(400).json({ 
        message: "Isi laporan terlalu singkat! Tuliskan kronologi atau detail masalah Anda (minimal 15 karakter)." 
      });
    }
    if (!userId) {
      return res.status(400).json({ 
        message: "Sesi pengguna tidak valid. Silakan login kembali." 
      });
    }

    // 2. VALIDASI ANTI-DUPLIKASI (Mencegah double-post / spam data yang sama)
    const pengaduanMirip = await prisma.pengaduan.findFirst({
      where: {
        userId: parseInt(userId),
        judul: judul.trim(),
        deskripsi: deskripsi.trim(),
        // Batasi pengecekan: hanya mencegat jika dikirim dalam kurun waktu 5 menit terakhir
        createdAt: {
          gte: new Date(Date.now() - 5 * 60 * 1000) 
        }
      }
    });

    if (pengaduanMirip) {
      return res.status(400).json({ 
        message: "Anda sudah mengirimkan laporan yang sama persis baru-baru ini. Mohon tunggu beberapa saat." 
      });
    }

    // 3. JIKA LOLOS VALIDASI, SIMPAN KE DATABASE
    const pengaduanBaru = await prisma.pengaduan.create({
      data: {
        judul: judul.trim(),
        kategori,
        deskripsi: deskripsi.trim(),
        userId: parseInt(userId),
        status: "BARU" // Status awal pengaduan
      }
    });

    return res.status(201).json({ 
      success: true, 
      message: "Pengaduan berhasil disimpan!", 
      data: pengaduanBaru 
    });

  } catch (error) {
    console.error("Error backend buatPengaduan:", error);
    return res.status(500).json({ 
      message: "Gagal menyimpan pengaduan. Masalah internal database." 
    });
  }
};

// Pastikan fungsi ini diekspor agar bisa dipakai di file Routes
module.exports = {
  buatPengaduan
};