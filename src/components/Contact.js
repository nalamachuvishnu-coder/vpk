import data from "../data";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2 className="section-title">Let's work together</h2>
        <p className="lead">Have a project in mind or just want to say hi? My inbox is always open.</p>
        <a className="btn btn-primary btn-lg" href={`mailto:${data.email}`}>{data.email}</a>
        <ul className="socials">
          {data.links.map((l) => (
            <li key={l.label}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contact;
