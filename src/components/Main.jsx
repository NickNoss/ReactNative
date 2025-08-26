import { StyleSheet, View } from 'react-native';
import RepositoryList from './RepositoryList';
import AppBar from './AppBar';

console.log(RepositoryList);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
        <AppBar /> 
      <RepositoryList />
    </View>
  );
};

export default Main;