import React, { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import ResultCard from "../components/ResultCard";
import Loader from "../components/Loader";
import TrendChart from "../components/TrendChart";

export default function Home() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSearch = async (keyword) => {
    setLoading(true);
    setResult(null);
    setStatusMessage("");

    try {
      setTimeout(() => {
        const fakeResult = {
          trend: "Viral",
          isCorrect: Math.random() > 0.5, // ✅ FIXED HERE
          regions: ["Tamil Nadu", "Kerala", "Chennai"],
          users: ["@news1", "@alerts", "@user123"],
          timeline: [
            { time: "10AM", count: 5 },
            { time: "11AM", count: 15 },
            { time: "12PM", count: 30 }
          ]
        };

        setResult(fakeResult);
        setLoading(false);

        if (fakeResult.isCorrect) {
          setStatusMessage("✔ The given news is CORRECT");
        } else {
          setStatusMessage("❌ The given news is WRONG");
        }

      }, 1500);

    } catch (err) {
      alert("Error");
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Social Media Analyzer</h1>
      <p>Track trends, detect viral content & control misinformation</p>

      <SearchBar onSearch={handleSearch} />

      {loading && <Loader />}

      {statusMessage && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "18px",
            color: statusMessage.includes("✔") ? "green" : "red",
            backgroundColor: statusMessage.includes("✔") ? "#e6ffe6" : "#ffe6e6",
            border: `1px solid ${statusMessage.includes("✔") ? "green" : "red"}`
          }}
        >
          {statusMessage}
        </div>
      )}

      {result && (
        <>
          <ResultCard data={result} />
          <TrendChart data={result.timeline} />
        </>
      )}
    </div>
  );
}