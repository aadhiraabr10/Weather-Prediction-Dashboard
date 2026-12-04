import React from "react";

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <>
      <style>{`
        .forecast-card{
          margin-top:25px;
          padding:25px;
          border-radius:25px;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(20px);
          color:white;
        }

        .forecast-title{
          margin-bottom:20px;
          text-align:center;
        }

        .forecast-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(130px,1fr));
          gap:15px;
        }

        .forecast-item{
          background:rgba(255,255,255,.1);
          border-radius:20px;
          padding:15px;
          text-align:center;
          transition:.3s;
        }

        .forecast-item:hover{
          transform:translateY(-5px);
        }

        .forecast-item img{
          width:60px;
        }

        .day{
          font-weight:bold;
          margin-bottom:10px;
        }

        .temp{
          font-size:22px;
          font-weight:bold;
        }
      `}</style>

      <div className="forecast-card">
        <h2 className="forecast-title">
          📅 5 Day Forecast
        </h2>

        <div className="forecast-grid">
          {dailyForecast.slice(0, 5).map((day, index) => (
            <div className="forecast-item" key={index}>
              <div className="day">
                {new Date(day.dt * 1000).toLocaleDateString(
                  "en-US",
                  { weekday: "short" }
                )}
              </div>

              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt=""
              />

              <div className="temp">
                {Math.round(day.main.temp)}°C
              </div>

              <p>{day.weather[0].main}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Forecast;