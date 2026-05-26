import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MahasiswaDashboard from "./pages/MahasiswaDashboard";
import PengaduanTambah from "./pages/PengaduanTambah";
import PengaduanSaya from "./pages/PengaduanSaya";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPengaduanList from "./pages/AdminPengaduanList";
import AdminPengaduanDetail from "./pages/AdminPengaduanDetail";

function App() {
  return (
    <Routes>
      {/* Halaman Utama (Gerbang Awal) */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Autentikasi Form Login & Register */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Alur Navigasi Dashboard Mahasiswa */}
      <Route path="/mahasiswa" element={<MahasiswaDashboard />} />
      <Route path="/mahasiswa/pengaduan/tambah" element={<PengaduanTambah />} />
      <Route path="/mahasiswa/pengaduan/saya" element={<PengaduanSaya />} />

      {/* Alur Navigasi Dashboard Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/pengaduan" element={<AdminPengaduanList />} />
      <Route path="/admin/pengaduan/:id" element={<AdminPengaduanDetail />} />

      {/* Penanganan jika user mengetik URL sembarangan (Fallback) */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default App;