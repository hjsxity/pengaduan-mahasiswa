<?php
// public/admin/update_status.php
session_start();
require_once __DIR__ . '/../../config/db.php';

if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
    header('Location: /public/login.php');
    exit;
}

$id     = $_POST['id'] ?? null;
$status = $_POST['status'] ?? '';

$allowedStatus = ['baru','diproses','selesai'];

if (!$id || !in_array($status, $allowedStatus, true)) {
    header('Location: dashboard.php');
    exit;
}

$stmt = $pdo->prepare("
    UPDATE pengaduan
    SET status = ?, updated_at = NOW()
    WHERE id = ?
");
$stmt->execute([$status, $id]);

header('Location: pengaduan_detail.php?id=' . urlencode($id) . '&ok=Status berhasil diperbarui');
exit;
