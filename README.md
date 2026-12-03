# FarmLytics

An AI-powered precision agriculture and smart farm management platform that enables growers to diagnose plant diseases from leaf images, monitor real-time IoT farm telemetry, track scan history, and view localized weather forecasts.

## Screenshots

### AI Plant Disease Analyzer
![AI Plant Disease Analyzer](Images/Screenshot 2026-12-03 140114.png)

### Live Farm Monitoring
![Farm Monitoring](Images/Screenshot 2026-12-03 140154.png)

### Weather Forecast & Scan History
| Weather Forecast | Scan History |
| :---: | :---: |
| ![Weather Forecast](Images/Screenshot 2026-12-03 140305.png) | ![Scan History](Images/Screenshot 2026-12-03 140231.png) |


## Key Features

- **AI Plant Disease Analyzer:** Upload or drag-and-drop leaf photos (`JPG`, `PNG`, `WEBP`) to detect plant diseases and receive actionable treatment recommendations.
- **Real-Time Farm Monitoring:** Live telemetry dashboard tracking automated irrigation status alongside soil moisture, ambient temperature, humidity, light intensity, and rainfall.
- **Scan History:** Searchable archive of past plant diagnoses and treatment progress.
- **Localized Weather Forecast:** Real-time weather conditions, wind speed, viability range, surface temperature, and multi-day forecasts with location search.
- **User Authentication:** Secure account registration, login, and protected routes.

## Tech Stack

- **Frontend:** React, Vite, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## Project Structure

```text
FarmLytics/
├── Backend/
│   ├── config/          # Database and service configurations
│   ├── controllers/     # Route logic for auth, farm telemetry, scans, and weather
│   ├── middleware/      # Authentication and error-handling middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express API endpoints
│   ├── services/        # External API and AI analysis integrations
│   ├── farm.http        # API endpoint test requests
│   ├── package.json
│   └── server.js        # Express server entry point
├── Frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── assets/      # Media and icons
│   │   └── components/  # Farm, History, Home, Login, Profile, ProtectedRoute, Register, Sidebar, Weather
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
