import React from "react";

const Navbar = () => {
  const linkStyle = { color: "white", margin: "0 10px", textDecoration: "none" };

  return (
    <nav style={{ background: "#333", padding: "10px" }}>
      <a href="/" style={linkStyle}>Home</a>
      <a href="/about" style={linkStyle}>About</a>
      <a href="/contact" style={linkStyle}>Contact</a>
    </nav>
  );
};

export default Navbar;
