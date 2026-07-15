import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import MovieRow from '../../components/MovieRow';
import StateView from '../../components/StateView';
import { colors } from '../../constants/colors';
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '../../api/tmdb';
import { isNetworkError } from '../../utils/movie';

export default function HomeScreen({ navigation }) {
  const [sections, setSections] = useState({ popular: [], topRated: [], upcoming: [] });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadMovies = useCallback(async () => {
    setError('');
    try {
      const [popular, topRated, upcoming] = await Promise.all([
        getPopularMovies(),
        getTopRatedMovies(),
        getUpcomingMovies(),
      ]);
      setSections({ popular, topRated, upcoming });
    } catch (err) {
      setError(isNetworkError(err) ? 'Tidak ada koneksi internet.' : err.message || 'Gagal mengambil data film.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  const openDetail = (movie) => navigation.navigate('Detail', { movieId: movie.id, movie });

  if (loading) return <StateView message="Mengambil film dari TMDB..." />;

  if (error) {
    return (
      <StateView
        type="error"
        title="MovieVerse belum bisa memuat film"
        message={error}
        actionLabel="Coba Lagi"
        onAction={() => {
          setLoading(true);
          loadMovies();
        }}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl tintColor={colors.primary} refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadMovies(); }} />}
    >
      <View style={styles.header}>
        <Text style={styles.brand}>MovieVerse</Text>
        <Text style={styles.subtitle}>Discover popular, top rated, and upcoming movies.</Text>
      </View>
      <MovieRow title="Popular Movies" data={sections.popular} onMoviePress={openDetail} />
      <MovieRow title="Top Rated Movies" data={sections.topRated} onMoviePress={openDetail} />
      <MovieRow title="Upcoming Movies" data={sections.upcoming} onMoviePress={openDetail} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    paddingTop: 52,
  },
  brand: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 14,
    marginTop: 6,
  },
});
