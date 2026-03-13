export default function Features() {
  return (
    <section id="features" className="py-20 px-10 text-center">
      <h2 className="text-3xl font-bold mb-12">Features</h2>

      <div className="grid grid-cols-3 gap-10">

        <div className="shadow p-6 rounded">
          <h3 className="text-xl font-semibold">URL Scanner</h3>
          <p>Automatically scans URLs and endpoints.</p>
        </div>

        <div className="shadow p-6 rounded">
          <h3 className="text-xl font-semibold">Version Detection</h3>
          <p>Detect CMS, frameworks, and server versions.</p>
        </div>

        <div className="shadow p-6 rounded">
          <h3 className="text-xl font-semibold">PoC Generator</h3>
          <p>Automatically generate proof-of-concept exploits.</p>
        </div>

      </div>
    </section>
  );
}