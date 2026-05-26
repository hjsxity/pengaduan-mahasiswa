import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import logoPolimdo from "../assets/logo.png";
import '../index.css';

function AdminPengaduanList() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  
  // --- PERBAIKAN STATE ---
  const [semuaList, setSemuaList] = useState([]);       // Menyimpan data master asli dari backend
  const [listTerfilter, setListTerfilter] = useState([]); // Data ini yang akan di-render di tabel
  const [status, setStatus] = useState('');               // Menyimpan pilihan dropdown
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Panggil rute GET ALL default tanpa query string yang bikin pusing backend
      const res = await api.get('/pengaduan');
      setSemuaList(res.data || []);
      setListTerfilter(res.data || []); // Default awal: tampilkan semua data
    } catch (error) {
      console.error("Gagal mengambil data pengaduan:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 FUNGSI BARU: Tombol "Terapkan" diklik
  const handleApplyFilter = () => {
    if (!status || status.trim() === "") {
      setListTerfilter(semuaList); // Jika pilih "Semua", kembalikan ke data utuh
    } else {
      const hasilSaring = semuaList.filter((p) => {
        if (!p.status) return false;
        // Bersihkan spasi dan samakan menjadi huruf kecil agar pencocokan 100% akurat
        return String(p.status).trim().toLowerCase() === String(status).trim().toLowerCase();
      });
      setListTerfilter(hasilSaring);
    }
  };

  // 🔥 FUNGSI BARU: Tombol "Reset" diklik
  const handleResetFilter = () => {
    setStatus('');               // Kembalikan dropdown ke pilihan "Semua"
    setListTerfilter(semuaList); // Kembalikan isi tabel ke data utuh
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

      <div className="page-container">
        <h2>Daftar Pengaduan</h2>
        <p>Semua pengaduan mahasiswa yang masuk ke Admin Politeknik Negeri Manado.</p>

        {/* --- PANEL FILTER --- */}
        <div style={{ marginTop: '10px', marginBottom: '14px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '0.85rem' }}>Filter status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ maxWidth: '180px' }}>
            <option value="">Semua</option>
            <option value="baru">Baru</option>
            <option value="diproses">Diproses</option>
            <option value="selesai">Selesai</option>
          </select>
          
          {/* Hubungkan ke fungsi filter baru */}
          <button className="btn" style={{ width: 'auto' }} onClick={handleApplyFilter}>Terapkan</button>
          <button className="btn" style={{ width: 'auto', background: '#020617', border: '1px solid #374151', color: '#e5e7eb' }} onClick={handleResetFilter}>Reset</button>
        </div>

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
            {loading ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', fontSize: '0.85rem', color: '#9ca3af' }}>
                  Memuat data pengaduan...
                </td>
              </tr>
            ) : listTerfilter.length === 0 ? ( // ⚠️ MENGGUNAKAN listTerfilter
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', fontSize: '0.85rem', color: '#9ca3af' }}>
                  Tidak ada pengaduan untuk filter ini.
                </td>
              </tr>
            ) : (
              listTerfilter.map((p) => ( // ⚠️ MENGGUNAKAN listTerfilter
                <tr key={p.id}>
                  <td>
                    {p.user?.nama || "Anonim"}
                    <br />
                    <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>NIM: {p.user?.nim || "-"}</span>
                  </td>
                  <td>{p.judul}</td>
                  <td>{p.kategori}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(p.status)}`}>
                      {String(p.status).toUpperCase()}
                    </span>
                  </td>
                  <td>{new Date(p.createdAt).toLocaleString('id-ID')}</td>
                  <td>
                    <button onClick={() => navigate(`/admin/pengaduan/${p.id}`)} style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer' }}>
                      Detail
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AdminPengaduanList;  