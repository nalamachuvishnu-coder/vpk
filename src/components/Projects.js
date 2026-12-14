import data from "../data";

function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="cards">
          {data.projects.map((p, i) => (
            <article key={p.title} className="card">
              <span className="card-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags" aria-label="Built with">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="card-links">
                {p.code && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer">Code</a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
