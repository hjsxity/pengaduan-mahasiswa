import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import axios from "axios";
import logoPolimdo from "../assets/logo.png"; // Load logo
import "../index.css";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

 const loadData = async () => {
    try {
      setLoading(true);
      // UBAH: Tembak URL utama ini untuk mendapatkan seluruh data pengaduan mahasiswa
      const res = await axios.get("http://localhost:5000/api/pengaduan");
      setLatest(res.data || []);
    } catch (error) {
      console.error("Gagal memuat data:", error);
      setLatest([]);
    } finally {
      setLoading(false);
    }
  };
  const stat = {
    total: latest.length,
    jml_baru: latest.filter((item) => String(item.status).toLowerCase() === "baru").length,
    jml_proses: latest.filter((item) => String(item.status).toLowerCase() === "diproses").length,
    jml_selesai: latest.filter((item) => String(item.status).toLowerCase() === "selesai").length,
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
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/admin/dashboard" className="nav-logo">
            <img src={logoPolimdo} alt="Logo POLIMDO" className="nav-image-logo" />
            <span>Politeknik Negeri Manado</span>
          </Link>
        </div>

        <ul className="nav-menu">
          <li><Link to="/admin/dashboard">Dashboard</Link></li>
          <li><Link to="/admin/pengaduan">Semua Pengaduan</Link></li>
          <li className="nav-user">
            {user.nama || "Admin Polimdo"} (admin)
          </li>
          <li>
            <button type="button" className="nav-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      <main className="page-container">
        <h1 className="dashboard-title">Dashboard Admin Politeknik Negeri Manado</h1>
        <p className="dashboard-subtitle">Monitoring singkat pengaduan mahasiswa.</p>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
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

            <div className="section-header">
              <h3>Pengaduan Terbaru</h3>
              <div className="section-actions">
                <Link to="/admin/pengaduan" className="btn btn-gradient">
                  Lihat Semua Pengaduan
                </Link>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Mahasiswa</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Status</th>
                    <th>Dibuat</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {latest.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="table-empty">Belum ada pengaduan.</td>
                    </tr>
                  ) : (
                    latest.slice(0, 5).map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div>{item.user?.nama || "Anonim"}</div>
                          <div style={{ fontSize: "0.75rem", color: "#94a3b8", marginTop: "4px" }}>
                            NIM: {item.user?.nim || "-"}
                          </div>
                        </td>
                        <td>{item.judul}</td>
                        <td>{item.kategori}</td>
                        <td>
                          <span className={`status-badge ${getStatusClass(item.status)}`}>
                            {String(item.status).toUpperCase()}
                          </span>
                        </td>
                        <td>{new Date(item.createdAt).toLocaleString("id-ID")}</td>
                        <td>
                          <Link to={`/admin/pengaduan/${item.id}`}>Detail</Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Politeknik Negeri Manado</p>
      </footer>
    </>
  );
}

export default AdminDashboard;