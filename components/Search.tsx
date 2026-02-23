import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

type Props = {
  defaultValue?: string;
  onChange: (value: string) => void;
};

export default function Search({ defaultValue = '', onChange }: Props) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    onChange(value);
  }, [value, onChange]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="pistä city nimi"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        returnKeyType="search"
        autoCapitalize="words"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 10, paddingTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 9,
    paddingHorizontal: 10,
    height: 40,
  },
});