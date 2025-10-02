import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreens from './src/screensv2/HomeScreens';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1}}>
        <HomeScreens />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
