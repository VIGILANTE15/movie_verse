import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoriteContext';
import { useWatchlist } from '../../context/WatchlistContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const { watchlist } = useWatchlist();

  const handleLogout = async () => {
    await logout();
    Alert.alert('Logout berhasil', 'Anda kembali menggunakan MovieVerse sebagai guest.');
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.panel}>
        <Text style={styles.label}>Nama</Text>
        <Text style={styles.value}>{user?.name}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>
      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{favorites.length}</Text>
          <Text style={styles.statLabel}>Favorite</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{watchlist.length}</Text>
          <Text style={styles.statLabel}>Watchlist</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    padding: 18,
    paddingTop: 52,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 18,
  },
  panel: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 18,
  },
  label: {
    color: colors.mutedText,
    fontSize: 12,
    marginBottom: 4,
    marginTop: 10,
  },
  value: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 8,
    flex: 1,
    padding: 18,
  },
  statNumber: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.text,
    marginTop: 4,
  },
  logoutButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: 22,
    paddingVertical: 14,
  },
  logoutText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
});
