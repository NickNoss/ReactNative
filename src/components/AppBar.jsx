import { View, StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import AppBarTab from './AppBarTab';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBarBackground,
    flexDirection: 'row',
  },
  tab: {
    marginRight: 15
  },
  tabText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }
});

const AppBar = () => {
  return (
    <View style={styles.container}>
      <AppBarTab title="Repositories" to="/" />
      <AppBarTab title="Sign in" to="/signin" />
    </View>
  );
};

export default AppBar;