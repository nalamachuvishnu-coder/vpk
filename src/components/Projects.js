import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import data from "../data";

function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="container">
        <h2>Projects</h2>
        <div className="grid">
          {data.projects.map((p) => (
            <article key={p.title} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="card-links">
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" /> Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt aria-hidden="true" /> Live demo
                  </a>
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
