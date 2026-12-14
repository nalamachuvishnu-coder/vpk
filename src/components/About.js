import data from "../data";

function About() {
  return (
    <section id="about" className="section">
      <div className="container two-col">
        <div>
          <h2>About</h2>
          <p>{data.about}</p>
        </div>
        <div>
          <h3>Skills</h3>
          <ul className="chips">
            {data.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
