function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 AI Resume & Content Assistant | Built with React & FastAPI</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "40px",
    padding: "20px",
    textAlign: "center",
    background: "#f3f4f6",
  },
};

export default Footer;