<?php
// public/login_process.php
session_start();
require_once __DIR__ . '/../config/db.php';

$email    = trim($_POST['email'] ?? '');
$nim      = trim($_POST['nim'] ?? '');
$password = $_POST['password'] ?? '';

if ($email === '' || $password === '') {
    header('Location: login.php?err=Email dan password wajib diisi');
    exit;
}

// Ambil user berdasarkan email
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user) {
    header('Location: login.php?err=Email atau password salah');
    exit;
}

// Verifikasi password
if (!password_verify($password, $user['password_hash'])) {
    header('Location: login.php?err=Email atau password salah');
    exit;
}

// Jika role mahasiswa dan di database ada NIM, cek kesesuaian (opsional)
if ($user['role'] === 'mahasiswa' && $user['nim'] !== '' && $user['nim'] !== $nim) {
    header('Location: login.php?err=NIM tidak sesuai dengan data');
    exit;
}

// Simpan data ke session
$_SESSION['user'] = [
    'id'   => $user['id'],
    'nama' => $user['nama'],
    'role' => $user['role'],
];

// Redirect sesuai role
if ($user['role'] === 'admin') {
    header('Location: admin/dashboard.php');
} else {
    header('Location: mahasiswa/dashboard.php');
}
exit;
