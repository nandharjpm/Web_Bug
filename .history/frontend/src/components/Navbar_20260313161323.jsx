export default function Navbar(){
    return(
        <nav className="flex justify-between items-center px-10 py-4 shadow">
            <h1 className="text-xl font-bold text-blue-600">WebBug</h1>

      <div className="space-x-6">
        <a href="#features">Features</a>
        <a href="#how">How it works</a>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Scan Now
        </button>
      </div>
        </nav>
    );
}