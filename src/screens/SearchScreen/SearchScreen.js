import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import MovieListItem from '../../components/MovieListItem';
import StateView from '../../components/StateView';
import { colors } from '../../constants/colors';
import { useDebounce } from '../../hooks/useDebounce';
import { searchMovies } from '../../api/tmdb';
import { isNetworkError } from '../../utils/movie';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    const runSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setError('');
        return;
      }

      setLoading(true);
      setError('');
      try {
        const movies = await searchMovies(debouncedQuery);
        setResults(movies);
      } catch (err) {
        setError(isNetworkError(err) ? 'Tidak ada koneksi internet.' : err.message || 'Pencarian gagal.');
      } finally {
        setLoading(false);
      }
    };

    runSearch();
  }, [debouncedQuery]);

  const openDetail = (movie) => navigation.navigate('Detail', { movieId: movie.id, movie });

  return (
    <View style={styles.container}>
      <TextInput
        autoCapitalize="none"
        placeholder="Search movies..."
        placeholderTextColor={colors.mutedText}
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />

      {loading && <StateView message="Mencari film..." />}
      {!loading && error && <StateView type="error" title="Search error" message={error} />}
      {!loading && !error && query.trim() && results.length === 0 && (
        <StateView type="empty" title="Film tidak ditemukan" message="Coba kata kunci lain." />
      )}
      {!loading && !error && !query.trim() && (
        <StateView type="empty" title="Cari film" message="Ketik judul film untuk mulai mencari." />
      )}
      {!loading && !error && results.length > 0 && (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MovieListItem movie={item} onPress={openDetail} />}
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
  input: {
    backgroundColor: colors.input,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    marginBottom: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  list: {
    paddingBottom: 24,
  },
});
