import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>✨ MailGenius AI</h2>

        <p className="footer-text">
          Generate professional emails instantly using Google Gemini AI.
          Fast, smart, and easy to use.
        </p>

        <div className="footer-links">

          <a
            href="https://github.com/arshiya-hamdani"
            target="_blank"
            rel="noopener noreferrer"
          >
            🐙 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/arshiya-hamdani-239850311/"
            target="_blank"
            rel="noopener noreferrer"
          >
           💼 LinkedIn
          </a>

          <a
            href="https://portfoliio-site.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
           🌐 Portfolio
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 MailGenius AI | Made with ❤️ by <strong>Arshiya Hamdani</strong>
        </p>

      </div>

    </footer>
  );
}

export default Footer;