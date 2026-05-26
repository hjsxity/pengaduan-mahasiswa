<?php
// public/register.php
$pageTitle = "Registrasi Mahasiswa";
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';

$err = $_GET['err'] ?? '';
$ok  = $_GET['ok'] ?? '';
?>

<div class="page-center">
    <div class="card">
        <div class="card-left">
            <span class="badge">Registrasi Akun</span>
            <h1>Daftarkan Akun Mahasiswa.</h1>
            <p>
                Akun ini digunakan untuk mengakses sistem pengaduan mahasiswa.
                Pastikan data yang diisi sesuai dengan data kampus.
            </p>
        </div>

        <div class="card-right">
            <h2 style="margin-top:0;margin-bottom:8px;">Form Registrasi</h2>

            <?php if ($err): ?>
                <div class="alert alert-error">
                    <?= htmlspecialchars($err) ?>
                </div>
            <?php endif; ?>

            <?php if ($ok): ?>
                <div class="alert alert-success">
                    <?= htmlspecialchars($ok) ?>
                </div>
            <?php endif; ?>

            <form action="register.php" method="POST">
                <input type="hidden" name="__action" value="register">

                <div class="form-group">
                    <label for="nama">Nama lengkap</label>
                    <input type="text" id="nama" name="nama" required>
                </div>

                <div class="form-group">
                    <label for="nim">NIM</label>
                    <input type="text" id="nim" name="nim" required>
                </div>

                <div class="form-group">
                    <label for="email">Email kampus</label>
                    <input type="email" id="email" name="email" required placeholder="nama@polimdo.ac.id">
                </div>

                <div class="form-group">
                    <label for="password">Kata sandi</label>
                    <input type="password" id="password" name="password" required>
                </div>

                <div class="form-group">
                    <label for="password2">Ulangi kata sandi</label>
                    <input type="password" id="password2" name="password2" required>
                </div>

                <button type="submit" class="btn" style="margin-top:6px;">
                    Daftar
                </button>
            </form>

            <p style="margin-top:14px;font-size:0.8rem;color:#9ca3af;">
                Sudah punya akun? <a href="login.php">Login di sini</a>.
            </p>
        </div>
    </div>
</div>

<?php
// proses POST di file yang sama
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['__action'] ?? '') === 'register') {
    $nama      = trim($_POST['nama'] ?? '');
    $nim       = trim($_POST['nim'] ?? '');
    $email     = trim($_POST['email'] ?? '');
    $password  = $_POST['password'] ?? '';
    $password2 = $_POST['password2'] ?? '';

    if ($nama === '' || $nim === '' || $email === '' || $password === '' || $password2 === '') {
        header('Location: register.php?err=Semua field wajib diisi');
        exit;
    }

    if ($password !== $password2) {
        header('Location: register.php?err=Konfirmasi password tidak sama');
        exit;
    }

    // cek email sudah ada atau belum
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        header('Location: register.php?err=Email sudah terdaftar');
        exit;
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $pdo->prepare("
        INSERT INTO users (nama, email, nim, password_hash, role)
        VALUES (?, ?, ?, ?, 'mahasiswa')
    ");
    $stmt->execute([$nama, $email, $nim, $hash]);

    header('Location: register.php?ok=Registrasi berhasil, silakan login');
    exit;
}

require_once __DIR__ . '/../includes/footer.php';
