<?php
// public/admin/pengaduan_list.php
$pageTitle = "Daftar Pengaduan";
require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../includes/header.php';
require_once __DIR__ . '/../../includes/navbar.php';

if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
    header('Location: /public/login.php');
    exit;
}

$statusFilter = $_GET['status'] ?? '';
$allowedStatus = ['baru','diproses','selesai'];

$sql = "
    SELECT p.*, u.nama, u.nim
    FROM pengaduan p
    JOIN users u ON p.user_id = u.id
";
$params = [];

if ($statusFilter && in_array($statusFilter, $allowedStatus)) {
    $sql .= " WHERE p.status = ? ";
    $params[] = $statusFilter;
}

$sql .= " ORDER BY p.created_at DESC";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$list = $stmt->fetchAll();
?>

<div class="page-container">
    <h2>Daftar Pengaduan</h2>
    <p>Semua pengaduan mahasiswa yang masuk ke Admin Politeknik Negeri Manado.</p>

    <form method="GET" style="margin-top:10px;margin-bottom:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <label for="status" style="font-size:0.85rem;">Filter status:</label>
        <select id="status" name="status" style="max-width:180px;">
            <option value="">Semua</option>
            <option value="baru"     <?= $statusFilter==='baru'?'selected':''; ?>>Baru</option>
            <option value="diproses" <?= $statusFilter==='diproses'?'selected':''; ?>>Diproses</option>
            <option value="selesai"  <?= $statusFilter==='selesai'?'selected':''; ?>>Selesai</option>
        </select>
        <button type="submit" class="btn" style="width:auto;">Terapkan</button>
        <a href="pengaduan_list.php" class="btn" style="background:#020617;border:1px solid #374151;color:#e5e7eb;width:auto;">
            Reset
        </a>
    </form>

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
                    Tidak ada pengaduan untuk filter ini.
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

<?php require_once __DIR__ . '/../../includes/footer.php'; ?>
