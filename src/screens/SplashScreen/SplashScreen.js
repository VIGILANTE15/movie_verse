import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';

export default function SplashScreen({ navigation }) {
  const { initializing } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!initializing) {
        navigation.replace('MainTabs');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [initializing, navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MovieVerse</Text>
      <Text style={styles.tagline}>Explore movies you love</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
  },
  logo: {
    color: colors.primary,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 0,
  },
  tagline: {
    color: colors.mutedText,
    fontSize: 15,
    marginTop: 10,
  },
});
