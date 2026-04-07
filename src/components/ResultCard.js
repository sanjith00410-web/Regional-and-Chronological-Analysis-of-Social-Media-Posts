import React from "react";

export default function ResultCard({ data }) {
  if (!data) return null;

  const isCorrect = data.isCorrect;

  return (
    <div
      className="card"
      style={{
        padding: "20px",
        borderRadius: "12px",
        backgroundColor: isCorrect ? "#d4edda" : "#f8d7da",
        border: `2px solid ${isCorrect ? "green" : "red"}`,
        color: "#000", // 🔥 FORCE DARK TEXT
      }}
    >
      <h2 style={{ color: "#000" }}>{data.trend}</h2>

      {/* ✅ STATUS TEXT FIX */}
      <p
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          color: isCorrect ? "green" : "red",
        }}
      >
        Status: {isCorrect ? "✔ Correct News" : "❌ Wrong News"}
      </p>

      <h3 style={{ color: "#000" }}>Regions</h3>
      <ul>
        {data.regions?.map((r, i) => (
          <li key={i} style={{ color: "#000" }}>
            {r}
          </li>
        ))}
      </ul>

      <h3 style={{ color: "#000" }}>Top Users</h3>
      <ul>
        {data.users?.map((u, i) => (
          <li key={i} style={{ color: "#000" }}>
            {u}
          </li>
        ))}
      </ul>
    </div>
  );
}