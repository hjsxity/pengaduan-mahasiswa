// src/components/Layout.jsx
// GANTI SELURUH FILE INI.
// Jika Navbar tidak muncul atau tampilan tetap tidak berubah,
// biasanya karena komponen Layout tidak dipakai.

import Navbar from './Navbar';
import Footer from './Footer';

function Layout({ children }) {
  return (
    <>
      <Navbar />

      {/* Konten utama */}
      <main className="main-content">
        {children}
      </main>

      <Footer />
    </>
  );
}

export default Layout;