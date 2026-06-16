const features = [
  "AI Resume Builder",
  "ATS Resume Analyzer",
  "AI Prompt Optimizer",
  "Cover Letter Generator",
];

function Features() {
  return (
    <section style={styles.container}>
      <h2>Features</h2>
      <div style={styles.grid}>
        {features.map((feature, index) => (
          <div key={index} style={styles.card}>
            <h3>{feature}</h3>
            <p>Use AI to simplify and improve your job application process.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default Features;