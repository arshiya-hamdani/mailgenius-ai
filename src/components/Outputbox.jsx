import "../styles/Output.css";
import { useState } from "react";
function Outputbox({ generatedemail, subject, recipientEmail }) {
  const [copied, setCopied] = useState(false);

  const handlecopy = async () => {
    if (!generatedemail) return;
    await navigator.clipboard.writeText(generatedemail);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000)
  };

  const handleDownload = () => {
    if (!generatedemail) return;
    const a = document.createElement("a");
    a.href = "data:text/plain;charset=utf-8," + encodeURIComponent(generatedemail);
    a.download = "Generated_Email.txt";
    a.click();
  };
  const handleGmail = () => {
    const gmailURL =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(generatedemail)}`;

    window.open(gmailURL, "_blank");
  };
  return (
    <section className="output-section">

      <h2>🤖 Generated Email</h2>

      <div className="output-box">

        <p>
          {generatedemail || "Your AI generated email will appear here..."}
        </p>

      </div>

      <div className="output-buttons">

        <button className="copy-btn" onClick={handlecopy}>
          {copied ? "✅ Copied!" : "📋 Copy"}
        </button>

        <button className="download-btn" onClick={handleDownload}>
          📄 Download
        </button>
        <button className="gmail-btn" onClick={handleGmail}>
          📧 Open in Gmail
        </button>
      </div>
    </section>
  );
}
export default Outputbox;