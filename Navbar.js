function Navbar() {
  return (
    <nav className="p-4 bg-black text-white flex items-center justify-between">
      <a 
        href="/" 
        className="text-2xl font-bold hover:text-blue-400"
        style={{ textDecoration: "none" }}
      >
        PurePlay
      </a>
      {/* Add more nav items here if needed */}
    </nav>
  );
}

export default Navbar;
