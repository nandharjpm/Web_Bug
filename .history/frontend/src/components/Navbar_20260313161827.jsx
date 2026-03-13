export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">WebBug</h1>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how">How it Works</a>
        <button className="scan-btn">Scan Now</button>
      </div>
    </nav>
  );
}