# 🌤️ SkyCast – Real-Time Weather Forecast Application

SkyCast is a modern, responsive, and real-time weather forecasting application developed using React.js and ASP.NET Core Web API.

It allows users to search for any city around the world and explore its current weather conditions, local date and time, day/night status, detailed atmospheric information, and a complete 7-day weather forecast.

SkyCast integrates real weather data through the Open-Meteo API to provide an informative and interactive weather experience.

---

## ✨ Features

### 🌍 1. Global City Search
- Search weather information for cities around the world.
- Search cities using the integrated search functionality.
- Fetch location information through the weather API.
- Display weather information for the selected city.

### 🌡️ 2. Current Weather Information
- Current temperature.
- Weather condition and description.
- Feels-like temperature.
- Current weather overview.
- Dynamic weather information based on the selected location.

### 🕒 3. Local Date & Time
- Displays the selected city's local time.
- Shows the local date of the searched location.
- Uses the city's timezone information.
- Automatically updates the local clock.

### ☀️🌙 4. Day & Night Detection
- Automatically detects daytime and nighttime.
- Uses sunrise and sunset information.
- Displays the appropriate day/night weather status.

### 📊 5. Detailed Weather Information
SkyCast provides detailed atmospheric information, including:

- Humidity
- Wind speed
- Wind direction
- Atmospheric pressure
- Cloud coverage
- Precipitation
- Feels-like temperature
- 
### 🌅 7. Sunrise & Sunset
- Displays sunrise time.
- Displays sunset time.
- Provides daily sunlight information for the selected city.

### 🎨 8. Modern User Interface
- Modern and professional design.
- Responsive layout.
- Reusable React components.
- Lucide React icons.
- Clean weather dashboard.
- Organized weather information cards.

### ⚡ 9. Application Experience
- Loading indicators while fetching data.
- Error handling for unsuccessful requests.
- API integration through Axios.
- Dynamic weather updates.
- Client-side navigation using React Router.

---

## 🛠️ Technologies Used

### Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive UI |
| Vite | Development server and build tool |
| Axios | HTTP requests |
| React Router | Client-side routing |
| Lucide React | Icons |

### Backend Technologies

| Technology | Purpose |
|---|---|
| C# | Backend programming |
| ASP.NET Core Web API | REST API development |
| HttpClient | External API communication |
| Swagger / Swashbuckle | API documentation |
| CORS | Frontend-backend communication |

### Weather Data Source

**Open-Meteo API**

- Open-Meteo Geocoding API – City search and location information.
- Open-Meteo Forecast API – Current weather and daily forecast data.

---

## 🏗️ Application Architecture

SkyCast follows a frontend and backend architecture.

```text
                 SKYCAST APPLICATION
                         |
              +----------+----------+
              |                     |
          React UI             ASP.NET Core
          Frontend              Web API
              |                     |
          Axios HTTP          HttpClient
              |                     |
              +----------+----------+
                         |
                    Open-Meteo
                       APIs
                         |
                Real Weather Data
```

## 📂 Frontend Project Structure

```text
skycast-frontend/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── WeatherDetails.jsx
│   │   └── Forecast.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: The structure above describes the main application components; actual filenames may vary as the project evolves.*

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MrAliCodes/SkyCast-Frontend.git
```

### 2. Navigate to Project

```bash
cd SkyCast-Frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:5173
```

**Important:** The ASP.NET Core Web API backend must also be running for the frontend's weather API requests to work.

---

## 🌐 API Integration

SkyCast uses Open-Meteo for real weather information.

**Geocoding API:**

```text
https://geocoding-api.open-meteo.com/v1/search
```

**Weather Forecast API:**

```text
https://api.open-meteo.com/v1/forecast
```

The frontend communicates with the ASP.NET Core Web API, which handles weather-related requests and external API integration.

### Backend API Endpoints

| Endpoint | Description |
|---|---|
| `/api/weather/search` | Search for cities |
| `/api/weather` | Retrieve weather information |

---

## 🎯 Project Objectives

- Build a complete weather forecasting application.
- Provide real-time weather information for global cities.
- Display accurate location-based local date and time.
- Detect daytime and nighttime.
- Present detailed atmospheric information.
- Provide a 7-day weather forecast.
- Develop a responsive and user-friendly interface.
- Practice modern React and ASP.NET Core Web API development.

---

## 👨‍💻 Developer

**Ali Shah**

Full Stack Developer

GitHub: [@MrAliCodes](https://github.com/MrAliCodes)

Project: [SkyCast Frontend](https://github.com/MrAliCodes/SkyCast-Frontend)

---
  🌤️ SkyCast – Your Weather, Your World.
  ⭐ If you like this project, don't forget to give it a star!
