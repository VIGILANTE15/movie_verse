import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StateView from '../../components/StateView';
import { getMovieDetails } from '../../api/tmdb';
import { colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoriteContext';
import { useWatchlist } from '../../context/WatchlistContext';
import { isNetworkError, posterUrl } from '../../utils/movie';

export default function DetailScreen({ navigation, route }) {
  const { movieId, movie: initialMovie } = route.params || {};
  const [movie, setMovie] = useState(initialMovie || null);
  const [loading, setLoading] = useState(!initialMovie);
  const [error, setError] = useState('');
  const { isLoggedIn } = useAuth();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { addWatchlist, removeWatchlist, isInWatchlist } = useWatchlist();

  useEffect(() => {
    const loadDetail = async () => {
      try {
        const detail = await getMovieDetails(movieId || initialMovie.id);
        setMovie(detail);
      } catch (err) {
        setError(isNetworkError(err) ? 'Tidak ada koneksi internet.' : err.message || 'Gagal mengambil detail film.');
      } finally {
        setLoading(false);
      }
    };

    loadDetail();
  }, [movieId, initialMovie]);

  const ensureLogin = () => {
    if (!isLoggedIn) {
      navigation.navigate('Login');
      return false;
    }
    return true;
  };

  const toggleFavorite = async () => {
    if (!ensureLogin()) return;
    if (isFavorite(movie.id)) await removeFavorite(movie.id);
    else await addFavorite(movie);
  };

  const toggleWatchlist = async () => {
    if (!ensureLogin()) return;
    if (isInWatchlist(movie.id)) await removeWatchlist(movie.id);
    else await addWatchlist(movie);
  };

  if (loading) return <StateView message="Mengambil detail film..." />;
  if (error || !movie) return <StateView type="error" title="Detail tidak tersedia" message={error} />;

  const favoriteActive = isFavorite(movie.id);
  const watchlistActive = isInWatchlist(movie.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {movie.poster_path ? (
        <Image source={{ uri: posterUrl(movie.poster_path) }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.placeholder]} />
      )}
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.meta}>
        ★ {Number(movie.vote_average || 0).toFixed(1)} • {movie.release_date || 'Unknown date'}
      </Text>
      {!!movie.genres?.length && (
        <Text style={styles.genres}>{movie.genres.map((genre) => genre.name).join(', ')}</Text>
      )}
      <Text style={styles.overview}>{movie.overview || 'No overview available.'}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.action, favoriteActive && styles.activeAction]} onPress={toggleFavorite}>
          <Ionicons name={favoriteActive ? 'heart' : 'heart-outline'} color={colors.text} size={20} />
          <Text style={styles.actionText}>{favoriteActive ? 'Favorited' : 'Favorite'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.action, watchlistActive && styles.activeAction]} onPress={toggleWatchlist}>
          <Ionicons name={watchlistActive ? 'bookmark' : 'bookmark-outline'} color={colors.text} size={20} />
          <Text style={styles.actionText}>{watchlistActive ? 'Saved' : 'Watchlist'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    padding: 18,
  },
  poster: {
    alignSelf: 'center',
    backgroundColor: colors.card,
    borderRadius: 8,
    height: 420,
    width: '100%',
  },
  placeholder: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 18,
  },
  meta: {
    color: colors.warning,
    fontSize: 14,
    marginTop: 8,
  },
  genres: {
    color: colors.mutedText,
    fontSize: 14,
    marginTop: 8,
  },
  overview: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  action: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  activeAction: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionText: {
    color: colors.text,
    fontWeight: '800',
    marginLeft: 8,
  },
});
