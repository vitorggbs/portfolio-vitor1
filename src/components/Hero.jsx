import fotoVitor from "../assets/foto-vitor.png";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container">
        <div className="hero-stage">
          <span className="tiny-note note-two">NATAL — RN</span>
          <div className="scribble" aria-hidden="true">
            // 01
          </div>
          <div className="row align-items-center g-5">
            <div className="col-lg-5 photo-column">
              <div className="portrait-wrap">
                <div className="pastel-shadow"></div>
                <div className="portrait">
                  <img src={fotoVitor} alt="Vitor Gabriel" />
                </div>
                <div className="sticker profile-tag">
                  DEV
                  <br />
                  FULL STACK
                </div>
              </div>
            </div>
            <div className="col-lg-7 intro-column">
              <p className="overline">OLÁ, EU SOU</p>
              <h1>
                VITOR
                <br />
                <span>GABRIEL</span>
              </h1>
              <div className="headline-row">
                <p>
                  Desenvolvedor que gosta de transformar ideias em projetos
                  reais, funcionais e com personalidade.
                </p>
                <span className="round-arrow">↘</span>
              </div>
              <div className="hero-actions">
                <a href="#projetos" className="soft-button dark">
                  explorar projetos
                </a>
                <a href="#sobre" className="soft-button light">
                  mais sobre mim
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-line"></div>
      </div>
    </section>
  );
}

export default Hero;
