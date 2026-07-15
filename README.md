# MovieVerse

MovieVerse adalah aplikasi Android berbasis React Native dengan native Android project hasil Expo prebuild. Aplikasi dapat dibuka di Android Studio dan dijalankan melalui tombol Run hijau. Home dan Search bisa digunakan sebagai guest, sedangkan Favorite, Watchlist, dan Profile membutuhkan login lokal.

## Environment

- OpenJDK 21.0.8
- Android Studio versi terbaru
- Node.js LTS
- Expo SDK `~56.0.9`
- React Navigation v7
- Axios
- AsyncStorage
- Android package: `com.rakat.movieverse`

## Install

```bash
cd C:\Users\rakat\AndroidStudioProjects\MovieVerse
npm install
```

## TMDB API Key

Buat API key di TMDB, lalu jalankan Expo dengan environment variable:

```bash
$env:TMDB_API_KEY="your_tmdb_api_key_here"
npx expo start
```

Untuk Expo public env, file `.env` juga bisa memakai:

```env
EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
```

Jika key diganti, restart Expo agar konfigurasi terbaca ulang.

## Menjalankan dari Terminal Expo

```bash
npx expo start
```

Pilihan Android:

- Tekan `a` di terminal Expo untuk membuka emulator Android.
- Atau buka folder `C:\Users\rakat\AndroidStudioProjects\MovieVerse` melalui Android Studio, jalankan emulator, lalu gunakan `npm run android`.

## Menjalankan dari Android Studio

Project native Android berada di:

```text
C:\Users\rakat\AndroidStudioProjects\MovieVerse\android
```

Langkah menjalankan dengan tombol Run hijau:

1. Buka Android Studio.
2. Pilih `Open`, lalu buka folder `C:\Users\rakat\AndroidStudioProjects\MovieVerse\android`.
3. Tunggu Gradle Sync selesai.
4. Buka Device Manager dan jalankan emulator, atau sambungkan HP dengan USB Debugging aktif.
5. Di dropdown konfigurasi Run, pilih `app`.
6. Klik tombol Run hijau.

Debug build sudah dikonfigurasi membawa JavaScript bundle lokal, jadi tombol Run hijau dapat membuka aplikasi tanpa menjalankan Metro secara manual.

Jika ingin live reload saat mengedit UI, jalankan Metro bundler dari root project:

```powershell
cd C:\Users\rakat\AndroidStudioProjects\MovieVerse
$env:TMDB_API_KEY="your_tmdb_api_key_here"
npx expo start
```

Untuk data film TMDB di APK hasil Run Android Studio, simpan API key di file `.env` pada root project sebelum build:

```env
EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
TMDB_API_KEY=your_tmdb_api_key_here
```

## Build Debug Native

APK debug berhasil dibuat dengan Gradle:

```powershell
cd C:\Users\rakat\AndroidStudioProjects\MovieVerse\android
.\gradlew.bat assembleDebug
```

Output APK:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

## Struktur Project

```text
src/
|-- api/              # Semua request TMDB via Axios
|-- assets/           # Asset aplikasi
|-- components/       # Komponen reusable
|-- context/          # Auth, Favorite, Watchlist Context
|-- hooks/            # Hook debounce
|-- navigation/       # Stack, Tab, protected screen
|-- screens/          # Splash, Home, Search, Detail, Auth, koleksi, Profile
|-- services/         # Helper AsyncStorage
|-- utils/            # Validasi dan helper movie
`-- constants/        # Warna, config, storage keys
```

## Fitur

- Splash screen 2 detik dengan logo MovieVerse.
- Home menampilkan Popular Movies, Top Rated Movies, dan Upcoming Movies.
- Search realtime dengan debounce.
- Detail film berisi poster, judul, rating, genre, tanggal rilis, dan overview.
- Fake Authentication lokal menggunakan AsyncStorage.
- Favorite dan Watchlist tersimpan setelah aplikasi ditutup.
- Redirect otomatis ke Login untuk Favorite, Watchlist, dan Profile saat belum login.
- Loading, empty state, API error, dan no internet state.
- UI dark mode dengan warna utama `#121212`, `#1E1E1E`, `#E50914`, dan `#FFFFFF`.
