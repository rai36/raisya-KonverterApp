import { useState } from 'react';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Daftar konversi. Mirip list of dict di Python.
// Untuk menambah konversi baru, cukup tambah satu baris di sini.
const KONVERSI = [
  { id: 'km-mil', ikon: '✧', label: 'Km ke Mil', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371 },
  { id: 'kg-lb', ikon: '♡', label: 'Kg ke Pon', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462 },
  { id: 'c-f', ikon: '✿', label: '°C ke °F', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32 },
];

// Komponen = fungsi yang mengembalikan tampilan (JSX).
export default function App() {
  // useState: variabel yang kalau berubah, layar otomatis digambar ulang.
  // [nilai, fungsiUbahNilai] = useState(nilaiAwal)
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);

  // Ubah teks input menjadi angka. Koma (format Indonesia) diganti titik.
  const nilai = parseFloat(angka.replace(',', '.'));
  const hasil = isNaN(nilai) ? '' : pilihan.hitung(nilai).toFixed(2);

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.badgeAtas}>
          <Text style={styles.teksBadgeAtas}>✿ KONVERTER CANTIK ✿</Text>
        </View>
        <Text style={styles.judul}>Konverter Satuan</Text>
        <Text style={styles.subjudul}>Hitung cepat dengan sentuhan pink & hitam ♡</Text>
      </View>

      {/* Tombol pilihan konversi */}
      <Text style={styles.labelSeksi}>Pilih Konversi</Text>
      <View style={styles.baris}>
        {KONVERSI.map((item) => {
          const aktif = pilihan.id === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              style={[styles.tombol, aktif && styles.tombolAktif]}
              onPress={() => setPilihan(item)}
            >
              <Text style={[styles.teksTombol, aktif && styles.teksTombolAktif]}>
                {item.ikon || '✦'} {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Kartu utama input & hasil */}
      <View style={styles.kartuUtama}>
        {/* Input angka */}
        <Text style={styles.label}>Masukkan angka ({pilihan.satuanAsal})</Text>
        <View style={styles.pembungkusInput}>
          <TextInput
            style={styles.input}
            value={angka}
            onChangeText={setAngka}
            keyboardType="numeric"
            placeholder="Contoh: 10"
            placeholderTextColor="#7A5B6B"
            selectionColor="#FF7EB6"
          />
          <View style={styles.pillSatuanInput}>
            <Text style={styles.teksPillSatuanInput}>{pilihan.satuanAsal}</Text>
          </View>
        </View>

        {/* Pemisah dekoratif */}
        <View style={styles.pemisah}>
          <View style={styles.garisPemisah} />
          <View style={styles.lingkaranPanah}>
            <Text style={styles.panah}>↓</Text>
          </View>
          <View style={styles.garisPemisah} />
        </View>

        {/* Kotak hasil pastel pink */}
        <View style={styles.kotakHasil}>
          <Text style={styles.labelHasil}>HASIL KONVERSI</Text>
          {hasil === '' ? (
            <Text style={styles.hasilKosong}>Ketik angka di atas ya ♡</Text>
          ) : (
            <View style={styles.barisHasil}>
              <Text style={styles.hasil}>{hasil}</Text>
              <View style={styles.pillSatuanHasil}>
                <Text style={styles.teksPillSatuanHasil}>{pilihan.satuanHasil}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Tombol hapus */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tombolReset, angka === '' && styles.tombolResetRedup]}
          onPress={() => {
            setAngka('');
            Keyboard.dismiss();
          }}
        >
          <Text style={styles.teksReset}>✕ Hapus Angka</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// StyleSheet = pengganti CSS. Penataan memakai flexbox.
const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: '#110E12',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 64,
    paddingBottom: 36,
  },
  header: {
    marginBottom: 26,
  },
  badgeAtas: {
    alignSelf: 'flex-start',
    backgroundColor: '#241822',
    borderWidth: 1,
    borderColor: '#5C334B',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginBottom: 12,
  },
  teksBadgeAtas: {
    color: '#FF9EC7',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  judul: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFF0F6',
    letterSpacing: -0.5,
  },
  subjudul: {
    marginTop: 4,
    fontSize: 14,
    color: '#C79FB2',
  },
  labelSeksi: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E7B6CB',
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  baris: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  tombol: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 999,
    backgroundColor: '#1C161D',
    borderWidth: 1,
    borderColor: '#3B2835',
  },
  tombolAktif: {
    backgroundColor: '#FF7EB6',
    borderColor: '#FF9EC7',
    shadowColor: '#FF7EB6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  teksTombol: {
    color: '#F3C8DA',
    fontWeight: '600',
    fontSize: 14,
  },
  teksTombolAktif: {
    color: '#110E12',
    fontWeight: '700',
  },
  kartuUtama: {
    backgroundColor: '#1A141B',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#382432',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E7B6CB',
    marginBottom: 8,
  },
  pembungkusInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#110E12',
    borderWidth: 1.5,
    borderColor: '#4A2E40',
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 22,
    fontWeight: '700',
    color: '#FFF0F6',
  },
  pillSatuanInput: {
    backgroundColor: '#2A1B26',
    borderWidth: 1,
    borderColor: '#59334B',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  teksPillSatuanInput: {
    color: '#FF9EC7',
    fontSize: 13,
    fontWeight: '700',
  },
  pemisah: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  garisPemisah: {
    flex: 1,
    height: 1,
    backgroundColor: '#33212E',
  },
  lingkaranPanah: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2A1B26',
    borderWidth: 1,
    borderColor: '#59334B',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  panah: {
    color: '#FF7EB6',
    fontSize: 15,
    fontWeight: '800',
  },
  kotakHasil: {
    backgroundColor: '#FFE0EE',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  labelHasil: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8F3B62',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  hasilKosong: {
    fontSize: 17,
    fontWeight: '600',
    color: '#8F3B62',
    paddingVertical: 6,
  },
  barisHasil: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  hasil: {
    fontSize: 34,
    fontWeight: '800',
    color: '#110E12',
    letterSpacing: -0.5,
  },
  pillSatuanHasil: {
    backgroundColor: '#110E12',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  teksPillSatuanHasil: {
    color: '#FF9EC7',
    fontSize: 14,
    fontWeight: '700',
  },
  tombolReset: {
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: '#241822',
    borderWidth: 1,
    borderColor: '#543045',
  },
  tombolResetRedup: {
    opacity: 0.6,
  },
  teksReset: {
    color: '#FF9EC7',
    fontWeight: '700',
    fontSize: 13,
  },
});
