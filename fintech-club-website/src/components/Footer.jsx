function Footer() {
    return (
      <footer className="bg-slate-900 text-slate-400 px-8 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">
              Fintech Club
            </h3>
            <p>
              Innovating at the intersection of finance and technology.
            </p>
          </div>
  
          <div>
            <h4 className="text-white mb-3">Contact</h4>
            <p>Email: info@fintechclub.com</p>
            <p>City, India</p>
          </div>
  
          <div>
            <h4 className="text-white mb-3">Social</h4>
            <p>LinkedIn</p>
            <p>Instagram</p>
            <p>Twitter</p>
          </div>
        </div>
  
        <div className="text-center mt-10 text-sm">
          © 2026 Fintech Club
        </div>
      </footer>
    );
  }
  
  export default Footer;