import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import theme from '../theme';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  text: {
    color: theme.colors.textPrimary,
    fontWeight: 'bold',
  },
});

const AppBarTab = ({ title, onPress }) => {
  return (
    <Pressable style={styles.tab} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

export default AppBarTab;