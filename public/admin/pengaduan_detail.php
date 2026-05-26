<?php
// public/admin/pengaduan_detail.php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/../../config/db.php';

// Cek hak akses admin
if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
    header('Location: ' . BASE_URL . '/public/login.php');
    exit;
}

$id = (int)($_GET['id'] ?? 0);
if ($id <= 0) {
    header('Location: dashboard.php');
    exit;
}

$stmt = $pdo->prepare("
    SELECT p.*, u.nama, u.nim, u.email
    FROM pengaduan p
    JOIN users u ON p.user_id = u.id
    WHERE p.id = ?
");
$stmt->execute([$id]);
$p = $stmt->fetch();

if (!$p) {
    header('Location: dashboard.php');
    exit;
}

$pageTitle = "Detail Pengaduan";
$ok  = $_GET['ok'] ?? '';
$err = $_GET['err'] ?? '';

require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';
?>

<div class="page-container" style="max-width:820px;">
    <a href="pengaduan_list.php" style="font-size:0.85rem;">&larr; Kembali ke daftar pengaduan</a>

    <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <h2 style="margin:0;"><?= htmlspecialchars($p['judul']) ?></h2>

        <a href="pengaduan_cetak.php?id=<?= $p['id'] ?>" class="btn" target="_blank" style="width:auto;">
            Cetak / PDF
        </a>
    </div>

    <?php if ($ok): ?>
        <div class="alert alert-success">
            <?= htmlspecialchars($ok) ?>
        </div>
    <?php endif; ?>

    <?php if ($err): ?>
        <div class="alert alert-error">
            <?= htmlspecialchars($err) ?>
        </div>
    <?php endif; ?>

    <div style="margin-top:10px;margin-bottom:16px;">
        <p>
            <strong>Mahasiswa:</strong>
            <?= htmlspecialchars($p['nama']) ?> (<?= htmlspecialchars($p['nim']) ?>)
            <br>
            <strong>Email:</strong>
            <?= htmlspecialchars($p['email']) ?>
        </p>
        <p>
            <strong>Kategori:</strong> <?= htmlspecialchars($p['kategori']) ?><br>
            <strong>Status saat ini:</strong>
            <?php
            $cls = 'status-baru';
            if ($p['status'] === 'diproses') $cls = 'status-diproses';
            if ($p['status'] === 'selesai')  $cls = 'status-selesai';
            ?>
            <span class="status-badge <?= $cls ?>">
                <?= htmlspecialchars($p['status']) ?>
            </span>
            <br>
            <strong>Dibuat:</strong> <?= htmlspecialchars($p['created_at']) ?><br>
            <strong>Terakhir update:</strong> <?= htmlspecialchars($p['updated_at'] ?? '-') ?>
        </p>
    </div>

    <div style="background:#020617;border-radius:10px;padding:14px;border:1px solid #1f2937;margin-bottom:18px;">
        <h3 style="margin-top:0;font-size:1rem;">Isi Pengaduan</h3>
        <p style="white-space:pre-wrap;line-height:1.5;">
            <?= nl2br(htmlspecialchars($p['isi'])) ?>
        </p>

        <?php if (!empty($p['foto'])): ?>
            <div style="margin-top:14px;">
                <strong>Foto pendukung:</strong><br>
                <img src="<?= BASE_URL . '/' . htmlspecialchars($p['foto']) ?>"
                     alt="Foto pengaduan"
                     style="max-width:360px;border-radius:8px;margin-top:6px;">
            </div>
        <?php endif; ?>
    </div>

    <div style="background:#020617;border-radius:10px;padding:14px;border:1px solid #1f2937;">
        <h3 style="margin-top:0;font-size:1rem;">Ubah Status Pengaduan</h3>
        <form action="update_status.php" method="POST" style="margin-top:10px;">
            <input type="hidden" name="id" value="<?= $p['id'] ?>">

            <div class="form-group">
                <label for="status">Status</label>
                <select id="status" name="status" required>
                    <option value="baru"     <?= $p['status']==='baru'?'selected':''; ?>>Baru</option>
                    <option value="diproses" <?= $p['status']==='diproses'?'selected':''; ?>>Diproses</option>
                    <option value="selesai"  <?= $p['status']==='selesai'?'selected':''; ?>>Selesai</option>
                </select>
            </div>

            <button type="submit" class="btn" style="margin-top:6px;">
                Simpan Perubahan
            </button>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
