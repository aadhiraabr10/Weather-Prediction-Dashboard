import React from "react";

const SunriseSunset = ({ weather }) => {
  if (!weather) return null;

  const sunrise = new Date(weather.sys.sunrise * 1000);
  const sunset = new Date(weather.sys.sunset * 1000);
  const now = new Date();

  const totalTime = sunset - sunrise;
  const currentTime = now - sunrise;

  let progress = (currentTime / totalTime) * 100;

  if (progress < 0) progress = 0;
  if (progress > 100) progress = 100;

  const formatTime = (time) =>
    time.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <>
      <style>{`
        .sun-card{
          width:100%;
          margin-top:25px;
          padding:30px;
          border-radius:25px;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(20px);
          border:1px solid rgba(255,255,255,.2);
          color:white;
          box-shadow:0 8px 25px rgba(0,0,0,.2);
        }

        .sun-title{
          text-align:center;
          font-size:28px;
          margin-bottom:30px;
          font-weight:bold;
        }

        .time-row{
          display:flex;
          justify-content:space-between;
          margin-bottom:20px;
        }

        .time-box{
          text-align:center;
          flex:1;
        }

        .time-icon{
          font-size:45px;
          margin-bottom:10px;
        }

        .time-label{
          font-size:16px;
          opacity:.8;
        }

        .time-value{
          margin-top:8px;
          font-size:24px;
          font-weight:bold;
        }

        .progress-wrapper{
          margin-top:35px;
        }

        .progress-bar{
          width:100%;
          height:18px;
          border-radius:20px;
          overflow:hidden;
          background:rgba(255,255,255,.2);
        }

        .progress-fill{
          height:100%;
          border-radius:20px;
          background:linear-gradient(
            90deg,
            #ffb347,
            #ffd54f,
            #ff9800
          );
          transition:width .8s ease;
        }

        .progress-text{
          text-align:center;
          margin-top:12px;
          font-size:16px;
          opacity:.9;
        }

        @media(max-width:768px){

          .time-row{
            flex-direction:column;
            gap:20px;
          }

          .sun-title{
            font-size:24px;
          }

        }
      `}</style>

      <div className="sun-card">
        <h2 className="sun-title">
          🌅 Sunrise & Sunset
        </h2>

        <div className="time-row">

          <div className="time-box">
            <div className="time-icon">🌅</div>

            <div className="time-label">
              Sunrise
            </div>

            <div className="time-value">
              {formatTime(sunrise)}
            </div>
          </div>

          <div className="time-box">
            <div className="time-icon">🌇</div>

            <div className="time-label">
              Sunset
            </div>

            <div className="time-value">
              {formatTime(sunset)}
            </div>
          </div>

        </div>

        <div className="progress-wrapper">

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>
          </div>

          <div className="progress-text">
            ☀ Daylight Progress: {progress.toFixed(0)}%
          </div>

        </div>
      </div>
    </>
  );
};

export default SunriseSunset;