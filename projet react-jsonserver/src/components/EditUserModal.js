import { useState } from "react";

export default function EditUserModal({ user, close }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const updateUser = () => {
    fetch(`http://localhost:3000/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, name, email })
    }).then(() => close());
  };

  return (
    <div className="modal d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Modifier utilisateur</h5>
            <button className="btn-close" onClick={close}></button>
          </div>

          <div className="modal-body">
            <input className="form-control mb-2" value={name} onChange={e => setName(e.target.value)} />
            <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={close}>Fermer</button>
            <button className="btn btn-primary" onClick={updateUser}>Enregistrer</button>
          </div>

        </div>
      </div>
    </div>
  );
}
