import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import logoPolimdo from "../assets/logo.png";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [nim, setNim] = useState(""); // Bisa diisi (mahasiswa) atau kosong (admin)
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(false);
      setError("");

      // Payload yang dikirim ke backend auth login Anda
      const payload = { email, password };
      if (nim.trim() !== "") {
        payload.nim = nim;
      }

      const response = await api.post("/auth/login", payload);
      
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Redirect otomatis berdasarkan role dari database
      const userRole = response.data.user.role; // ADMIN atau MAHASISWA
      
      if (userRole === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/mahasiswa");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Kredensial salah. Sila periksa kembali email/NIM/password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "#020617", minHeight: "100vh", display: "flex", flexDirection: "column", color: "#ffffff" }}>
      {/* NAVBAR BRANDING */}
      <header className="navbar">
        <div className="nav-logo">
          <img src={logoPolimdo} alt="Logo POLIMDO" className="nav-image-logo" />
          <span>Politeknik Negeri Manado</span>
        </div>
      </header>

      {/* BODY FORM */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "30px 20px" }}>
        <div style={{ background: "#0f172a", borderRadius: "16px", border: "1px solid #1e293b", display: "flex", maxWidth: "900px", width: "100%", overflow: "hidden", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.4)" }}>
          
          {/* SISI KIRI (INFO BANNER) */}
          <div style={{ flex: 1, background: "linear-gradient(135deg, #2563eb, #1d4ed8)", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span style={{ background: "rgba(255,255,255,0.15)", padding: "6px 14px", borderRadius: "20px", fontSize: "0.8rem", width: "fit-content", fontWeight: "600", marginBottom: "15px" }}>
              Sistem Pengaduan Mahasiswa
            </span>
            <h2 style={{ fontSize: "2.2rem", fontWeight: "800", margin: "0 0 15px 0", lineHeight: "1.3" }}>
              Suara Mahasiswa, Aksi Nyata.
            </h2>
            <p style={{ color: "#bfdbfe", fontSize: "0.95rem", lineHeight: "1.6", margin: 0 }}>
              Sampaikan pengaduan terkait akademik, fasilitas, maupun layanan kampus kepada pihak kampus secara terstruktur, terdokumentasi, dan mudah dipantau.
            </p>
          </div>

          {/* SISI KANAN (FORM INPUT) */}
          <div style={{ flex: 1, padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h3 style={{ fontSize: "1.6rem", fontWeight: "700", margin: "0 0 8px 0" }}>Login Akun</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.85rem", margin: "0 0 24px 0" }}>Gunakan email kampus dan password yang sudah terdaftar.</p>

            {error && (
              <div style={{ padding: "12px", background: "#ef4444", color: "#fff", borderRadius: "6px", marginBottom: "15px", fontSize: "0.85rem", fontWeight: "500" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>Email kampus</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="nama@polimdo.ac.id" 
                  style={{ padding: "11px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>NIM <span style={{ color: "#64748b", fontSize: "0.75rem" }}>(untuk admin boleh dikosongkan)</span></label>
                <input 
                  type="text" 
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="2023xxxxxx" 
                  style={{ padding: "11px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>Kata sandi</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Masukkan kata sandi" 
                  style={{ padding: "11px", borderRadius: "6px", background: "#020617", border: "1px solid #334155", color: "#fff" }}
                />
              </div>

              <button type="submit" className="btn btn-gradient" disabled={loading} style={{ padding: "12px", borderRadius: "6px", fontWeight: "600", marginTop: "10px" }}>
                {loading ? "Memproses..." : "Masuk"}
              </button>
            </form>

            <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "0.85rem", marginTop: "24px", marginBottom: 0 }}>
              Belum punya akun? <Link to="/register" style={{ color: "#3b82f6", textDecoration: "none" }}>Daftar sebagai mahasiswa.</Link>
            </p>
          </div>

        </div>
      </div>
      
      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "15px", borderTop: "1px solid #1e293b", color: "#64748b", fontSize: "0.8rem", background: "#020617" }}>
        © 2026 Politeknik Negeri Manado
      </footer>
    </div>
  );
}

export default Login;