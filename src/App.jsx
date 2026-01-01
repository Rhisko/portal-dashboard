import React from "react";

function App() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1>DevSecOps Fundamentals</h1>
        <span style={styles.badge}>TEST ENVIRONMENT</span>
      </header>

      <section style={styles.card}>
        <h2>Introduction</h2>
        <p>
          DevSecOps is an evolution of DevOps that integrates security practices
          into every phase of the software development lifecycle (SDLC).
          Instead of treating security as a separate or final step, DevSecOps
          promotes shared responsibility between development, security, and
          operations teams.
        </p>
        <p>
          The primary goal of DevSecOps is to deliver software rapidly while
          maintaining a strong security posture through automation, continuous
          monitoring, and early vulnerability detection.
        </p>
      </section>

      <section style={styles.card}>
        <h2>Core Principles of DevSecOps</h2>
        <ul>
          <li>Security is a shared responsibility</li>
          <li>Shift-left security practices</li>
          <li>Automation of security controls</li>
          <li>Continuous security monitoring</li>
          <li>Policy as Code and Infrastructure as Code</li>
        </ul>
      </section>

      <section style={styles.card}>
        <h2>DevSecOps Key Components</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Component</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SAST</td>
              <td>Static analysis of source code to identify vulnerabilities</td>
              <td>SonarQube, Horusec</td>
            </tr>
            <tr>
              <td>SCA</td>
              <td>Dependency vulnerability and license analysis</td>
              <td>Trivy</td>
            </tr>
            <tr>
              <td>Container Security</td>
              <td>Image scanning and runtime configuration checks</td>
              <td>Trivy, Docker Bench</td>
            </tr>
            <tr>
              <td>CI/CD Integration</td>
              <td>Automated security checks in pipelines</td>
              <td>Jenkins</td>
            </tr>
            <tr>
              <td>Quality Gate</td>
              <td>Go/No-Go decision based on security policies</td>
              <td>SonarQube Quality Gate</td>
            </tr>
            <tr>
              <td>Policy as Code</td>
              <td>Security policies defined in machine-readable format</td>
              <td>OPA / Conftest</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={styles.card}>
        <h2>Purpose of This Portal</h2>
        <p>
          This portal dashboard is intentionally designed as a static frontend
          application to support testing and validation of DevSecOps automation
          pipelines. It does not contain business logic and is not intended for
          production use.
        </p>
      </section>

      <footer style={styles.footer}>
        <small>
          DevSecOps Research Dashboard · Educational & Testing Purposes Only
        </small>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "32px",
    fontFamily: "Inter, Arial, sans-serif",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    color: "#e5e7eb"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px"
  },
  badge: {
    padding: "6px 14px",
    borderRadius: "999px",
    background: "#22c55e",
    color: "#052e16",
    fontSize: "12px",
    fontWeight: "bold"
  },
  card: {
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "24px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "12px"
  },
  footer: {
    textAlign: "center",
    marginTop: "40px",
    opacity: 0.6
  }
};

export default App;
