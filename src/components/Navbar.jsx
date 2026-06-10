function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Wander<span>ly</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>

      <button className="menu-btn">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;