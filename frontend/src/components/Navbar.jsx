// src/components/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

function Navbar() {
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLoggedIn = !!user;

  // Role backend biasanya ADMIN / MAHASISWA
  const role = (user?.role || '').toUpperCase();

  const dashboardPath =
    role === 'ADMIN'
      ? '/admin'
      : role === 'MAHASISWA'
      ? '/mahasiswa'
      : '/';

  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      {/* Logo kiri */}
      <div className="nav-left">
        <Link to={isLoggedIn ? dashboardPath : '/'} className="nav-logo">
          <img
            src={logo}
            alt="Logo Politeknik Negeri Manado"
            className="nav-logo-img"
          />
          <span>Politeknik Negeri Manado</span>
        </Link>
      </div>

      {/* Menu kanan */}
      <ul className="nav-menu">
        {isLoggedIn ? (
          <>
            <li>
              <Link
                to={dashboardPath}
                className={isActive(dashboardPath) ? 'active' : ''}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-user">
              {user.nama} ({role.toLowerCase()})
            </li>

            <li>
              <button
                type="button"
                className="nav-logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link
              to="/"
              className={isActive('/') ? 'active' : ''}
            >
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;