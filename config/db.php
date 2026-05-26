<?php
// config/db.php

$host    = 'localhost';
$db      = 'pengaduanmahasiswa';   // nama database
$user    = 'root';             // user MySQL
$pass    = '';                 // password MySQL
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    die('Koneksi database gagal: ' . $e->getMessage());
}

/*
 * BASE_URL = path folder project di dalam htdocs.
 * 
 * Kalau kamu akses via:
 *   http://localhost/PENGADUANMAHASISWA/public/login.php
 * isi:
 *   define('BASE_URL', '/PENGADUANMAHASISWA');
 *
 * Kalau kamu akses via:
 *   http://localhost/public/login.php  (project langsung di htdocs)
 * isi:
 *   define('BASE_URL', '');
 */

if (!defined('BASE_URL')) {
    define('BASE_URL', '/PENGADUANMAHASISWA');   // ← SESUAIKAN DENGAN URLMU
}
