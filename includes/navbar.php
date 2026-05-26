<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!defined('BASE_URL')) {
    require_once __DIR__ . '/../config/db.php';
}

$user = $_SESSION['user'] ?? [];
$role = $user['role'] ?? null;
$nama = $user['nama'] ?? 'Pengguna';
?>

<nav class="navbar">
    <div class="nav-left">
        <div class="nav-logo">
            <img src="<?= BASE_URL ?>/assets/img/logo.png" alt="Logo Politeknik Negeri Manado">
            <span>Politeknik Negeri Manado</span>
        </div>
    </div>

    <ul class="nav-menu">
        <?php if ($role): ?>

            <?php if ($role === 'mahasiswa'): ?>
                <li><a href="<?= BASE_URL ?>/public/mahasiswa/dashboard.php">Dashboard</a></li>
            <?php elseif ($role === 'admin'): ?>
                <li><a href="<?= BASE_URL ?>/public/admin/dashboard.php">Dashboard</a></li>
            <?php endif; ?>

            <li class="nav-user">
                <?= htmlspecialchars($nama) ?>
                (<?= htmlspecialchars($role) ?>)
            </li>

            <li>
                <a href="<?= BASE_URL ?>/public/logout.php">Logout</a>
            </li>

        <?php else: ?>
            <li>
                <a href="<?= BASE_URL ?>/public/login.php">Login</a>
            </li>
        <?php endif; ?>
    </ul>
</nav>