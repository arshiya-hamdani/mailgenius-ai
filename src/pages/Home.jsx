import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Emailform from "../components/Emailform";
import Outputbox from "../components/Outputbox";
import Footer from "../components/Footer";
import { useState } from "react";

function Home() {
  const [generatedemail, setgeneratedemail] = useState('');
  const [subject, setSubject] = useState('');
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  return (
    <>
      <Navbar />
      <Hero />
      <Emailform setgeneratedemail={setgeneratedemail} setparentsubject={setSubject} setparentRecipientName={setRecipientName} setparentRecipientEmail={setRecipientEmail} />
      <Outputbox generatedemail={generatedemail} subject={subject}  recipientEmail={recipientEmail} />
      <Footer />
    </>
  );
}

export default Home;