<?php
// public/mahasiswa/pengaduan_saya.php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/../../config/db.php';

// Cek hak akses mahasiswa
if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'mahasiswa') {
    header('Location: ' . BASE_URL . '/public/login.php');
    exit;
}

$userId = $_SESSION['user']['id'];

$stmt = $pdo->prepare("
    SELECT * FROM pengaduan
    WHERE user_id = ?
    ORDER BY created_at DESC
");
$stmt->execute([$userId]);
$list = $stmt->fetchAll();

$pageTitle = "Pengaduan Saya";
require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';
?>

<div class="page-container">
    <h2>Pengaduan Saya</h2>
    <p>Daftar seluruh pengaduan yang pernah Anda kirim.</p>

    <a href="pengaduan_tambah.php" class="btn" style="margin-top:10px;margin-bottom:16px;">
        + Buat Pengaduan Baru
    </a>

    <table class="table">
        <thead>
            <tr>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Status</th>
                <th>Dibuat</th>
                <th>Terakhir Update</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody>
        <?php if (!$list): ?>
            <tr>
                <td colspan="6" style="text-align:center;font-size:0.85rem;color:#9ca3af;">
                    Belum ada pengaduan.
                </td>
            </tr>
        <?php endif; ?>

        <?php foreach ($list as $p): ?>
            <tr>
                <td>
                    <a href="pengaduan_detail.php?id=<?= $p['id'] ?>">
                        <?= htmlspecialchars($p['judul']) ?>
                    </a>
                </td>
                <td><?= htmlspecialchars($p['kategori']) ?></td>
                <td>
                    <?php
                    $cls = 'status-baru';
                    if ($p['status'] === 'diproses') $cls = 'status-diproses';
                    if ($p['status'] === 'selesai')  $cls = 'status-selesai';
                    ?>
                    <span class="status-badge <?= $cls ?>">
                        <?= htmlspecialchars($p['status']) ?>
                    </span>
                </td>
                <td><?= htmlspecialchars($p['created_at']) ?></td>
                <td><?= htmlspecialchars($p['updated_at'] ?? '-') ?></td>
                <td>
                    <a href="pengaduan_detail.php?id=<?= $p['id'] ?>" style="font-size:0.85rem;">
                        Detail
                    </a>
                </td>
            </tr>
        <?php endforeach; ?>
        </tbody>
    </table>
</div>

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
