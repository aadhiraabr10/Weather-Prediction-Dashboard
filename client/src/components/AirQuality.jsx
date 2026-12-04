import React from "react";

const AirQuality = ({ aqi }) => {
  if (!aqi) return null;

  const level = aqi.list[0].main.aqi;

  const getAQIInfo = () => {
    switch (level) {
      case 1:
        return {
          text: "Good 😊",
          color: "#4CAF50",
        };
      case 2:
        return {
          text: "Fair 🙂",
          color: "#8BC34A",
        };
      case 3:
        return {
          text: "Moderate 😐",
          color: "#FFC107",
        };
      case 4:
        return {
          text: "Poor 😷",
          color: "#FF9800",
        };
      case 5:
        return {
          text: "Very Poor ☠️",
          color: "#F44336",
        };
      default:
        return {
          text: "Unknown",
          color: "#999",
        };
    }
  };

  const info = getAQIInfo();

  return (
    <>
      <style>{`
        .aqi-card{
          margin-top:25px;
          padding:25px;
          border-radius:25px;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(20px);
          color:white;
          text-align:center;
        }

        .aqi-circle{
          width:120px;
          height:120px;
          border-radius:50%;
          margin:20px auto;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:24px;
          font-weight:bold;
          color:white;
        }

        .aqi-status{
          font-size:22px;
          font-weight:bold;
        }
      `}</style>

      <div className="aqi-card">
        <h2>🌿 Air Quality Index</h2>

        <div
          className="aqi-circle"
          style={{
            background: info.color,
          }}
        >
          {level}
        </div>

        <div className="aqi-status">
          {info.text}
        </div>
      </div>
    </>
  );
};

export default AirQuality;