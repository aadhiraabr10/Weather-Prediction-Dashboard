import React from "react";

const UVIndex = ({ uv = 6.5 }) => {
  const getLevel = () => {
    if (uv <= 2)
      return {
        text: "Low",
        color: "#4CAF50",
      };

    if (uv <= 5)
      return {
        text: "Moderate",
        color: "#FFC107",
      };

    if (uv <= 7)
      return {
        text: "High",
        color: "#FF9800",
      };

    if (uv <= 10)
      return {
        text: "Very High",
        color: "#F44336",
      };

    return {
      text: "Extreme",
      color: "#9C27B0",
    };
  };

  const data = getLevel();

  return (
    <>
      <style>{`
        .uv-card{
          margin-top:25px;
          padding:25px;
          border-radius:25px;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(20px);
          text-align:center;
          color:white;
        }

        .uv-number{
          font-size:60px;
          font-weight:bold;
          margin:15px 0;
        }

        .uv-badge{
          display:inline-block;
          padding:10px 20px;
          border-radius:30px;
          font-weight:bold;
        }

        .uv-tip{
          margin-top:15px;
          opacity:.9;
        }
      `}</style>

      <div className="uv-card">
        <h2>☀ UV Index</h2>

        <div
          className="uv-number"
          style={{
            color: data.color,
          }}
        >
          {uv}
        </div>

        <div
          className="uv-badge"
          style={{
            background: data.color,
          }}
        >
          {data.text}
        </div>

        <p className="uv-tip">
          🧴 Use sunscreen and wear sunglasses.
        </p>
      </div>
    </>
  );
};

export default UVIndex;