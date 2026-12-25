# Royal Asia Hospitality V4

## Isi paket
index.html adalah aplikasi utuh (CSS, JavaScript, font, logo, tanda tangan preset dan generator PDF tertanam). manifest.webmanifest, sw.js dan icons/ mendukung PWA. Direktori licenses/ berisi lisensi font; library PDF membawa lisensi di source.

## Deploy
Salin seluruh isi ZIP ke folder baru di repository GitHub Pages (misalnya hospitality-local/ atau hospitality-online/). Jangan timpa manajer.html. Buka URL index.html atau folder tersebut. iOS: Safari → Bagikan → Tambahkan ke Layar Utama. Android Capacitor: masukkan isi ZIP ke webDir dan jalankan sync. Jika ingin menggunakan share sheet native, instal @capacitor/filesystem dan @capacitor/share yang cocok dengan major Capacitor; lakukan npx cap sync android. Aplikasi mendeteksi bridge plugin; fungsi nativeShareBlob dapat diadaptasi jika template build Anda memerlukan import resmi plugin. Unduhan biasa menjadi fallback. Uji pada APK dan iPhone fisik.

## Penggunaan
1. Atur identitas, admin, tarif, bahasa, rekening dan preferensi default pada Pengaturan.
2. Pada Kelola daftar pilihan, tambahkan nama admin, sumber reservasi, metode pembayaran, rekening atau tanda tangan. Untuk tanda tangan, masukkan URL HTTPS langsung ke PNG/JPEG/WebP yang mendukung CORS (raw GitHub dapat digunakan). Aplikasi menyimpan salinan gambar terkompresi; profil dan arsip tidak tergantung link pada saat PDF dirender. Jika URL tidak dapat diakses, gunakan upload gambar. Simpan perubahan form Pengaturan sebelum membuka editor daftar.
3. Pilih tanda tangan dan rekening default; memilih tanda tangan akan mengisi nama admin. Nama admin/sumber juga dapat diketik atau dipilih dari saran. Profil yang dihapus hanya dinonaktifkan; arsip lama tetap dapat dirender.
4. Buat reservasi dan catat pembayaran yang benar-benar diterima. Buat dokumen dan terbitkan. Pembayaran lunas hijau, sebagian/lebih bayar amber, belum bayar merah. Untuk kondisi normal booking/receipt dua halaman, invoice/guest registration satu halaman. Bila blok penutup tidak muat pada satu lembar, halaman lanjutan mendahului tata tertib. Tata tertib asli tetap utuh.
5. Gunakan backup JSON berkala; backup tidak terenkripsi dan berisi data tamu dan transaksi, simpan dengan aman. Impor mengganti database aktif setelah konfirmasi.
6. Data mata uang pembukuan satu per reservasi. Konversi invoice bersifat ekuivalen, tarif awal USD 50/malam. Pembatalan reservasi tidak otomatis menghapus pembayaran atau menerbitkan refund.


## Navigasi V4
Kembali menutup lembar aktif, kembali dari detail ke halaman asal, atau dari tab utama ke Beranda. Untuk integrasi tombol Android dan getaran, pasang @capacitor/app dan @capacitor/haptics sesuai major Capacitor, lalu npx cap sync android dan build ulang. Konfirmasi keluar dari Beranda khusus Android memerlukan plugin App. Swipe browser bergantung pada dukungan sistem. Foto banner berasal dari ilustrasi konsep, bukan foto properti asli.
## Edisi Online — JSONBin
URL yang telah dipasang: https://api.jsonbin.io/v3/b/6b2eada620bef432c7454ab1

1. Pastikan bin berstatus PRIVATE di dashboard JSONBin. Jangan gunakan Public untuk data tamu.
2. Buat Access Key dengan izin Bins Read dan Bins Update. Pada Pengaturan > Koneksi JSONBin, masukkan Access Key. Master Key juga didukung tetapi tidak disarankan. Kunci tidak ditanam dalam source dan tidak disimpan pada record JSONBin. Centang Ingat kunci hanya di perangkat admin tepercaya (jika tidak, sesi browser).
3. Tekan Hubungkan / sinkron ulang. Jika bin memiliki struktur valid, data dipakai langsung. Jika isinya belum sesuai, unduh Backup record lama, lalu tekan Inisialisasi bin dan ketik INISIALISASI. Ini secara eksplisit mengganti isi bin. Alternatif: jika bin baru dan kosong/placeholder, tempel isi jsonbin-initial.json melalui dashboard JSONBin setelah memastikan data lama tidak dibutuhkan.
4. Untuk migrasi versi lokal, export backup dari versi lokal, hubungkan/inisialisasi versi online, lalu Import backup pada edisi Online. Import mengganti record aktif setelah konfirmasi. Jangan impor seed awal ke bin yang telah berisi data.

5. Setelah mengedit, perubahan terlihat segera dan disimpan sementara di antrean localStorage perangkat. Lingkaran di header menunjukkan sinkronisasi. Tunggu sampai Terhubung sebelum berpindah perangkat. Kegagalan memicu dua percobaan ulang, kecuali konflik. Coba lagi tersedia. Jika konflik, ekspor salinan dulu, muat versi server dan masukkan kembali perubahan yang masih perlu. Muat server membuang antrean lokal setelah konfirmasi. Jangan mengedit serentak di beberapa tab atau perangkat. Pemeriksaan GET sebelum PUT tidak bersifat atomik.
6. Untuk migrasi dari V3, gunakan origin dan bin yang sama. Jangan inisialisasi ulang database aktif. X-Bin-Versioning dimatikan. Pastikan kapasitas dan kuota paket mencukupi. Status terhubung menandai sinkronisasi terakhir, bukan pemeriksaan jaringan terus-menerus. Data antrean sementara dan kredensial yang diingat tidak terenkripsi di perangkat. Jangan bagikan perangkat admin atau masukkan API Key di repo publik. Sinkronisasi memerlukan browser/aplikasi terbuka. Tidak ada tombol Manajer.
