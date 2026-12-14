import data from "../data";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {data.name}. Built with React.</p>
      </div>
    </footer>
  );
}

export default Footer;
