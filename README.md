# Royal Asia V4 Android

Upload isi folder ini ke root repo GitHub privat baru. Sertakan .github/workflows/android.yml. Jika folder tersembunyi tidak ikut, buat file dengan path tersebut melalui Add file > Create new file, lalu salin isi android.yml. Commit ke main. Actions > Build Royal Asia APK > pilih run > Artifacts > unduh dan ekstrak. Kedua APK bisa dipasang berdampingan. Pastikan API Key hanya diinput di aplikasi online. Jangan inisialisasi ulang bin berisi data. Data browser lokal terpisah dari APK.

APK debug untuk pengujian pribadi. Runner baru dapat memberikan tanda tangan berbeda. Untuk update konsisten sejak build pertama, siapkan kunci debug sendiri sekali di komputer yang memiliki Java JDK dengan perintah berikut di Git Bash.

    keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
    base64 -w 0 debug.keystore > key.txt

Salin isi key.txt ke Settings > Secrets and variables > Actions > New repository secret dengan nama DEBUG_KEYSTORE_BASE64. Simpan kunci pribadi di luar repo. Jangan commit key.txt atau keystore. Kunci debug hanya untuk pengujian. Untuk distribusi resmi gunakan release signing terpisah. Ekspor backup sebelum mengganti APK atau uninstall.
