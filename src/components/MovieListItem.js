import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { posterUrl } from '../utils/movie';

export default function MovieListItem({ movie, onPress, onRemove }) {
  return (
    <TouchableOpacity style={styles.item} activeOpacity={0.85} onPress={() => onPress(movie)}>
      {movie.poster_path ? (
        <Image source={{ uri: posterUrl(movie.poster_path) }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.placeholder]} />
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
        <Text style={styles.meta}>★ {Number(movie.vote_average || 0).toFixed(1)}</Text>
        {!!movie.release_date && <Text style={styles.date}>{movie.release_date}</Text>}
      </View>
      {!!onRemove && (
        <TouchableOpacity style={styles.iconButton} onPress={() => onRemove(movie.id)}>
          <Ionicons name="trash-outline" color={colors.text} size={20} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 8,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 10,
  },
  poster: {
    backgroundColor: colors.input,
    borderRadius: 6,
    height: 90,
    width: 60,
  },
  placeholder: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    color: colors.warning,
    marginTop: 6,
  },
  date: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 4,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
});
