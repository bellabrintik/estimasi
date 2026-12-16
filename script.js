// 1. Tangkap semua elemen HTML
const selectJenis = document.getElementById('jenisMultiplek');
const selectKetebalan = document.getElementById('ketebalanMultiplek');
const inputMultiplek = document.getElementById('jumlahMultiplek');
const inputHpl = document.getElementById('jumlahHpl');
const tombol = document.getElementById('tombolHitung');
const teksTotal = document.getElementById('teksTotal');

const HARGA_HPL = 145000;

// 2. Katalog Harga (Struktur Data "Object" di JavaScript)
// Nama kunci (sengon, semi_meranti, dll) harus sama persis dengan 'value' di HTML
// 2. Katalog Harga sesuai 7 jenis material
// Nama kunci (multiplek, blokmin_df, dll) HARUS SAMA PERSIS dengan 'value' di index.html
const KATALOG_HARGA = {
  multiplek: [
    { tebal: '3mm', harga: 58000 },
    { tebal: '5mm', harga: 78000 },
    { tebal: '9mm', harga: 115000 },
    { tebal: '12mm', harga: 145000 },
    { tebal: '15mm', harga: 165000 },
    { tebal: '18mm', harga: 185000 }
  ],
  blokmin_df: [
    { tebal: '15mm', harga: 220000 },
    { tebal: '18mm', harga: 245000 }
  ],
  blokmin_sf: [
    { tebal: '15mm', harga: 205000 },
    { tebal: '18mm', harga: 225000 }
  ],
  blockboard: [
    { tebal: '15mm', harga: 175000 },
    { tebal: '18mm', harga: 195000 }
  ],
  pvc_board: [
    { tebal: '3mm', harga: 110000 },
    { tebal: '5mm', harga: 165000 },
    { tebal: '9mm', harga: 265000 },
    { tebal: '12mm', harga: 340000 },
    { tebal: '15mm', harga: 415000 },
    { tebal: '18mm', harga: 490000 }
  ],
  hmr: [
    { tebal: '6mm', harga: 95000 },
    { tebal: '9mm', harga: 135000 },
    { tebal: '12mm', harga: 175000 },
    { tebal: '15mm', harga: 215000 },
    { tebal: '18mm', harga: 250000 }
  ],
  trimil: [
    { tebal: '3mm', harga: 55000 }
  ]
};

// 3. Fungsi untuk mengisi dropdown Ketebalan berdasarkan Jenis yang dipilih
function perbaruiPilihanKetebalan() {
  const jenisDipilih = selectJenis.value;
  const daftarVarian = KATALOG_HARGA[jenisDipilih];

  // Kosongkan dulu isi dropdown ketebalan sebelumnya
  selectKetebalan.innerHTML = '';

  // Masukkan satu per satu opsi ketebalan dari katalog ke HTML
  daftarVarian.forEach(function (item) {
    const opsiBaru = document.createElement('option');
    opsiBaru.value = item.harga;
    opsiBaru.textContent = `${item.tebal} — Rp ${item.harga.toLocaleString('id-ID')}/lbr`;
    selectKetebalan.appendChild(opsiBaru);
  });
}

// 4. Jalankan fungsi di atas saat halaman pertama dibuka & saat jenis diganti
perbaruiPilihanKetebalan();
selectJenis.addEventListener('change', perbaruiPilihanKetebalan);

// 5. Hitung total saat tombol diklik
tombol.addEventListener('click', function () {
  const hargaSatuan = Number(selectKetebalan.value) || 0;
  const qtyMultiplek = Number(inputMultiplek.value) || 0;
  const qtyHpl = Number(inputHpl.value) || 0;

  const totalBiaya = (qtyMultiplek * hargaSatuan) + (qtyHpl * HARGA_HPL);
  teksTotal.textContent = 'Rp ' + totalBiaya.toLocaleString('id-ID');
});