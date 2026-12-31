/* ==========================================================================
   LESTARI INTERIORS BATAM — VERIFIED DATA MODULE
   - Seluruh aset foto CDN baru (4 Hero, 8 Katalog, 10 Galeri) + 3 Video CDN 100% unik,
     masing-masing hanya muncul tepat satu kali pada konteks kontennya.
   - Foto lokal yang identik secara visual dengan Hero CDN tidak dipakai agar bebas duplikasi.
   ========================================================================== */

window.LESTARI_DATA = {
  brand: {
    name: "Lestari Interiors",
    phoneDisplay: "0857-9373-9896",
    whatsappNumber: "6285793739896",
    whatsappUrl: "https://wa.me/6285793739896",
    whatsappSurveyUrl:
      "https://wa.me/6285793739896?text=Halo%20Lestari%20Interiors%20Batam%2C%20saya%20ingin%20konsultasi%20dan%20menjadwalkan%20survei%20gratis%20ke%20lokasi%20saya.",
    address:
      "Ps. Mega Legenda, Ruko No. 7 Blok A3, Baloi Permai, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29444",
    addressShort: "Ps. Mega Legenda, Ruko No. 7 Blok A3, Batam Kota",
    mapsUrl: "https://maps.app.goo.gl/eEqRRce2vKd5Gqg96",
    serviceArea: "Free Survey Seluruh Kota Batam",
    hours: "Chat WhatsApp",
    instagram: "https://instagram.com/lestari_interiors_batam",
    instagramHandle: "@lestari_interiors_batam",
    tiktok: "https://tiktok.com/@lestari.interiors0",
    tiktokHandle: "@lestari.interiors0",
    facebook: "https://www.facebook.com/share/1DwCT3aKoF/",
    facebookLabel: "Lestari Interiors",
    since: "2022",
  },

  /* 4 Foto Hero Utama Beranda (Hanya dipakai di Hero Beranda) */
  heroSlides: [
    {
      id: "hero-01",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/hero-01-gorden-emas-jendela-tinggi.webp",
      width: 1192,
      height: 1600,
      alt: "Dokumentasi pemasangan gorden emas pada deretan jendela tinggi oleh Lestari Interiors Batam",
    },
    {
      id: "hero-02",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/hero-02-ruang-rapat-gorden-gelap.webp",
      width: 966,
      height: 1280,
      alt: "Dokumentasi pemasangan gorden gelap rapi pada jendela ruang rapat oleh Lestari Interiors Batam",
    },
    {
      id: "hero-03",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/hero-03-gorden-abu-jendela-segitiga.webp",
      width: 1200,
      height: 1600,
      alt: "Dokumentasi pemasangan gorden abu dengan vitrase putih di bawah jendela segitiga tinggi",
    },
    {
      id: "hero-04",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/hero-04-ruang-keluarga-plafon-tinggi.webp",
      width: 960,
      height: 1280,
      alt: "Dokumentasi pemasangan vitrase tinggi pada ruang keluarga berplafon tinggi di Batam",
    },
  ],

  /* 8 Model Katalog Produk (Hanya dipakai di halaman Katalog) */
  catalogItems: [
    {
      id: "gorden-vitrase",
      title: "Gorden + Vitrase",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-01-gorden-navy-vitrase.webp",
      width: 970,
      height: 1280,
      alt: "Model Gorden + Vitrase warna navy kombinasi vitrase putih Lestari Interiors Batam",
    },
    {
      id: "gorden-kamar-tidur",
      title: "Gorden Kamar Tidur",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-02-gorden-biru-kamar.webp",
      width: 1200,
      height: 1600,
      alt: "Model Gorden Kamar Tidur warna biru rapi dari plafon ke lantai Lestari Interiors Batam",
    },
    {
      id: "gorden-model-poni-klasik",
      title: "Gorden Model Poni Klasik",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-03-gorden-poni-klasik.webp",
      width: 1200,
      height: 1600,
      alt: "Model Gorden Model Poni Klasik gelombang bertingkat Lestari Interiors Batam",
    },
    {
      id: "roller-blind",
      title: "Roller Blind",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-04-roller-blind-cokelat.webp",
      width: 960,
      height: 1280,
      alt: "Model Roller Blind warna cokelat minimalis Lestari Interiors Batam",
    },
    {
      id: "gorden-warna-teal",
      title: "Gorden Warna Teal",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-05-gorden-teal.webp",
      width: 1200,
      height: 1600,
      alt: "Model Gorden Warna Teal dengan ikat simetris Lestari Interiors Batam",
    },
    {
      id: "roman-shade",
      title: "Roman Shade",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-06-roman-shade-abu.webp",
      width: 948,
      height: 1280,
      alt: "Model Roman Shade lipat warna abu-abu untuk jendela vertikal sempit",
    },
    {
      id: "vertical-blind",
      title: "Vertical Blind",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-07-vertical-blind-biru.webp",
      width: 964,
      height: 1280,
      alt: "Model Vertical Blind warna biru rapi untuk jendela lebar kantor dan ruangan",
    },
    {
      id: "venetian-blind",
      title: "Venetian Blind",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/katalog-08-venetian-blind-abu.webp",
      width: 946,
      height: 1280,
      alt: "Model Venetian Blind bilah horizontal warna abu-abu Lestari Interiors Batam",
    },
  ],

  /* 10 Koleksi Katalog Kain Asli (Hanya dipakai di section Katalog Kain pada halaman Katalog) */
  fabricCatalog: {
    title: "Katalog Kain",
    note: "Pilihan kain lengkap dibawa saat survei gratis ke rumah Anda.",
    items: [
      {
        id: "kain-01-netral",
        title: "Katalog Kain Warna Netral",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-01-netral-abu-krem-cokelat.webp",
        width: 912,
        height: 602,
        alt: "Katalog Kain Warna Netral koleksi Lestari Interiors Batam",
      },
      {
        id: "kain-02-art-collection",
        title: "Art Collection",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-02-art-collection.webp",
        width: 643,
        height: 704,
        alt: "Koleksi kain Art Collection Lestari Interiors Batam",
      },
      {
        id: "kain-03-x7-the-new-muse",
        title: "X7 The New Muse",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-03-x7-the-new-muse.webp",
        width: 777,
        height: 717,
        alt: "Koleksi kain X7 The New Muse Lestari Interiors Batam",
      },
      {
        id: "kain-04-helsinki-collection",
        title: "Helsinki Collection",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-04-helsinki-collection.webp",
        width: 883,
        height: 627,
        alt: "Koleksi kain Helsinki Collection Lestari Interiors Batam",
      },
      {
        id: "kain-05-cleopatra",
        title: "Cleopatra",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-05-cleopatra.webp",
        width: 663,
        height: 716,
        alt: "Koleksi kain Cleopatra Lestari Interiors Batam",
      },
      {
        id: "kain-06-abu-biru-cokelat",
        title: "Katalog Kain Abu, Biru dan Cokelat",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-06-abu-biru-cokelat.webp",
        width: 960,
        height: 806,
        alt: "Katalog Kain Abu, Biru dan Cokelat koleksi Lestari Interiors Batam",
      },
      {
        id: "kain-07-eloise-collection",
        title: "Eloise Collection",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-07-eloise-collection.webp",
        width: 729,
        height: 794,
        alt: "Koleksi kain Eloise Collection Lestari Interiors Batam",
      },
      {
        id: "kain-08-ivory-blackout",
        title: "Ivory Blackout",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-08-ivory-blackout.webp",
        width: 700,
        height: 768,
        alt: "Koleksi kain Ivory Blackout Lestari Interiors Batam",
      },
      {
        id: "kain-09-catherina",
        title: "Catherina",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-09-catherina-warna.webp",
        width: 796,
        height: 845,
        alt: "Koleksi kain Catherina Lestari Interiors Batam",
      },
      {
        id: "kain-10-fortuna",
        title: "Fortuna",
        img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@2e3b93970a9ccb49a93b9f1fc77fa9cd24b5f887/lestari/kain-10-fortuna.webp",
        width: 672,
        height: 704,
        alt: "Koleksi kain Fortuna Lestari Interiors Batam",
      },
    ],
  },

  /* 10 Foto Galeri Hasil Pemasangan (Hanya dipakai di halaman Galeri /projects) */
  galleryItems: [
    {
      id: "galeri-01",
      caption: "Ruang luas dengan gorden emas",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-01-ruang-luas-gorden-emas.webp",
      width: 960,
      height: 1280,
      alt: "Hasil pemasangan gorden emas pada ruang luas dengan vitrase putih oleh Lestari Interiors",
    },
    {
      id: "galeri-02",
      caption: "Gorden emas dengan vitrase dan ikat",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-02-gorden-emas-vitrase-ikat.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden emas kombinasi vitrase putih terikat rapi",
    },
    {
      id: "galeri-03",
      caption: "Gorden abu dengan lantai marmer",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-03-gorden-abu-lantai-marmer.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden abu dan vitrase pada ruangan berlantai marmer",
    },
    {
      id: "galeri-04",
      caption: "Gorden beige dan vitrase",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-04-gorden-beige-vitrase.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden warna beige lembut dengan vitrase putih",
    },
    {
      id: "galeri-05",
      caption: "Gorden abu biru",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-05-gorden-abu-biru.webp",
      width: 960,
      height: 1280,
      alt: "Hasil pemasangan gorden warna abu kebiruan dengan vitrase terang",
    },
    {
      id: "galeri-06",
      caption: "Gorden cokelat di area wardrobe",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-06-gorden-cokelat-wardrobe.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden cokelat rapi di samping kabinet meja rias dan wardrobe",
    },
    {
      id: "galeri-07",
      caption: "Gorden gelap dengan lantai marmer",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-07-gorden-gelap-marmer.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden gelap berpadu vitrase pada ruang berlantai marmer",
    },
    {
      id: "galeri-08",
      caption: "Roller blind mezzanine",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-08-roller-blind-mezzanine.webp",
      width: 960,
      height: 1280,
      alt: "Hasil pemasangan roller blind pada jendela atas area void mezzanine",
    },
    {
      id: "galeri-09",
      caption: "Gorden cokelat ruang TV",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-09-gorden-cokelat-ruang-tv.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden cokelat plafon ke lantai di area ruang TV",
    },
    {
      id: "galeri-10",
      caption: "Gorden champagne",
      img: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@48bc88f23586ae824091d1630202bac5e4463b2d/lestari/galeri-10-gorden-champagne.webp",
      width: 1200,
      height: 1600,
      alt: "Hasil pemasangan gorden warna champagne dengan lapisan vitrase putih",
    },
  ],

  /* 3 Video Vertikal Hasil Pemasangan + Poster Frame Pertama Asli (FFmpeg) */
  installationVideos: [
    {
      id: "video-01",
      caption: "Video pemasangan gorden abu plafon ke lantai",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@b79d4740010c14bde300294bb5a665ba20a4d6c9/lestari/video-01-web.mp4",
      poster: "assets/images/posters/video-01-poster.webp",
      width: 540,
      height: 960,
    },
    {
      id: "video-02",
      caption: "Video pemasangan gorden krem dan vitrase",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@b79d4740010c14bde300294bb5a665ba20a4d6c9/lestari/video-02-web.mp4",
      poster: "assets/images/posters/video-02-poster.webp",
      width: 540,
      height: 960,
    },
    {
      id: "video-03",
      caption: "Video pemasangan roller blind void dan gorden poni",
      src: "https://cdn.jsdelivr.net/gh/muhammadhammud001-collab/cdn-gambar@b79d4740010c14bde300294bb5a665ba20a4d6c9/lestari/video-03-web.mp4",
      poster: "assets/images/posters/video-03-poster.webp",
      width: 540,
      height: 960,
    },
  ],

  /* Layanan Existing (5 item; memakai aset existing unik pada halaman /services) */
  services: [
    {
      id: "gorden-blackout",
      num: "01",
      title: "Gorden Blackout Custom",
      shortDesc:
        "Gorden bahan tebal import dan lokal penahan panas matahari Batam dengan finishing metode uap.",
      fullDesc:
        "Dijahit custom sesuai ukuran jendela dan pintu hunian Anda. Bahan blackout pilihan efektif menahan intensitas cahaya matahari iklim tropis Batam, menjaga privasi ruangan, serta jatuh rapi bergelombang berkat proses finishing metode uap.",
      tags: ["Hunian", "Blackout", "Custom"],
      img: "assets/images/real/photo-20261224-090628-tt7h4x.jpg",
      waText:
        "Halo Lestari Interiors, saya ingin konsultasi Gorden Blackout Custom & jadwal survei gratis di Batam.",
    },
    {
      id: "model-minimalis-spanyol",
      num: "02",
      title: "Model Gelombang & Spanyol",
      shortDesc:
        "Variasi jahitan ripple fold modern, minimalis bersih, hingga gorden klasik model Spanyol.",
      fullDesc:
        "Pilihan model tempah yang disesuaikan dengan karakter arsitektur ruangan Anda—mulai dari model gelombang (ripple fold), model minimalis modern, hingga model Spanyol berponi bertingkat lengkap dengan paket rel dan aksesoris.",
      tags: ["Gelombang", "Minimalis", "Spanyol"],
      img: "assets/images/real/photo-20261224-090628-u88d09.jpg",
      waText:
        "Halo Lestari Interiors, saya ingin melihat katalog model Gelombang, Minimalis, dan Spanyol.",
    },
    {
      id: "vertical-horizontal-blinds",
      num: "03",
      title: "Vertical & Horizontal Blinds",
      shortDesc:
        "Tirai bilah vertikal dan horizontal modern untuk kantor, ruko, klinik, maupun hunian minimalis.",
      fullDesc:
        "Penutup jendela fungsional dengan pengaturan pencahayaan presisi dan perawatan praktis. Dibuat custom mengikuti ukuran kusen untuk ruang kerja, ruko komersial, klinik, instansi, maupun rumah bergaya modern di Batam.",
      tags: ["Kantor", "Komersial", "Custom"],
      img: "assets/images/generated/office-vertical-blinds.jpg",
      waText:
        "Halo Lestari Interiors, saya ingin konsultasi pemasangan Blinds untuk kantor/rumah di Batam.",
    },
    {
      id: "wallpaper-aksesoris",
      num: "04",
      title: "Wallpaper & Aksesoris Gorden",
      shortDesc:
        "Pelapis dinding bermotif serta kelengkapan rel balok, tali, hook, dan kawat gorden.",
      fullDesc:
        "Sempurnakan tampilan dinding dan jendela ruangan dalam satu langkah. Tersedia koleksi motif wallpaper dinding pilihan serta paket bundling aksesoris gorden lengkap tanpa biaya tersembunyi.",
      tags: ["Wallpaper", "Rel Balok", "Aksesoris"],
      img: "assets/images/real/photo-20261224-090628-l5wgw3.jpg",
      waText:
        "Halo Lestari Interiors, saya ingin konsultasi katalog Wallpaper Dinding & aksesoris gorden.",
    },
    {
      id: "survei-ukur-pasang",
      num: "05",
      title: "Survei, Ukur & Pasang Gratis",
      shortDesc:
        "Layanan jemput bola membawa sampel katalog ke lokasi, ukur presisi, hingga terpasang rapi.",
      fullDesc:
        "Solusi terima beres tanpa perlu keluar rumah atau khawatir salah mengukur jendela sendiri. Tim kami datang membawa buku sampel katalog ke seluruh Kota Batam, menjahit dengan metode uap, mengantar, dan memasang hingga tuntas.",
      tags: ["Gratis Survei", "Katalog", "Se-Batam"],
      img: "assets/images/generated/fabric-catalog-survey.jpg",
      waText:
        "Halo Lestari Interiors, saya ingin menjadwalkan survei & pengukuran gratis ke lokasi saya di Batam.",
    },
  ],

  /* Preview Karya Terpasang di Beranda & kompatibilitas link lama project-detail.html
     Memakai 9 foto existing unik yang BERBEDA total dari 4 Hero CDN, 8 Katalog CDN, dan 10 Galeri CDN */
  projects: [
    {
      id: "ruang-tamu-champagne",
      title: "Ruang Tamu Champagne",
      subtitle: "Gorden Blackout & Vitrase",
      category: "Ruang Tamu",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Champagne & Sheer Vitrase",
      finishing: "Finishing Metode Uap",
      img: "assets/images/real/photo-20261224-090628-tt7h4x.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-tt7h4x.jpg",
        "assets/images/real/photo-20261224-090628-9fcyhb.jpg",
      ],
      overview:
        "Pemasangan gorden blackout custom warna krem champagne dari plafon ke lantai yang dipadukan dengan lapisan vitrase putih lembut. Dibentuk menggunakan metode uap sehingga alur gelombang jatuh lurus dan rapi.",
    },
    {
      id: "void-blinds-dan-gorden-charcoal",
      title: "Void Blinds & Gorden Charcoal",
      subtitle: "Tirai Blinds Atas & Gorden Poni",
      category: "Ruang Utama & Void",
      year: "Batam",
      location: "Kota Batam",
      material: "Roller Blinds + Blackout Charcoal & Vitrase",
      finishing: "Custom Void & Metode Uap",
      img: "assets/images/real/photo-20261224-110117-bb0hgg.jpg",
      gallery: [
        "assets/images/real/photo-20261224-110117-bb0hgg.jpg",
        "assets/images/real/photo-20261224-090629-5xltd3.jpg",
      ],
      overview:
        "Pengerjaan terpadu pada ruang berplafon tinggi (double-height void): pemasangan tirai blinds custom pada bukaan kaca lantai atas serta gorden blackout charcoal berponi lipat dan vitrase putih pada pintu utama dan jendela samping.",
    },
    {
      id: "kamar-utama-taupe-wallpaper",
      title: "Kamar Utama Taupe & Wallpaper",
      subtitle: "Blackout Custom & Wallpaper Dinding",
      category: "Kamar Tidur",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Taupe, Vitrase & Wallpaper",
      finishing: "Finishing Metode Uap",
      img: "assets/images/real/photo-20261224-090628-l5wgw3.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-l5wgw3.jpg",
        "assets/images/real/photo-20261224-090628-sar9ar.jpg",
      ],
      overview:
        "Penyelarasan gorden blackout warna taupe hangat dan vitrase balkon bersama aksen wallpaper dinding motif tropis di area headboard kamar tidur utama.",
    },
    {
      id: "ruang-keluarga-slate-grey",
      title: "Ruang Keluarga Slate Grey",
      subtitle: "Blackout Plafon ke Lantai",
      category: "Ruang Keluarga",
      year: "Batam",
      location: "Batam Center",
      material: "Blackout Slate Grey & Vitrase Putih",
      finishing: "Finishing Metode Uap",
      img: "assets/images/real/photo-20261224-090628-pau5jb.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-pau5jb.jpg",
        "assets/images/real/photo-20261224-090628-sv7hcx.jpg",
      ],
      overview:
        "Gorden custom full floor-to-ceiling berwarna abu slate dengan lipatan uap rapat yang serasi dengan kabinet kayu hangat dan pencahayaan drop ceiling modern.",
    },
    {
      id: "jendela-tangga-charcoal",
      title: "Area Tangga Charcoal",
      subtitle: "Gorden Jendela Tinggi",
      category: "Area Tangga",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Charcoal & Rel Hitam",
      finishing: "Lipatan Uap & Tieback Simetris",
      img: "assets/images/real/photo-20261224-090628-sv7hcx.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-sv7hcx.jpg",
        "assets/images/real/photo-20261224-090628-pau5jb.jpg",
      ],
      overview:
        "Pemasangan gorden tinggi pada jendela area tangga dengan bahan blackout tebal serta pengait tieback kanan-kiri yang menjaga siluet lipatan tetap presisi.",
    },
    {
      id: "ruang-tamu-spanyol-gold",
      title: "Model Spanyol Gold Klasik",
      subtitle: "Gorden Poni Rumbai & Vitrase",
      category: "Ruang Tamu",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Gold Bronze & Poni Spanyol",
      finishing: "Jahit Custom & Metode Uap",
      img: "assets/images/real/photo-20261224-090628-u88d09.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-u88d09.jpg",
        "assets/images/real/photo-20261224-090628-9fcyhb.jpg",
      ],
      overview:
        "Gorden custom model Spanyol dengan tiga gelombang poni berlapis aksen rumbai di atas kain utama warna emas hangat dan vitrase putih.",
    },
    {
      id: "pintu-utama-poni-lipat",
      title: "Pintu Utama Poni Lipat",
      subtitle: "Blackout Abu Modern Berponi",
      category: "Ruang Tamu",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Abu Medium",
      finishing: "Poni Lipat Rapi & Metode Uap",
      img: "assets/images/real/photo-20261224-090629-5xltd3.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090629-5xltd3.jpg",
        "assets/images/real/photo-20261224-110117-bb0hgg.jpg",
      ],
      overview:
        "Pemasangan seragam pada pintu utama ganda dan jendela ruang makan menggunakan gorden abu modern berponi lipat vertikal yang menutup rel dengan bersih.",
    },
    {
      id: "kamar-tidur-espresso",
      title: "Kamar Tidur Espresso",
      subtitle: "Blackout Cokelat Tua Full-Wall",
      category: "Kamar Tidur",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Espresso & Vitrase Putih",
      finishing: "Finishing Metode Uap",
      img: "assets/images/real/photo-20261224-090628-sar9ar.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-sar9ar.jpg",
        "assets/images/real/photo-20261224-090628-l5wgw3.jpg",
      ],
      overview:
        "Pemasangan gorden blackout warna cokelat espresso penuh satu bidang dinding kamar tidur untuk memaksimalkan keteduhan ruangan dan tampilan simetris.",
    },
    {
      id: "ruang-tamu-mocha-poni",
      title: "Ruang Tamu Mocha Klasik",
      subtitle: "Blackout Mocha & Poni Lengkung",
      category: "Ruang Tamu",
      year: "Batam",
      location: "Kota Batam",
      material: "Blackout Mocha & Vitrase Putih",
      finishing: "Poni Lengkung Trim & Metode Uap",
      img: "assets/images/real/photo-20261224-090628-9fcyhb.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-9fcyhb.jpg",
        "assets/images/real/photo-20261224-090628-u88d09.jpg",
      ],
      overview:
        "Kombinasi gorden blackout warna mocha hangat dengan poni lengkung beraksen trim halus dan sheer vitrase putih untuk ruang tamu keluarga.",
    },
  ],

  /* Artikel Blog (6 artikel; memakai 6 foto unik berbeda tanpa duplikasi di halaman /blogs) */
  blogs: [
    {
      id: "memilih-gorden-blackout-iklim-tropis-batam",
      title: "Memilih Gorden Blackout untuk Hunian Tropis di Batam",
      author: "Lestari Interiors",
      date: "Panduan Bahan",
      img: "assets/images/real/photo-20261224-090628-sar9ar.jpg",
      gallery: [
        "assets/images/generated/fabric-catalog-survey.jpg",
        "assets/images/generated/curtain-accessories-rail.jpg",
      ],
      paragraphs: [
        "Paparan sinar matahari yang terik di Kota Batam membuat pemilihan bahan penutup jendela berpengaruh besar terhadap kesejukan ruang tamu maupun kamar tidur.",
        "Kain gorden blackout import dan lokal beranyaman rapat efektif menahan panas dan silau matahari, sekaligus menjaga privasi keluarga sepanjang hari.",
        "Padukan lapisan utama blackout dengan sheer vitrase putih agar cahaya alami tetap masuk secara lembut di siang hari. Melalui survei gratis Lestari Interiors, Anda dapat mencocokkan sampel katalog kain langsung di ruangan rumah Anda.",
      ],
    },
    {
      id: "keunggulan-finishing-metode-uap-gorden",
      title: "Mengapa Finishing Metode Uap Membuat Lipatan Gorden Jatuh Rapi",
      author: "Lestari Interiors",
      date: "Metode Uap",
      img: "assets/images/generated/curtain-steam-workshop.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-pau5jb.jpg",
        "assets/images/real/photo-20261224-090628-sv7hcx.jpg",
      ],
      paragraphs: [
        "Kerapian gorden dari plafon hingga lantai ditentukan oleh bagaimana lipatan vertikalnya dibentuk sebelum dipasang pada rel.",
        "Dengan proses finishing metode uap (steam), setiap alur gelombang kain dikunci secara merata sehingga gorden tampak lurus, simetris, dan rapi sejak hari pertama terpasang di rumah Anda.",
      ],
    },
    {
      id: "gorden-minimalis-gelombang-atau-spanyol",
      title: "Mengenal Model Gelombang, Minimalis, dan Spanyol",
      author: "Lestari Interiors",
      date: "Model Gorden",
      img: "assets/images/real/photo-20261224-090628-9fcyhb.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-u88d09.jpg",
        "assets/images/real/photo-20261224-090629-5xltd3.jpg",
      ],
      paragraphs: [
        "Model gelombang (ripple fold) dan minimalis menghadirkan garis vertikal bersih untuk hunian modern, sedangkan model Spanyol dengan poni bertingkat memberikan kesan klasik mewah pada ruang tamu.",
        "Tim Lestari Interiors siap merekomendasikan proporsi model yang paling pas saat melakukan pengukuran gratis ke alamat Anda di Batam.",
      ],
    },
    {
      id: "vertical-dan-horizontal-blinds-untuk-kantor",
      title: "Vertical & Horizontal Blinds untuk Kantor dan Ruko di Batam",
      author: "Lestari Interiors",
      date: "Window Blinds",
      img: "assets/images/generated/horizontal-wood-blinds.jpg",
      gallery: [
        "assets/images/generated/office-vertical-blinds.jpg",
        "assets/images/real/photo-20261224-110117-bb0hgg.jpg",
      ],
      paragraphs: [
        "Untuk ruang kerja, ruko, dan klinik di kawasan Batam Center, tirai vertical blind maupun horizontal blind menawarkan kontrol cahaya presisi dengan perawatan harian yang sangat praktis.",
        "Setiap unit dipesan custom mengikuti ukuran kusen jendela sehingga tampil bersih dan profesional.",
      ],
    },
    {
      id: "memadukan-gorden-dan-wallpaper-dinding",
      title: "Menyelaraskan Warna Gorden Custom dengan Wallpaper Dinding",
      author: "Lestari Interiors",
      date: "Dekorasi Ruang",
      img: "assets/images/generated/curtain-accessories-rail.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-l5wgw3.jpg",
        "assets/images/real/photo-20261224-090628-tt7h4x.jpg",
      ],
      paragraphs: [
        "Memilih gorden blackout polos bernuansa netral hangat seperti krem, taupe, atau abu-abu memudahkan perpaduan dengan dinding aksen ber-wallpaper motif tropis maupun minimalis.",
        "Anda dapat membandingkan contoh katalog gorden dan motif wallpaper secara berdampingan saat sesi kunjungan survei di rumah.",
      ],
    },
    {
      id: "manfaat-survei-ukur-gratis-ke-rumah",
      title: "Keuntungan Survei & Pengukuran Gratis Langsung di Lokasi",
      author: "Lestari Interiors",
      date: "Layanan Batam",
      img: "assets/images/generated/fabric-catalog-survey.jpg",
      gallery: [
        "assets/images/real/photo-20261224-090628-sv7hcx.jpg",
        "assets/images/real/photo-20261224-090628-pau5jb.jpg",
      ],
      paragraphs: [
        "Mengukur jendela tinggi, pintu ganda, atau area void sendiri berisiko menghasilkan ukuran gorden yang kurang pas saat dipasang.",
        "Melalui layanan gratis survei se-Kota Batam, tim Lestari Interiors membawa katalog bahan ke rumah Anda, mengukur setiap kusen dengan akurat, hingga memasangnya lengkap dengan rel balok dan aksesoris.",
      ],
    },
  ],

  faqs: [
    {
      num: "(01)",
      q: "Apakah survei dan pengukuran ke rumah benar-benar gratis di seluruh Batam?",
      a: "Ya. Lestari Interiors melayani survei serta pengukuran gratis ke seluruh wilayah Kota Batam dengan membawa buku sampel katalog bahan langsung ke rumah, ruko, atau kantor Anda.",
    },
    {
      num: "(02)",
      q: "Apa keunggulan gorden dengan finishing metode uap?",
      a: "Proses metode uap (steam) membentuk lipatan dan gelombang kain secara presisi sehingga gorden jatuh rapi, lurus, dan proporsional sejak hari pertama dipasang.",
    },
    {
      num: "(03)",
      q: "Apa saja kelengkapan dalam paket pemasangan gorden?",
      a: "Penawaran paket lengkap mencakup gratis jahit, rel balok, tali, hook, kawat, pengantaran, serta pemasangan rapi di lokasi Anda.",
    },
    {
      num: "(04)",
      q: "Apakah bisa memesan per lembar atau custom per meter?",
      a: "Bisa keduanya. Kami melayani pemesanan gorden tempah (custom per meter sesuai ukuran jendela) maupun pemesanan per lembar sesuai kebutuhan Anda.",
    },
    {
      num: "(05)",
      q: "Apakah melayani pemasangan tirai blinds untuk kantor dan ruko?",
      a: "Ya, kami menyediakan Vertical Blind dan Horizontal Blind custom ukuran kusen untuk kantor, ruko, klinik, instansi, maupun hunian modern, serta wallpaper dinding.",
    },
    {
      num: "(06)",
      q: "Di mana lokasi ruko dan bagaimana cara menghubungi Lestari Interiors?",
      a: "Ruko operasional kami berlokasi di Ps. Mega Legenda, Ruko No. 7 Blok A3, Baloi Permai, Batam Kota. Konsultasi dan penjadwalan survei dapat dilakukan melalui Chat WhatsApp di 0857-9373-9896.",
    },
  ],
};

/* Helper: Buat URL WhatsApp Tanya Harga per model katalog */
window.buildCatalogWhatsAppUrl = function (modelName) {
  const num = window.LESTARI_DATA.brand.whatsappNumber;
  const text = `Halo Lestari Interiors, saya tertarik dengan ${modelName}. Boleh minta informasi harga dan konsultasi survei gratis? Lokasi saya di Batam.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
};

/* Helper: Buat URL WhatsApp Tanya Harga per koleksi katalog kain */
window.buildFabricWhatsAppUrl = function (collectionName) {
  const num = window.LESTARI_DATA.brand.whatsappNumber;
  const text = `Halo Kak Lestari Interiors, saya tertarik dengan koleksi kain ${collectionName}. Boleh tahu detail pilihan kain dan harganya?`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
};
