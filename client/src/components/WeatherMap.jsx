import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeMap({ lat, lon }) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lon], 10, {
      animate: true,
    });
  }, [lat, lon, map]);

  return null;
}

const WeatherMap = ({ weather }) => {
  if (!weather) return null;

  const lat = weather.coord.lat;
  const lon = weather.coord.lon;

  return (
    <>
      <style>{`
      .map-card{

        margin-top:25px;
        padding:25px;

        border-radius:25px;

        background:rgba(255,255,255,.15);

        backdrop-filter:blur(20px);

        border:1px solid rgba(255,255,255,.2);

        color:white;

        box-shadow:0 10px 25px rgba(0,0,0,.2);

      }

      .map-title{

        text-align:center;

        margin-bottom:20px;

        font-size:28px;

        font-weight:bold;

      }

      .map-container{

        width:100%;

        height:450px;

        border-radius:20px;

        overflow:hidden;

      }

      .leaflet-container{

        width:100%;

        height:100%;

        border-radius:20px;

      }

      .info{

        display:grid;

        grid-template-columns:repeat(auto-fit,minmax(170px,1fr));

        gap:15px;

        margin-top:20px;

      }

      .info-box{

        background:rgba(255,255,255,.12);

        padding:18px;

        border-radius:18px;

        text-align:center;

      }

      .info-box h3{

        margin-bottom:10px;

        font-size:16px;

      }

      .info-box p{

        font-size:22px;

        font-weight:bold;

      }

      @media(max-width:768px){

        .map-container{

          height:320px;

        }

      }

      `}</style>

      <div className="map-card">

        <h2 className="map-title">
          🗺 Weather Location
        </h2>

        <div className="map-container">

          <MapContainer
            center={[lat, lon]}
            zoom={10}
            scrollWheelZoom={true}
          >

            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <ChangeMap
              lat={lat}
              lon={lon}
            />

            <Marker position={[lat, lon]}>

              <Popup>

                <b>{weather.name}</b>

                <br />

                🌡 {Math.round(weather.main.temp)}°C

                <br />

                💧 {weather.main.humidity}%

                <br />

                💨 {weather.wind.speed} m/s

                <br />

                ☁ {weather.weather[0].description}

              </Popup>

            </Marker>

          </MapContainer>

        </div>

        <div className="info">

          <div className="info-box">
            <h3>Latitude</h3>
            <p>{lat}</p>
          </div>

          <div className="info-box">
            <h3>Longitude</h3>
            <p>{lon}</p>
          </div>

          <div className="info-box">
            <h3>City</h3>
            <p>{weather.name}</p>
          </div>

          <div className="info-box">
            <h3>Country</h3>
            <p>{weather.sys.country}</p>
          </div>

        </div>

      </div>
    </>
  );
};

export default WeatherMap;