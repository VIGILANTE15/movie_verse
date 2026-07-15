import { FlatList, StyleSheet, Text, View } from 'react-native';
import MovieListItem from '../../components/MovieListItem';
import StateView from '../../components/StateView';
import { colors } from '../../constants/colors';
import { useFavorites } from '../../context/FavoriteContext';

export default function FavoriteScreen({ navigation }) {
  const { favorites, removeFavorite } = useFavorites();
  const openDetail = (movie) => navigation.navigate('Detail', { movieId: movie.id, movie });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorite Movies</Text>
      {favorites.length === 0 ? (
        <StateView type="empty" title="Belum ada favorite" message="Tambahkan film dari halaman detail." />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MovieListItem movie={item} onPress={openDetail} onRemove={removeFavorite} />}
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
