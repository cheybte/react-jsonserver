import { useState } from "react";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addUser = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({ name, email })
    }).then(() => { setName(""); setEmail(""); alert("Ajout réussi"); });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un utilisateur</h2>

      <form onSubmit={addUser} className="mt-3">
        <input required className="form-control mb-2" placeholder="Nom" value={name}
          onChange={e => setName(e.target.value)} />

        <input required type="email" className="form-control mb-2" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)} />

        <button className="btn btn-success">Ajouter</button>
      </form>
    </div>
  );
}
