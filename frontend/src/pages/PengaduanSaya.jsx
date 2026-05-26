import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import axios from "axios";
import logoPolimdo from "../assets/logo.png";
import "../index.css";

function PengaduanSaya() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      if (!user?.id) { navigate("/"); return; }
      const res = await axios.get(`http://localhost:5000/api/pengaduan/user/${user.id}`);
      setList(res.data || []);
    } catch (error) {
      console.error("Gagal memuat pengaduan:", error);
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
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
          <Link to="/mahasiswa" className="nav-logo">
            <img src={logoPolimdo} alt="Logo POLIMDO" className="nav-image-logo" />
            <span>Politeknik Negeri Manado</span>
          </Link>
        </div>
        <ul className="nav-menu">
          <li>
            <button type="button" className="btn btn-outline" style={{ padding: "8px 14px" }} onClick={() => navigate("/mahasiswa")}>
              Dashboard
            </button>
          </li>
          <li className="nav-user">{user.nama || "Mahasiswa"} (mahasiswa)</li>
          <li>
            <button type="button" className="nav-logout-btn" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </nav>

      <main className="page-container">
        <h1 className="dashboard-title">Pengaduan Saya</h1>
        <p className="dashboard-subtitle">Daftar seluruh pengaduan yang pernah Anda kirim.</p>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Status</th>
                <th>Dibuat</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="4" className="table-empty">Memuat data...</td></tr>
              ) : list.length === 0 ? (
                <tr><td colSpan="4" className="table-empty">Belum ada pengaduan.</td></tr>
              ) : (
                list.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: "#ffffff" }}>{p.judul}</div>
                      <div style={{ fontSize: "0.78rem", color: "#94a3b8", marginTop: "4px", lineHeight: 1.5 }}>
                        {p.deskripsi?.length > 80 ? `${p.deskripsi.slice(0, 80)}...` : p.deskripsi}
                      </div>
                    </td>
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

export default PengaduanSaya;