import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog
} from "lucide-react";

const getWeatherInfo = (code) => {
  if (code === 0) return { text: "Clear Sky", Icon: Sun };

  if ([1, 2].includes(code))
    return { text: "Partly Cloudy", Icon: CloudSun };

  if (code === 3)
    return { text: "Overcast", Icon: Cloud };

  if ([45, 48].includes(code))
    return { text: "Foggy", Icon: CloudFog };

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { text: "Rainy", Icon: CloudRain };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { text: "Snowy", Icon: CloudSnow };

  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", Icon: CloudLightning };

  return { text: "Weather Update", Icon: CloudSun };
};

function WeatherCard({ weather }) {
  if (!weather) return null;

  const { text, Icon } = getWeatherInfo(
    weather.current.weatherCode
  );

  return (
    <section className="weather-card">
      <div className="weather-main">
        <div>
          <p className="weather-label">CURRENT WEATHER</p>

          <h1>
            {weather.city}, {weather.country}
          </h1>

          <p className="weather-condition">{text}</p>

          <div className="temperature">
            {Math.round(weather.current.temperature)}°
            <span>C</span>
          </div>

          <p className="feels-like">
            Feels like {Math.round(weather.current.feelsLike)}°C
          </p>
        </div>

        <div className="weather-icon">
          <Icon size={110} strokeWidth={1.3} />
        </div>
      </div>

      <div className="weather-footer">
        <span>
          {weather.current.isDay ? "Daytime" : "Nighttime"}
        </span>

        <span>
          Updated: {new Date(weather.current.time).toLocaleTimeString(
            "en-US",
            { hour: "2-digit", minute: "2-digit" }
          )}
        </span>
      </div>
    </section>
  );
}

export default WeatherCard;