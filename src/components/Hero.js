import data from "../data";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">Hi, I'm</p>
        <h1>{data.name}</h1>
        <p className="role">{data.role}</p>
        <p className="tagline">{data.tagline}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">See my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
