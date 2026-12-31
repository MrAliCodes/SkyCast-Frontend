import {
  Droplets,
  Wind,
  Thermometer,
  CloudRain
} from "lucide-react";

function WeatherDetails({ weather }) {
  if (!weather) return null;

  const details = [
    {
      title: "Humidity",
      value: `${weather.current.humidity}%`,
      icon: Droplets
    },
    {
      title: "Wind Speed",
      value: `${weather.current.windSpeed} km/h`,
      icon: Wind
    },
    {
      title: "Feels Like",
      value: `${weather.current.feelsLike}°C`,
      icon: Thermometer
    },
    {
      title: "Precipitation",
      value: `${weather.current.precipitation} mm`,
      icon: CloudRain
    }
  ];

  return (
    <section className="details-section">
      <h2>Weather Details</h2>

      <div className="details-grid">
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div className="detail-card" key={item.title}>
              <div className="detail-icon">
                <Icon size={25} />
              </div>

              <p>{item.title}</p>

              <h3>{item.value}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeatherDetails;