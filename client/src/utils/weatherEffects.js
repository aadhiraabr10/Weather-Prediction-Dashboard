import React, { useEffect } from "react";

const WeatherEffects = ({ condition }) => {
  useEffect(() => {
    if (document.getElementById("weather-effects-style")) return;

    const style = document.createElement("style");
    style.id = "weather-effects-style";

    style.innerHTML = `
.effects{
position:absolute;
top:0;
left:0;
width:100%;
height:100%;
overflow:hidden;
pointer-events:none;
z-index:0;
}

/* ================= SUN ================= */

.sun{
position:absolute;
top:60px;
right:100px;
width:120px;
height:120px;
background:#FFD54F;
border-radius:50%;
box-shadow:0 0 80px #FFD54F;
animation:pulse 3s infinite ease-in-out;
}

.sun-rays{
position:absolute;
top:20px;
right:60px;
width:200px;
height:200px;
border:3px solid rgba(255,255,255,.35);
border-radius:50%;
animation:rotate 20s linear infinite;
}

@keyframes rotate{
from{transform:rotate(0deg);}
to{transform:rotate(360deg);}
}

@keyframes pulse{
0%,100%{transform:scale(1);}
50%{transform:scale(1.12);}
}

/* ================= CLOUDS ================= */

.cloud{
position:absolute;
width:220px;
height:70px;
background:white;
opacity:.45;
border-radius:100px;
}

.cloud::before{
content:"";
position:absolute;
width:90px;
height:90px;
background:white;
border-radius:50%;
left:20px;
top:-40px;
}

.cloud::after{
content:"";
position:absolute;
width:110px;
height:110px;
background:white;
border-radius:50%;
right:25px;
top:-50px;
}

.cloud1{
top:80px;
animation:cloudMove 28s linear infinite;
}

.cloud2{
top:170px;
animation:cloudMove 38s linear infinite;
}

.cloud3{
top:280px;
animation:cloudMove 48s linear infinite;
}

@keyframes cloudMove{
from{left:-250px;}
to{left:110%;}
}

/* ================= RAIN ================= */

.drop{
position:absolute;
top:-20px;
width:2px;
height:20px;
background:#9ED8FF;
animation:rain linear infinite;
opacity:.9;
}

@keyframes rain{
to{
transform:translateY(120vh);
}
}

/* ================= SNOW ================= */

.flake{
position:absolute;
top:-20px;
width:8px;
height:8px;
background:white;
border-radius:50%;
animation:snow 8s linear infinite;
}

@keyframes snow{
to{
transform:translateY(120vh) translateX(30px);
}
}

/* ================= LIGHTNING ================= */

.lightning{
position:absolute;
inset:0;
animation:flash 6s infinite;
}

@keyframes flash{
0%,92%,100%{
background:transparent;
}

93%,95%{
background:white;
opacity:.45;
}
}

/* ================= FOG ================= */

.fog{
position:absolute;
width:150%;
height:180px;
background:rgba(255,255,255,.18);
filter:blur(35px);
}

.fog1{
top:120px;
animation:fog1 30s linear infinite;
}

.fog2{
top:320px;
animation:fog2 35s linear infinite;
}

@keyframes fog1{
from{left:-50%;}
to{left:0;}
}

@keyframes fog2{
from{left:0;}
to{left:-50%;}
}
`;

    document.head.appendChild(style);

    return () => {
      style.remove();
    };
  }, []);

  switch (condition) {
    case "Clear":
      return (
        <div className="effects">
          <div className="sun"></div>
          <div className="sun-rays"></div>
        </div>
      );

    case "Clouds":
      return (
        <div className="effects">
          <div className="cloud cloud1"></div>
          <div className="cloud cloud2"></div>
          <div className="cloud cloud3"></div>
        </div>
      );

    case "Rain":
    case "Drizzle":
      return (
        <div className="effects">
          {[...Array(150)].map((_, i) => (
            <span
              key={i}
              className="drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.8 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      );

    case "Snow":
      return (
        <div className="effects">
          {[...Array(100)].map((_, i) => (
            <span
              key={i}
              className="flake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      );

    case "Thunderstorm":
      return (
        <div className="effects">
          <div className="lightning"></div>

          {[...Array(120)].map((_, i) => (
            <span
              key={i}
              className="drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.7 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      );

    case "Mist":
    case "Fog":
    case "Haze":
    case "Smoke":
    case "Dust":
    case "Sand":
    case "Ash":
      return (
        <div className="effects">
          <div className="fog fog1"></div>
          <div className="fog fog2"></div>
        </div>
      );

    default:
      return null;
  }
};

export default WeatherEffects;