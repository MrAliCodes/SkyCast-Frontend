import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow
} from "lucide-react";

const getIcon = (code) => {
  if (code === 0) return Sun;

  if ([1, 2, 3].includes(code))
    return code === 3 ? Cloud : CloudSun;

  if ([45, 48, 51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return CloudRain;

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return CloudSnow;

  return Cloud;
};

function Forecast({ weather }) {
  if (!weather?.daily) return null;

  return (
    <section className="forecast-section">
      <h2>7 Days Forecast</h2>

      <div className="forecast-grid">
        {weather.daily.map((day) => {
          const Icon = getIcon(day.weatherCode);

          return (
            <div className="forecast-card" key={day.date}>
              <p>
                {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { weekday: "short" }
                )}
              </p>

              <Icon size={35} />

              <h3>{Math.round(day.maxTemperature)}°C</h3>

              <span>{Math.round(day.minTemperature)}°C</span>

              <small>
                Sunrise {day.sunrise.split("T")[1]}
              </small>

              <small>
                Sunset {day.sunset.split("T")[1]}
              </small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Forecast;