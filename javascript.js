/* =========================================================
   CHEF CATERING — javascript.js
   Merender konten dari data.js dan menjalankan semua
   interaksi: navigasi, keranjang pesanan, checkout WhatsApp,
   filter menu, lightbox, slider testimoni, FAQ, dan lainnya.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- utilitas ---------- */
  const $ = (sel, akar = document) => akar.querySelector(sel);
  const $$ = (sel, akar = document) => Array.from(akar.querySelectorAll(sel));
  const rupiah = (angka) => "Rp " + Number(angka).toLocaleString("id-ID");
  const esc = (teks) =>
    String(teks).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ikon = (isi, kelas = "ikon") =>
    `<svg class="${kelas}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;

  const IKON = {
    centang: ikon('<path d="M20 6 9 17l-5-5"/>'),
    keranjang: ikon('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'),
    plus: ikon('<path d="M12 5v14M5 12h14"/>'),
    minus: ikon('<path d="M5 12h14"/>'),
    sampah: ikon('<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>'),
    daun: ikon('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'),
    perisai: ikon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>'),
    truk: ikon('<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'),
    daftar: ikon('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>'),
    mail: ikon('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
    pin: ikon('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
    jam: ikon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    zoom: ikon('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>'),
    wa: '<svg class="ikon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
  };

  const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  function tautanWa(teks) {
    return `https://wa.me/${DATA.kontak.whatsapp}?text=${encodeURIComponent(teks)}`;
  }

  function tanggalHariIni() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function formatTanggal(iso) {
    const [tahun, bulan, hari] = iso.split("-").map(Number);
    if (!tahun || !bulan || !hari) return iso;
    return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
  }

  /* =========================================================
     RENDER KONTEN DARI DATA
     ========================================================= */
  function renderHero() {
    $("#hero-label").textContent = DATA.hero.label;
    $("#hero-judul").innerHTML = DATA.hero.judul;
    $("#hero-teks").textContent = DATA.hero.teks;
    $("#hero-poin").innerHTML = DATA.hero.poin.map((p) => `<li>${IKON.centang}<span>${esc(p)}</span></li>`).join("");
  }

  function renderTentang() {
    const t = DATA.tentang;
    $("#tentang-label").textContent = t.label;
    $("#tentang-judul").textContent = t.judul;
    $("#tentang-ringkasan").textContent = t.ringkasan;
    $("#tentang-paragraf").innerHTML = t.paragraf.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#tentang-poin").innerHTML = t.poin.map((p) => `<li>${IKON.centang}<span>${esc(p)}</span></li>`).join("");
  }

  function renderKeunggulan() {
    $("#keunggulan-grid").innerHTML = DATA.keunggulan
      .map(
        (k) => `
        <article class="keunggulan">
          <span class="keunggulan-ikon">${IKON[k.ikon] || IKON.daun}</span>
          <h3>${esc(k.judul)}</h3>
          <p>${esc(k.teks)}</p>
        </article>`
      )
      .join("");
  }

  function renderLangkah() {
    $("#langkah-grid").innerHTML = DATA.langkah
      .map(
        (l, i) => `
        <article class="langkah">
          <span class="langkah-nomor" aria-hidden="true">0${i + 1}</span>
          <span class="langkah-ikon">${IKON[l.ikon] || IKON.daftar}</span>
          <h3>${esc(l.judul)}</h3>
          <p>${esc(l.teks)}</p>
        </article>`
      )
      .join("");
  }

  function renderKontak() {
    const k = DATA.kontak;
    $("#kontak-daftar").innerHTML = `
      <a class="kontak-item" href="https://wa.me/${esc(k.whatsapp)}" target="_blank" rel="noopener">
        <span class="kontak-ikon">${IKON.wa}</span>
        <span><span class="kontak-label">WhatsApp</span><strong>${esc(k.whatsappTampil)}</strong></span>
      </a>
      <a class="kontak-item" href="mailto:${esc(k.email)}">
        <span class="kontak-ikon">${IKON.mail}</span>
        <span><span class="kontak-label">Email</span><strong>${esc(k.email)}</strong></span>
      </a>
      <div class="kontak-item">
        <span class="kontak-ikon">${IKON.pin}</span>
        <span><span class="kontak-label">Alamat Dapur</span><strong>${esc(k.alamat)}</strong></span>
      </div>
      <div class="kontak-item">
        <span class="kontak-ikon">${IKON.jam}</span>
        <span><span class="kontak-label">Jam Operasional</span><strong>${esc(k.jam)}</strong></span>
      </div>`;
  }

  function renderFooter() {
    const k = DATA.kontak;
    $("#footer-menu").innerHTML = DATA.menu.map((m) => `<li><a href="#menu">${esc(m.nama)}</a></li>`).join("");
    $("#footer-kontak").innerHTML = `
      <li>${IKON.pin}<span>${esc(k.alamat)}</span></li>
      <li><a href="https://wa.me/${esc(k.whatsapp)}" target="_blank" rel="noopener">${IKON.wa}<span>${esc(k.whatsappTampil)}</span></a></li>
      <li><a href="mailto:${esc(k.email)}">${IKON.mail}<span>${esc(k.email)}</span></a></li>
      <li>${IKON.jam}<span>${esc(k.jam)}</span></li>`;
    $("#tahun").textContent = new Date().getFullYear();
  }

  /* ---------- menu + filter ---------- */
  let kategoriAktif = "Semua";

  function kartuMenuHtml(m, urutan) {
    return `
      <article class="kartu-menu" data-id="${esc(m.id)}" style="animation-delay:${urutan * 80}ms">
        <div class="kartu-gambar" data-buka-gambar="${esc(m.id)}" role="button" tabindex="0" aria-label="Perbesar foto ${esc(m.nama)}">
          <img src="${esc(m.gambar)}" alt="${esc(m.nama)}" loading="lazy" />
          ${m.badge ? `<span class="kartu-badge">${esc(m.badge)}</span>` : ""}
          <span class="kartu-zoom">${IKON.zoom}</span>
        </div>
        <div class="kartu-isi-bungkus">
          <span class="kartu-kategori">${esc(m.kategori)}</span>
          <h3>${esc(m.nama)}</h3>
          <p class="kartu-deskripsi">${esc(m.deskripsi)}</p>
          <div class="kartu-isi">${m.isi.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
          <div class="kartu-kaki">
            <div class="harga">${rupiah(m.harga)}<small>/ kotak</small></div>
            <div class="kartu-aksi" data-aksi-id="${esc(m.id)}">
              <button type="button" class="tombol-tambah" data-aksi="tambah">${IKON.plus}Tambah</button>
              <div class="stepper" hidden>
                <button type="button" data-aksi="kurang" aria-label="Kurangi jumlah">${IKON.minus}</button>
                <span class="jumlah">1</span>
                <button type="button" data-aksi="tambah" aria-label="Tambah jumlah">${IKON.plus}</button>
              </div>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderFilter() {
    $("#filter-menu").innerHTML = DATA.kategori
      .map((k) => {
        const aktif = k === kategoriAktif;
        return `<button type="button" class="chip${aktif ? " aktif" : ""}" data-kategori="${esc(k)}" aria-pressed="${aktif}">${esc(k)}</button>`;
      })
      .join("");
  }

  function renderMenu() {
    const daftar = DATA.menu.filter((m) => kategoriAktif === "Semua" || m.kategori === kategoriAktif);
    $("#daftar-menu").innerHTML = daftar.map((m, i) => kartuMenuHtml(m, i)).join("");
    syncKartuAksi();
  }

  /* ---------- testimoni ---------- */
  let indeksTesti = 0;
  let timerTesti = null;

  function tampilkanTesti(i) {
    const total = DATA.testimoni.length;
    if (!total) return;
    indeksTesti = ((i % total) + total) % total;
    $("#lintasan-testimoni").style.transform = `translateX(-${indeksTesti * 100}%)`;
    $$("#titik-testimoni button").forEach((b, n) => b.classList.toggle("aktif", n === indeksTesti));
  }

  function mulaiTesti() {
    clearInterval(timerTesti);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerTesti = setInterval(() => tampilkanTesti(indeksTesti + 1), 5500);
  }

  function initTestimoni() {
    $("#lintasan-testimoni").innerHTML = DATA.testimoni
      .map(
        (t) => `
        <div class="slide">
          <div class="slide-bintang" aria-hidden="true">★★★★★</div>
          <p class="slide-kutipan">“${esc(t.kutipan)}”</p>
          <div class="slide-nama">${esc(t.nama)}</div>
          <div class="slide-peran">${esc(t.peran)}</div>
        </div>`
      )
      .join("");
    $("#titik-testimoni").innerHTML = DATA.testimoni
      .map((_, i) => `<button type="button" aria-label="Testimoni ${i + 1}"></button>`)
      .join("");
    if (!DATA.testimoni.length) return;

    tampilkanTesti(0);
    mulaiTesti();
    $("#testi-sebelum").addEventListener("click", () => {
      tampilkanTesti(indeksTesti - 1);
      mulaiTesti();
    });
    $("#testi-sesudah").addEventListener("click", () => {
      tampilkanTesti(indeksTesti + 1);
      mulaiTesti();
    });
    $("#titik-testimoni").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      tampilkanTesti($$("#titik-testimoni button").indexOf(b));
      mulaiTesti();
    });
    const wadah = $("#slider-testimoni");
    wadah.addEventListener("mouseenter", () => clearInterval(timerTesti));
    wadah.addEventListener("mouseleave", mulaiTesti);
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    $("#daftar-faq").innerHTML = DATA.faq
      .map(
        (f, i) => `
        <div class="tanya">
          <button type="button" class="tanya-kepala" aria-expanded="false" aria-controls="jawab-${i}">
            <span>${esc(f.tanya)}</span>
            <span class="tanya-ikon" aria-hidden="true">${IKON.plus}</span>
          </button>
          <div class="tanya-jawab" id="jawab-${i}"><p>${esc(f.jawab)}</p></div>
        </div>`
      )
      .join("");
  }

  function aturTanya(tanya, buka) {
    const kepala = $(".tanya-kepala", tanya);
    const jawab = $(".tanya-jawab", tanya);
    tanya.classList.toggle("buka", buka);
    kepala.setAttribute("aria-expanded", buka ? "true" : "false");
    jawab.style.maxHeight = buka ? jawab.scrollHeight + "px" : "0px";
  }

  function initFaq() {
    $("#daftar-faq").addEventListener("click", (e) => {
      const kepala = e.target.closest(".tanya-kepala");
      if (!kepala) return;
      const tanya = kepala.parentElement;
      const akanBuka = !tanya.classList.contains("buka");
      $$(".tanya", $("#daftar-faq")).forEach((t) => aturTanya(t, t === tanya && akanBuka));
    });
  }

  /* =========================================================
     KERANJANG PESANAN
     ========================================================= */
  const KUNCI_SIMPAN = "chef-catering-keranjang";
  let keranjang = {};
  let laciTerbuka = false;
  let lightboxTerbuka = false;

  function muatKeranjang() {
    try {
      const tersimpan = JSON.parse(localStorage.getItem(KUNCI_SIMPAN)) || {};
      const bersih = {};
      Object.entries(tersimpan).forEach(([id, qty]) => {
        const jumlah = Math.floor(Number(qty));
        if (itemById(id) && jumlah > 0) bersih[id] = Math.min(99, jumlah);
      });
      return bersih;
    } catch (e) {
      return {};
    }
  }

  function simpanKeranjang() {
    try {
      localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(keranjang));
    } catch (e) {
      /* penyimpanan tidak tersedia — keranjang tetap jalan di memori */
    }
  }

  function itemById(id) {
    return DATA.menu.find((m) => m.id === id);
  }

  function jumlahItem() {
    return Object.values(keranjang).reduce((total, qty) => total + qty, 0);
  }

  function totalHarga() {
    return Object.entries(keranjang).reduce((total, [id, qty]) => total + (itemById(id) ? itemById(id).harga : 0) * qty, 0);
  }

  function tambahItem(id, perubahan, denganToast = false) {
    const m = itemById(id);
    if (!m) return;
    const baru = Math.min(99, (keranjang[id] || 0) + perubahan);
    if (baru <= 0) delete keranjang[id];
    else keranjang[id] = baru;
    perbaruiKeranjang();
    if (denganToast && perubahan > 0) tampilkanToast(`${m.nama} masuk keranjang`);
  }

  function hapusItem(id) {
    const m = itemById(id);
    delete keranjang[id];
    perbaruiKeranjang();
    if (m) tampilkanToast(`${m.nama} dihapus dari keranjang`);
  }

  function syncKartuAksi() {
    $$("[data-aksi-id]").forEach((wadah) => {
      const qty = keranjang[wadah.dataset.aksiId] || 0;
      const tombol = $(".tombol-tambah", wadah);
      const stepper = $(".stepper", wadah);
      tombol.hidden = qty > 0;
      stepper.hidden = qty === 0;
      $(".jumlah", stepper).textContent = qty;
    });
  }

  function perbaruiKeranjang() {
    simpanKeranjang();
    const totalItem = jumlahItem();
    ["#lencana-nav", "#lencana-fab"].forEach((sel) => {
      const lencana = $(sel);
      lencana.textContent = totalItem;
      lencana.hidden = totalItem === 0;
    });
    $("#fab-keranjang").classList.toggle("ada-isi", totalItem > 0);
    syncKartuAksi();

    const kosong = totalItem === 0;
    $("#laci-kosong").hidden = !kosong;
    $("#laci-konten").hidden = kosong;
    $("#laci-kaki").hidden = kosong;
    if (kosong) {
      $("#laci-daftar").innerHTML = "";
      return;
    }

    $("#laci-daftar").innerHTML = Object.entries(keranjang)
      .map(([id, qty]) => {
        const m = itemById(id);
        return `
          <div class="item-laci">
            <img src="${esc(m.gambar)}" alt="${esc(m.nama)}" />
            <div class="item-laci-info">
              <strong>${esc(m.nama)}</strong>
              <span class="item-laci-harga">${rupiah(m.harga * qty)}</span>
              <div class="stepper stepper-kecil">
                <button type="button" data-laci-aksi="kurang" data-id="${esc(id)}" aria-label="Kurangi ${esc(m.nama)}">${IKON.minus}</button>
                <span class="jumlah">${qty}</span>
                <button type="button" data-laci-aksi="tambah" data-id="${esc(id)}" aria-label="Tambah ${esc(m.nama)}">${IKON.plus}</button>
              </div>
            </div>
            <button type="button" class="tombol-hapus" data-laci-aksi="hapus" data-id="${esc(id)}" aria-label="Hapus ${esc(m.nama)}">${IKON.sampah}</button>
          </div>`;
      })
      .join("");
    $("#laci-total").textContent = rupiah(totalHarga());
  }

  function perbaruiKunciGulir() {
    document.body.classList.toggle("terkunci", laciTerbuka || lightboxTerbuka);
  }

  function bukaLaci() {
    laciTerbuka = true;
    $("#laci").classList.add("buka");
    $("#laci").setAttribute("aria-hidden", "false");
    $("#tirai").classList.add("tampil");
    perbaruiKunciGulir();
    $("#tutup-laci").focus();
  }

  function tutupLaci() {
    laciTerbuka = false;
    $("#laci").classList.remove("buka");
    $("#laci").setAttribute("aria-hidden", "true");
    $("#tirai").classList.remove("tampil");
    perbaruiKunciGulir();
  }

  /* ---------- validasi & kirim pesanan ---------- */
  function cekField(input, benar, pesanGalat) {
    const field = input.closest(".field");
    const galat = field ? $(".galat", field) : null;
    input.classList.toggle("salah", !benar);
    if (galat) galat.textContent = benar ? "" : pesanGalat || "";
    return benar;
  }

  function pesanLewatWa() {
    if (!Object.keys(keranjang).length) return;
    const nama = $("#p-nama");
    const wa = $("#p-wa");
    const tanggal = $("#p-tanggal");
    const alamat = $("#p-alamat");
    const catatan = $("#p-catatan");
    const digitWa = wa.value.replace(/\D/g, "");

    let valid = true;
    valid = cekField(nama, nama.value.trim().length >= 2, "Nama minimal 2 karakter.") && valid;
    valid = cekField(wa, digitWa.length >= 9 && digitWa.length <= 15, "Nomor WhatsApp tidak valid.") && valid;
    valid = cekField(tanggal, !!tanggal.value, "Pilih tanggal pengantaran.") && valid;
    valid = cekField(alamat, alamat.value.trim().length >= 5, "Alamat minimal 5 karakter.") && valid;
    if (!valid) {
      const salah = $(".laci .salah");
      if (salah) salah.focus();
      return;
    }

    const rincian = Object.entries(keranjang)
      .map(([id, qty], i) => {
        const m = itemById(id);
        return `${i + 1}. ${m.nama} × ${qty} — ${rupiah(m.harga * qty)}`;
      })
      .join("\n");

    const pesan = [
      `Halo *${DATA.merek.nama}*, saya ingin memesan:`,
      "",
      rincian,
      "",
      `*Total: ${rupiah(totalHarga())}*`,
      "",
      `Nama: ${nama.value.trim()}`,
      `No. WhatsApp: ${wa.value.trim()}`,
      `Tanggal antar: ${formatTanggal(tanggal.value)}`,
      `Alamat: ${alamat.value.trim()}`,
      `Catatan: ${catatan.value.trim() || "-"}`,
    ].join("\n");

    window.open(tautanWa(pesan), "_blank", "noopener");
    tampilkanToast("Mengarahkan ke WhatsApp…");
  }

  function initLaci() {
    $("#buka-keranjang-nav").addEventListener("click", bukaLaci);
    $("#fab-keranjang").addEventListener("click", bukaLaci);
    $("#tutup-laci").addEventListener("click", tutupLaci);
    $("#tirai").addEventListener("click", tutupLaci);
    $("#laci-lihat-menu").addEventListener("click", () => {
      tutupLaci();
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });
    $("#tombol-pesan").addEventListener("click", pesanLewatWa);
    $("#laci-daftar").addEventListener("click", (e) => {
      const tombol = e.target.closest("[data-laci-aksi]");
      if (!tombol) return;
      const { laciAksi, id } = tombol.dataset;
      if (laciAksi === "tambah") tambahItem(id, 1);
      else if (laciAksi === "kurang") tambahItem(id, -1);
      else if (laciAksi === "hapus") hapusItem(id);
    });
  }

  /* =========================================================
     LIGHTBOX FOTO MENU
     ========================================================= */
  let indeksLightbox = 0;

  function perbaruiLightbox() {
    const m = DATA.menu[indeksLightbox];
    if (!m) return;
    $("#lb-gambar").src = m.gambar;
    $("#lb-gambar").alt = m.nama;
    $("#lb-ket").textContent = `${m.nama} · ${rupiah(m.harga)} / kotak`;
  }

  function bukaLightbox(id) {
    const i = DATA.menu.findIndex((m) => m.id === id);
    if (i < 0) return;
    indeksLightbox = i;
    perbaruiLightbox();
    lightboxTerbuka = true;
    $("#lightbox").classList.add("buka");
    $("#lightbox").setAttribute("aria-hidden", "false");
    perbaruiKunciGulir();
    $("#lb-tutup").focus();
  }

  function tutupLightbox() {
    lightboxTerbuka = false;
    $("#lightbox").classList.remove("buka");
    $("#lightbox").setAttribute("aria-hidden", "true");
    perbaruiKunciGulir();
  }

  function geserLightbox(arah) {
    const total = DATA.menu.length;
    if (!total) return;
    indeksLightbox = (indeksLightbox + arah + total) % total;
    perbaruiLightbox();
  }

  function initLightbox() {
    $("#lb-tutup").addEventListener("click", tutupLightbox);
    $("#lb-sebelum").addEventListener("click", () => geserLightbox(-1));
    $("#lb-sesudah").addEventListener("click", () => geserLightbox(1));
    $("#lightbox").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) tutupLightbox();
    });
  }

  /* =========================================================
     MENU: FILTER, TOMBOL TAMBAH, LIGHTBOX
     ========================================================= */
  function initMenu() {
    $("#filter-menu").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      kategoriAktif = chip.dataset.kategori;
      $$(".chip", $("#filter-menu")).forEach((c) => {
        const aktif = c.dataset.kategori === kategoriAktif;
        c.classList.toggle("aktif", aktif);
        c.setAttribute("aria-pressed", aktif ? "true" : "false");
      });
      renderMenu();
    });

    const daftar = $("#daftar-menu");
    daftar.addEventListener("click", (e) => {
      const tombol = e.target.closest("[data-aksi]");
      if (tombol) {
        const id = tombol.closest("[data-aksi-id]").dataset.aksiId;
        tambahItem(id, tombol.dataset.aksi === "tambah" ? 1 : -1, tombol.classList.contains("tombol-tambah"));
        return;
      }
      const gambar = e.target.closest("[data-buka-gambar]");
      if (gambar) bukaLightbox(gambar.dataset.bukaGambar);
    });
    daftar.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const gambar = e.target.closest("[data-buka-gambar]");
      if (!gambar || e.target !== gambar) return;
      e.preventDefault();
      bukaLightbox(gambar.dataset.bukaGambar);
    });
  }

  /* =========================================================
     NAVIGASI
     ========================================================= */
  function perbaruiNav() {
    const y = window.scrollY || document.documentElement.scrollTop;
    $("#navbar").classList.toggle("putih", y > 40);
    $("#tombol-atas").classList.toggle("tampil", y > 600);
  }

  function initNav() {
    const nav = $("#navbar");
    const tombolMenu = $("#tombol-menu");
    const menuNav = $("#menu-nav");

    const aturMenuSeluler = (buka) => {
      nav.classList.toggle("menu-buka", buka);
      tombolMenu.setAttribute("aria-expanded", buka ? "true" : "false");
      tombolMenu.setAttribute("aria-label", buka ? "Tutup menu navigasi" : "Buka menu navigasi");
    };

    tombolMenu.addEventListener("click", () => aturMenuSeluler(!nav.classList.contains("menu-buka")));
    menuNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) aturMenuSeluler(false);
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("menu-buka") && !nav.contains(e.target)) aturMenuSeluler(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) aturMenuSeluler(false);
    });
    window.addEventListener("scroll", perbaruiNav, { passive: true });

    $("#tombol-atas").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    /* scrollspy: tandai tautan nav yang sedang aktif */
    const tautanNav = $$("#menu-nav a");
    const tandaiAktif = (id) => {
      tautanNav.forEach((a) => a.classList.toggle("aktif", a.getAttribute("href") === "#" + id));
    };
    if ("IntersectionObserver" in window) {
      const pengamat = new IntersectionObserver(
        (entri) => {
          entri.forEach((e) => {
            if (e.isIntersecting) tandaiAktif(e.target.id);
          });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      ["home", "menu", "aboutus", "contact"].forEach((id) => {
        const bagian = document.getElementById(id);
        if (bagian) pengamat.observe(bagian);
      });
    }

    /* Esc & panah keyboard untuk panel yang terbuka */
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightboxTerbuka) tutupLightbox();
        else if (laciTerbuka) tutupLaci();
        if (nav.classList.contains("menu-buka")) aturMenuSeluler(false);
      }
      if (lightboxTerbuka) {
        if (e.key === "ArrowLeft") geserLightbox(-1);
        if (e.key === "ArrowRight") geserLightbox(1);
      }
    });
  }

  /* =========================================================
     FORM KONTAK
     ========================================================= */
  function initFormKontak() {
    const form = $("#form-kontak");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("#k-nama");
      const wa = $("#k-wa");
      const pesan = $("#k-pesan");
      let valid = true;
      valid = cekField(nama, nama.value.trim().length >= 2, "Nama minimal 2 karakter.") && valid;
      valid = cekField(pesan, pesan.value.trim().length >= 5, "Tuliskan pesanmu minimal 5 karakter.") && valid;
      if (!valid) {
        const salah = $(".salah", form);
        if (salah) salah.focus();
        return;
      }
      const isi = [
        `Halo *${DATA.merek.nama}*, saya ${nama.value.trim()}${wa.value.trim() ? ` (${wa.value.trim()})` : ""}.`,
        "",
        pesan.value.trim(),
      ].join("\n");
      window.open(tautanWa(isi), "_blank", "noopener");
      tampilkanToast("Mengarahkan ke WhatsApp…");
      form.reset();
    });

    /* hapus tanda salah begitu pengguna mengetik ulang */
    document.addEventListener("input", (e) => {
      const input = e.target;
      if (input.classList && input.classList.contains("salah")) {
        input.classList.remove("salah");
        const field = input.closest(".field");
        const galat = field ? $(".galat", field) : null;
        if (galat) galat.textContent = "";
      }
    });
  }

  /* =========================================================
     TOAST, REVEAL, SLIDER
     ========================================================= */
  let timerToast = null;

  function tampilkanToast(pesan) {
    const t = $("#toast");
    t.textContent = pesan;
    t.classList.add("tampil");
    clearTimeout(timerToast);
    timerToast = setTimeout(() => t.classList.remove("tampil"), 2200);
  }

  function initReveal() {
    const semua = $$(".reveal");
    const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || kurangiGerak) {
      semua.forEach((el) => el.classList.add("masuk"));
      return;
    }
    const pengamat = new IntersectionObserver(
      (entri, obs) => {
        entri.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("masuk");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    semua.forEach((el) => pengamat.observe(el));
  }

  /* =========================================================
     MULAI
     ========================================================= */
  function mulai() {
    renderHero();
    renderTentang();
    renderFilter();
    renderMenu();
    renderKeunggulan();
    initTestimoni();
    renderLangkah();
    renderFaq();
    renderKontak();
    renderFooter();

    $$("[data-wa]").forEach((a) => {
      a.href = tautanWa(a.dataset.wa || "Halo Chef Catering, saya ingin bertanya.");
    });
    $("#p-tanggal").min = tanggalHariIni();

    keranjang = muatKeranjang();
    perbaruiKeranjang();

    initMenu();
    initNav();
    initLaci();
    initLightbox();
    initFaq();
    initFormKontak();
    initReveal();
    perbaruiNav();
  }

  mulai();
})();
