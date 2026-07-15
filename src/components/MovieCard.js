import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';
import { posterUrl } from '../utils/movie';

export default function MovieCard({ movie, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => onPress(movie)}>
      {movie.poster_path ? (
        <Image source={{ uri: posterUrl(movie.poster_path) }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.placeholder]}>
          <Text style={styles.placeholderText}>No Poster</Text>
        </View>
      )}
      <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
      <Text style={styles.rating}>★ {Number(movie.vote_average || 0).toFixed(1)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginRight: 14,
    width: 132,
  },
  poster: {
    backgroundColor: colors.card,
    borderRadius: 8,
    height: 198,
    width: 132,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.mutedText,
    fontSize: 12,
  },
  title: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
    minHeight: 34,
  },
  rating: {
    color: colors.warning,
    fontSize: 12,
    marginTop: 4,
  },
});
