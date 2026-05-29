function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <p className="text-gray-400 text-sm">
          © 2026 Prabhav Badhani. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/PrabhavB-07"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/prabhav-badhani-5700222a3"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            LinkedIn
          </a>

          <a
          href="mailto:badhaniprabhav329@gmail.com"
            className="text-gray-400 hover:text-white transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;