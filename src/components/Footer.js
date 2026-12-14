import data from "../data";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {data.name}
      </div>
    </footer>
  );
}

export default Footer;
