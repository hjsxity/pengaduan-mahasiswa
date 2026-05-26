<?php
// public/admin/pengaduan_cetak.php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
require_once __DIR__ . '/../../config/db.php';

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

// path foto pengaduan (kalau ada)
$fotoUrl = '';
if (!empty($p['foto'])) {
    $fotoUrl = BASE_URL . '/' . $p['foto'];
}

// path logo dewan mahasiswa
$logoUrl = BASE_URL . '/assets/img/logo.png';
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Cetak Pengaduan #<?= htmlspecialchars($p['id']) ?></title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            margin: 20px;
        }
        h1, h2, h3 {
            margin: 0 0 8px 0;
        }
        .header {
            width: 100%;
            margin-bottom: 16px;
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
        }
        .header-left {
            width: 70px;
            vertical-align: top;
        }
        .header-left img {
            max-width: 60px;
        }
        .header-right {
            text-align: center;
        }
        .meta-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12px;
        }
        .meta-table td {
            padding: 4px 6px;
            vertical-align: top;
        }
        .box {
            border: 1px solid #000;
            padding: 10px;
            margin-bottom: 12px;
        }
        .foto {
            margin-top: 8px;
            text-align: center;
        }
        .foto img {
            max-width: 100%;
            max-height: 400px;
        }
        @media print {
            button {
                display: none;
            }
        }
    </style>
</head>
<body>

<button onclick="window.print()">Cetak / Simpan PDF</button>

<table class="header">
    <tr>
        <td class="header-left">
            <img src="<?= $logoUrl ?>" alt="Logo Dewan Mahasiswa">
        </td>
        <td class="header-right">
            <h2>POLITEKNIK NEGERI MANADO</h2>
            <h3>Form Pengaduan Mahasiswa</h3>
        </td>
    </tr>
</table>

<table class="meta-table">
    <tr>
        <td><strong>ID Pengaduan</strong></td>
        <td>: <?= htmlspecialchars($p['id']) ?></td>
    </tr>
    <tr>
        <td><strong>Nama Mahasiswa</strong></td>
        <td>: <?= htmlspecialchars($p['nama']) ?> (<?= htmlspecialchars($p['nim']) ?>)</td>
    </tr>
    <tr>
        <td><strong>Email</strong></td>
        <td>: <?= htmlspecialchars($p['email']) ?></td>
    </tr>
    <tr>
        <td><strong>Kategori</strong></td>
        <td>: <?= htmlspecialchars($p['kategori']) ?></td>
    </tr>
    <tr>
        <td><strong>Status</strong></td>
        <td>: <?= htmlspecialchars($p['status']) ?></td>
    </tr>
    <tr>
        <td><strong>Tanggal Pengaduan</strong></td>
        <td>: <?= htmlspecialchars($p['created_at']) ?></td>
    </tr>
</table>

<div class="box">
    <h3>Judul Pengaduan</h3>
    <p><?= htmlspecialchars($p['judul']) ?></p>
</div>

<div class="box">
    <h3>Isi Pengaduan</h3>
    <p style="white-space:pre-wrap;"><?= nl2br(htmlspecialchars($p['isi'])) ?></p>
</div>

<?php if ($fotoUrl): ?>
<div class="box">
    <h3>Foto Pendukung</h3>
    <div class="foto">
        <img src="<?= $fotoUrl ?>" alt="Foto Pengaduan">
    </div>
</div>
<?php endif; ?>

</body>
</html>
