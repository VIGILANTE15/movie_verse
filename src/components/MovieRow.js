import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import MovieCard from './MovieCard';

export default function MovieRow({ title, data, onMoviePress }) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <FlatList
        data={data}
        horizontal
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MovieCard movie={item} onPress={onMoviePress} />}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 26,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
    paddingHorizontal: 18,
  },
  list: {
    paddingHorizontal: 18,
  },
});
