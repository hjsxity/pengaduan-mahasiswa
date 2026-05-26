<?php
// public/mahasiswa/pengaduan_simpan.php
session_start();
require_once __DIR__ . '/../../config/db.php';

if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'mahasiswa') {
    header('Location: ' . BASE_URL . '/public/login.php');
    exit;
}

$userId   = $_SESSION['user']['id'];
$judul    = trim($_POST['judul'] ?? '');
$kategori = trim($_POST['kategori'] ?? '');
$isi      = trim($_POST['isi'] ?? '');

// validasi dasar
if ($judul === '' || $kategori === '' || $isi === '') {
    header('Location: pengaduan_tambah.php?err=Semua field wajib diisi');
    exit;
}

// ====== VALIDASI & SIMPAN FOTO WAJIB ======
if (!isset($_FILES['foto']) || $_FILES['foto']['error'] !== UPLOAD_ERR_OK) {
    header('Location: pengaduan_tambah.php?err=Foto wajib diupload');
    exit;
}

$file = $_FILES['foto'];

// cek ukuran (max 2MB)
$maxSize = 2 * 1024 * 1024; // 2MB
if ($file['size'] > $maxSize) {
    header('Location: pengaduan_tambah.php?err=Ukuran foto maksimal 2MB');
    exit;
}

// cek tipe mime sederhana
$allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
if (!in_array($file['type'], $allowedTypes)) {
    header('Location: pengaduan_tambah.php?err=Format foto harus JPG atau PNG');
    exit;
}

// buat folder upload jika belum ada
$uploadDir = __DIR__ . '/../../uploads';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

// nama file baru yang unik
$ext      = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$newName  = 'pengaduan_' . $userId . '_' . time() . '.' . $ext;
$fullPath = $uploadDir . '/' . $newName;

// pindahkan file
if (!move_uploaded_file($file['tmp_name'], $fullPath)) {
    header('Location: pengaduan_tambah.php?err=Gagal menyimpan file foto');
    exit;
}

// path yang disimpan di database (relatif dari root web)
$fotoPath = 'uploads/' . $newName;

// ====== SIMPAN DATA PENGADUAN ======
$stmt = $pdo->prepare("
    INSERT INTO pengaduan (user_id, judul, kategori, isi, foto)
    VALUES (?, ?, ?, ?, ?)
");
$stmt->execute([$userId, $judul, $kategori, $isi, $fotoPath]);

header('Location: dashboard.php');
exit;
