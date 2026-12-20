import { projetos } from "../data/projetos";

function Projects() {
  return (
    <section className="projects section-space" id="projetos">
      <div className="projects-grid-detail detail-a">PROJECTS / 03</div>
      <div className="projects-grid-detail detail-b">✦ SELECTED WORK</div>
      <div className="container">
        <div className="section-kicker">
          <span>03</span> TRABALHOS SELECIONADOS
        </div>
        <div className="project-heading">
          <h2>
            PROJETOS COM
            <br />
            <em>HISTÓRIA.</em>
          </h2>
        </div>
        <div className="project-gallery">
          {projetos.map((projeto) => (
            <article
              key={projeto.titulo}
              className={`project-vertical ${projeto.classeExtra}`}
            >
              <div className="project-copy">
                <div className="project-meta">
                  <span>{projeto.numero}</span>
                  <span>{projeto.categoria}</span>
                </div>
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
              </div>
              <a
                className="project-image"
                href={projeto.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={projeto.ariaLabel}
              >
                <img src={projeto.imagem} alt={projeto.alt} loading="lazy" />
                <span>ABRIR PROJETO ↗</span>
              </a>
              <div className="project-footer">
                <strong>TECNOLOGIAS</strong>
                <div className="tags">
                  {projeto.tecnologias.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
