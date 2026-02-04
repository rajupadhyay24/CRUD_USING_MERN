import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Home from "./Home";
import { UserContext } from "./UserContext";


function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const {setUser} = useContext(UserContext);
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const getUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };


  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/users/${editId}`, formData);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/users", formData);
    }

    setFormData({ name: "", email: "", address: "" });
    getUsers();
  };

  const handleEdit = (user) => {
    setFormData(user);
    setEditId(user.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`);
    getUsers();
  };

 return (
  <div
    style={{
      maxWidth: "800px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      border: "1px solid #ddd",
      borderRadius: "8px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    }}
  >
    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
      CRUD Form
    </h2>

    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <input
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "10px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {editId ? "Update" : "Submit"}
      </button>
    </form>

    <hr style={{ margin: "30px 0" }} />

    <h3 style={{ marginBottom: "15px" }}>User List</h3>

    {users.map((u) => (
      <div
        key={u.id}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px",
          marginBottom: "8px",
          border: "1px solid #eee",
          borderRadius: "5px",
        }}
      >
        <span>
          <strong>{u.name}</strong> | {u.email} | {u.address}
        </span>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => handleEdit(u)}
            style={{
              padding: "5px 10px",
              backgroundColor: "#ffc107",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(u.id)}
            style={{
              padding: "5px 10px",
              backgroundColor: "#dc3545",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ))}

    <div style={{ marginTop: "25px", textAlign: "center" }}>
      <button
        onClick={() => setUser("amit")}
        style={{
          padding: "10px 15px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Click to change user name
      </button>
    </div>

    <div style={{ marginTop: "30px" }}>
      <Home />
    </div>
  </div>
);

}

export default App;

