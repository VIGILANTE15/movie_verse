const baseConfig = require('./app.json');

module.exports = {
  ...baseConfig.expo,
  userInterfaceStyle: 'dark',
  android: {
    ...baseConfig.expo.android,
    package: 'com.rakat.movieverse',
  },
  ios: {
    ...baseConfig.expo.ios,
    bundleIdentifier: 'com.rakat.movieverse',
  },
  extra: {
    tmdbApiKey: process.env.TMDB_API_KEY || process.env.EXPO_PUBLIC_TMDB_API_KEY || '',
  },
};
