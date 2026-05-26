<?php
// public/admin/dashboard.php
$pageTitle = "Dashboard Admin";
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';

if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
    header('Location: /public/login.php');
    exit;
}

// statistik global
$statStmt = $pdo->query("
    SELECT 
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'baru' THEN 1 ELSE 0 END) AS jml_baru,
        SUM(CASE WHEN status = 'diproses' THEN 1 ELSE 0 END) AS jml_proses,
        SUM(CASE WHEN status = 'selesai' THEN 1 ELSE 0 END) AS jml_selesai
    FROM pengaduan
");
$stat = $statStmt->fetch() ?: ['total'=>0,'jml_baru'=>0,'jml_proses'=>0,'jml_selesai'=>0];

// pengaduan terbaru
$listStmt = $pdo->query("
    SELECT p.*, u.nama, u.nim
    FROM pengaduan p
    JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC
    LIMIT 10
");
$list = $listStmt->fetchAll();
?>

<div class="page-container">
    <h2>Dashboard Admin Politeknik Negeri Manado</h2>
    <p>Monitoring singkat pengaduan mahasiswa.</p>

    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:18px;">
        <div class="mini-card">
            <h4>Total Pengaduan</h4>
            <p class="mini-card-number"><?= (int)$stat['total'] ?></p>
        </div>
        <div class="mini-card">
            <h4>Baru</h4>
            <p class="mini-card-number"><?= (int)$stat['jml_baru'] ?></p>
        </div>
        <div class="mini-card">
            <h4>Diproses</h4>
            <p class="mini-card-number"><?= (int)$stat['jml_proses'] ?></p>
        </div>
        <div class="mini-card">
            <h4>Selesai</h4>
            <p class="mini-card-number"><?= (int)$stat['jml_selesai'] ?></p>
        </div>
    </div>

    <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;">Pengaduan Terbaru</h3>
        <a href="pengaduan_list.php" class="btn">
            Lihat Semua Pengaduan
        </a>
    </div>

    <table class="table">
        <thead>
            <tr>
                <th>Mahasiswa</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Status</th>
                <th>Dibuat</th>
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
                    <?= htmlspecialchars($p['nama']) ?>
                    <br>
                    <span style="font-size:0.75rem;color:#9ca3af;">
                        NIM: <?= htmlspecialchars($p['nim']) ?>
                    </span>
                </td>
                <td><?= htmlspecialchars($p['judul']) ?></td>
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
                <td>
                    <a href="pengaduan_detail.php?id=<?= $p['id'] ?>">Detail</a>
                </td>
            </tr>
        <?php endforeach; ?>
        </tbody>
    </table>
</div>

<style>
.mini-card {
    background:#020617;
    border-radius:12px;
    padding:12px 14px;
    border:1px solid #1f2937;
}
.mini-card h4 {
    margin:0;
    font-size:0.85rem;
    color:#9ca3af;
}
.mini-card-number {
    margin:4px 0 0 0;
    font-size:1.4rem;
    font-weight:600;
}
</style>

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
