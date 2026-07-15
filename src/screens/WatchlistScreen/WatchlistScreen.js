import { FlatList, StyleSheet, Text, View } from 'react-native';
import MovieListItem from '../../components/MovieListItem';
import StateView from '../../components/StateView';
import { colors } from '../../constants/colors';
import { useWatchlist } from '../../context/WatchlistContext';

export default function WatchlistScreen({ navigation }) {
  const { watchlist, removeWatchlist } = useWatchlist();
  const openDetail = (movie) => navigation.navigate('Detail', { movieId: movie.id, movie });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Watchlist</Text>
      {watchlist.length === 0 ? (
        <StateView type="empty" title="Watchlist kosong" message="Simpan film dari halaman detail." />
      ) : (
        <FlatList
          data={watchlist}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MovieListItem movie={item} onPress={openDetail} onRemove={removeWatchlist} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 52,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 18,
  },
  list: {
    paddingBottom: 24,
  },
});
