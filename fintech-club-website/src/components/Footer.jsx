function Footer() {
  return (
    <footer className="bg-black text-slate-400 px-8 py-14 border-t border-cyan-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-white font-semibold mb-3 text-lg">
            Fintech Club
          </h3>
          <p>
            Innovating at the intersection of finance and technology.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white mb-3 font-medium">Contact</h4>
          <p>
            Email:{" "}
            <a
              href="mailto:fintechclub@vitbhopal.ac.in"
              className="hover:text-cyan-400 transition"
            >
              fintechclub@vitbhopal.ac.in
            </a>
          </p>
          <p>VIT Bhopal University</p>
          <p>Bhopal, Madhya Pradesh, India</p>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white mb-3 font-medium">Social</h4>

          <div className="flex flex-col gap-3">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/fintech-club-vit-bhopal/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-cyan-400 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07c.67-1.27 2.3-2.6 4.73-2.6C22.1 7.6 24 9.5 24 13v11h-5V14c0-2.4-.86-4-3-4-1.63 0-2.6 1.1-3.03 2.17-.16.38-.2.9-.2 1.43v10.4h-5V8z" />
              </svg>
              LinkedIn
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/fintechclub_vitb?igsh=OXRqNm91a3loeHk5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-cyan-400 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 6.2A4.8 4.8 0 1 1 7.2 13 4.8 4.8 0 0 1 12 8.2zm0 8A3.2 3.2 0 1 0 8.8 13 3.2 3.2 0 0 0 12 16.2zM17.8 6.4a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z" />
              </svg>
              Instagram
            </a>

          </div>
        </div>
      </div>

      <div className="text-center mt-12 text-sm text-slate-500">
        © 2026 Fintech Club
      </div>
    </footer>
  );
}

export default Footer;