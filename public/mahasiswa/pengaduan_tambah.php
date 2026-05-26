<?php
// public/mahasiswa/pengaduan_tambah.php
$pageTitle = "Buat Pengaduan";
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';

if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'mahasiswa') {
    header('Location: ' . BASE_URL . '/public/login.php');
    exit;
}

$err = $_GET['err'] ?? '';
?>

<div class="page-container" style="max-width:780px;">
    <h2>Buat Pengaduan Baru</h2>
    <p>Sampaikan pengaduan dengan bahasa yang sopan dan jelas.</p>

    <?php if ($err): ?>
        <div class="alert alert-error">
            <?= htmlspecialchars($err) ?>
        </div>
    <?php endif; ?>

    <!-- PENTING: enctype multipart untuk upload file -->
    <form action="pengaduan_simpan.php" method="POST" enctype="multipart/form-data">
        <div class="form-group">
            <label for="judul">Judul pengaduan</label>
            <input type="text" id="judul" name="judul" required>
        </div>

        <div class="form-group">
            <label for="kategori">Kategori</label>
            <select id="kategori" name="kategori" required>
                <option value="">-- Pilih kategori --</option>
                <option value="akademik">Akademik</option>
                <option value="fasilitas">Fasilitas</option>
                <option value="keuangan">Keuangan</option>
                <option value="lainnya">Lainnya</option>
            </select>
        </div>

        <div class="form-group">
            <label for="isi">Isi pengaduan</label>
            <textarea id="isi" name="isi" rows="6" required></textarea>
        </div>

        <div class="form-group">
            <label for="foto">Foto pendukung (wajib, max 2MB, JPG/PNG)</label>
            <input type="file" id="foto" name="foto" accept="image/*" required>
        </div>

        <button type="submit" class="btn">Kirim Pengaduan</button>
        <a href="dashboard.php" class="btn" style="margin-left:8px;background:#020617;border:1px solid #374151;color:#e5e7eb;">
            Batal
        </a>
    </form>
</div>

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
