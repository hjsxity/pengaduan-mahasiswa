import { useNavigate } from "react-router-dom";
import logoPolimdo from "../assets/logo.png";
import "../index.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#020617", minHeight: "100vh", color: "#ffffff", display: "flex", flexDirection: "column" }}>
      {/* NAVBAR */}
      <nav className="navbar" style={{ padding: "15px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1e293b", background: "#0f172a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={logoPolimdo} alt="Logo POLIMDO" className="nav-image-logo" style={{ width: "40px", height: "40px", objectFit: "contain" }} />
          <span style={{ fontWeight: "700", fontSize: "1.2rem", letterSpacing: "0.5px" }}>Politeknik Negeri Manado</span>
        </div>
        <div>
          {/* Menggunakan onClick dengan navigate agar respon instan */}
          <button 
            onClick={() => navigate("/login")} 
            className="btn btn-gradient" 
            style={{ padding: "8px 20px", borderRadius: "6px", fontWeight: "600", fontSize: "0.9rem" }}
          >
            Masuk Aplikasi
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <span style={{ background: "rgba(96, 165, 250, 0.1)", color: "#60a5fa", padding: "6px 16px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: "600", border: "1px solid rgba(96, 165, 250, 0.2)" }}>
            Sistem Pengaduan Mahasiswa
          </span>
          <h1 style={{ fontSize: "3.5rem", fontWeight: "800", marginTop: "20px", marginBottom: "20px", lineHeight: "1.2", background: "linear-gradient(to right, #ffffff, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Suara Mahasiswa,<br />Aksi Nyata.
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.1rem", lineHeight: "1.6", maxWidth: "600px", margin: "0 auto 35px auto" }}>
            Sampaikan aspirasi, keluhan, atau laporan sarana prasarana kampus Politeknik Negeri Manado secara transparan, aman, dan terpantau.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            <button 
              onClick={() => navigate("/login")} 
              className="btn btn-gradient" 
              style={{ padding: "14px 28px", borderRadius: "8px", fontWeight: "600" }}
            >
              Laporkan Sekarang
            </button>
            <button 
              onClick={() => navigate("/register")} 
              style={{ padding: "14px 28px", borderRadius: "8px", fontWeight: "600", color: "#ffffff", border: "1px solid #334155", background: "transparent" }}
            >
              Daftar Akun
            </button>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "20px", borderTop: "1px solid #1e293b", color: "#64748b", fontSize: "0.85rem" }}>
        <p>© 2026 Politeknik Negeri Manado. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;