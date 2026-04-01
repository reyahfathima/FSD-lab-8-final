import React, { useEffect, useState } from "react";
import axios from "axios";

function MarketCard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/sentiment")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!data) return <div>Loading...</div>;

  const isNegative = data.sentiment === "Negative";

  return (
    <div
      style={{
        backgroundColor: isNegative ? "#ff4d4d" : "#4CAF50",
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "300px",
        textAlign: "center",
      }}
    >
      <h2>{data.topic}</h2>
      <p>Sentiment: {data.sentiment}</p>
      <h3>{data.message}</h3>
    </div>
  );
}

export default MarketCard;