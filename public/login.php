<?php
// public/login.php

// Mulai session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/../config/db.php';

// Kalau sudah login, redirect dulu sebelum ada output HTML.
// Gunakan null coalescing agar tidak error jika key 'role' belum ada.
$role = $_SESSION['user']['role'] ?? null;

if ($role === 'admin') {
    header('Location: admin/dashboard.php');
    exit;
} elseif ($role === 'mahasiswa') {
    header('Location: mahasiswa/dashboard.php');
    exit;
}

// Setelah aman, baru include tampilan
$pageTitle  = 'Login';
$errorMsg   = $_GET['err'] ?? '';
$successMsg = $_GET['ok'] ?? '';

require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';
?>

<div class="page-center">
    <div class="card">
        <div class="card-left">
            <span class="badge">Sistem Pengaduan Mahasiswa</span>
            <h1>Suara Mahasiswa, Aksi Nyata.</h1>
            <p>
                Sampaikan pengaduan terkait akademik, fasilitas, maupun layanan kampus
                kepada pihak kampus terkait secara terstruktur, terdokumentasi, dan mudah
                dipantau hingga mendapatkan tindak lanjut yang jelas.
            </p>
        </div>

        <div class="card-right">
            <h2 style="margin-top:0; margin-bottom:8px;">Login Akun</h2>
            <p style="font-size:0.85rem; color:#9ca3af; margin-top:0; margin-bottom:14px;">
                Gunakan email kampus dan password yang sudah terdaftar.
            </p>

            <?php if ($errorMsg): ?>
                <div class="alert alert-error">
                    <?= htmlspecialchars($errorMsg) ?>
                </div>
            <?php endif; ?>

            <?php if ($successMsg): ?>
                <div class="alert alert-success">
                    <?= htmlspecialchars($successMsg) ?>
                </div>
            <?php endif; ?>

            <form action="login_process.php" method="POST">
                <div class="form-group">
                    <label for="email">Email kampus</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="nama@polimdo.ac.id"
                    >
                </div>

                <div class="form-group">
                    <label for="nim">NIM (untuk admin boleh dikosongkan)</label>
                    <input
                        type="text"
                        id="nim"
                        name="nim"
                        placeholder="2023xxxxxx"
                    >
                </div>

                <div class="form-group">
                    <label for="password">Kata sandi</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                    >
                </div>

                <button type="submit" class="btn" style="margin-top:6px;">
                    Masuk
                </button>
            </form>

            <p style="margin-top:14px; font-size:0.8rem; color:#9ca3af;">
                Belum punya akun?
                <a href="register.php">Daftar sebagai mahasiswa</a>.
            </p>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>