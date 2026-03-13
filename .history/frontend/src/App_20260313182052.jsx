import { Routes, Route } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import ScanPage from "./pages/ScanPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/scan" element={<ScanPage />} />
    </Routes>
  )
}

export default App