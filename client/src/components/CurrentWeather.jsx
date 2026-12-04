import React from "react";
import {
  FaTemperatureHigh,
  FaTint,
  FaWind,
  FaEye,
  FaCompressArrowsAlt,
  FaCloud,
} from "react-icons/fa";

const CurrentWeather = ({ weather }) => {
  if (!weather) return null;

  return (
    <>
      <style>{`
        .weather-card{
          width:100%;
          margin-top:25px;
          padding:30px;
          border-radius:25px;
          background:rgba(255,255,255,0.15);
          backdrop-filter:blur(20px);
          border:1px solid rgba(255,255,255,.2);
          color:white;
          text-align:center;
          box-shadow:0 8px 30px rgba(0,0,0,.2);
        }

        .weather-card img{
          width:120px;
        }

        .city{
          font-size:30px;
          font-weight:bold;
        }

        .temp{
          font-size:65px;
          font-weight:bold;
          margin:10px 0;
        }

        .desc{
          font-size:22px;
          text-transform:capitalize;
          margin-bottom:25px;
        }

        .details{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
          gap:15px;
          margin-top:20px;
        }

        .detail-card{
          background:rgba(255,255,255,.1);
          padding:18px;
          border-radius:18px;
        }

        .detail-card svg{
          font-size:28px;
          margin-bottom:8px;
          color:#FFD54F;
        }

        .detail-title{
          font-size:14px;
          opacity:.8;
        }

        .detail-value{
          font-size:22px;
          font-weight:bold;
          margin-top:5px;
        }

        @media(max-width:768px){

          .temp{
            font-size:50px;
          }

          .city{
            font-size:24px;
          }

        }
      `}</style>

      <div className="weather-card">
        <h2 className="city">
          📍 {weather.name}, {weather.sys.country}
        </h2>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt=""
        />

        <div className="temp">
          {Math.round(weather.main.temp)}°
        </div>

        <div className="desc">
          {weather.weather[0].description}
        </div>

        <div className="details">
          <div className="detail-card">
            <FaTemperatureHigh />
            <div className="detail-title">
              Feels Like
            </div>
            <div className="detail-value">
              {Math.round(weather.main.feels_like)}°C
            </div>
          </div>

          <div className="detail-card">
            <FaTint />
            <div className="detail-title">
              Humidity
            </div>
            <div className="detail-value">
              {weather.main.humidity}%
            </div>
          </div>

          <div className="detail-card">
            <FaWind />
            <div className="detail-title">
              Wind
            </div>
            <div className="detail-value">
              {weather.wind.speed} m/s
            </div>
          </div>

          <div className="detail-card">
            <FaCompressArrowsAlt />
            <div className="detail-title">
              Pressure
            </div>
            <div className="detail-value">
              {weather.main.pressure} hPa
            </div>
          </div>

          <div className="detail-card">
            <FaEye />
            <div className="detail-title">
              Visibility
            </div>
            <div className="detail-value">
              {(weather.visibility / 1000).toFixed(1)} km
            </div>
          </div>

          <div className="detail-card">
            <FaCloud />
            <div className="detail-title">
              Clouds
            </div>
            <div className="detail-value">
              {weather.clouds.all}%
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CurrentWeather;