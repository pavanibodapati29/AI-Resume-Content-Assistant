import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section style={styles.hero}>
      <h1>AI-Powered Resume & Content Assistant</h1>
      <p>
        Build ATS-friendly resumes, optimize prompts, generate cover letters,
        and improve your professional profile with AI.
      </p>

      <button
        style={styles.button}
        onClick={() => navigate("/prompt-optimizer")}
      >
        Get Started
      </button>
    </section>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "80px 20px",
  },
  button: {
    marginTop: "20px",
    padding: "12px 24px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Hero;