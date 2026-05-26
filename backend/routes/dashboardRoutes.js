const router = require('express').Router();
const prisma = require('../prisma');

// GET /api/dashboard/admin
router.get('/admin', async (req, res) => {
  try {
    // Statistik
    const total = await prisma.pengaduan.count();
    const jml_baru = await prisma.pengaduan.count({
      where: { status: 'baru' }
    });
    const jml_proses = await prisma.pengaduan.count({
      where: { status: 'diproses' }
    });
    const jml_selesai = await prisma.pengaduan.count({
      where: { status: 'selesai' }
    });

    // Pengaduan terbaru
    const list = await prisma.pengaduan.findMany({
      include: {
        user: {
          select: {
            nama: true,
            nim: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    });

    res.json({
      stat: {
        total,
        jml_baru,
        jml_proses,
        jml_selesai
      },
      list
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;

// GET /api/dashboard/mahasiswa/:userId
router.get('/mahasiswa/:userId', async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);

    const total = await prisma.pengaduan.count({
      where: { userId }
    });

    const jml_baru = await prisma.pengaduan.count({
      where: {
        userId,
        status: 'baru'
      }
    });

    const jml_proses = await prisma.pengaduan.count({
      where: {
        userId,
        status: 'diproses'
      }
    });

    const jml_selesai = await prisma.pengaduan.count({
      where: {
        userId,
        status: 'selesai'
      }
    });

    const latest = await prisma.pengaduan.findMany({
      where: { userId },
      orderBy: {
        createdAt: 'desc'
      },
      take: 5
    });

    res.json({
      stat: {
        total,
        jml_baru,
        jml_proses,
        jml_selesai
      },
      latest
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
});