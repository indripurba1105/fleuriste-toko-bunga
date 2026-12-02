const NOMOR_WA = '6289674509387';

// [nomor gambar, nama, kategori, harga]
const daftarProduk = [
  [2, 'Buket Aurora', 'Buket', 120000],
  [3, 'Buket Amora', 'Buket', 150000],
  [4, 'Buket Celia', 'Buket', 135000],
  [5, 'Buket Livia', 'Buket', 175000],
  [6, 'Buket Rosella', 'Buket', 200000],
  [7, 'Buket Daisy', 'Buket', 110000],
  [8, 'Buket Selena', 'Buket', 160000],
  [9, 'Buket Bella', 'Buket', 185000],
  [10, 'Buket Kirana', 'Buket', 140000],
  [11, 'Buket Nadira', 'Buket', 155000],
  [12, 'Buket Elora', 'Buket', 165000],
  [13, 'Buket Mentari', 'Buket', 125000],
  [14, 'Buket Alana', 'Buket', 190000],
  [15, 'Buket Viola', 'Buket', 145000],
  [16, 'Buket Clarissa', 'Buket', 210000],
  [17, 'Box Amelia', 'Box', 220000],
  [18, 'Box Serena', 'Box', 240000],
  [19, 'Box Juliet', 'Box', 260000],
  [20, 'Box Nayla', 'Box', 280000],
  [21, 'Vas Anggun', 'Vas', 200000],
  [22, 'Vas Lestari', 'Vas', 230000],
  [23, 'Vas Harmoni', 'Vas', 250000],
  [24, 'Vas Cempaka', 'Vas', 275000],
  [25, 'Papan Bahagia', 'Papan', 350000],
  [26, 'Papan Sukses', 'Papan', 400000],
  [27, 'Papan Gemilang', 'Papan', 450000],
  [28, 'Papan Istimewa', 'Papan', 500000]
];

function linkWA(pesan) {
  return 'https://wa.me/qr/47DRCIOORWH2F1' + NOMOR_WA + '?text=' + encodeURIComponent(pesan);
}

document.querySelectorAll('.wa').forEach(function (a) {
  a.href = linkWA('Halo Fleuriste, saya mau pesan bunga.');
});

const katalog = document.querySelector('.katalog');
const filter = document.querySelector('.filter');

function tampilkan(kategori) {
  katalog.innerHTML = daftarProduk
    .filter(function (p) { return kategori === 'Semua' || p[2] === kategori; })
    .map(function (p) {
      const harga = 'Rp' + p[3].toLocaleString('id-ID');
      const pesan = 'Halo Fleuriste, saya mau pesan ' + p[1] + ' (' + harga + ').';
      return `
        <article class="produk">
          <img src="assets/gambar${p[0]}.jpg" alt="${p[1]}" loading="lazy">
          <small>${p[2]}</small>
          <h3>${p[1]}</h3>
          <p class="harga">${harga}</p>
          <a class="tombol" target="_blank" href="${linkWA(pesan)}">Pesan</a>
        </article>`;
    })
    .join('');
}

['Semua', 'Buket', 'Box', 'Vas', 'Papan'].forEach(function (kategori) {
  const tombol = document.createElement('button');
  tombol.textContent = kategori;
  if (kategori === 'Semua') tombol.className = 'aktif';

  tombol.addEventListener('click', function () {
    filter.querySelectorAll('button').forEach(function (b) { b.classList.remove('aktif'); });
    tombol.classList.add('aktif');
    tampilkan(kategori);
  });

  filter.appendChild(tombol);
});

tampilkan('Semua');