import "../styles/Form.css";
import { generateEmail } from "../services/Gemini";
import { useState } from "react";
function Emailform({ setgeneratedemail, setparentsubject, setparentRecipientName,
  setparentRecipientEmail }) {
  const [emailType, setEmailType] = useState("Job Application");

  const [tone, setTone] = useState("Professional");

  const [recipientName, setRecipientName] = useState("");

  const [recipientEmail, setRecipientEmail] = useState("");

  const [subject, setSubject] = useState("");

  const [purpose, setPurpose] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClear = () => {
    setEmailType("Job Application");
    setTone("Professional");
    setRecipientName("");
    setRecipientEmail("");
    setSubject("");
    setPurpose("");
    setgeneratedemail("");
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!recipientName || !recipientEmail || !subject || !purpose) {
      setError("Please fill all required fields.");
      return;
    }
    setError("");
    const formdata = {
      emailType,
      tone,
      recipientName,
      recipientEmail,
      subject,
      purpose
    };
    try {
      setLoading(true);
      setparentsubject(subject);
      setparentRecipientName(recipientName);
      setparentRecipientEmail(recipientEmail);
      const aiEmail = await generateEmail(formdata);
      setgeneratedemail(aiEmail);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <section className="form-section" id="form">

      <h2>Generate Your Email</h2>
      {error && <p className="error-message">{error}</p>}
      <form className="email-form" onSubmit={handlesubmit}>

        <div className="form-group">
          <label>Email Type</label>

          <select value={emailType} onChange={(e) => setEmailType(e.target.value)}>
            <option>Job Application</option>
            <option>Internship</option>
            <option>Leave Request</option>
            <option>Complaint</option>
            <option>Thank You</option>
            <option>Follow Up</option>
            <option>Meeting Request</option>
            <option>Business Proposal</option>
            <option>Invitation</option>
            <option>Resignation</option>
            <option>Recommendation Request</option>
            <option>Reminder</option>
            <option>Appreciation</option>
            <option>Apology</option>
          </select>
        </div>

        <div className="form-group">
          <label>Tone</label>

          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option>Professional</option>
            <option>Formal</option>
            <option>Friendly</option>
            <option>Polite</option>
          </select>
        </div>

        <div className="form-group">
          <label>Recipient Name</label>

          <input
            type="text"
            placeholder="Enter recipient name(e.g. HR Manager)"
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Recipient Email</label>

          <input
            type="email"
            placeholder="Enter recipient Email(e.g. hr@company.com)"
            value={recipientEmail}
            onChange={(e) => setRecipientEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Subject</label>

          <input
            type="text"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Purpose</label>

          <textarea
            rows="5"
            placeholder="Describe what you want in the email..."
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          ></textarea>
        </div>
        <div className="button-group">
          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? "⏳ Generating..." : "✨ Generate Email"}
          </button>
          <button type="button" className="clear-btn" onClick={handleClear}>
            🗑 Clear
          </button>
        </div>
      </form>
    </section >
  );
}
export default Emailform;