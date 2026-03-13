import { useState } from "react";

export default function Hero() {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    const response = await fetch("http://localhost:5000/api/scan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ domain }),
    });

    const data = await response.json();

    setResult(data);
  };

  return (
    <section className="hero">
      <h1>
        Automated Web <span>Vulnerability Scanner</span>
      </h1>

      <p>
        Scan websites for vulnerabilities, detect outdated technologies,
        generate PoC and security reports instantly.
      </p>

      <div className="scan-box">
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="Enter domain (example.com)"
        />

        <button onClick={handleScan}>Scan</button>
      </div>

      {result && (
        <div className="scan-result">
          {result?.scan?.response?.port && (
            <div className="result-card">
              <h2>Scan Result</h2>

              <table className="result-table">
                <thead>
                  <tr>
                    <th>Port</th>
                    <th>Service</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {result.scan.response.port.map((port, index) => (
                    <tr key={index}>
                      <td>{port.number}</td>
                      <td>{port.service}</td>
                      <td className="status-open">Open</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
