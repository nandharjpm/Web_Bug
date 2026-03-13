export default function Features(){
  return(
    <section className="features">

      <h2>Features</h2>

      <div className="feature-grid">

        <div className="card">
          <h3>URL Scanner</h3>
          <p>Automatically scans URLs and endpoints.</p>
        </div>

        <div className="card">
          <h3>Version Detection</h3>
          <p>Detect CMS, frameworks, and server versions.</p>
        </div>

        <div className="card">
          <h3>PoC Generator</h3>
          <p>Generate proof-of-concept exploits automatically.</p>
        </div>

      </div>

    </section>
  )
}