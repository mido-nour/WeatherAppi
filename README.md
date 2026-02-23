# Weather App

Simple app where user writes a city name and weather result is shown on screen.

## What the app does
- User writes a city name  
- App gets city coordinates  
- App gets current weather from API  
- Shows temperature and wind speed  
- Gives clothing advice based on temperature  
- Shows loading icon while fetching data  
- Shows error message if city is not found  

## Screenshots
Screenshots of the app are in the images folder.

## Used tools
- React Native  
- Expo  
- TypeScript  
- Fetch API  
- Open-Meteo API  

## Files
- App.tsx – main app and UI  
- useWeather.ts – custom hook for weather data  
- WeatherCard.tsx – shows weather info  
- Search.tsx – city input field  
- Header.tsx – app title  
- weatherTypes.ts – TypeScript types  
- buildWeatherurl.ts – builds API URLs  

## Run the app
npm install  
npx expo start  
