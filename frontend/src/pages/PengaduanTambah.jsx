import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import logoPolimdo from "../assets/logo.png";
import "../index.css";

function PengaduanTambah() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // State Form Input
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [foto, setFoto] = useState(null);

  // State Manajemen Status Form
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFoto(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset pesan error lama

    // --- Validasi Sisi Frontend (Hadang sebelum masuk ke jaringan) ---
    if (judul.trim().length < 5) {
      setError("Judul pengaduan terlalu pendek! Berikan judul yang informatif (Min. 5 karakter).");
      return;
    }
    if (!kategori || kategori === "") {
      setError("Silakan pilih kategori keluhan terlebih dahulu.");
      return;
    }
    if (deskripsi.trim().length < 15) {
      setError("Isi laporan terlalu singkat. Tuliskan detail keluhan atau fasilitas terkait dengan jelas (Min. 15 karakter).");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("judul", judul.trim());
      formData.append("kategori", kategori);
      formData.append("deskripsi", deskripsi.trim());
      formData.append("userId", user.id);
      if (foto) formData.append("foto", foto);

      const res = await axios.post("http://localhost:5000/api/pengaduan", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // WAJIB CHECK STATUS AGAR JIKA DATABASE ERROR TIDAK LANGSUNG REDIRECT
      if (res.data.success) {
        alert("Pengaduan Anda berhasil dikirim!");
        navigate("/mahasiswa"); // Mengarahkan kembali ke dashboard utama mahasiswa
      } else {
        setError(res.data.message || "Gagal menyimpan pengaduan.");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.response?.data?.message || "Terjadi kesalahan koneksi ke server.");
    } finally {
      setLoading(false);
    }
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

      {/* BOX CONTAINER FORM */}
      <main className="page-container" style={{ maxWidth: "650px", margin: "0 auto" }}>
        <h1 className="dashboard-title">Buat Pengaduan Baru</h1>
        <p className="dashboard-subtitle">Sampaikan aspirasi atau keluhan Anda dengan jelas, padat, dan menggunakan bahasa yang sopan.</p>

        {/* Notifikasi Box Merah Jika Terjadi Validasi Error / Duplikasi Data */}
        {error && (
          <div style={{ background: "#ef4444", color: "#ffffff", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontSize: "0.9rem", fontWeight: "600" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Judul Pengaduan</label>
            <input 
              type="text" 
              className="form-control"
              placeholder="Contoh: AC Ruang Kuliah 3.2 Gedung Elektro Mati" 
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Kategori Keluhan</label>
            <select 
              className="form-control"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              disabled={loading}
              required
            >
              <option value="">-- Pilih Kategori --</option>
              <option value="Akademik">Akademik</option>
              <option value="Fasilitas">Fasilitas & Sarpras</option>
              <option value="Layanan">Layanan Mahasiswa</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Isi Laporan Pengaduan</label>
            <textarea 
              className="form-control"
              rows="6"
              placeholder="Tuliskan kronologi, lokasi spesifik, atau detail kendala yang dialami secara lengkap..." 
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              disabled={loading}
              required
            ></textarea>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
              Foto Bukti Fisik <span style={{ color: "#64748b", fontWeight: "normal" }}>(Opsional)</span>
            </label>
            <input 
              type="file" 
              accept="image/*"
              className="form-control"
              style={{ padding: "8px" }}
              onChange={handleFileChange}
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-gradient" 
            style={{ width: "100%", padding: "14px", borderRadius: "8px", fontWeight: "700", marginTop: "10px" }}
            disabled={loading}
          >
            {loading ? "Sedang Mengirim Laporan..." : "Kirim Pengaduan"}
          </button>
        </form>
      </main>
    </>
  );
}

export default PengaduanTambah;