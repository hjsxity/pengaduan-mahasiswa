import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import logoPolimdo from "../assets/logo.png";

function Register() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await api.post("/auth/register", { nama, email, nim, password, role: "MAHASISWA" });

      setSuccess("Registrasi berhasil! Mengalihkan ke halaman login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Gagal melakukan registrasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "#020617", minHeight: "100vh", display: "flex", flexDirection: "column", color: "#ffffff" }}>
      <header style={{ padding: "20px 40px", borderBottom: "1px solid #1e293b", background: "#0f172a", display: "flex", alignItems: "center", gap: "12px" }}>
        <img src={logoPolimdo} alt="Logo" style={{ width: "35px", height: "35px", objectFit: "contain" }} />
        <span style={{ fontWeight: "700", fontSize: "1.1rem" }}>POLITEKNIK NEGERI MANADO</span>
      </header>

      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}>
        <div style={{ background: "#0f172a", borderRadius: "16px", border: "1px solid #1e293b", display: "flex", maxWidth: "900px", width: "100%", overflow: "hidden" }}>
          
          <div style={{ flex: 1, background: "linear-gradient(135deg, #1e3a8a, #0f172a)", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "15px" }}>Bergabung Bersama Kami.</h2>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: "1.6" }}>
              Daftarkan akun mahasiswamu untuk mulai menyuarakan aspirasi dan membantu membangun Politeknik Negeri Manado menjadi lebih baik.
            </p>
          </div>

          <div style={{ flex: 1, padding: "40px" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "700", margin: "0 0 4px 0" }}>Daftar Akun</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.85rem", margin: "0 0 20px 0" }}>Lengkapi data identitas mahasiswa Anda.</p>

            {error && <div style={{ padding: "10px", background: "#ef4444", borderRadius: "6px", marginBottom: "15px", fontSize: "0.85rem" }}>{error}</div>}
            {success && <div style={{ padding: "10px", background: "#22c55e", borderRadius: "6px", marginBottom: "15px", fontSize: "0.85rem" }}>{success}</div>}

            <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>Nama Lengkap</label>
                <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} required placeholder="Masukkan nama lengkap" style={{ padding: "10px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>NIM (Nomor Induk Mahasiswa)</label>
                <input type="text" value={nim} onChange={(e) => setNim(e.target.value)} required placeholder="Contoh: 23021xxx" style={{ padding: "10px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>Email Kampus</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="nama@polimdo.ac.id" style={{ padding: "10px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>Kata Sandi</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Buat kata sandi baru" style={{ padding: "10px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }} />
              </div>

              <button type="submit" className="btn btn-gradient" disabled={loading} style={{ padding: "12px", borderRadius: "6px", fontWeight: "600", cursor: "pointer", marginTop: "10px" }}>
                {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
              </button>
            </form>

            <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "0.85rem", marginTop: "15px", marginBottom: 0 }}>
              Sudah punya akun? <Link to="/login" style={{ color: "#3b82f6", textDecoration: "none" }}>Login di sini</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;