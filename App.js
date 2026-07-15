import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { FavoriteProvider } from './src/context/FavoriteContext';
import { WatchlistProvider } from './src/context/WatchlistContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <FavoriteProvider>
          <WatchlistProvider>
            <StatusBar style="light" />
            <AppNavigator />
          </WatchlistProvider>
        </FavoriteProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
