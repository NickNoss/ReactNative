import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const formatCount = (count) => (count >= 1000 ? (count / 1000).toFixed(1) + 'k' : count.toString());

const RepositoryStats = ({ item }) => {
  return (
    <View style={styles.container}>
      <Stat label="Stars" value={item.stargazersCount} />
      <Stat label="Forks" value={item.forksCount} />
      <Stat label="Reviews" value={item.reviewCount} />
      <Stat label="Rating" value={item.ratingAverage} />
    </View>
  );
};

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <Text style={styles.statCount}>{formatCount(value)}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center' },
  statCount: { fontWeight: 'bold' },
  statLabel: { color: '#586069' },
});

export default RepositoryStats;