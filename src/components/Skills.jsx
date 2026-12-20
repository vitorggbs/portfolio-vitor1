function Skills() {
  return (
    <section className="skills section-space" id="habilidades">
      <div className="container">
        <div className="section-kicker">
          <span>02</span> CONHECIMENTOS
        </div>
        <div className="skills-heading">
          <h2>
            HABILIDADES <em>TÉCNICAS.</em>
          </h2>
          <span>MINHA STACK</span>
        </div>
        <div className="skill-board">
          <span className="board-code">STACK / 2026</span>
          <div className="skill-group languages-group">
            <h3>LINGUAGENS</h3>
            <div className="skill-list">
              <span className="skill peach">
                <i className="devicon-html5-plain colored"></i>HTML5
              </span>
              <span className="skill sky">
                <i className="devicon-css3-plain colored"></i>CSS3
              </span>
              <span className="skill lavender">
                <i className="devicon-javascript-plain colored"></i>JavaScript
              </span>
              <span className="skill mint">
                <i className="devicon-php-plain colored"></i>PHP
              </span>
              <span className="skill python-skill">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
                  alt=""
                />
                Python
              </span>
              <span className="skill pink">
                <i className="devicon-ruby-plain colored"></i>Ruby
              </span>
            </div>
          </div>
          <div className="skill-group frontend-group">
            <h3>FRAMEWORKS E BIBLIOTECAS (FRONT-END)</h3>
            <div className="skill-list">
              <span className="skill sky">
                <i className="devicon-react-original colored"></i>React
              </span>
              <span className="skill mint">
                <i className="devicon-bootstrap-plain colored"></i>Bootstrap
              </span>
            </div>
          </div>
          <div className="skill-group backend-group">
            <h3>FRAMEWORKS E BIBLIOTECAS (BACK-END)</h3>
            <div className="skill-list">
              <span className="skill sky">
                <i className="devicon-rails-plain colored"></i>Ruby on Rails
              </span>
              <span className="skill pink">
                <i className="devicon-sinatra-plain colored"></i>Sinatra
              </span>
            </div>
          </div>
          <div className="skill-group database-group">
            <h3>BANCO DE DADOS</h3>
            <div className="skill-list">
              <span className="skill sky">
                <i className="devicon-mysql-original colored"></i>MySQL
              </span>
              <span className="skill mint">
                <i className="devicon-sqlite-plain colored"></i>SQLite
              </span>
            </div>
          </div>
          <div className="skill-group tools-group">
            <h3>VERSIONAMENTO</h3>
            <div className="skill-list">
              <span className="skill peach">
                <i className="devicon-git-plain colored"></i>Git
              </span>
              <span className="skill lavender">
                <i className="devicon-github-original"></i>GitHub
              </span>
            </div>
          </div>
          <div className="stack-note">
            <strong>COMO EU ORGANIZO MINHA STACK</strong>
            <span>do visual ao banco de dados</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
