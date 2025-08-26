import React from 'react';
import { View, StyleSheet } from 'react-native';
import RepositoryInfo from './RepositoryInfo';
import RepositoryStats from './RepositoryStats';

const RepositoryItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <RepositoryInfo item={item} />
      <RepositoryStats item={item} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', padding: 15, marginBottom: 10 },
});

export default RepositoryItem;