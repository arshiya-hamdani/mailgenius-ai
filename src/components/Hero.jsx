import "../styles/Hero.css";

function Hero() {
  const scrollToForm = () => {
    document.getElementById("form").scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <section className="hero">

      <h1>
        ✨ AI Email Generator
      </h1>

      <p>
        Generate professional emails within seconds
        using Google Gemini AI.
      </p>

      <div className="features">

        <span>✅ Professional</span>

        <span>⚡ Fast</span>

        <span>💯 Free</span>

      </div>

      <button className="hero-btn" onClick={scrollToForm}>
        ✍ Start Writing
      </button>

    </section>
  );
}
export default Hero;