import { useRef } from "react";
import { Collapse } from "bootstrap";

function Navbar() {
  const menuRef = useRef(null);

  const fecharMenu = () => {
    if (menuRef.current) {
      const collapse = Collapse.getInstance(menuRef.current);
      if (collapse) {
        collapse.hide();
      }
    }
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container nav-shell">
        <a className="brand" href="#inicio">
          VITOR<span>®</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Abrir menu"
        >
          <span></span>
          <span></span>
        </button>
        <div className="collapse navbar-collapse" id="menu" ref={menuRef}>
          <ul className="navbar-nav ms-auto gap-lg-4 align-items-lg-center">
            <li>
              <a className="nav-link" href="#sobre" onClick={fecharMenu}>
                sobre
              </a>
            </li>
            <li>
              <a className="nav-link" href="#habilidades" onClick={fecharMenu}>
                habilidades
              </a>
            </li>
            <li>
              <a className="nav-link" href="#projetos" onClick={fecharMenu}>
                projetos
              </a>
            </li>
            <li>
              <a
                className="nav-link contact-pill"
                href="#contato"
                onClick={fecharMenu}
              >
                vamos conversar ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
