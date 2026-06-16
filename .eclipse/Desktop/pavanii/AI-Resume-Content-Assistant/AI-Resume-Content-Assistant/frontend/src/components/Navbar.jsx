import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>AI Resume Assistant</h2>

      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/resume-builder" style={styles.link}>Resume Builder</Link>
        <Link to="/prompt-optimizer" style={styles.link}>Prompt Optimizer</Link>
        <Link to="/ats-analyzer" style={styles.link}>ATS Analyzer</Link>
        <Link to="/cover-letter" style={styles.link}>Cover Letter</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    background: "#1f2937",
    color: "white",
    flexWrap: "wrap",
  },
  link: {
    marginLeft: "15px",
    color: "white",
    textDecoration: "none",
  },
};

export default Navbar;