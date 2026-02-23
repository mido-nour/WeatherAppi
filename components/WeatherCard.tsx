import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  cityLabel: string;
  currentTemp?: number | null;
  wind?: number | null;
};

export default function WeatherCard(props: Props) {
  const { cityLabel, currentTemp, wind } = props;
  let advice = '';

  if 
  (typeof currentTemp === 'number') {
    if 
    (currentTemp < 0) advice = ' liian kylmä pistä vaateita päällä';
    else if 
    (currentTemp < 10) advice = 'parempi jos käytät taikki kiitos';
    else if 
    (currentTemp < 20) advice = 'aika yes sää usko minua';
    else if 
    (currentTemp >= 25) advice = ' kyllä kumma sää kanata pidä T-paida';
    
    else advice = 'paras sää';
  }

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{cityLabel}</Text>

      <Text style={styles.big}>
        Lämpötila nyt: {currentTemp ?? '—'}°C
      </Text>

      <Text style={styles.meta}>
        Tuuli: {wind ?? '—'} m/s
      </Text>

      {advice ? <Text style={styles.note}>{advice}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#111',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
  },
  city: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color:'#fff',
  },
  big: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    color: '#fff',
  },
  meta: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 10,
  },
  note: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '700',
    color: '#4ade80'
  },
});