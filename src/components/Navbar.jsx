function Navbar() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <h1
          onClick={() => scrollToSection("home")}
          className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent cursor-pointer"
        >
          Prabhav
        </h1>

        <ul className="hidden md:flex items-center gap-8 text-gray-400">
          <li
            onClick={() => scrollToSection("about")}
            className="hover:text-white transition cursor-pointer"
          >
            About
          </li>

          <li
            onClick={() => scrollToSection("skills")}
            className="hover:text-white transition cursor-pointer"
          >
            Skills
          </li>

          <li
            onClick={() => scrollToSection("projects")}
            className="hover:text-white transition cursor-pointer"
          >
            Projects
          </li>

          <li
            onClick={() => scrollToSection("contact")}
            className="hover:text-white transition cursor-pointer"
          >
            Contact
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-3">

          <a
            href="/prabhav-resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-zinc-700 hover:border-purple-500 transition"
          >
            Resume
          </a>

          <a
            href="https://github.com/PrabhavB-07"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-zinc-700 hover:border-purple-500 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/prabhav-badhani-5700222a3"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-zinc-700 hover:border-purple-500 transition"
          >
            LinkedIn
          </a>

          <button
            onClick={() => scrollToSection("contact")}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:scale-105 transition"
          >
            Hire Me
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;