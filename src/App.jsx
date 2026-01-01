import { useState } from "react";
import { API_BASE_URL } from "./config";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const submit = async () => {
    // INTENTIONAL: no sanitization
    setOutput(input);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Transaction Portal</h1>

      <input
        placeholder="Enter text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={submit}>Submit</button>

      {/* INTENTIONAL VULNERABILITY: XSS */}
      <div
        dangerouslySetInnerHTML={{ __html: output }}
        style={{ marginTop: 20 }}
      />

      <small>API: {API_BASE_URL}</small>
    </div>
  );
}

export default App;
