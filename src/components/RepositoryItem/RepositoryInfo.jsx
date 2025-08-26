import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import theme from '../../theme';

const RepositoryInfo = ({ item }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.ownerAvatarUrl }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.fullName}>{item.fullName}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.languageTag}>
          <Text style={styles.languageText}>{item.language}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 10 },
  avatar: { width: 50, height: 50, borderRadius: 5, marginRight: 15 },
  info: { flex: 1, flexShrink: 1 },
  fullName: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  description: { color: '#586069', marginBottom: 6 },
  languageTag: { backgroundColor: theme.colors.primary, alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4 },
  languageText: { color: 'white', fontWeight: 'bold' },
});

export default RepositoryInfo;