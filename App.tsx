import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import Header from './components/Header';
import Search from './components/Search';
import WeatherCard from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const { kaupunki, setkaupunki, location, forecast, loading, error } = useWeather('');

  const label =
    location
      ? `${location.name}${location.country ? `, ${location.country}` : ''}`
      : kaupunki.trim();

  const currentTemp = forecast?.current?.temperature_2m ?? null;
  const wind = forecast?.current?.wind_speed_10m ?? null;

  return (
    
    <View style={styles.container}>
    
      <StatusBar style="auto" />

      <Header title="Sää-appi " />

      <Search defaultValue={kaupunki} onChange={setkaupunki} />

      {error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>
            Virhe: {(error as any)?.message ?? String(error)}
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Ladataan ;D </Text>
        </View>
      ) : forecast ? (
        <WeatherCard
          cityLabel={label}
          currentTemp={currentTemp}
          wind={wind}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     flex: 1, 
     backgroundColor: '#fff' 
    },


  center: { 
    padding: 20, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },


  errorText: { 
    color: 'crimson', 
    fontWeight: '700', 
    textAlign: 'center' 
  },

  loadingText: { 
    marginTop: 8 
  },
});



