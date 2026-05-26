<?php
// public/index.php
session_start();

if (!empty($_SESSION['user'])) {
    if ($_SESSION['user']['role'] === 'admin') {
        header('Location: /public/admin/dashboard.php');
        exit;
    } elseif ($_SESSION['user']['role'] === 'mahasiswa') {
        header('Location: /public/mahasiswa/dashboard.php');
        exit;
    }
}

// jika belum login, arahkan ke login
header('Location: /public/login.php');
exit;
