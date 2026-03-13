export default function Hero() {
  return (
    <section className="text-center py-24 bg-gray-100">
      <h1 className="text-5xl font-bold mb-6">
        Automated Web Vulnerability Scanner
      </h1>

      <p className="text-gray-600 mb-8">
        Scan websites for vulnerabilities, detect outdated technologies,
        generate PoC and security reports instantly.
      </p>

      <div className="flex justify-center">
        <input
          className="border p-3 w-96 rounded-l"
          placeholder="Enter domain (example.com)"
        />

        <button className="bg-blue-600 text-white px-6 rounded-r">
          Scan
        </button>
      </div>
    </section>
  );
}