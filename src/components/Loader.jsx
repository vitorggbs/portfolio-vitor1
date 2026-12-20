import { useEffect, useState } from "react";

function Loader() {
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPronto(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader${pronto ? " done" : ""}`} id="loader">
      <div className="loader-glow glow-left"></div>
      <div className="loader-glow glow-right"></div>
      <div className="loader-content">
        <div className="loader-icons">
          <span>&lt;/&gt;</span>
          <span>♙</span>
          <span>☕</span>
        </div>
        <h1>
          <span>Welcome To My</span>
          <strong>Portfolio Website</strong>
        </h1>
        <p>● vitorggbs.dev</p>
      </div>
    </div>
  );
}

export default Loader;
