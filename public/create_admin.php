<?php
// public/create_admin.php
require_once __DIR__ . '/../config/db.php';

// GANTI kalau mau email / password lain
$email    = 'admin@polimdo.ac.id';
$nama     = 'Administrator Dewan';
$nim      = '';                  // admin tidak perlu NIM
$password = 'admin123';

// generate hash langsung dengan PHP yg sama dengan yang dipakai login
$hash = password_hash($password, PASSWORD_DEFAULT);

// hapus admin lama dengan email ini (jika ada)
$stmt = $pdo->prepare("DELETE FROM users WHERE email = ?");
$stmt->execute([$email]);

// insert admin baru
$stmt = $pdo->prepare("
    INSERT INTO users (nama, email, nim, password_hash, role)
    VALUES (?, ?, ?, ?, 'admin')
");
$stmt->execute([$nama, $email, $nim, $hash]);

echo "Admin berhasil dibuat.<br>";
echo "Email: {$email}<br>";
echo "Password: {$password}<br>";
echo "Hash tersimpan: {$hash}";
