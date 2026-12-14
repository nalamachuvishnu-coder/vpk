import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import data from "../data";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2>Let's work together</h2>
        <p>Have a project or an opportunity in mind? My inbox is open.</p>
        <a className="btn primary" href={`mailto:${data.email}`}>
          <FaEnvelope aria-hidden="true" /> {data.email}
        </a>
        <div className="socials">
          {data.links.github && (
            <a href={data.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
          )}
          {data.links.linkedin && (
            <a href={data.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
