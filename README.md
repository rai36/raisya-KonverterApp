# KonverterApp

KonverterApp adalah aplikasi mobile sederhana berbasis Expo dan React Native untuk mengonversi satuan jarak, berat, dan suhu secara cepat.

## Fitur

- Konversi kilometer ke mil
- Konversi kilogram ke pon (lb)
- Konversi derajat Celsius ke Fahrenheit
- Dukungan input angka menggunakan tanda titik atau koma
- Hasil ditampilkan otomatis dengan dua angka desimal
- Tombol untuk menghapus input
- Tampilan mobile bertema pink dan hitam

## Teknologi

- Expo `~58.1.1`
- React `19.3.0`
- React Native `0.88.1`
- Expo Status Bar `~58.0.5`

## Persyaratan

- Node.js
- npm
- Expo Go atau emulator Android/iOS

## Instalasi dan Menjalankan Project

1. Masuk ke folder project:

   ```bash
   cd KonverterApp
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Jalankan aplikasi:

   ```bash
   npm start
   ```

4. Pilih salah satu opsi yang tersedia:

   - Tekan `a` untuk membuka aplikasi Android.
   - Tekan `i` untuk membuka aplikasi iOS.
   - Tekan `w` untuk membuka versi web.
   - Pindai QR code dengan Expo Go pada perangkat Android atau iOS.

Perintah platform juga dapat dijalankan secara langsung:

```bash
npm run android
npm run ios
npm run web
```

## Cara Penggunaan

1. Pilih jenis konversi pada tombol `Km ke Mil`, `Kg ke Pon`, atau `°C ke °F`.
2. Masukkan angka pada kolom input.
3. Hasil konversi akan muncul secara otomatis.
4. Tekan `Hapus Angka` untuk mengosongkan input.

## Rumus Konversi

- Kilometer ke mil: `mil = kilometer × 0.621371`
- Kilogram ke pon: `pon = kilogram × 2.20462`
- Celsius ke Fahrenheit: `°F = (°C × 9 / 5) + 32`

## Struktur Project

```text
KonverterApp/
├── App.js          # Tampilan utama, logika konversi, dan styling
├── index.js        # Titik masuk aplikasi Expo
├── app.json        # Konfigurasi Expo
├── assets/         # Ikon dan aset aplikasi
├── package.json    # Dependensi dan script project
└── README.md       # Dokumentasi project
```

## Repository

https://github.com/rai36/raisya-KonverterApp
