import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../constants/colors';
import DetailScreen from '../screens/DetailScreen/DetailScreen';
import FavoriteScreen from '../screens/FavoriteScreen/FavoriteScreen';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import RegisterScreen from '../screens/RegisterScreen/RegisterScreen';
import SearchScreen from '../screens/SearchScreen/SearchScreen';
import SplashScreen from '../screens/SplashScreen/SplashScreen';
import WatchlistScreen from '../screens/WatchlistScreen/WatchlistScreen';
import ProtectedScreen from './ProtectedScreen';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home',
            Search: 'search',
            Favorite: 'heart',
            Watchlist: 'bookmark',
            Profile: 'person',
          };
          return <Ionicons name={icons[route.name]} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Favorite">
        {(props) => (
          <ProtectedScreen {...props}>
            <FavoriteScreen {...props} />
          </ProtectedScreen>
        )}
      </Tab.Screen>
      <Tab.Screen name="Watchlist">
        {(props) => (
          <ProtectedScreen {...props}>
            <WatchlistScreen {...props} />
          </ProtectedScreen>
        )}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {(props) => (
          <ProtectedScreen {...props}>
            <ProfileScreen {...props} />
          </ProtectedScreen>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      >
        <RootStack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <RootStack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <RootStack.Screen name="Detail" component={DetailScreen} options={{ title: 'Movie Detail' }} />
        <RootStack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
        <RootStack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
