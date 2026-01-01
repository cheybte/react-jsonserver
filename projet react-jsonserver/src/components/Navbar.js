import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand">
      <div className="container">
        <Link className="navbar-brand" to="/">CRUD Users</Link>
        <div>
          <Link className="btn btn-outline-light me-2" to="/">Lister</Link>
          <Link className="btn btn-outline-light me-2" to="/add">Ajouter</Link>
          <Link className="btn btn-outline-light" to="/about">A propos</Link>
        </div>
      </div>
    </nav>
  );
}
