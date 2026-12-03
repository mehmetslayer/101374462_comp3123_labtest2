# Weather Forecast – COMP 3123 Lab Test 2

- **Student ID:** 101374462
- **Live demo:** https://101374462-comp3123-labtest2.vercel.app
- **Repository:** https://github.com/mehmetslayer/101374462_comp3123_labtest2

A React weather app that shows the current weather and a short daily forecast for any city. Users can search by city, pick a quick city, and switch between °C and °F. The background theme changes with the current weather condition (clear, clouds, rain, storm, snow, night).

## API used

[OpenWeatherMap](https://openweathermap.org/api) (free tier):

| Endpoint | Purpose |
| --- | --- |
| `GET /data/2.5/weather?q={city}&appid={key}&units=metric` | Current weather |
| `GET /data/2.5/forecast?q={city}&appid={key}&units=metric` | 5-day / 3-hour forecast (one entry per day is shown) |

Weather icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## Features

- Search any city (live search with debounce, or press Search)
- Quick city buttons (Toronto, Vancouver, London, Istanbul, Tokyo)
- °C / °F toggle
- Current weather card with day, date, location, icon, temperature, condition and feels like
- 5-day forecast with icons
- Detail panel: humidity, wind, pressure, min/max temperature, cloudiness, visibility, sunrise, sunset, coordinates
- Background theme that changes with the weather condition
- Loading and error states (e.g. city not found)
- Responsive layout for mobile

## Tech stack

- React + Vite
- Axios for HTTP requests
- RxJS for the search stream
- Google Fonts (Montserrat), plain CSS

## How React concepts are used

- **State (`useState`)** – weather data, forecast, loading, error, temperature unit, search input.
- **Effects (`useEffect`)** – subscribes to the RxJS search stream on mount, loads Toronto by default, and unsubscribes on unmount.
- **Props** – `App` passes data and callbacks down to `SearchBar`, `CurrentWeather`, `Forecast` and `WeatherDetails`.
- **RxJS observables** – a `Subject` receives search terms; the pipe uses `debounceTime`, `distinctUntilChanged` and `switchMap` (cancels stale requests). Axios promises are wrapped with `from()` and combined with `forkJoin`.

## Project structure

```
src/
  components/
    CurrentWeather.jsx
    Forecast.jsx
    SearchBar.jsx
    WeatherDetails.jsx
  services/
    weatherService.js
  utils/
    format.js
  App.jsx
  App.css
  index.css
  main.jsx
```

## Setup

```bash
git clone https://github.com/mehmetslayer/101374462_comp3123_labtest2.git
cd 101374462_comp3123_labtest2
npm install
```

Create a `.env` file in the project root:

```
VITE_OWM_API_KEY=your_openweathermap_api_key
```

Run the app:

```bash
npm run dev
```

Open http://localhost:5173

## Deployment

Hosted on Vercel: https://101374462-comp3123-labtest2.vercel.app

`VITE_OWM_API_KEY` is set in the Vercel project's environment variables.

## Screenshots

### Home (Toronto)
![Home](screenshots/home.png)

### Searching another city
![Search](screenshots/search.png)

### Fahrenheit mode
![Fahrenheit](screenshots/fahrenheit.png)

### Error state
![Error](screenshots/error.png)

### Postman response
![Postman](screenshots/postman.png)

## Notes / assumptions

- Temperatures are requested in metric; °F is converted on the client.
- The free forecast endpoint returns 3-hour steps, so the entry closest to 12:00 is used for each day.
- Dates and times are shown in the searched city's local time using the `timezone` offset from the API.
- The API key is kept in `.env`, which is not committed to GitHub.