import React from "react";
import {
  FaUmbrella,
  FaSun,
  FaRunning,
  FaSnowflake,
  FaCloud,
  FaBolt,
} from "react-icons/fa";

const AdviceCard = ({ weather }) => {
  if (!weather) return null;

  const condition = weather.weather[0].main;

  let icon = <FaCloud />;
  let title = "";
  let advice = "";

  switch (condition) {
    case "Clear":
      icon = <FaSun />;
      title = "Sunny Day";
      advice =
        "Perfect for outdoor activities. Wear sunglasses, drink plenty of water, and don't forget sunscreen.";
      break;

    case "Clouds":
      icon = <FaCloud />;
      title = "Cloudy";
      advice =
        "A pleasant day for a walk or jogging. Great weather for spending time outside.";
      break;

    case "Rain":
    case "Drizzle":
      icon = <FaUmbrella />;
      title = "Rainy";
      advice =
        "Carry an umbrella, wear waterproof shoes, and drive carefully on wet roads.";
      break;

    case "Snow":
      icon = <FaSnowflake />;
      title = "Snowy";
      advice =
        "Dress warmly with gloves and a jacket. Watch out for slippery surfaces.";
      break;

    case "Thunderstorm":
      icon = <FaBolt />;
      title = "Thunderstorm";
      advice =
        "Stay indoors, unplug sensitive electronics, and avoid open areas.";
      break;

    default:
      icon = <FaRunning />;
      title = "Enjoy Your Day";
      advice =
        "Have a wonderful day and stay safe wherever you go.";
  }

  return (<>
      <style>{`
        .advice-card{
          margin-top:25px;
          padding:30px;
          border-radius:25px;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(20px);
          color:white;
          text-align:center;
          border:1px solid rgba(255,255,255,.2);
          box-shadow:0 8px 30px rgba(0,0,0,.2);
        }

        .advice-icon{
          font-size:55px;
          color:#FFD54F;
          margin-bottom:15px;
        }

        .advice-card h2{
          margin-bottom:15px;
        }

        .advice-card p{
          font-size:18px;
          line-height:1.7;
          opacity:.95;
        }

        .tips{
          display:flex;
          justify-content:center;
          flex-wrap:wrap;
          gap:12px;
          margin-top:25px;
        }

        .tip{
          background:rgba(255,255,255,.15);
          padding:10px 18px;
          border-radius:30px;
          font-size:14px;
        }
      `}</style>

      <div className="advice-card">
        <div className="advice-icon">
          {icon}
        </div>

        <h2>{title}</h2>

        <p>{advice}</p>

        <div className="tips">
          <div className="tip">
            💧 Stay Hydrated
          </div>

          <div className="tip">
            🌡 Check Temperature
          </div>

          <div className="tip">
            🧥 Dress Comfortably
          </div>

          <div className="tip">
            😊 Have a Great Day
          </div>
        </div>
      </div>
    </>
  );
};

export default AdviceCard;