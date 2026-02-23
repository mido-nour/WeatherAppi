import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { title?: string };

export default function Header({ title = 'Sääappi' }: Props) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 14,
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    backgroundColor: '#f8f8f8',
  },
  title: {
     fontSize: 18, 
     fontWeight: '700' 
    },
});