import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import axios from "axios";
import logoPolimdo from "../assets/logo.png";
import '../index.css';


function AdminPengaduanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [data, setData] = useState(null);
  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // GANTI: Tembak langsung ke backend port 5000
      const res = await axios.get(`http://localhost:5000/api/pengaduan/${id}`);
      setData(res.data);
      setStatus(res.data.status);
    } catch (error) {
      console.error("Gagal mengambil detail:", error);
    }
  };

  const saveStatus = async (e) => {
    e.preventDefault();
    try {
      // GANTI: Menggunakan axios.patch langsung ke port 5000
      const res = await axios.patch(`http://localhost:5000/api/pengaduan/${id}/status`, { status });
      setMessage(res.data.message);
      loadData(); // Memuat ulang data agar tampilan status berubah mengikuti database
    } catch (error) {
      console.error("Gagal update status:", error);
      setMessage(error.response?.data?.message || 'Gagal memperbarui status');
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const getStatusClass = (status) => {
    const s = String(status).toLowerCase();
    if (s === 'diproses') return 'status-diproses';
    if (s === 'selesai') return 'status-selesai';
    return 'status-baru';
  };

  if (!data) {
    return <div className="page-container">Loading...</div>;
  }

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
          <li className="nav-user">{user.nama || "Admin"} (admin)</li>
          <li>
            <button type="button" className="nav-logout-btn" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </nav>

      <div className="page-container" style={{ maxWidth: '820px', marginTop: '20px' }}>
        <button onClick={() => navigate('/admin/pengaduan')} style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', padding: 0, fontSize: '0.85rem' }}>
          ← Kembali ke daftar pengaduan
        </button>

        <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ margin: 0 }}>{data.judul}</h2>
        </div>

        {message && <div className="alert alert-success" style={{ padding: '10px', background: '#10b981', color: 'white', borderRadius: '5px', marginTop: '10px' }}>{message}</div>}

        <div style={{ marginTop: '10px', marginBottom: '16px' }}>
          <p>
            <strong>Mahasiswa:</strong> {data.user?.nama || "Anonim"} ({data.user?.nim || "-"})
            <br />
            <strong>Email:</strong> {data.user?.email || "-"}
          </p>
          <p>
            <strong>Kategori:</strong> {data.kategori}
            <br />
            <strong>Status saat ini:</strong> <span className={`status-badge ${getStatusClass(data.status)}`}>{data.status.toUpperCase()}</span>
            <br />
            <strong>Dibuat:</strong> {new Date(data.createdAt).toLocaleString('id-ID')}
          </p>
        </div>

        {/* KOTAK DETAIL PENGADUAN MAHASISWA */}
          <div className="detail-card" style={{ marginTop: '20px', padding: '20px', background: '#1e293b', borderRadius: '8px' }}>
            <h3 style={{ color: '#ffffff', marginBottom: '12px' }}>Isi Pengaduan / Laporan</h3>
            
            {/* ⚠️ PASTIKAN MENGGUNAKAN data.deskripsi (sesuai field di schema.prisma kamu) */}
            <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
              {data?.deskripsi || "Tidak ada deskripsi laporan."}
            </p>

            {/* JIKA ADA FOTO PENDUKUNG */}
            {data?.foto && (
              <div className="foto-pendukung" style={{ marginTop: '15px' }}>
                <h4 style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '8px' }}>Foto Pendukung:</h4>
                <img 
                  src={`http://localhost:5000/uploads/${data.foto}`} 
                  alt="Foto Bukti Fisik" 
                  style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '6px', objectFit: 'contain' }} 
                />
              </div>
            )}
          </div>
        <div style={{ background: '#020617', borderRadius: '10px', padding: '14px', border: '1px solid #1f2937' }}>
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>Ubah Status Pengaduan</h3>
          <form onSubmit={saveStatus} style={{ marginTop: '10px' }}>
            <div className="form-group">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} required>
                <option value="baru">Baru</option>
                <option value="diproses">Diproses</option>
                <option value="selesai">Selesai</option>
              </select>
            </div>
            <button type="submit" className="btn" style={{ marginTop: '6px' }}>Simpan Perubahan</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AdminPengaduanDetail;