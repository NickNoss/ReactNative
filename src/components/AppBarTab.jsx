import { Link } from 'react-router-native';
import { Text, StyleSheet } from 'react-native';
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

const AppBarTab = ({ title, to }) => {
  return (
    <Link to={to} style={styles.tab}>
      <Text style={styles.text}>{title}</Text>
    </Link>
  );
};

export default AppBarTab;