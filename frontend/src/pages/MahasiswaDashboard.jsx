import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios"; // GANTI: Menggunakan axios langsung agar bypass port 5000 bersih
import logoPolimdo from "../assets/logo.png";
import "../index.css";

function MahasiswaDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadData();
    } else {
      setLoading(false);
    }
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // MENEMBAK LANGSUNG: Membuka jalur port 5000 secara utuh agar data sinkron dengan database
      const res = await axios.get(`http://localhost:5000/api/pengaduan/user/${user.id}`);
      
      // Ambil data, pastikan jika null/undefined menjadi array kosong
      setLatest(res.data || []);
    } catch (error) {
      console.error("Gagal memuat dashboard mahasiswa:", error);
      setLatest([]);
    } finally {
      setLoading(false);
    }
  };

  // Kalkulasi statistik berdasarkan data yang diambil dari database
  const stat = {
    total: latest.length,
    jml_baru: latest.filter((p) => String(p.status).toLowerCase() === "baru").length,
    jml_proses: latest.filter((p) => String(p.status).toLowerCase() === "diproses").length,
    jml_selesai: latest.filter((p) => String(p.status).toLowerCase() === "selesai").length,
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const getStatusClass = (status) => {
    const s = String(status).toLowerCase();
    if (s === "diproses") return "status-diproses";
    if (s === "selesai") return "status-selesai";
    return "status-baru";
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/mahasiswa" className="nav-logo">
            <img src={logoPolimdo} alt="Logo POLIMDO" className="nav-image-logo" />
            <span>Politeknik Negeri Manado</span>
          </Link>
        </div>
        <ul className="nav-menu">
          <li><Link to="/mahasiswa" className="active">Dashboard</Link></li>
          <li className="nav-user">{user.nama || "Mahasiswa"} (mahasiswa)</li>
          <li>
            <button type="button" className="nav-logout-btn" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </nav>

      {/* MAIN CONTENT */}
      <main className="page-container">
        <h1 className="dashboard-title">Dashboard Mahasiswa</h1>
        <p className="dashboard-subtitle">Selamat datang, {user.nama || "Mahasiswa"}.</p>

        {/* KARTU STATISTIK */}
        <div className="stats-grid">
          <div className="mini-card">
            <h4>Total Pengaduan</h4>
            <p className="mini-card-number">{stat.total}</p>
          </div>
          <div className="mini-card">
            <h4>Baru</h4>
            <p className="mini-card-number">{stat.jml_baru}</p>
          </div>
          <div className="mini-card">
            <h4>Diproses</h4>
            <p className="mini-card-number">{stat.jml_proses}</p>
          </div>
          <div className="mini-card">
            <h4>Selesai</h4>
            <p className="mini-card-number">{stat.jml_selesai}</p>
          </div>
        </div>

        {/* HEADER TABEL */}
        <div className="section-header">
          <h3>Pengaduan Terbaru</h3>
          <div className="section-actions">
            <Link to="/mahasiswa/pengaduan/tambah" className="btn btn-gradient">+ Buat Pengaduan</Link>
            <Link to="/mahasiswa/pengaduan/saya" className="btn btn-outline">Lihat Semua</Link>
          </div>
        </div>

        {/* TABEL DATA */}
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Status</th>
                <th>Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="4" className="table-empty">Memuat data...</td></tr>
              ) : latest.length === 0 ? (
                <tr><td colSpan="4" className="table-empty">Belum ada pengaduan.</td></tr>
              ) : (
                // Menampilkan maksimal 5 pengaduan terbaru menggunakan slice
                latest.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td>{p.judul}</td>
                    <td style={{ textTransform: "capitalize" }}>{p.kategori}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(p.status)}`}>
                        {String(p.status).toUpperCase()}
                      </span>
                    </td>
                    <td>{new Date(p.createdAt).toLocaleString("id-ID")}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}

export default MahasiswaDashboard;