<?php
// public/mahasiswa/pengaduan_detail.php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/../../config/db.php';

// Hanya boleh diakses mahasiswa
if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'mahasiswa') {
    header('Location: ' . BASE_URL . '/public/login.php');
    exit;
}

$userId = $_SESSION['user']['id'];
$id     = (int)($_GET['id'] ?? 0);

if ($id <= 0) {
    header('Location: dashboard.php');
    exit;
}

// Ambil pengaduan milik mahasiswa ini saja
$stmt = $pdo->prepare("
    SELECT *
    FROM pengaduan
    WHERE id = ? AND user_id = ?
");
$stmt->execute([$id, $userId]);
$p = $stmt->fetch();

if (!$p) {
    // id tidak ada / bukan milik user ini
    header('Location: pengaduan_saya.php');
    exit;
}

$pageTitle = "Detail Pengaduan Saya";

require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';
?>

<div class="page-container" style="max-width:820px;">
    <a href="pengaduan_saya.php" style="font-size:0.85rem;">&larr; Kembali ke pengaduan saya</a>

    <h2 style="margin-top:12px;"><?= htmlspecialchars($p['judul']) ?></h2>

    <div style="margin-top:10px;margin-bottom:16px;">
        <p>
            <strong>Kategori:</strong> <?= htmlspecialchars($p['kategori']) ?><br>
            <strong>Status:</strong>
            <?php
            $cls = 'status-baru';
            if ($p['status'] === 'diproses') $cls = 'status-diproses';
            if ($p['status'] === 'selesai')  $cls = 'status-selesai';
            ?>
            <span class="status-badge <?= $cls ?>">
                <?= htmlspecialchars($p['status']) ?>
            </span><br>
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
</div>

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
