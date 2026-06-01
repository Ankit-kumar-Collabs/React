function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-lg fixed inset-x-0 top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">Softcrayons</h1>

        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li>
            <a className="hover:text-slate-100" href="#home">
              Home
            </a>
          </li>
          <li>
            <a className="hover:text-slate-100" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="hover:text-slate-100" href="#services">
              Services
            </a>
          </li>
          <li>
            <a className="hover:text-slate-100" href="#contact">
              Contact
            </a>
          </li>
          <li>
            <a className="hover:text-slate-100" href="#blog">
              Blog
            </a>
          </li>
        </ul>

        <button className="hidden md:inline-block bg-white text-blue-600 px-4 py-2 rounded-full font-semibold hover:bg-slate-100">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;