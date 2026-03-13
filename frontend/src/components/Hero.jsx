import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Hero() {

  const [domain,setDomain] = useState("");
  const navigate = useNavigate();

  const handleScan = ()=>{

    navigate(`/scan?domain=${domain}`);

  };

  return(
    <section className="hero">

      <div className="scan-box">

        <input
          value={domain}
          onChange={(e)=>setDomain(e.target.value)}
          placeholder="Enter domain"
        />

        <button onClick={handleScan}>
          Scan
        </button>

      </div>

    </section>
  )
}