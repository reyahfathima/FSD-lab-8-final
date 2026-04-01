import React, { useEffect, useState } from "react";
import axios from "axios";

function MarketCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSentiment = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sentiment");
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching sentiment:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentiment();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center" }}>Loading market data...</div>;
  }

  if (!data) {
    return <div style={{ textAlign: "center" }}>No data available</div>;
  }

  const isNegative = data.sentiment === "Negative";

  return (
    <div
      style={{
        backgroundColor: isNegative ? "#ff4d4d" : "#2ecc71",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        width: "350px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        fontFamily: "Arial",
      }}
    >
      <h2>{data.topic}</h2>

      <p style={{ fontSize: "14px", marginBottom: "10px" }}>
        <strong>Latest News:</strong>
      </p>

      <p style={{ fontStyle: "italic", marginBottom: "15px" }}>
        "{data.headline}"
      </p>

      <p>
        <strong>Sentiment:</strong> {data.sentiment}
      </p>

      <h3 style={{ marginTop: "15px" }}>{data.message}</h3>

      {/* Refresh Button */}
      <button
        onClick={fetchSentiment}
        style={{
          marginTop: "15px",
          padding: "10px 15px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: "white",
          color: isNegative ? "#ff4d4d" : "#2ecc71",
          fontWeight: "bold",
        }}
      >
        Refresh
      </button>
    </div>
  );
}

export default MarketCard;