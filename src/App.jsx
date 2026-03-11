import "./App.css";

const skills = ["JavaScript", "React", "Node.js", "HTML", "CSS", "SQL", "Git"];

const projects = [
  {
    title: "Site institucional para empresa de logistica",
    description:
      "O site da IDIS foi criado com o objetivo de fornecer informações sobre os serviços oferecidos pela empresa, de maneira simples e intuitiva. O design é totalmente responsivo, adaptando-se a diferentes dispositivos (desktop, tablet e mobile), e foi desenvolvido utilizando as seguintes tecnologias:",
    tech: ["React", "Node.js", "Express", "mysql"],
    github: "https://github.com/IgorBeirigo/sitedaempresaidis.git",
    liveDemo: "#",
  },
  {
    title: "Projeto Cadastro de Usuário com React",
    description:
      "Este projeto é um sistema administrativo para a empresa IDIS, criado para praticar o consumo de API REST utilizando React no front-end e json-server no back-end. O sistema permite administrar clientes, cadastrar produtos e filtrar entregas.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/IgorBeirigo/Projeto-Cadastro-Usuario.git",
    liveDemo: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Dashboard visualizing user data using charts and custom reports.",
    tech: ["React", "Chart.js", "Node.js", "PostgreSQL"],
    github: "https://github.com/yourusername/analytics-dashboard",
    liveDemo: "#",
  },
];

function App() {
  return (
    <div className="app-container">
      <header className="hero" id="home">
        <div className="hero-content">
          <h1>Igor Beirigo</h1>
          <p className="hero-title">Desenvolvedor</p>
          <p className="hero-intro">
            {/* TODO: Replace with your short introduction */}
            Olá, eu sou Igor, estudante de Análise e Desenvolvimento de Sistemas
            e desenvolvedor Full Stack em formação. Tenho experiência com
            JavaScript, React, Node.js, HTML, CSS e SQL, e gosto de criar
            aplicações práticas que resolvem problemas reais. Atualmente estou
            focado em evoluir minhas habilidades e buscando minha primeira
            oportunidade na área de desenvolvimento
          </p>
          <div className="hero-buttons">
            <a
              href="https://github.com/IgorBeirigo"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/igorbeirigo/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </header>

      <section className="section about" id="about">
        <h2>
          <span className="section-icon icon-blue">👨‍💻</span>Sobre mim
        </h2>
        <div className="about-grid">
          <div>
            <p>
              {/* TODO: Write your personal bio here */}
              Sou estudante de Análise e Desenvolvimento de Sistemas e
              apaixonado por tecnologia e desenvolvimento de software. Ao longo
              da minha jornada venho construindo projetos utilizando tecnologias
              como JavaScript, React, Node.js, HTML, CSS e bancos de dados SQL.
              Gosto de desenvolver aplicações que resolvem problemas reais e me
              ajudam a evoluir tanto na lógica de programação quanto na
              organização de sistemas. 
            </p>
            <p>
              Já desenvolvi projetos como aplicações CRUD, sites institucionais e
              projetos pessoais voltados para prática de desenvolvimento full
              stack. Atualmente estou focado em continuar aprimorando minhas
              habilidades, aprendendo novas tecnologias e buscando minha
              primeira oportunidade profissional como desenvolvedor, onde eu
              possa contribuir, aprender com a equipe e crescer na área.
            </p>
          </div>
          <div className="profile-photo">
            {/* TODO: Replace image src with your own profile photo */}
            <img
              src = "src/assets/img/fotominha.jpeg"
              alt="Profile"
            />
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <h2>
          <span className="section-icon icon-cyan">🛠️</span>Skills
        </h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <h2>
          <span className="section-icon icon-purple">📁</span>Projetos
        </h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-tech">Tech: {project.tech.join(", ")}</p>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-button"
                >
                  GitHub
                </a>
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-button"
                >
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>
          <span className="section-icon icon-pink">✉️</span>Contatos
        </h2>
        <p>
          Email: <a href="mailto:igorfernandes.b.silva@gmail.com">igorfernandes.b.silva@gmail.com</a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/IgorBeirigo"
            target="_blank"
            rel="noreferrer"
          >
            github.com/IgorBeirigo
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/igorbeirigo/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/igorbeirigo/
          </a>
        </p>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Igor Beirigo · Built with React</p>
      </footer>
    </div>
  );
}

export default App;
