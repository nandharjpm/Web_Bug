export default function Hero() {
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
        <input placeholder="Enter domain (example.com)" />
        <button>Scan</button>
      </div>

    </section>
  )
}