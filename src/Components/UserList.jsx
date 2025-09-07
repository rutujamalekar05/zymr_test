import React, { useState } from "react";
import users from "../Data/users";

const UserList = () => {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("name");
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = users.filter(
    u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      (u.email && u.email.toLowerCase().includes(search.toLowerCase()))
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sortKey === "name") return a.name.localeCompare(b.name);
    if (sortKey === "date") return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });
  const start = (page - 1) * perPage;
  const paginated = sorted.slice(start, start + perPage);
  const totalPages = Math.ceil(sorted.length / perPage);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={e => { setSearch(e.target.value); setPage(1); }}
        style={{ marginRight: "10px" }}
      />

      <select onChange={e => setSortKey(e.target.value)} value={sortKey}>
        <option value="name">Sort by Name</option>
        <option value="date">Sort by Date</option>
      </select>

      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Name</th>
            <th>Email (if any)</th>
            <th>Location</th>
            <th>Age</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map(u => (
            <tr key={u.id}>
              <td>
                <img
                  src={u.avatar || "https://via.placeholder.com/40"}
                  alt={u.name}
                  width="40"
                  style={{ borderRadius: "50%" }}
                />
              </td>
              <td>{u.name}</td>
              <td>{u.email || "-"}</td>
              <td>{u.location}</td>
              <td>{u.age}</td>
              <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{ margin: "5px", fontWeight: page === i + 1 ? "bold" : "normal" }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserList;