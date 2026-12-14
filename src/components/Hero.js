import data from "../data";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">{data.role}</p>
        <h1>
          Hello, I'm <span className="accent">{data.name}</span>.
        </h1>
        <p className="lead">{data.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">See my work</a>
          <a className="btn btn-ghost" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
