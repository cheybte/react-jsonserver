import { useEffect, useState } from "react";
import EditUserModal from "./EditUserModal";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [userToEdit, setUserToEdit] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  };

  const deleteUser = (id) => {
    if (window.confirm("Supprimer cet utilisateur ?")) {
      fetch(`http://localhost:3000/users/${id}`, { method: "DELETE" })
        .then(() => fetchUsers());
    }
  };

  return (
    <div className="container mt-4">
      <h2>Liste des utilisateurs</h2>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th><th>Nom</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2"
                  onClick={() => setUserToEdit(u)}>
                  Modifier
                </button>
                <button className="btn btn-sm btn-danger"
                  onClick={() => deleteUser(u.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {userToEdit && <EditUserModal user={userToEdit} close={() => { setUserToEdit(null); fetchUsers(); }} />}
    </div>
  );
}
