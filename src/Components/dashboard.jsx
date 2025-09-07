import React from "react";
import users from "../Data/users";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const Dashboard = () => {
  const totalUsers = users.length;
  const perDay = {};
  users.forEach(u => {
    if (!u.createdAt) return;
    const day = new Date(u.createdAt).toISOString().split("T")[0];
    perDay[day] = (perDay[day] || 0) + 1;
  });
  const perDayData = Object.entries(perDay).map(([date, count]) => ({ date, count }));
  const withAvatar = users.filter(u => u.avatar && u.avatar.trim() !== "").length;
  const withoutAvatar = totalUsers - withAvatar;
  const avatarData = [
    { name: "With Avatar", value: withAvatar },
    { name: "Without Avatar", value: withoutAvatar },
  ];
  const COLORS = ["#0088FE", "#FF8042"];
  const recentUsers = [...users]
    .filter(u => u.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <div style={{ fontSize: "24px", marginBottom: "20px" }}>
        Total Users: <b>{totalUsers}</b>
      </div>
      <h3>Users Created Per Day</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={perDayData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
      <h3>Avatar Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={avatarData} dataKey="value" outerRadius={100} label>
            {avatarData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <h3>Recently Joined Users</h3>
      <ul>
        {recentUsers.map(u => (
          <li key={u.id}>
            <img
              src={u.avatar || "https://via.placeholder.com/50"}
              alt={u.name}
              width="40"
              style={{ borderRadius: "50%", marginRight: "10px" }}
            />
            {u.name} ({new Date(u.createdAt).toLocaleDateString()})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;