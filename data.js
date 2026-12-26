/* =========================================================
   DATA KONTEN — ubah teks, harga, dan menu di file ini saja.
   Semua bagian website dirender otomatis dari data di bawah
   oleh javascript.js.
   ========================================================= */
const DATA = {
  merek: {
    nama: "Chef Catering",
    tagline: "Nasi Kotak & Catering Rumahan",
  },

  kontak: {
    // Ganti dengan nomor WhatsApp toko: format 62..., tanpa + atau spasi.
    whatsapp: "6281234567890",
    whatsappTampil: "0812-3456-7890",
    email: "halo@chefcatering.id",
    alamat: "Jl. Raya Batam Center No. 12, Batam",
    jam: "Setiap hari · 07.00 – 20.00 WIB",
  },

  hero: {
    label: "Chef Catering · Nasi Kotak & Prasmanan",
    judul: 'Nasi Kotak Lezat, <em>Acara</em> Jadi Berkesan',
    teks: "Masakan rumahan yang dimasak segar setiap hari — cocok untuk rapat kantor, arisan, syukuran, hingga hajatan keluarga.",
    poin: ["Bahan segar pilihan", "Dimasak higienis", "Antar tepat waktu"],
  },

  tentang: {
    label: "Tentang Kami",
    judul: "Dari dapur kami, untuk momen berharga Anda",
    ringkasan:
      "Chef Catering lahir dari kecintaan pada masakan rumahan Indonesia. Kami percaya makanan yang dimasak dengan hati selalu terasa berbeda.",
    paragraf: [
      "Setiap pagi kami belanja bahan segar di pasar, lalu mengolahnya di dapur yang bersih dengan resep keluarga turun-temurun. Tidak ada bahan instan berlebihan — hanya bumbu asli yang ditumis perlahan sampai harum.",
      "Dari nasi kotak untuk rapat kecil sampai pesanan ratusan porsi untuk hajatan, kami siap membantu acara Anda berjalan lancar dan tamu pulang dengan perut kenyang.",
    ],
    poin: [
      "Bahan segar setiap hari",
      "Dapur bersih & higienis",
      "Porsi pas dan mengenyangkan",
      "Kemasan rapi siap antar",
    ],
  },

  kategori: ["Semua", "Ayam", "Sate", "Daging"],

  menu: [
    {
      id: "ayam-kremes",
      nama: "Nasi Kotak Ayam Kremes",
      kategori: "Ayam",
      harga: 25000,
      badge: "Terlaris",
      gambar: "a.jpg",
      deskripsi:
        "Ayam goreng kremes yang gurih dan renyah, ditemani tahu tempe bacem serta tumis buncis yang bikin nagih.",
      isi: ["Nasi putih", "Ayam kremes", "Tahu & tempe", "Tumis buncis", "Sambal", "Kerupuk"],
    },
    {
      id: "sate-ayam",
      nama: "Nasi Kotak Sate Ayam",
      kategori: "Sate",
      harga: 27000,
      badge: "Favorit",
      gambar: "b.jpg",
      deskripsi:
        "Sate ayam empuk dengan bumbu kacang kental, dilengkapi tumis sayur, acar segar, dan koloke gurih.",
      isi: ["Nasi putih", "Sate ayam 2 tusuk", "Tumis sayur", "Acar", "Koloke", "Kerupuk"],
    },
    {
      id: "rendang",
      nama: "Nasi Kotak Rendang",
      kategori: "Daging",
      harga: 32000,
      badge: "Premium",
      gambar: "c.jpg",
      deskripsi:
        "Rendang daging sapi yang dimasak perlahan hingga empuk dan kaya rempah, berpasangan dengan ayam goreng lengkuas.",
      isi: ["Nasi putih", "Rendang sapi", "Ayam goreng", "Tumis sayur", "Sambal", "Kerupuk"],
    },
  ],

  keunggulan: [
    {
      ikon: "daun",
      judul: "Bahan Segar Setiap Hari",
      teks: "Kami belanja bahan di pasar setiap pagi, jadi yang sampai ke meja Anda selalu segar — bukan stok lama.",
    },
    {
      ikon: "perisai",
      judul: "Bersih & Higienis",
      teks: "Dapur kami dijaga kebersihannya dan setiap kotak dikemas rapi sebelum berangkat ke lokasi Anda.",
    },
    {
      ikon: "truk",
      judul: "Antar Tepat Waktu",
      teks: "Pesanan diantar sesuai jadwal — hangat, utuh, dan siap disantap saat acara dimulai.",
    },
  ],

  testimoni: [
    {
      kutipan:
        "Nasi kotaknya enak banget dan porsinya pas. Ayam kremesnya masih renyah walau sudah diantar jauh.",
      nama: "Rina Wijaya",
      peran: "Panitia acara kantor",
    },
    {
      kutipan:
        "Pesan 150 kotak untuk syukuran, semuanya datang tepat waktu dan tamu banyak yang bertanya pesan di mana.",
      nama: "Budi Santoso",
      peran: "Pelanggan hajatan",
    },
    {
      kutipan:
        "Sudah jadi langganan rapat bulanan di kantor. Bersih, rapi, dan rasanya konsisten enak terus.",
      nama: "Maya Lestari",
      peran: "Admin perusahaan",
    },
  ],

  langkah: [
    {
      ikon: "daftar",
      judul: "Pilih Menu",
      teks: "Lihat daftar menu lalu tambahkan nasi kotak favoritmu ke keranjang pesanan.",
    },
    {
      ikon: "keranjang",
      judul: "Atur Jumlah & Data",
      teks: "Tentukan jumlah tiap menu, lalu isi nama, nomor WhatsApp, tanggal, dan alamat pengantaran.",
    },
    {
      ikon: "wa",
      judul: "Kirim via WhatsApp",
      teks: "Klik pesan via WhatsApp — rincian pesananmu otomatis terkirim. Kami konfirmasi dan pesanan diproses.",
    },
  ],

  faq: [
    {
      tanya: "Berapa minimal pemesanan?",
      jawab:
        "Minimal pemesanan 10 kotak untuk area dalam kota. Untuk pesanan lebih sedikit, silakan chat kami dulu untuk cek ketersediaan.",
    },
    {
      tanya: "Berapa lama sebelumnya harus memesan?",
      jawab:
        "Idealnya H-1 sebelum pengantaran. Untuk pesanan di atas 100 kotak atau menu khusus, mohon pesan 2–3 hari sebelumnya.",
    },
    {
      tanya: "Apakah bisa request menu sendiri?",
      jawab:
        "Bisa! Kami menerima paket prasmanan dan menu custom sesuai anggaran. Chat kami untuk diskusi menu yang diinginkan.",
    },
    {
      tanya: "Apakah melayani pengantaran ke luar kota?",
      jawab:
        "Pengantaran gratis untuk area dalam kota. Untuk luar kota, tersedia pengiriman dengan biaya tambahan sesuai jarak.",
    },
    {
      tanya: "Bagaimana cara pembayarannya?",
      jawab:
        "Pembayaran bisa via transfer bank atau e-wallet, dengan DP 50% untuk mengunci tanggal pesanan.",
    },
  ],
};
