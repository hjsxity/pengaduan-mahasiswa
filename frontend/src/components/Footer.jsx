import '../index.css';

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Politeknik Negeri Manado
      </p>
    </footer>
  );
}

export default Footer;