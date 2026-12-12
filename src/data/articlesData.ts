export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface LocationTableRow {
  region: string;
  hubCity: string;
  dominantProjects: string;
  mobilizationMode: string;
  estimatedLeadTime: string;
  unitAvailability: string;
}

export interface ArticleSection {
  heading: string; // H2
  content: string[];
  subsections?: {
    heading: string; // H3
    content: string;
  }[];
  highlights?: string[];
}

export interface SeoArticle {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  leadParagraph: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  category: string;
  tags: string[];
  relatedService: { label: string; href: string };
  datePublished: string;
  dateModified: string;
  author: string;
  sections: ArticleSection[];
  locationTable: {
    heading: string; // H2
    description: string;
    rows: LocationTableRow[];
  };
  faqs: ArticleFaq[];
  internalLinks: {
    anchorText: string;
    href: string;
    context: string;
  }[];
}

export const INDONESIA_PROJECT_LOCATIONS: LocationTableRow[] = [
  {
    region: 'Jawa Timur & Madura',
    hubCity: 'Surabaya, Malang, Gresik, Banyuwangi, Probolinggo',
    dominantProjects: 'Jalan tol, cut & fill perumahan, galian drainase, pelabuhan, kawasan industri',
    mobilizationMode: 'Trailer Lowbed / Tronton Self-Loader',
    estimatedLeadTime: '1 - 2 Hari',
    unitAvailability: 'Ready Unit (Hub Malang & Surabaya)',
  },
  {
    region: 'Jawa Tengah & DI Yogyakarta',
    hubCity: 'Semarang, Solo, Cilacap, Kudus, Yogyakarta',
    dominantProjects: 'Konstruksi infrastruktur, normalisasi sungai, waduk & penyiapan lahan industri',
    mobilizationMode: 'Trailer Lowbed 40-50 Ton',
    estimatedLeadTime: '1 - 3 Hari',
    unitAvailability: 'Ready Unit (Jalur Pantura & Selatan)',
  },
  {
    region: 'DKI Jakarta & Banten',
    hubCity: 'Jakarta, Tangerang, Cilegon, Serang',
    dominantProjects: 'Pondasi gedung bertingkat, pengerukan dermaga, jalan tol & pelebaran jalan',
    mobilizationMode: 'Towing Khusus / Flatbed Trailer',
    estimatedLeadTime: '1 - 2 Hari',
    unitAvailability: 'Ready Unit Terjadwal',
  },
  {
    region: 'Jawa Barat',
    hubCity: 'Bandung, Bekasi, Karawang, Subang, Cirebon',
    dominantProjects: 'Kawasan industri manufaktur, cut and fill pergudangan, drainase kota',
    mobilizationMode: 'Trailer Lowbed Multi-Axle',
    estimatedLeadTime: '1 - 2 Hari',
    unitAvailability: 'Ready Unit (Akses Cikampek - Cipali)',
  },
  {
    region: 'Sumatera Bagian Selatan',
    hubCity: 'Palembang, Lampung, Jambi, Bengkulu',
    dominantProjects: 'Perkebunan kelapa sawit, tambang batubara, jalan tol Trans-Sumatera',
    mobilizationMode: 'Lowbed Darat / Kapal Roro Penyeberangan',
    estimatedLeadTime: '2 - 4 Hari',
    unitAvailability: 'Unit Siap Mobilisasi',
  },
  {
    region: 'Sumatera Bagian Tengah & Utara',
    hubCity: 'Medan, Pekanbaru, Dumai, Padang, Batam',
    dominantProjects: 'Land clearing kelapa sawit, hauling road, infrastruktur energi & pelabuhan',
    mobilizationMode: 'Tongkang Landing Craft Tank (LCT) & Trailer',
    estimatedLeadTime: '3 - 6 Hari',
    unitAvailability: 'Konfirmasi Jadwal Rute',
  },
  {
    region: 'Kalimantan Timur & IKN',
    hubCity: 'Balikpapan, Samarinda, Penajam Paser Utara (IKN)',
    dominantProjects: 'Pembangunan IKN Nusantara, cut & fill lereng bukit, hauling tambang batubara',
    mobilizationMode: 'Kapal Tongkang LCT & Lowbed Trailer',
    estimatedLeadTime: '4 - 7 Hari',
    unitAvailability: 'Armada Khusus Proyek IKN',
  },
  {
    region: 'Kalimantan Selatan & Tengah',
    hubCity: 'Banjarmasin, Banjarbaru, Palangkaraya, Sampit',
    dominantProjects: 'Pertambangan batubara, perkebunan kelapa sawit & normalisasi alur sungai',
    mobilizationMode: 'Kapal LCT Antar-Pulau / Lowbed',
    estimatedLeadTime: '4 - 7 Hari',
    unitAvailability: 'Konfirmasi Kesiapan Armada',
  },
  {
    region: 'Kalimantan Barat',
    hubCity: 'Pontianak, Ketapang, Singkawang',
    dominantProjects: 'Pertambangan bauksit, smelter, pembukaan perkebunan & jalan poros',
    mobilizationMode: 'Tongkang LCT & Tronton Darat',
    estimatedLeadTime: '5 - 8 Hari',
    unitAvailability: 'Unit Mobilisasi Terkoordinasi',
  },
  {
    region: 'Sulawesi Selatan & Barat',
    hubCity: 'Makassar, Parepare, Mamuju, Palopo',
    dominantProjects: 'Jalur kereta api, jalan trans Sulawesi, bendungan & dermaga kargo',
    mobilizationMode: 'Kapal Roro / LCT & Lowbed Trailer',
    estimatedLeadTime: '4 - 6 Hari',
    unitAvailability: 'Siap Kirim Via Hub Makassar',
  },
  {
    region: 'Sulawesi Tengah & Tenggara',
    hubCity: 'Palu, Kendari, Morowali, Kolaka',
    dominantProjects: 'Smelter nikel, cut & fill kawasan industri hilirisasi, jetty pelabuhan tambang',
    mobilizationMode: 'Kapal Tongkang LCT Langsung ke Jetty Proyek',
    estimatedLeadTime: '5 - 8 Hari',
    unitAvailability: 'Spesifikasi Kerja Berat (Heavy-Duty)',
  },
  {
    region: 'Bali & Nusa Tenggara',
    hubCity: 'Denpasar, Mataram, Sumbawa, Kupang',
    dominantProjects: 'Pariwisata, resort perbukitan, bandara, jalan bypass & bendungan irigasi',
    mobilizationMode: 'Kapal Roro Penyeberangan & Self-Loader',
    estimatedLeadTime: '2 - 5 Hari',
    unitAvailability: 'Ready Unit Wilayah Bali - NTB',
  },
  {
    region: 'Maluku & Papua',
    hubCity: 'Ambon, Ternate, Sorong, Timika, Jayapura',
    dominantProjects: 'Pertambangan emas & tembaga, jalan Trans Papua, pelabuhan perikanan',
    mobilizationMode: 'Kapal Cargo Khusus / Tongkang LCT Charter',
    estimatedLeadTime: '7 - 14 Hari',
    unitAvailability: 'Sewa Jangka Panjang / Kontrak Proyek',
  },
];

export const INITIAL_SEO_ARTICLES: SeoArticle[] = [
  {
    "slug": "jasa-overhaul-mesin-alat-berat-excavator-loader-crane",
    "title": "Jasa Overhaul Mesin Alat Berat: Excavator, Loader & Crane",
    "metaDescription": "Jasa overhaul mesin alat berat profesional: Excavator, Wheel Loader, Bulldozer, Crane, Forklift. Inspeksi on-site lapangan, perbaikan mesin, transmisi & hidrolik.",
    "h1": "Jasa Overhaul Mesin Alat Berat: Panduan Turun Mesin, Rekondisi Hidrolik & Inspeksi On-Site",
    "leadParagraph": "Menjaga keandalan mesin diesel alat berat seperti excavator, wheel loader, bulldozer, hingga mobile crane merupakan pilar utama kelancaran operasional di sektor konstruksi, pertambangan batu split/batubara, dan perkebunan sawit. Ketika mesin mengalami penurunan tenaga (loss power), pembakaran oli (asap putih pekat), atau blow-by gas berlebih, tindakan overhaul (turun mesin) terencana menjadi investasi paling efisien untuk mencegah kerusakan fatal (engine catastrophic failure) bernilai miliaran rupiah.",
    "image": "/images/services/jasa-overhaul-mesin-alat-berat.webp",
    "imageAlt": "Jasa overhaul mesin alat berat mencakup pembongkaran engine, kalibrasi komponen vital dan perbaikan sistem hidrolik",
    "imageCaption": "Layanan overhaul mesin alat berat terintegrasi untuk berbagai merek dan jenis alat berat proyek.",
    "category": "Service Alat Berat",
    "tags": [
      "#overhaul-alat-berat",
      "#service-alat-berat",
      "#turun-mesin-excavator",
      "#perbaikan-mesin-diesel",
      "#mekanik-alat-berat",
      "jasa service alat berat panggilan",
      "jasa overhaul mesin & hidrolik alat berat",
      "bengkel alat berat berpengalaman",
      "biaya service alat berat"
    ],
    "relatedService": {
      "label": "Layanan Service & Perbaikan Alat Berat",
      "href": "/service-alat-berat/"
    },
    "datePublished": "2026-11-27",
    "dateModified": "2026-11-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Kapan Alat Berat Harus Overhaul? Mengenali Gejala Kerusakan Internal Mesin",
        "content": [
          "Mesin diesel alat berat dirancang untuk memikul beban berat berkelanjutan pada kondisi medan berdebu dan bertemperatur tinggi. Namun seiring bertambahnya jam kerja operasional (Hour Meter / HM), keausan mekanikal pada ruang bakar dan sistem pelumasan tidak dapat dihindari. Mengenali gejala penurunan performa sejak dini memungkinkan penjadwalan overhaul terencana sebelum terjadi kerusakan katastropik yang mengakibatkan mesin macet total.",
          "Indikasi utama mesin memerlukan tindakan turun mesin antara lain: terjadinya blow-by gas pekat dari selang pernafasan karter oli akibat kebocoran cincin piston, konsumsi oli mesin yang meningkat tajam diiringi asap knalpot biru keputihan, penurunan tenaga drastis saat unit memikul beban kerja hidrolik maksimal, serta timbulnya suara ketukan (knocking sound) dari crankshaft atau connecting rod bearing yang aus."
        ],
        "subsections": [
          {
            "heading": "Interval Jam Kerja Rekomendasi Pabrikan",
            "content": "Secara umum, mesin alat berat direkomendasikan menjalani pemeriksaan semi overhaul pada interval 5.000 hingga 7.000 HM dan major overhaul total pada interval 10.000 hingga 15.000 HM, dengan penyesuaian bergantung pada kualitas bahan bakar solar dan disiplin pemeliharaan filter."
          }
        ],
        "highlights": [
          "Blow-by gas bertekanan tinggi menandakan ring piston aus atau cylinder liner mengalami goresan (scuffing).",
          "Penurunan tekanan oli mesin pada putaran stasioner (low idle) mengindikasikan ausnya metal duduk dan metal jalan.",
          "Overhaul terencana menghemat biaya operasional hingga 60% dibandingkan perbaikan darurat saat mesin mogok mendadak di lokasi proyek."
        ]
      },
      {
        "heading": "Cakupan Layanan Overhaul: Engine, Transmisi Powershift, dan Sistem Hidrolik",
        "content": [
          "Layanan overhaul komprehensif tidak hanya terbatas pada bagian blok silinder mesin, melainkan mencakup penyelarasan menyeluruh pada seluruh rantai transfer tenaga unit alat berat. Keseimbangan antara daya mesin diesel, responsivitas transmisi, dan kestabilan tekanan pompa hidrolik adalah kunci agar unit kembali menghasilkan produktivitas seperti baru keluar dari pabrik.",
          "Pengerjaan overhaul melibatkan pembongkaran total (complete teardown), pembersihan kerak karbon secara kimiawi, inspeksi toleransi dimensi menggunakan mikrometer dan bore gauge, pemulihan permukaan head cylinder, penggantian suku cadang overhaul kit baru orisinal, serta kalibrasi torsi sudut baut sesuai standar OEM pabrikan."
        ],
        "subsections": [
          {
            "heading": "Rekondisi Transmisi & Sistem Hidrolik Terintegrasi",
            "content": "Selain mesin (turun mesin), kami juga menangani perbaikan transmisi powershift, torque converter, main hydraulic pump, relief valve, dan penggantian seal silinder boom/arm/bucket untuk menghilangkan gejala hidrolik lambat atau panas berlebih."
          }
        ],
        "highlights": [
          "Pemeriksaan keretakan mikro komponen vital menggunakan metode Non-Destructive Testing (NDT) Magnetic Particle Inspection.",
          "Penggantian komponen aus: cylinder liner, piston & ring set, metal jalan, metal duduk, valve seal, dan gasket kit tembaga orisinal.",
          "Running test komprehensif mencakup pemantauan tekanan oli, temperatur pendingin radiator, dan kalibrasi injeksi solar."
        ]
      },
      {
        "heading": "10 Kategori Alat Berat yang Ditangani dalam Layanan Overhaul Kami",
        "content": [
          "Kami melayani jasa overhaul mesin diesel dan sistem hidrolik untuk 10 kategori alat berat utama yang beroperasi di sektor tambang, konstruksi, perkebunan, dan industri manufaktur:",
          "1. Jasa Overhaul Engine Excavator (mini excavator, standar 20 ton, hingga heavy excavator pertambangan 50–80 ton).\n2. Jasa Overhaul Engine Wheel Loader (unit quarry batu andesit, batching plant beton, dan stockpile batubara).\n3. Jasa Overhaul Engine Bulldozer (traktor perata tanah, ripping batuan keras, dan pembersihan lahan gambut LGP).\n4. Jasa Overhaul Engine Motor Grader (perata jalan angkut tambang hauling road dan pekerjaan sub-base jalan raya).\n5. Jasa Overhaul Engine Forklift (forklift diesel logistik pergudangan 3 ton hingga heavy duty container handler 25 ton).\n6. Jasa Overhaul Engine Boomlift (unit akses ketinggian mekanis pada konstruksi gedung dan instalasi industri).\n7. Jasa Overhaul Engine Telehandler (material handler multifungsi dengan boom teleskopik di area proyek).\n8. Jasa Overhaul Engine Mobile Crane (crane roda karet untuk erection girder jembatan dan instalasi struktur baja).\n9. Jasa Overhaul Engine Crawler Crane (crane roda rantai kapasitas angkat puluhan hingga ratusan ton pondasi tiang pancang).\n10. Jasa Overhaul Engine Skidsteer Loader (alat manuver kompak ruang terbatas untuk pembersihan material)."
        ],
        "subsections": [
          {
            "heading": "Dukungan Berbagai Merek Populer di Indonesia",
            "content": "Tim mekanik kami berpengalaman menangani mesin diesel dari berbagai prinsipal dunia seperti Komatsu, Caterpillar, Kobelco, Hitachi, Hyundai, Doosan, SANY, XCMG, Liugong, Volvo, Kubota, hingga Yanmar."
          }
        ],
        "highlights": [
          "Penanganan mencakup unit diesel konvensional (in-line fuel injection pump) maupun modern Common Rail Diesel Injection (CRDI).",
          "Ketersediaan suku cadang pengganti orisinal (Genuine) dan alternatif OEM berkualitas tinggi bergaransi.",
          "Dukungan diagnosa sistem kelistrikan dan pembacaan fault code modul kontrol elektronik mesin (ECU/ECM)."
        ]
      },
      {
        "heading": "Dua Metode Layanan: On-Site Troubleshooting vs Workshop Overhaul",
        "content": [
          "Memahami kendala logistik dan tingginya biaya mobilisasi alat berat dari remote area ke bengkel, kami menghadirkan fleksibilitas penanganan sesuai dengan urgensi dan tingkat kerusakan mesin di lapangan.",
          "Untuk kendala teknis darurat, tim teknisi kami dapat segera meluncur ke lokasi proyek untuk melakukan troubleshooting on-site, uji kompresi, penyetelan injektor, penggantian turbocharger, atau perbaikan minor. Sedangkan untuk pengerjaan major overhaul yang membutuhkan permesinan presisi (machining, line boring, honing), blok mesin dapat dilepas dan dibawa ke bengkel resmi dengan peralatan uji terlengkap."
        ],
        "subsections": [
          {
            "heading": "Keunggulan Layanan Kunjungan On-Site ke Lokasi Proyek",
            "content": "Teknisi tiba langsung di site proyek dengan mobile service car lengkap berisi peralatan diagnostik hidrolik, pressure gauge, pemindai ECU, dan toolset kalibrasi torsi untuk meminimalkan waktu henti unit."
          }
        ],
        "highlights": [
          "Kunjungan On-Site: Diagnosa cepat di lapangan, uji kompresi ruang bakar, kalibrasi sistem kontrol hidrolik.",
          "Workshop Bengkel Resmi: Pembongkaran total, line boring dudukan poros engkol, dyno run-in test, dan garansi operasional.",
          "Transparansi estimasi biaya dan suku cadang sebelum tindakan pembongkaran mesin dilakukan."
        ]
      },
      {
        "heading": "Jasa Service Alat Berat Panggilan, Overhaul & Kontrak Maintenance",
        "content": [
          "Sedang mencari jasa service alat berat panggilan ke lokasi proyek, jasa overhaul engine & sistem hidrolik, atau kontrak maintenance armada? Tim mekanik berpengalaman Sentra Alat Berat siap menangani troubleshooting cepat agar produktivitas proyek tetap terjaga."
        ],
        "highlights": [
          "Jasa Service & Overhaul Excavator, Bulldozer, Crane, Loader, Vibro & Forklift.",
          "Layanan Mekanik On-Site ke Lokasi Proyek Konstruksi, Perkebunan & Tambang.",
          "Estimasi Biaya Perbaikan Transparan lengkap dengan dukungan pengadaan spare part."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan Service & Overhaul Alat Berat Se-Indonesia",
      "description": "Sentra Alat Berat melayani inspeksi troubleshooting langsung ke lokasi kerja proyek (on-site) serta penerimaan unit overhaul mesin di workshop untuk seluruh wilayah Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apa perbedaan top overhaul, semi overhaul, dan major overhaul pada alat berat?",
        "answer": "Top overhaul berfokus pada bagian atas mesin (cylinder head, klep/valve, nozzle injektor) tanpa melepas piston dari blok silinder. Major overhaul (turun mesin total) membongkar seluruh blok mesin hingga crankshaft, mengganti cylinder liner, piston ring, metal duduk/jalan, serta mereparasi sistem pompa oli dan timing gear."
      },
      {
        "question": "Berapa lama waktu yang dibutuhkan untuk proses overhaul mesin alat berat?",
        "answer": "Untuk perbaikan ringan dan troubleshooting on-site membutuhkan 1 hingga 3 hari kerja. Sementara major overhaul mesin di bengkel umumnya memakan waktu 7 hingga 14 hari kerja, tergantung ketersediaan suku cadang dan tingkat keausan komponen yang memerlukan rekondisi mesin bubut atau line boring."
      },
      {
        "question": "Apakah mekanik bisa datang memeriksa unit alat berat yang rusak langsung di lokasi proyek?",
        "answer": "Ya, kami menyediakan layanan kunjungan inspeksi dan troubleshooting on-site ke lokasi tambang, quarry, perkebunan, atau proyek konstruksi Anda untuk melakukan diagnosis kompresi, scanner ECU, serta tes kebocoran hidrolik sebelum memutuskan tindakan perbaikan."
      },
      {
        "question": "Merek alat berat apa saja yang dapat ditangani mesinnya?",
        "answer": "Kami melayani overhaul mesin untuk berbagai merek alat berat terkemuka seperti Komatsu, Caterpillar (CAT), Kobelco, Hitachi, Hyundai, Doosan, SANY, XCMG, Liugong, Volvo, Kubota, hingga Yanmar."
      },
      {
        "question": "Berapa biaya jasa service alat berat panggilan ke lokasi proyek?",
        "answer": "Biaya service bergantung pada jenis kerusakan, kebutuhan penggantian suku cadang, serta jarak mobilisasi mekanik. Hubungi Sentra Alat Berat untuk konsultasi gejala kerusakan dan estimasi biaya."
      },
      {
        "question": "Apakah jasa service alat berat mencakup perbaikan pompa hidrolik dan sistem elektrikal?",
        "answer": "Ya, mekanik kami menangani perbaikan engine diesel, pompa dan silinder hidrolik, transmisi, undercarriage, hingga kelistrikan ECU alat berat."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "Service dan Perbaikan Alat Berat",
        "href": "/service-alat-berat/",
        "context": "Ajukan kebutuhan service dan pemeriksaan teknis mekanik panggilan ke lokasi proyek."
      },
      {
        "anchorText": "Jual Spare Part Alat Berat",
        "href": "/spare-part-alat-berat/",
        "context": "Penyediaan suku cadang orisinal dan OEM overhaul kit mesin alat berat lengkap."
      },
      {
        "anchorText": "Panduan Memilih Spare Part Alat Berat",
        "href": "/informasi-alat-berat/cara-memilih-spare-part-alat-berat/",
        "context": "Tips memilih suku cadang mesin dan hidrolik presisi sesuai nomor seri part number."
      }
    ]
  },
  {
    "slug": "jual-dump-truck-hino-bekas-baru",
    "title": "Jual Dump Truck Hino Bekas & Baru Proyek",
    "metaDescription": "Panduan beli dump truck Hino Dutro dan Ranger FM 280 JD baru maupun bekas siap kerja. Perbandingan harga, checklist mesin hidrolik, dan paket karoseri.",
    "h1": "Panduan Beli Dump Truck Hino Bekas & Baru untuk Proyek Konstruksi dan Tambang",
    "leadParagraph": "Menentukan pilihan antara membeli dump truck Hino baru dari dealer atau unit bekas rekondisi siap kerja sering menjadi keputusan strategis paling krusial bagi kontraktor galian tanah cut & fill, pengusaha quarry batu andesit, dan armada angkutan tambang. Hino Dutro 136 HDX dan Hino Ranger FM 280 JD tetap menjadi tolak ukur utama di Indonesia berkat ketahanan sasis baja, kekuatan transmisi dengan crawler gear, serta kemudahan pasokan suku cadang di pelosok daerah.",
    "image": "/images/truk-hino/fm-280-jd-euro4.webp",
    "imageAlt": "Unit dump truck Hino Ranger FM 280 JD untuk pekerjaan galian tanah dan angkutan material tambang",
    "imageCaption": "Dump truck tronton Hino Ranger FM 280 JD 6x4 siap kerja dengan karoseri dump indeks 20–24 m³.",
    "category": "Jual Alat Berat",
    "tags": [
      "#dump-truck-hino",
      "#jual-dump-truck",
      "#hino-fm280jd",
      "#truk-proyek-bekas",
      "#hino-dutro",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Katalog Truk Hino & Dump Truck",
      "href": "/truk-hino/"
    },
    "datePublished": "2026-11-22",
    "dateModified": "2026-11-22",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Komparasi Dump Truck Hino Baru vs Bekas: Menghitung ROI dan Arus Kas",
        "content": [
          "Dalam manajemen armada proyek, membeli unit baru memberikan rasa tenang mutlak berkat garansi resmi ATPM Hino, efisiensi konsumsi bahan bakar mesin Common Rail Euro 4, dan kepatuhan penuh terhadap standar keselamatan K3 perusahaan tambang multinasional yang sering mensyaratkan batasan usia kendaraan operasional di bawah 3 hingga 5 tahun. Selain itu, unit baru didukung fasilitas pembiayaan leasing dengan tenor angsuran hingga 3–4 tahun dan suku bunga kompetitif.",
          "Di sisi lain, membeli dump truck Hino bekas rekondisi siap kerja menjadi solusi paling cerdas bagi kontraktor dengan batasan modal investasi awal (Capex) atau proyek berdurasi pendek (1–2 tahun). Nilai penyusutan (depresiasi) unit bekas jauh lebih landai, sehingga target titik impas (Break Even Point / BEP) dapat dicapai dalam waktu hitungan bulan alih-alih tahun. Kuncinya terletak pada ketepatan inspeksi teknis sebelum transaksi dilakukan."
        ],
        "subsections": [
          {
            "heading": "Faktor Penentu Keputusan: Durasi Proyek vs Likuiditas",
            "content": "Bila proyek Anda adalah kontrak jangka panjang berkelanjutan dengan ritase tinggi harian, unit baru meminimalkan risiko downtime mekanis. Namun bila proyek bersifat borongan perorangan atau sub-base jalan daerah, unit bekas berkualitas menghindarkan modal kerja Anda dari beban cicilan jangka panjang saat pekerjaan lapangan sedang terjeda cuaca hujan."
          }
        ],
        "highlights": [
          "Unit baru Euro 4 dilengkapi garansi pabrik resmi, gratis servis berkala, dan catalytic converter ramah lingkungan.",
          "Unit bekas berkualitas menghemat modal awal hingga 40–55% dibandingkan harga sasis baru plus karoseri.",
          "Nilai jual kembali (resale value) dump truck Hino terbukti paling stabil dan paling likuid di bursa kendaraan komersial Indonesia."
        ]
      },
      {
        "heading": "Tipe Dump Truck Hino Paling Dicari: Dutro 6 Roda vs Ranger Tronton 10 Roda",
        "content": [
          "Karakteristik medan kerja dan kelas jalan menentukan konfigurasi sasis yang wajib dipilih kontraktor:",
          "1. Hino Dutro 136 HDX (Engkel 6 Roda): Mengusung mesin 136 PS dengan rasio gigi akhir (final gear) besar 6.428, unit ini adalah raja pengangkutan material pasir, split, dan tanah galian di jalan sempit perumahan, gang kota, dan lereng perkebunan sawit dengan kapasitas bak dump indeks 6 hingga 8 kubik.",
          "2. Hino Ranger FM 280 JD 6x4 (Tronton 10 Roda): Truk tronton legendaris nomor satu di Indonesia untuk proyek pematangan lahan, cut and fill tanah masif, quarry batu belah, dan hauling batubara. Dilengkapi transmisi 9 kecepatan dengan gigi rangkak (crawler gear) yang sanggup merayap di tanjakan curam tanpa slip kopling dengan kapasitas muat 20 hingga 24 kubik.",
          "3. Hino Profia ZS 4141 & ZY 5041 (Heavy Duty Mining): Varian kelas berat dengan tenaga 410 PS dan fitur hub reduction double axle untuk operasional tambang batubara dan nikel terbuka dengan kapasitas muatan masif 40 hingga 50 ton."
        ],
        "highlights": [
          "Dutro 136 HDX sangat lincah dengan radius putar kecil, bebas larangan truk tronton di jalan kelas III.",
          "Ranger FM 280 JD memiliki rasio tonase terhadap efisiensi solar terbaik di kelas tronton Indonesia."
        ]
      },
      {
        "heading": "7 Checklist Wajib Sebelum Membeli Dump Truck Hino Bekas",
        "content": [
          "Sebelum menyetujui transaksi unit bekas, jangan hanya terpukau oleh cat bodi yang baru disemprot. Lakukan inspeksi multi-titik bersama mekanik berpengalaman:",
          "1. Sasis Utama & Sub-Frame: Periksa bagian bawah sasis di dekat trunnion suspension dan dudukan silinder hoist. Pastikan tidak ada bekas retak rambut, lekukan akibat kelebihan beban (overload), atau sambungan las ulang yang menurunkan kekuatan tarik baja.",
          "2. Silinder Hidrolik Hoist & Pompa PTO: Naikkan bak dump hingga sudut elevasi maksimal. Amati apakah batang hidrolik (chrome cylinder) terdapat baret kasar, rembesan oli pada gland seal packing, atau penurunan posisi bak secara perlahan saat mesin dimatikan.",
          "3. Suara Mesin Diesel & Asap Knalpot: Periksa kemudahan starter mesin saat kondisi dingin (cold start). Amati apakah ada asap putih pekat (indikasi kebocoran oli ke ruang bakar) atau blow-by gas berlebih dari lubang dipstick oli mesin.",
          "4. Gardan Belakang & Differential Lock: Jalankan truk dan dengarkan suara gardan. Gardan yang aus akan mengeluarkan dengung kasar pada kecepatan 40–60 km/jam. Uji fungsi inter-axle differential lock untuk memastikan kedua gardan belakang mengunci sempurna di medan licin.",
          "5. Pegas Daun (Leaf Spring) & U-Bolt: Periksa lembaran per daun dari keretakan atau pergeseran posisi antar-lembar akibat benturan jalan quarry berlubang.",
          "6. Ketebalan Pelat Bak Dump: Cek pelat lantai bak dump dari lekukan parah (gelombang) atau penipisan akibat gesekan batu belah. Pastikan struktur pintu belakang (tailgate) mengunci rapat saat diturunkan.",
          "7. Keabsahan Dokumen & Riwayat KIR: Cocokkan nomor rangka dan nomor mesin dengan BPKB, STNK, dan buku uji KIR. Pastikan unit bebas dari blokir tilang elektronik (ETLE) maupun sengketa leasing."
        ],
        "highlights": [
          "Uji dump hoist dengan muatan nyata minimal 50% kapasitas untuk membuktikan responsivitas katup hidrolik.",
          "Cek riwayat servis rutin oli mesin dan filter bahan bakar untuk mencegah kerusakan injector common rail."
        ]
      },
      {
        "heading": "Pemesanan Unit Baru: Standar Karoseri Dump Bersertifikat SRUT Resmi",
        "content": [
          "Bila memutuskan membeli sasis baru, pemilihan mitra karoseri adalah faktor penentu keselamatan dan legalitas jalan raya. Sejak pemberlakuan regulasi Zero ODOL (Over Dimension Over Load), setiap unit dump truck baru wajib memiliki Surat Keputusan Rancang Bangun (SKRB) dan Sertifikat Registrasi Uji Tipe (SRUT) resmi dari Kementerian Perhubungan.",
          "Sentra Alat Berat bekerja sama dengan karoseri terakreditasi untuk memastikan dimensi bak dump, ketebalan pelat baja (tersedia opsi Hardox 450 untuk aplikasi batuan tajam), sistem hidrolik teleskopik berkualitas (Penta, Hyva, atau ShinMaywa), serta perisai kolong pengaman samping dan belakang telah memenuhi regulasi uji kelaikan jalan nasional."
        ],
        "highlights": [
          "Karoseri ber-SRUT resmi mempermudah pengurusan uji KIR pertama dan penerbitan STNK tanpa kendala perizinan.",
          "Material pelat Hardox memberikan ketahanan abrasi 4 kali lipat lebih tangguh dibanding pelat baja lunak biasa."
        ]
      },
      {
        "heading": "Layanan Pengadaan Terpadu Dump Truck di Sentra Alat Berat",
        "content": [
          "Melalui Sentra Alat Berat, Anda mendapatkan solusi satu pintu pengadaan kendaraan proyek tanpa kerumitan:",
          "• Konsultasi Penentuan Unit: Kami menganalisis jenis material angkut, jarak hauling, kondisi tanjakan, dan target volume kubikasi harian proyek Anda untuk merekomendasikan model yang paling hemat biaya operasional.",
          "• Paket Bundling Alat Berat: Dapatkan penawaran khusus bila memesan paket gabungan unit dump truck bersama excavator PC200, wheel loader, atau vibro roller dalam satu kontrak proyek.",
          "• Garansi Kesiapan Kerja: Seluruh unit bekas yang kami sediakan telah melewati rekondisi teknis menyeluruh dan siap langsung dimobilisasi ke lokasi proyek tanpa perlu perbaikan bengkel lanjutan."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Pengiriman Unit Dump Truck Hino Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman dan mobilisasi unit dump truck Hino baru maupun bekas rekondisi ke berbagai pusat proyek strategis di seluruh Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa kisaran harga dump truck Hino FM 280 JD bekas siap kerja?",
        "answer": "Harga dump truck Hino FM 280 JD tronton bekas di pasaran Indonesia umumnya berkisar antara Rp 450 juta hingga Rp 850 juta tergantung tahun pembuatan (Euro 2 vs Euro 4), jam kerja operasional, kondisi sasis, serta ketebalan bak dump hidrolik."
      },
      {
        "question": "Apakah pembelian dump truck Hino bekas di Sentra Alat Berat bisa dicicil?",
        "answer": "Ya, kami bekerja sama dengan berbagai lembaga pembiayaan dan leasing rekanan terpercaya yang melayani skema kredit untuk unit truk komersial bekas dengan uang muka (DP) fleksibel dan tenor 1 hingga 3 tahun."
      },
      {
        "question": "Berapa kapasitas kubikasi bak dump truck Hino yang ideal untuk proyek tanah?",
        "answer": "Untuk pekerjaan cut & fill tanah dan pasir urug, kapasitas yang paling ideal adalah dump truck tronton 10 roda berkapasitas 20 hingga 24 meter kubik (indeks 20–24 m³), atau 6 hingga 8 meter kubik untuk truk engkel 6 roda Dutro 136 HDX."
      },
      {
        "question": "Apakah unit bekas yang dibeli mendapatkan garansi fungsi dari Sentra Alat Berat?",
        "answer": "Ya, seluruh unit dump truck bekas rekondisi dari Sentra Alat Berat disertai garansi fungsi pada komponen utama mesin diesel, transmisi, dan pompa hidrolik dump saat serah terima di lokasi proyek."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "katalog lengkap truk Hino dan dump truck proyek",
        "href": "/truk-hino/",
        "context": "Lihat daftar spesifikasi teknis dan pilihan 23 model pada"
      },
      {
        "anchorText": "spesifikasi dump truck Hino Ranger FM 280 JD Euro 4",
        "href": "/truk-hino/fm-280-jd-euro4/",
        "context": "Informasi detail rasio gardan dan tenaga mesin tronton ada di"
      },
      {
        "anchorText": "layanan pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cari paket gabungan excavator dan dump truck pada opsi"
      },
      {
        "anchorText": "layanan penyewaan alat berat dan armada proyek",
        "href": "/sewa-alat-berat/",
        "context": "Bila proyek membutuhkan skema sewa bulanan, kunjungi"
      },
      {
        "anchorText": "penyediaan suku cadang spare part alat berat dan hidrolik",
        "href": "/spare-part-alat-berat/",
        "context": "Pencarian seal silinder dump dan komponen diesel tersedia di"
      }
    ]
  },
  {
    "slug": "sewa-excavator-pc200-proyek-indonesia",
    "title": "Sewa Excavator PC200 Proyek Indonesia: Tarif & Spesifikasi Lengkap",
    "metaDescription": "Panduan sewa excavator PC200 kelas 20 ton (Komatsu & Cat 320): estimasi tarif per jam, kapasitas bucket 0.9 m³, konsumsi solar, dan checklist serah terima unit di lapangan.",
    "h1": "Sewa Excavator PC200 untuk Proyek Konstruksi & Galian Tanah Se-Indonesia",
    "leadParagraph": "Kalau Anda sedang menangani pekerjaan cut and fill perumahan, galian drainase kota, atau penyiapan badan jalan tol di Indonesia, excavator kelas 20 ton seperti Komatsu PC200 atau Cat 320 hampir pasti jadi pilihan pertama. Ukurannya pas: cukup bertenaga untuk mengoyak tanah lempung padat tanpa membuat biaya mobilisasi trailer lowbed membengkak.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit excavator PC200 melakukan penggalian tanah dan perataan lahan proyek",
    "imageCaption": "Excavator PC200 kelas 20 ton dengan bucket 0.9 m³ siap mobilisasi ke lokasi kerja Anda.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-excavator",
      "#excavator-pc200",
      "#alat-berat-indonesia",
      "#mobilisasi-lowbed",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Kenapa Excavator Kelas 20 Ton Jadi Standar Wajib di Lapangan?",
        "content": [
          "Di atas kertas, excavator mini memang lincah dan excavator 30 ton ke atas punya daya keruk raksasa. Tapi di dunia nyata kontraktor Indonesia, PC200 adalah \"jalan tengah\" paling ekonomis. Bucket standar 0.8 hingga 1.0 m³ sanggup mengisi dump truck indeks 8 sampai 24 kubik hanya dalam 4 sampai 6 siklus putar (cycle time rata-rata 18–24 detik per ayunan).",
          "Alasan kedua adalah ketersediaan suku cadang. Dari filter solar, gigi bucket (bucket teeth), hingga seal kit hidrolik silinder, suku cadang Komatsu PC200 dan Cat 320 sangat melimpah. Jika terjadi kendala di pelosok daerah, mekanik lokal pun sudah sangat familiar dengan arsitektur mesinnya sehingga risiko proyek mandek berhari-hari bisa ditekan seminimal mungkin."
        ],
        "subsections": [
          {
            "heading": "Spesifikasi Kunci Excavator Kelas 20 Ton yang Perlu Dipahami Estimator",
            "content": "Bobot kerja unit rata-rata 20.500 kg, jangkauan gali maksimum horizontal mencapai 9.8 meter, kedalaman gali vertikal hingga 6.6 meter, dan tenaga mesin diesel 138–168 HP pada 2.000 RPM dengan tekanan hidrolik utama mencapai 37.3 MPa."
          }
        ],
        "highlights": [
          "Konsumsi solar industri rata-rata 14–18 liter per jam operasi kerja aktif.",
          "Kapasitas tangki bahan bakar 400 liter, aman untuk operasional dua shift penuh per hari.",
          "Dimensi bodi masih ramah jalan provinsi tanpa harus membongkar arm atau counterweight saat dimuat ke trailer lowbed."
        ]
      },
      {
        "heading": "Memahami Struktur Biaya Sewa Excavator: Jam Kerja, Operator, dan BBM",
        "content": [
          "Banyak pelaksana proyek pemula terkecoh membandingkan harga sewa murni per jam tanpa memeriksa rincian klausul kontrak. Pada praktiknya di Indonesia, ada tiga komponen utama yang menentukan total pengeluaran:",
          "1. Skema Jam Kerja: Sistem sewa jam-jaman biasanya menerapkan batas minimum (misal minimum 50 atau 100 jam per kontrak). Untuk proyek jangka panjang di atas 3 bulan, beralihlah ke skema bulanan (monthly basis) dengan patokan 200 jam kerja agar tarif per jamnya jauh lebih murah.",
          "2. Skema BBM (Include vs Exclude Solar): Mayoritas persewaan alat berat menerapkan sistem lepas BBM (exclude solar), di mana penyewa wajib menyediakan solar industri resmi di lokasi kerja. Jangan coba-coba menggunakan solar oplosan atau tangki solar yang tercampur endapan air, karena injector common rail mesin modern sangat sensitif dan biaya perbaikannya bisa mencapai belasan juta rupiah.",
          "3. Uang Makan & Insentif Operator: Di luar biaya unit, operator bersertifikat SIO Kemenaker umumnya berhak atas uang makan harian (Rp 150.000 – Rp 250.000/hari) serta insentif lembur jika bekerja melebihi shift standar 8 jam."
        ],
        "highlights": [
          "Biaya mobilisasi dan demobilisasi (mob-demob) lowbed dibayarkan di awal saat armada berangkat.",
          "Pastikan ada klausul jam mogok (breakdown time) di mana jam sewa berhenti dihitung bila unit mengalami kerusakan teknis non-kelalaian penyewa."
        ]
      },
      {
        "heading": "Checklist Mandor: Cek Fisik Unit Sebelum Tanda Tangan BAST",
        "content": [
          "Saat trailer lowbed menurunkan unit di basecamp proyek Anda, jangan langsung membubuhkan tanda tangan pada Berita Acara Serah Terima (BAST). Luangkan waktu 15 menit bersama operator dan mekanik Anda untuk memeriksa poin-poin kritis berikut:",
          "• Jam Kerja Aktual (Hour Meter): Catat angka awal di speedometer kabin dan pastikan jarum indikator berjalan saat mesin berputar.",
          "• Silinder Hidrolik & Selang (Hose): Periksa batang as silinder boom, arm, dan bucket. Pastikan tidak ada baret dalam atau rembesan oli hidrolik pada seal packing.",
          "• Swing Bearing & Travel Motor: Coba putar kabin 360 derajat ke kanan dan ke kiri. Dengarkan apakah ada bunyi dengung kasar atau speleng berlebih pada bearing putar.",
          "• Kondisi Track Crawler: Amati kekencangan rantai track, keausan gigi sprocket penggerak, serta ketebalan kuku bucket (bucket teeth) agar daya gali di tanah cadas tidak loyo."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Mobilisasi Sewa Excavator PC200 Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada excavator PC200 ke berbagai pusat proyek strategis di seluruh Indonesia dengan armada trailer lowbed darat dan kapal tongkang LCT:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa minimum jam sewa untuk excavator PC200 di Sentra Alat Berat?",
        "answer": "Untuk proyek jangka pendek di wilayah cakupan depo kami, minimum sewa adalah 50 hingga 100 jam kerja. Untuk proyek luar pulau atau kebutuhan jangka panjang, kami menyediakan paket bulanan dengan dasar hitungan 200 jam kerja per bulan yang tarifnya jauh lebih ekonomis."
      },
      {
        "question": "Apakah biaya mobilisasi lowbed sudah termasuk dalam harga sewa per jam?",
        "answer": "Belum. Biaya mobilisasi (antar) dan demobilisasi (tarik pulang) trailer lowbed dihitung terpisah berdasarkan jarak tempuh kilometer, perizinan kawalan jalan raya, atau penyeberangan kapal ferry/LCT antar pulau."
      },
      {
        "question": "Bagaimana jika unit excavator mengalami kerusakan mesin atau hidrolik di lapangan?",
        "answer": "Kami menerapkan garansi jam sewa transparan: seluruh waktu henti akibat kendala mekanis (breakdown time) otomatis menghentikan argo jam sewa. Tim teknisi siaga kami segera meluncur ke lokasi proyek untuk perbaikan atau penukaran unit cadangan bila perbaikan membutuhkan waktu lebih dari 48 jam."
      },
      {
        "question": "Apakah operator yang disediakan sudah memiliki sertifikat SIO resmi?",
        "answer": "Ya. Seluruh operator Sentra Alat Berat dibekali Surat Izin Operator (SIO) aktif kelas II/I dari Kemenaker serta berpengalaman pada standar keselamatan K3 proyek jalan tol, gedung tinggi, dan tambang."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Pelajari seluruh ragam armada dan skema persewaan unit kami di"
      },
      {
        "anchorText": "jual spare part alat berat dan seal hidrolik",
        "href": "/spare-part-alat-berat/",
        "context": "Kebutuhan filter, bucket teeth, hose hidrolik, dan undercarriage tersedia di"
      },
      {
        "anchorText": "service perbaikan hidrolik dan mesin excavator",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin overheating atau silinder bocor dapat dikonsultasikan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Jika Anda berencana menambah aset unit kerja permanen, simak opsi"
      },
      {
        "anchorText": "kontak konsultasi dan pengajuan penawaran resmi",
        "href": "/kontak/",
        "context": "Untuk simulasi perhitungan RAB sewa excavator proyek Anda, silakan hubungi"
      }
    ]
  },
  {
    "slug": "sewa-bulldozer-d85-pembukaan-lahan",
    "title": "Sewa Bulldozer D85 Pembukaan Lahan: Tarif & Spesifikasi Land Clearing",
    "metaDescription": "Panduan teknis sewa bulldozer Komatsu D85ESS-2 untuk land clearing, dorong timbunan tanah masif, dan pembuatan jalan tambang. Spesifikasi blade, ripper, dan tips lapangan.",
    "h1": "Tarif Sewa Bulldozer D85 untuk Land Clearing & Pekerjaan Tanah Se-Indonesia",
    "leadParagraph": "Mendorong tebing tanah merah, menumbangkan tunggul pohon kelapa sawit, atau membentuk trase jalan tambang bukan pekerjaan yang bisa dituntaskan excavator sendirian. Di sinilah bulldozer kelas 20–22 ton seperti Komatsu D85ESS-2 unjuk gigi. Dengan tenaga mesin 200+ HP dan traksi rantai besi bertapak lebar, D85 sanggup meratakan ribuan kubik material per shift kerja tanpa kendur.",
    "image": "/images/units/bulldozer.webp",
    "imageAlt": "Unit bulldozer D85 melakukan dorongan material dan perataan tanah",
    "imageCaption": "Bulldozer D85 dengan straight-tilt blade dan undercarriage heavy-duty siap kerja lapangan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-bulldozer",
      "#bulldozer-d85",
      "#land-clearing",
      "#pekerjaan-tanah",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Peran D85 di Garis Depan Proyek: Dari Stripping Sampai Trase Jalan",
        "content": [
          "Fase awal pekerjaan sipil selalu diawali dengan pembersihan vegetasi, pengupasan tanah humus (stripping top soil), dan penimbunan lembah (cut and fill). Bulldozer D85 dirancang khusus untuk memotong tonjolan bukit tanah dan menghamparkannya lapis demi lapis dengan ketebalan yang teratur.",
          "Dilengkapi pisau Straight-Tilt Blade berkapasitas 4.4 hingga 5.2 m³, bulldozer ini sanggup memindahkan puluhan ton material dalam sekali lintasan dorong. Sudut kemiringan pisau hidrolik memungkinkan operator memotong tanah keras dengan efisiensi tinggi tanpa membebani transmisi mesin secara berlebih."
        ],
        "subsections": [
          {
            "heading": "Fungsi Ripper Belakang untuk Cadas dan Bebatuan Keras",
            "content": "Ketika menghadapi lapisan cadas lapuk atau tanah lempung kering yang tidak mempan dipotong pisau depan, attachment Giant Ripper atau Multi-Shank Ripper di bagian belakang diturunkan untuk mencakar dan memecah struktur tanah sebelum dihamparkan oleh blade depan."
          }
        ],
        "highlights": [
          "Tenaga mesin diesel turbo 215–225 HP dengan transmisi Torqflow 3-kecepatan maju dan mundur.",
          "Bobot operasi mencapai 20.600 kg tanpa ripper, memberikan traksi tanah luar biasa tanpa selip.",
          "Pilihan track shoe bertapak lebar (tipe LGP / Low Ground Pressure) untuk tanah gambut atau area berlumpur."
        ]
      },
      {
        "heading": "Kalkulasi Konsumsi Solar & Biaya Logistik Lowbed Bulldozer",
        "content": [
          "Mengoperasikan bulldozer berdaya dorong besar membutuhkan persiapan suplai bahan bakar yang matang. Konsumsi solar D85 rata-rata berkisar antara 18 hingga 25 liter per jam kerja aktif, tergantung pada kerapatan tanah dan frekuensi pemakaian ripper cakar belakang.",
          "Untuk mobilisasi, karena bobot mati D85 melebihi 20 ton dengan lebar blade lebih dari 3.7 meter, unit harus diangkut menggunakan trailer lowbed minimal 3-axle berkapasitas 40–50 ton. Di beberapa rute jalan kabupaten dengan jembatan sempit, blade depan terkadang perlu dilepas sementara saat proses towing demi alasan keselamatan ruang jalan."
        ],
        "highlights": [
          "Pastikan akses jembatan menuju lokasi proyek memiliki kapasitas muatan sumbu terberat (MST) di atas 25 ton.",
          "Sediakan tandon solar di basecamp agar alat tidak kehilangan jam kerja produktif hanya untuk menunggu pengisian jerigen."
        ]
      },
      {
        "heading": "Tips Mandor: Mencegah Rantai Lepas dan Final Drive Jebol",
        "content": [
          "Kerusakan paling sering pada bulldozer di lokasi land clearing adalah rantai track melintir atau batu terjepit di antara sprocket dan idler. Terapkan SOP lapangan berikut:",
          "1. Periksa setelan kekencangan rantai track shoe setiap 50 jam kerja. Di tanah becek berpasir, setelan rantai tidak boleh terlalu kencang karena pasir yang menumpuk di sela link bisa membuat bushing aus prematur.",
          "2. Instruksikan operator untuk menghindari manuver belok patah berulang-ulang di atas batuan tajam; lakukan gerakan belok melengkung halus untuk menjaga keawetan track roller dan final drive.",
          "3. Bersihkan lumpur tanah liat yang mengering di kolong undercarriage setiap sore setelah shift selesai agar beban putar pagi hari tidak berat."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan & Estimasi Mobilisasi Sewa Bulldozer Se-Indonesia",
      "description": "Sentra Alat Berat melayani mobilisasi bulldozer D85 ke lokasi proyek perkebunan, pertambangan, dan infrastruktur di seluruh pulau Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa kapasitas dorong tanah bulldozer D85 dalam satu jam kerja?",
        "answer": "Kapasitas produksi dorong D85 sangat tergantung pada jarak dorong (push distance). Untuk jarak dorong 20–30 meter pada tanah biasa, kapasitasnya mencapai 180–260 m³ per jam kerja aktif."
      },
      {
        "question": "Apakah bulldozer D85 aman dioperasikan di lahan gambut atau rawa basah?",
        "answer": "Untuk lahan rawa gambut Sumatera atau Kalimantan, kami menyediakan varian Komatsu D85P (Low Ground Pressure / LGP) dengan tapak sepatu track ekstra lebar berbentuk segitiga (swamp shoe) agar unit tidak amblas."
      },
      {
        "question": "Berapa tarif sewa per jam untuk bulldozer D85?",
        "answer": "Tarif sewa bulldozer D85 umumnya berada di rentang Rp 260.000 hingga Rp 350.000 per jam tergantung tahun unit, kondisi medan kerja, dan skema kontrak yang disepakati."
      },
      {
        "question": "Apakah sewa unit sudah termasuk operator berpengalaman dorong tebing?",
        "answer": "Bisa. Kami menyediakan operator senior spesialis land clearing dan cut and fill yang paham manuver sudut tebing dan safety clearance di area perbukitan curam."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "katalog rental sewa alat berat",
        "href": "/sewa-alat-berat/",
        "context": "Cek ketersediaan bulldozer, excavator, dan compactor di"
      },
      {
        "anchorText": "suku cadang rantai track shoe dan undercarriage bulldozer",
        "href": "/spare-part-alat-berat/",
        "context": "Kebutuhan track link, roller, dan sprocket cadangan dapat dipesan di"
      },
      {
        "anchorText": "service mesin diesel alat berat",
        "href": "/service-alat-berat/",
        "context": "Untuk perawatan transmisi torqflow dan mesin diesel bulldozer, hubungi"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Pertimbangkan investasi aset armada kerja dengan menyimak opsi"
      },
      {
        "anchorText": "kontak pengajuan penawaran sewa proyek",
        "href": "/kontak/",
        "context": "Dapatkan surat penawaran harga resmi dengan menghubungi"
      }
    ]
  },
  {
    "slug": "daftar-harga-sewa-alat-berat-lengkap",
    "title": "Jasa Sewa & Jual Lengkap Harga Sewa Alat Berat 2026: Excavator, Loader & Grader",
    "metaDescription": "Referensi estimasi tarif sewa alat berat 2026 di Indonesia: excavator PC200, bulldozer D85, wheel loader, vibro roller, grader, dan dump truck tronton. Transparan & realistis.",
    "h1": "Jasa Sewa & Jual Lengkap Harga Sewa Alat Berat 2026: Excavator, Loader, Grader, Vibro & Dump Truck",
    "leadParagraph": "Menyusun Rencana Anggaran Biaya (RAB) proyek infrastruktur, perumahan, maupun pertambangan sering kali terkendala angka tarif alat berat yang tidak realistis. Jika patokan harga terlalu rendah, kontraktor akan tekor di lapangan; sebaliknya jika terlalu tinggi, proposal tender bisa kalah saing. Berikut rangkuman tarif pasar sewa alat berat 2026 di Indonesia yang biasa digunakan para estimator proyek berpengalaman.",
    "image": "/images/hero/hero-alat-berat.webp",
    "imageAlt": "Jajaran armada alat berat excavator, bulldozer, dan wheel loader di proyek konstruksi",
    "imageCaption": "Kombinasi armada alat berat terpadu untuk percepatan penyelesaian target volume proyek.",
    "category": "Panduan Biaya",
    "tags": [
      "#harga-sewa-alat-berat",
      "#rab-proyek",
      "#tarif-alat-berat-2026",
      "#biaya-sewa-excavator",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Tabel Estimasi Tarif Sewa Alat Berat Utama per Jam (Update 2026)",
        "content": [
          "Tarif sewa di bawah merupakan patokan rata-rata pasar nasional untuk skema sewa jam-jaman (hourly basis) kondisi alat prima, belum termasuk bahan bakar solar industri dan biaya mob-demob trailer lowbed:",
          "1. Excavator Mini (PC50 – PC78): Rp 140.000 – Rp 180.000 / jam (Sangat ideal untuk saluran drainase perkotaan, fondasi pagar, dan gang sempit).",
          "2. Excavator Standar 20 Ton (PC200 / Cat 320): Rp 175.000 – Rp 230.000 / jam (Tulang punggung pekerjaan cut and fill, galian fondasi, dan normalisasi lahan).",
          "3. Excavator Long Arm (Jangkauan 15–18 m): Rp 250.000 – Rp 330.000 / jam (Solusi pengerukan lumpur sungai dari atas tanggul dan pembersihan sedimentasi waduk).",
          "4. Excavator Breaker (Rock Breaker): Rp 300.000 – Rp 420.000 / jam (Pemecahan batu kali, batuan cadas tambang, dan pembongkaran struktur beton lama).",
          "5. Bulldozer D85 (20–22 Ton): Rp 260.000 – Rp 350.000 / jam (Pekerjaan land clearing vegetasi tebal dan perataan hamparan timbunan tanah masif).",
          "6. Wheel Loader 2.0 – 3.0 m³ (WA320 / Cat 950): Rp 160.000 – Rp 220.000 / jam (Pemuatan pasir, batu split, dan agregat di batching plant serta crusher plant).",
          "7. Vibro Roller Single Drum 10–12 Ton: Rp 150.000 – Rp 200.000 / jam (Pemadatan tanah dasar subgrade dan lapis pondasi agregat kelas A/B).",
          "8. Motor Grader (Pisau 12–14 Kaki): Rp 220.000 – Rp 290.000 / jam (Pembentukan kemiringan jalan camber, parit drainase talud, dan perawatan jalan hauling tambang).",
          "9. Dump Truck Tronton 10 Roda (Indeks 24 m³): Rp 35.000.000 – Rp 50.000.000 / bulan atau sistem ritase kubikasi."
        ]
      },
      {
        "heading": "Komponen Biaya Pendukung yang Wajib Masuk ke RAB Proyek",
        "content": [
          "Agar anggaran kas proyek Anda tidak bocor di tengah jalan, pastikan estimator Anda memperhitungkan pos-pos operasional pendukung berikut:",
          "• Uang Makan & Insentif Operator: Berkisar Rp 150.000 hingga Rp 250.000 per hari kerja (shift 8 jam), ditambah uang lembur resmi bila ada target kejar tayang malam hari.",
          "• Mutu Bahan Bakar Solar: Selalu gunakan Biosolar B35 industri atau Dexlite resmi non-subsidi. Menggunakan solar murah dari penampung liar berisiko tinggi mencemari sistem injeksi bahan bakar dan menyebabkan mogok mesin.",
          "• Keamanan & Basecamp Lapangan: Tanggung jawab keamanan unit, ketersediaan gudang oli pelumas, serta pengamanan area parkir alat berat dari risiko pencurian aki atau solar di malam hari."
        ],
        "highlights": [
          "Biaya mobilisasi dan demobilisasi (mob-demob) lowbed dihitung pulang-pergi dan dibayarkan saat unit diberangkatkan.",
          "Perhatikan klausul minimum jam pemakaian: umumnya 50–100 jam untuk sewa harian/mingguan, atau 200 jam untuk kontrak bulanan."
        ]
      },
      {
        "heading": "Kapan Sebaiknya Memilih Sewa Jam-Jaman vs Kontrak Bulanan?",
        "content": [
          "Jika durasi pekerjaan Anda di bawah 20 hari atau volume galian terbatas, sistem sewa jam-jaman (hourly basis) adalah pilihan paling aman agar Anda hanya membayar jam saat alat benar-benar bekerja.",
          "Namun untuk proyek pembangunan kawasan perumahan skala luas, jalan tol, atau operasional tambang berkelanjutan di atas 2 bulan, kontrak bulanan (monthly contract) memberikan penghematan biaya hingga 25%. Pada skema bulanan, Anda juga mendapat jaminan teknisi mekanik siaga di basecamp proyek tanpa biaya panggilan tambahan."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Tabel Estimasi Mobilisasi Armada Alat Berat Se-Indonesia",
      "description": "Cakupan mobilisasi alat berat Sentra Alat Berat dari hub operasional kami ke titik proyek seluruh Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah tarif sewa alat berat di atas sudah termasuk bahan bakar solar?",
        "answer": "Tarif dasar yang tercantum merupakan skema sewa kering (exclude BBM). Penyewa menyediakan solar industri resmi di lokasi kerja. Namun kami juga menyediakan opsi paket sewa basah (include solar) untuk kemudahan administrasi bagi instansi atau perusahaan tertentu."
      },
      {
        "question": "Bagaimana mekanisme pembayaran sewa alat berat untuk kontraktor?",
        "answer": "Mekanisme standar industri meliputi pembayaran biaya mob-demob di awal bersama uang sewa muka (DP 50–100 jam pertama). Selanjutnya pembayaran dilakukan bertahap sesuai verifikasi lembar time sheet kerja harian."
      },
      {
        "question": "Bagaimana perhitungan jam sewa bila terjadi hujan lebat (rain delay)?",
        "answer": "Bila terjadi hujan badai yang menyebabkan kondisi lapangan tidak memungkinkan alat bekerja (rain delay resmi), jam sewa dihentikan (tidak dihitung argo) sesuai kesepakatan time sheet mandor dan operator di lapangan."
      },
      {
        "question": "Apakah ada diskon khusus untuk sewa armada lebih dari 3 unit?",
        "answer": "Ya, untuk pengadaan paket armada terpadu (misal 1 paket excavator + vibro + grader + dump truck), kami memberikan potongan harga paket khusus dan kemudahan koordinasi teknisi gabungan."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "sewa alat berat terpercaya untuk proyek",
        "href": "/sewa-alat-berat/",
        "context": "Ajukan rincian jadwal dan spesifikasi armada proyek Anda di"
      },
      {
        "anchorText": "jual spare part suku cadang alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Perawatan berkala membutuhkan dukungan filter dan suku cadang asli dari"
      },
      {
        "anchorText": "layanan service dan perbaikan teknisi alat berat",
        "href": "/service-alat-berat/",
        "context": "Dukungan mekanik siaga untuk inspeksi rutin dapat diakses melalui"
      },
      {
        "anchorText": "unit alat berat baru dan rekondisi bergaransi",
        "href": "/jual-alat-berat/",
        "context": "Cek opsi pembelian armada investasi jangka panjang pada katalog"
      },
      {
        "anchorText": "konsultasi langsung via WhatsApp",
        "href": "/kontak/",
        "context": "Untuk simulasi RAB kebutuhan alat berat dan estimasi mobilisasi, silakan"
      }
    ]
  },
  {
    "slug": "sewa-wheel-loader-batching-plant-quarry",
    "title": "Sewa Wheel Loader 2–3 m³ untuk Batching Plant & Quarry Tambang Se-Indonesia",
    "metaDescription": "Panduan rental wheel loader bucket 2–3 m³ (Komatsu WA320 / Cat 950). Efisiensi loading agregat pasir batu, tips pilih ban L3 vs L5 di quarry, dan tarif sewa per jam.",
    "h1": "Sewa Wheel Loader 2–3 m³ untuk Operasional Batching Plant & Quarry Se-Indonesia",
    "leadParagraph": "Di area batching plant beton cor ready-mix maupun stockpile tambang batu split, wheel loader adalah urat nadi produksi. Begitu wheel loader mogok atau lambat bermanuver, truck mixer dan dump truck langsung mengular antre panjang, lalu target volume pengecoran hari itu berantakan. Unit beroda karet dengan kapasitas bucket 2.0 sampai 3.2 m³ (seperti Komatsu WA320 atau Cat 950) dirancang untuk kerja cepat bolak-balik mengisi agregat tanpa merusak lantai kerja semen.",
    "image": "/images/units/wheel-loader.webp",
    "imageAlt": "Unit wheel loader memuat material pasir dan batu ke dump truck di area batching plant",
    "imageCaption": "Wheel loader kelas 3 m³ siap melayani siklus pemuatan cepat di stockpile dan quarry.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-wheel-loader",
      "#wheel-loader-quarry",
      "#batching-plant",
      "#alat-berat-indonesia",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Kenapa Wheel Loader Jadi Pilihan Utama di Stockpile & Crusher?",
        "content": [
          "Berbeda dengan excavator crawler yang bergerak lambat di atas rantai besi, wheel loader bergerak lincah dengan ban karet berkecepatan tempuh hingga 35 km/jam. Hal ini memungkinkan loader berpindah antar kompartemen bin pasir, batu split 1-2, dan abu batu yang berjarak puluhan meter dalam hitungan detik.",
          "Artikulasi sasis kemudi hidrolik di bagian tengah bodi mampu menekuk hingga sudut 40 derajat. Sudut putar yang tajam ini memudahkan operator bermanuver di lorong sempit batching plant tanpa harus memutar bodi secara melelahkan."
        ],
        "subsections": [
          {
            "heading": "Teknik Single-Pass Loading untuk Menghemat BBM",
            "content": "Operator berpengalaman paham cara melakukan tusukan bucket tunggal (single-pass penetration) ke dasar tumpukan pasir sambil mengaktifkan tuas tilt hidrolik secara sinkron. Teknik ini menghasilkan muatan bucket penuh tanpa membiarkan ban selip (wheel spin) yang memboroskan solar dan mengikis tapak ban."
          }
        ],
        "highlights": [
          "Kapasitas angkat muatan statis (static tipping load) mencapai 10 hingga 14 ton dengan counterweight stabil.",
          "Kabin ber-AC kedap suara dengan pandangan 360 derajat menjamin visibilitas aman di area lalu lintas truk yang padat.",
          "Transmisi otomatis powershift memudahkan akselerasi saat bucket terisi penuh material berat."
        ]
      },
      {
        "heading": "Memilih Ban Kerja: Ban L3 untuk Tanah Keras vs Ban L5 untuk Bebatuan Tajam",
        "content": [
          "Salah satu pos pengeluaran terbesar pada operasional wheel loader adalah keausan ban luar. Salah memilih spesifikasi ban di lingkungan quarry bisa membuat ban luar robek dalam hitungan minggu.",
          "Untuk area batching plant dan stockpile pelabuhan berlantai semen atau tanah padat, ban tipe L3 (regular tread) adalah pilihan paling tepat karena ringan dan hemat solar. Namun bila unit ditempatkan di quarry tambang batu andesit atau sungai berkerikil tajam, wajib menggunakan ban tipe L5 (extra deep rock tread) atau memasang tire protection chain (rantai pelindung ban baja) agar dinding samping ban tidak sobek terkena serpihan batu tajam."
        ],
        "highlights": [
          "Periksa tekanan angin ban setiap pagi: tekanan angin kurang menyebabkan dinding ban retak, tekanan berlebih membuat ban mudah pecah saat menghantam batu.",
          "Bersihkan sela-sela tapak ban dari serpihan kawat atau batu runcing sebelum memulai giliran shift kerja."
        ]
      },
      {
        "heading": "Struktur Tarif Sewa & Tips Menjaga Cycle Time Lapangan",
        "content": [
          "Tarif sewa wheel loader kelas 2–3 kubik berkisar antara Rp 160.000 hingga Rp 220.000 per jam kerja aktif. Untuk memaksimalkan nilai sewa tersebut, tata letak (layout) tumpukan material agregat harus diatur berjarak ideal 15 sampai 25 meter dari corong hopper batching plant.",
          "Jarak tempuh yang terlalu jauh akan melipatgandakan waktu siklus (cycle time) dan mempercepat keausan komponen transmisi converter, sedangkan jarak yang terlalu mepet berisiko menyulitkan ruang gerak manuver truk mixer yang keluar-masuk."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa kapasitas bucket wheel loader yang paling pas untuk batching plant 60 m³/jam?",
        "answer": "Kapasitas bucket 2.0 hingga 2.5 m³ (seperti tipe Komatsu WA320) merupakan ukuran paling ideal untuk batching plant kapasitas 60 m³/jam. Siklus pengisian hopper dapat mengimbangi ritme mixing beton cor tanpa jeda."
      },
      {
        "question": "Apakah ban wheel loader tahan terhadap bebatuan tajam di area quarry?",
        "answer": "Untuk area quarry batu belah atau tambang mineral keras, unit kami dapat disesuaikan dengan ban tipe L5 deep rock lug atau dipasangi tire protection chain baja tahan sayatan."
      },
      {
        "question": "Bagaimana jika wheel loader perlu dipindahkan ke depo proyek lain?",
        "answer": "Untuk perpindahan jarak dekat di bawah 10 km pada jalan aspal yang sepi, wheel loader dapat berjalan mandiri dikawal kendaraan penunjuk jalan. Untuk jarak antar kota, mobilisasi tetap wajib menggunakan trailer self-loader demi keamanan transmisi dan keawetan ban."
      },
      {
        "question": "Apakah tersedia opsi sewa bulanan all-in perawatan ban?",
        "answer": "Tersedia. Kami dapat menyusun kontrak sewa jangka panjang dengan skema perawatan berkala termasuk rotasi dan penggantian ban akibat keausan pemakaian wajar."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Pertimbangkan pembelian unit kerja dengan melihat katalog"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-roller-pemadatan-jalan",
    "title": "Sewa Vibro Roller 10–12 Ton untuk Pemadatan Subgrade & Pondasi Jalan",
    "metaDescription": "Rental vibro roller 10–12 ton single drum untuk pemadatan tanah timbunan, subgrade jalan tol, dan lapis pondasi agregat. Tips lolos uji CBR & Sand Cone di lapangan.",
    "h1": "Sewa Vibro Roller 10–12 Ton untuk Pemadatan Tanah & Pondasi Jalan Se-Indonesia",
    "leadParagraph": "Meratakan tanah timbunan itu mudah, tetapi memastikan tanah itu lolos uji kepadatan CBR dan Proctor laboratorium adalah urusan yang jauh lebih menantang. Bila tanah timbunan tidak dipadatkan dengan vibrasi dinamis yang tepat, badan jalan yang sudah diaspal mulus bisa bergelombang dan ambles dalam hitungan bulan. Di sinilah peran krusial compactor single drum bergetar atau vibro roller kelas 10–12 ton.",
    "image": "/images/units/vibro-roller.webp",
    "imageAlt": "Vibro roller melakukan pemadatan lapis pondasi jalan raya dengan drum getar",
    "imageCaption": "Vibro roller 12 ton single drum smooth siap mencapai target kepadatan CBR laboratorium.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller",
      "#compactor-10-ton",
      "#pemadatan-jalan",
      "#proyek-infrastruktur",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Memahami Daya Getar Sentrifugal: Kunci Lolos Uji Sand Cone & CBR",
        "content": [
          "Kepadatan struktur tanah timbunan tidak hanya ditentukan oleh berat mati (static linear load) drum besi silinder, melainkan oleh gaya sentrifugal dinamis yang dihasilkan poros hidrolik di dalam drum. Getaran frekuensi tinggi ini menyusun ulang butiran tanah dan mendesak keluar rongga udara serta air yang terperangkap.",
          "Unit vibro roller modern kelas 10–12 ton dilengkapi setelan Dual Amplitude:",
          "• High Amplitude (Getaran Tinggi): Digunakan pada lintasan awal untuk memadatkan lapisan tanah lempung atau timbunan subgrade yang masih gembur hingga kedalaman 50–70 cm.",
          "• Low Amplitude (Getaran Rendah): Digunakan pada lintasan akhir (finishing) lapis pondasi agregat kelas A/B agar butiran batu pecah tidak hancur menjadi serbuk halus dan permukaan tetap rapat mengunci."
        ],
        "highlights": [
          "Gaya sentrifugal getar mencapai 240 hingga 300 kN untuk penetrasi pemadatan maksimal.",
          "Kemampuan menanjak (gradeability) hingga 45%, aman untuk memadatkan lereng tanggul atau oprit jembatan.",
          "Sistem peredam getaran kabin ergonomis untuk melindungi kesehatan sendi operator selama jam kerja panjang."
        ]
      },
      {
        "heading": "Kapan Wajib Menggunakan Drum Halus (Smooth) vs Padfoot (Kaki Kambing)?",
        "content": [
          "Memilih jenis drum roller harus disesuaikan dengan jenis tanah di lokasi proyek:",
          "1. Smooth Drum (Drum Halus): Wajib digunakan untuk memadatkan material granular seperti pasir, sirtu, lapis pondasi agregat kelas A dan B, serta perataan dasar sebelum pengaspalan.",
          "2. Padfoot / Sheepfoot (Drum Kaki Kambing): Wajib digunakan bila tanah timbunan berupa lempung kohesif basah (clay). Tonjolan besi padfoot berfungsi menembus dan meremukkan gumpalan tanah liat (kneading action), sehingga udara dan air pori terdorong keluar secara merata."
        ],
        "highlights": [
          "Sentra Alat Berat menyediakan unit drum halus standar serta aksesori Padfoot Shell Kit yang dapat dipasang fleksibel sesuai jenis tanah proyek Anda."
        ]
      },
      {
        "heading": "Tips Mandor Pemadatan: Aturan Jumlah Lintasan (Passing) & Kecepatan Kerja",
        "content": [
          "Kunci efisiensi pemadatan adalah disiplin ketebalan hamparan. Jangan sekali-kali menghampar tanah gembur melebihi 30 cm per lapis dengan harapan bisa dipadatkan sekaligus.",
          "• Pola Lintasan Standar: Lakukan 2 lintasan awal tanpa getar (static roll) untuk meratakan permukaan, dilanjutkan 4–6 lintasan dengan getar aktif (vibratory roll), dan ditutup 1–2 lintasan static roll untuk menghaluskan jejak drum.",
          "• Kecepatan Aman: Jalankan alat pada kecepatan konstan 2.5 hingga 4 km/jam. Jangan pernah menghentikan alat dengan posisi vibrator menyala aktif di satu titik karena akan membuat permukaan tanah cekung dan amblas bergelombang."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Kapan harus menggunakan drum halus (smooth) dan drum padfoot (kaki kambing)?",
        "answer": "Drum halus (smooth drum) digunakan untuk pasir, kerikil, agregat base A/B, dan penyiapan perkerasan jalan. Drum padfoot (kaki kambing) digunakan untuk memadatkan tanah lempung basah (clay) agar gumpalan tanah terurai dan air pori terperas keluar."
      },
      {
        "question": "Berapa lintasan (pass) rata-rata yang diperlukan untuk mencapai target CBR 95%?",
        "answer": "Umumnya diperlukan 6 hingga 8 lintasan per lapis tebal 20–25 cm tanah padat, yang dibuktikan melalui pengujian sand cone test atau dynamic cone penetrometer (DCP) berkala di lapangan."
      },
      {
        "question": "Mengapa vibro roller tidak boleh melintasi jalan raya umum saat mobilisasi?",
        "answer": "Roda drum besi baja compactor dapat merusak permukaan aspal jalan raya umum dan berkecepatan tempuh sangat lambat. Mobilisasi wajib menggunakan trailer lowbed atau tronton self-loader."
      },
      {
        "question": "Berapa tarif sewa vibro roller 10–12 ton per jam?",
        "answer": "Tarif sewa vibro roller berkisar antara Rp 150.000 hingga Rp 200.000 per jam, tergantung tonase dan paket sewa yang disepakati."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek opsi pembelian armada investasi jangka panjang pada katalog"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-perataan-jalan-hauling",
    "title": "Sewa Motor Grader untuk Perataan Jalan Tol & Hauling Tambang Se-Indonesia",
    "metaDescription": "Layanan sewa motor grader pisau 12–14 kaki: pembentukan kemiringan jalan (camber), parit drainase talud, dan perawatan jalan hauling tambang batubara/nikel.",
    "h1": "Sewa Motor Grader untuk Perataan Badan Jalan & Hauling Road Se-Indonesia",
    "leadParagraph": "Di kalangan praktisi alat berat, mengoperasikan motor grader sering disebut sebagai \"seni tingkat tinggi\". Berbeda dengan excavator atau bulldozer yang mengandalkan dorongan tenaga kasar, motor grader bertugas membentuk profil elevasi, kemiringan mahkota jalan (camber), hingga sudut lereng parit drainase dengan ketelitian sentimeter. Jalan yang dibentuk dengan grader yang tepat membuat air hujan langsung mengalir ke saluran samping, mencegah jalan berlubang dan ban dump truck tambang pecah.",
    "image": "/images/units/motor-grader.webp",
    "imageAlt": "Motor grader meratakan lapisan tanah subgrade dengan moldboard blade",
    "imageCaption": "Motor grader dengan pisau moldboard 14 kaki siap membentuk elevasi akurat.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader",
      "#motor-grader-tambang",
      "#perataan-jalan",
      "#alat-berat-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-23",
    "dateModified": "2026-10-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Fungsi Vital Motor Grader: Dari Trase Jalan Tol Sampai Hauling Tambang",
        "content": [
          "Pada proyek infrastruktur jalan tol, motor grader bekerja berdampingan dengan vibro roller untuk menghampar dan meratakan lapis pondasi agregat kelas A dan B sebelum aspal atau beton rigid dihamparkan. Pisau moldboard panjang memotong tonjolan material dan mengisi cekungan hingga toleransi permukaan memenuhi standar uji Bina Marga.",
          "Sementara di sektor pertambangan batubara dan nikel, motor grader berpatroli tiada henti di sepanjang jalan angkut (hauling road). Hujan deras dan beban puluhan dump truck bertonase 30 ton ke atas cepat merusak permukaan jalan menjadi bubur lumpur. Grader mengikis lumpur licin ke bahu jalan agar truk bisa melaju kencang dengan aman tanpa boros solar."
        ],
        "subsections": [
          {
            "heading": "Sudut Putar Moldboard 360 Derajat dan Artikulasi Sasis",
            "content": "Pisau moldboard dapat dimiringkan hingga sudut tegak 90 derajat untuk memotong tebing talud sisi jalan, atau diputar horisontal untuk menggeser timbunan agregat ke samping. Sasis grader juga dilengkapi engsel artikulasi hidrolik di tengah bodi agar unit bisa berbelok tajam di tikungan sempit lereng tambang."
          }
        ],
        "highlights": [
          "Panjang pisau standar 3.7 meter (12 kaki) hingga 4.3 meter (14 kaki) berbahan baja berkadar karbon tinggi tahan abrasi.",
          "Tenaga mesin berkisar 140 hingga 190 HP dengan transmisi kontrol perpindahan halus.",
          "Dilengkapi attachment ripper belakang untuk menggaruk permukaan keras dan scarifier tengah untuk memecah agregat padat."
        ]
      },
      {
        "heading": "Mengapa Skill Operator Grader Menentukan Untung Rugi Proyek Anda",
        "content": [
          "Menyewa grader dengan unit tercanggih sekalipun akan sia-sia jika dikemudikan oleh operator yang kurang jam terbang. Operator yang belum terbiasa bisa memotong elevasi terlalu dalam sehingga material agregat mahal terbuang percuma ke dalam parit, atau merusak patok-patok elevasi yang dipasang tim surveyor.",
          "Sentra Alat Berat menyediakan operator grader yang terbiasa membaca patok elevasi waterpass dan theodolite, memiliki koordinasi tangan-mata yang halus dalam memainkan tuas hidrolik kiri-kanan secara bersamaan, serta memahami standar kemiringan camber jalan 2–3% untuk kelancaran aliran air."
        ],
        "highlights": [
          "Semua operator kami mengantongi Surat Izin Operator (SIO) resmi dari Kemenaker.",
          "Tersedia opsi sewa unit lepas kunci maupun sewa include operator senior berpengalaman proyek jalan nasional dan pertambangan."
        ]
      },
      {
        "heading": "Estimasi Tarif & Tips Logistik Sewa Motor Grader",
        "content": [
          "Tarif sewa motor grader di Indonesia umumnya berada di kisaran Rp 220.000 hingga Rp 290.000 per jam operasi kerja aktif. Karena grader memiliki bodi yang panjang (mencapai lebih dari 8.5 meter), proses mobilisasi membutuhkan trailer lowbed berkepala panjang dengan supir towing berpengalaman.",
          "Pastikan radius tikungan jalan akses masuk menuju area proyek Anda cukup lebar untuk dilintasi kombinasi kepala trailer dan unit grader tanpa risiko terperosok ke parit jalan."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa panjang pisau (moldboard) motor grader standar yang disewakan?",
        "answer": "Panjang pisau standar berkisar antara 3.7 meter (12 kaki) hingga 4.3 meter (14 kaki) dengan bilah pemotong (cutting edge) baja berkekuatan tinggi yang dapat dibalik atau diganti jika mulai aus."
      },
      {
        "question": "Apakah motor grader bisa digunakan untuk membuat parit drainase V di samping jalan?",
        "answer": "Bisa. Pisau moldboard dapat dimiringkan hingga sudut curam untuk membentuk lereng parit drainase berbentuk V di pinggir badan jalan tanpa memerlukan alat tambahan."
      },
      {
        "question": "Berapa tarif sewa motor grader per jam di Sentra Alat Berat?",
        "answer": "Tarif sewa berkisar antara Rp 220.000 hingga Rp 290.000 per jam kerja aktif tergantung tipe mesin, kapasitas tenaga (HP), dan lokasi mobilisasi proyek."
      },
      {
        "question": "Apakah Sentra Alat Berat menyediakan operator grader yang paham baca gambar survei?",
        "answer": "Tentu. Seluruh operator grader kami memiliki pengalaman bertahun-tahun di proyek jalan raya dan tambang, serta terbiasa berkoordinasi langsung dengan juru ukur (surveyor) di lapangan."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek opsi pembelian armada investasi jangka panjang pada katalog"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-dump-truck-tronton-indeks-24",
    "title": "Sewa Dump Truck Tronton Indeks 24 m³ untuk Angkut Tanah & Tambang",
    "metaDescription": "Rental dump truck tronton 10 roda indeks 24 kubik untuk angkutan tanah galian cut & fill, batu quarry, pasir, dan batubara di seluruh Indonesia.",
    "h1": "Sewa Dump Truck Tronton Indeks 24 m³ untuk Proyek Tanah & Tambang Se-Indonesia",
    "leadParagraph": "Menghitung efisiensi pemindahan tanah jarak jauh (hauling) dari galian ke area disposal sangat bergantung pada daya muat dan keandalan armada dump truck. Menggunakan dump truck engkel isi 8 kubik untuk jarak tempuh di atas 10 km sering kali bikin tekor solar dan upah sopir. Di sinilah dump truck tronton 10 roda berindeks 24 m³ jadi pilihan paling ekonomis bagi para kontraktor sipil dan tambang.",
    "image": "/images/units/dump-truck.webp",
    "imageAlt": "Armada dump truck tronton 10 roda mengangkut material proyek tanah",
    "imageCaption": "Dump truck tronton indeks 24 kubik siap melayani ritase angkutan tanah dan material tambang.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-dump-truck",
      "#dump-truck-tronton",
      "#indeks-24",
      "#angkut-material",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-24",
    "dateModified": "2026-10-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Kenapa Tronton 10 Roda Indeks 24 m³ Jadi Standar Hauling Efisien?",
        "content": [
          "Dump truck tronton 10 roda berpenggerak 6x4 dirancang untuk menahan beban muatan tanah timbunan atau batubara hingga 25–30 ton tanpa membuat sasis melengkung. Gardan ganda di roda belakang memberikan traksi kuat saat merayap di tanjakan licin disposal tambang maupun medan proyek yang berlumpur sehabis hujan.",
          "Dengan kapasitas bak 24 m³, satu unit tronton bisa memangkas separuh frekuensi ritase jika dibandingkan dump truck standar 12 kubik. Hal ini berdampak langsung pada kelancaran antrean loading di dekat excavator dan memperkecil kemacetan di pintu keluar area proyek."
        ],
        "subsections": [
          {
            "heading": "Sistem Hidrolik Silinder Teleskopik Dump",
            "content": "Bak dump menggunakan sistem hidrolik teleskopik bertenaga tinggi yang mampu mengangkat bak penuh material basah hingga sudut 50 derajat dalam tempo kurang dari 25 detik, memastikan material tidak lengket di dasar bak."
          }
        ],
        "highlights": [
          "Konfigurasi penggerak 6x4 dengan transmisi heavy-duty dan differential lock roda belakang.",
          "Plat bak baja tahan gesek tebal 6–8 mm, aman untuk muatan batu belah andesit dan sirtu.",
          "Pilihan skema kontrak bulanan, sewa lepas unit, atau sistem borongan ritase kubikasi."
        ]
      },
      {
        "heading": "Tips Estimator: Menentukan Rasio Jumlah Dump Truck per Excavator",
        "content": [
          "Kesalahan paling fatal di lapangan adalah membiarkan excavator menganggur menunggu truk datang (idle time), atau sebaliknya: belasan dump truck menumpuk mengantre panjang membakar solar sia-sia.",
          "Untuk jarak disposal 3 sampai 5 kilometer, perbandingan ideal adalah 1 unit excavator PC200 melayani 4 hingga 5 unit dump truck tronton 24 m³. Jika jarak tempuh melar hingga di atas 10 km melewati jalur umum yang padat lalu lintas, tambahkan 2 sampai 3 unit truk agar ritme kerja galian tetap stabil tanpa jeda."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah sewa dump truck tronton tersedia skema include solar dan supir?",
        "answer": "Tersedia. Kami melayani skema sewa lepas armada (unit only) maupun skema all-in lengkap dengan supir berpengalaman SIM B2 Umum dan pasokan solar industri resmi di lokasi kerja."
      },
      {
        "question": "Berapa tarif sewa bulanan untuk dump truck tronton 24 kubik?",
        "answer": "Tarif sewa bulanan berkisar antara Rp 35.000.000 hingga Rp 50.000.000 per unit tergantung rute medan kerja, tahun rakitan armada, dan ketentuan jam shift kerja."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-excavator-long-arm-normalisasi-sungai",
    "title": "Sewa Excavator Long Arm Jangkauan 15–18 Meter untuk Normalisasi Sungai",
    "metaDescription": "Rental excavator long arm super reach jangkauan 15 hingga 18 meter untuk pengerukan lumpur sungai, pembuatan tanggul kolam tambak, dan galian basement dalam.",
    "h1": "Sewa Excavator Long Arm Jangkauan 15–18 Meter Se-Indonesia",
    "leadParagraph": "Mengeruk sedimentasi lumpur di palung sungai lebar, membersihkan enceng gondok dan sedimentasi danau, atau membentuk tanggul tambak pesisir sering kali mustahil dikerjakan excavator arm standar. Jika unit dipaksa maju mendekati bibir air, risiko unit tergelincir atau amblas ke dalam lumpur hidup sangat besar. Excavator long arm dengan jangkauan 15 hingga 18 meter adalah solusi mutlak untuk pekerjaan galian radius jauh dari atas tanggul yang kokoh.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Excavator long arm dengan boom panjang mengeruk lumpur dan sedimen di saluran air",
    "imageCaption": "Excavator long reach 16 meter siap menangani pengerukan tebing dan saluran air luas.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#excavator-long-arm",
      "#sewa-long-arm",
      "#normalisasi-sungai",
      "#pengerukan-lumpur",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-24",
    "dateModified": "2026-10-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Karakteristik & Keseimbangan Excavator Super Long Front (SLF)",
        "content": [
          "Excavator long arm bukan sekadar excavator standar yang disambung besinya secara sembarangan. Struktur boom dan arm panjang didesain khusus oleh pabrikan dengan bobot balance counterweight belakang yang jauh lebih berat guna menjaga titik pusat gravitasi mesin saat mengayun.",
          "Kapasitas bucket excavator long arm umumnya sengaja diturunkan ke ukuran 0.4 hingga 0.5 m³ (setengah dari bucket PC200 standar). Pengurangan volume bucket ini krusial untuk mencegah beban jungkit (tipping load) pada struktur swing bearing saat arm terentang penuh sejauh belasan meter di atas air."
        ],
        "highlights": [
          "Jangkauan galian horisontal mencapai 15.5 hingga 18.2 meter dari poros swing bodi.",
          "Kedalaman galian vertikal ke dasar palung sungai mencapai 11.5 hingga 13 meter.",
          "Pilihan bucket pembersih parit (ditch cleaning bucket) berpola lebar untuk mengeruk lumpur cair dan eceng gondok secara cepat."
        ]
      },
      {
        "heading": "SOP Keselamatan Kerja: Hindari Unit Terguling ke Aliran Sungai",
        "content": [
          "Bekerja di bibir tebing sungai menuntut kehati-hatian ekstra. Terapkan SOP berikut:",
          "1. Pastikan posisi travel motor track crawler berada di bagian belakang menghadap daratan kering, bukan menghadap ke arah bibir tebing air, agar alat bisa langsung mundur bila tebing runtuh mendadak.",
          "2. Jangan pernah melakukan gerakan mengayun mendadak (sudden swing stop) saat bucket penuh lumpur cair pada posisi lengan terentang maksimal.",
          "3. Gunakan matras kayu (wooden swamp mats) bila tanah tumpuan di bibir tanggul mulai lembek atau retak."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa kapasitas bucket excavator long arm dibandingkan unit standar?",
        "answer": "Kapasitas bucket excavator long arm sengaja dirancang 0.4 hingga 0.5 m³ guna mencegah risiko tipping load (kehilangan keseimbangan) pada struktur lengan yang panjang saat menjangkau titik terjauh."
      },
      {
        "question": "Apakah excavator long arm bisa dimobilisasi menggunakan trailer biasa?",
        "answer": "Mobilisasi excavator long arm membutuhkan trailer lowbed dengan panjang geladak khusus. Untuk rute jalan berliku atau sempit, arm terkadang dilepas terpisah demi keselamatan ruang bebas jalan raya."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "panduan-ganti-undercarriage-alat-berat",
    "title": "Supplier & Jual Ganti Spare Part Undercarriage: Track Shoe, Roller & Sprocket",
    "metaDescription": "Cara memeriksa tingkat keausan undercarriage alat berat crawler (excavator & bulldozer). Spesifikasi suku cadang track shoe, link, idler, dan sprocket.",
    "h1": "Supplier & Jual Penggantian Suku Cadang Undercarriage Alat Berat Se-Indonesia",
    "leadParagraph": "Tahukah Anda bahwa hampir 50% dari total pengeluaran biaya perawatan alat berat crawler (tipe rantai besi) tersedot untuk sistem kaki-kaki atau undercarriage? Di area kerja berpasir kuarsa tajam atau tanah cadas tambang, gesekan besi ketemu batu terjadi setiap detik. Memahami batas toleransi aus komponen undercarriage adalah kunci agar dompet perusahaan tidak kebobolan akibat kerusakan berantai pada final drive motor.",
    "image": "/images/services/spare-part-alat-berat.webp",
    "imageAlt": "Komponen undercarriage track link roller dan sprocket alat berat crawler",
    "imageCaption": "Pemeriksaan ketebalan link dan keausan sprocket mencegah rantai crawler lepas di lapangan.",
    "category": "Spare Part Alat Berat",
    "tags": [
      "#undercarriage",
      "#track-shoe",
      "#spare-part-alat-berat",
      "#roller-sprocket",
      "supplier spare part alat berat oem",
      "jual suku cadang excavator komatsu cat",
      "harga spare part alat berat",
      "toko spare part alat berat"
    ],
    "relatedService": {
      "label": "Layanan Jual Spare Part",
      "href": "/spare-part-alat-berat/"
    },
    "datePublished": "2026-10-24",
    "dateModified": "2026-10-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "4 Komponen Vital Undercarriage & Batas Kritis Toleransi Aus",
        "content": [
          "Sistem undercarriage menopang beban puluhan ton alat berat sekaligus mentransfer tenaga gerak putar menjadi daya dorong di atas tanah. Ada empat komponen utama yang wajib diinspeksi secara rutin:",
          "1. Track Link & Pin Bushing: Titik tumpu rantai. Bila jarak antar pin (pitch) sudah melar melampaui toleransi 100%, rantai akan terasa kendur dan gampang copot dari jalurnya.",
          "2. Track Roller & Carrier Roller: Roda penumpu beban bodi. Periksa apakah seal oli internal roller masih rapat. Roller yang macet berputar akan membuat tapak rantai tergerus tajam seperti dipahat.",
          "3. Drive Sprocket: Gigi bintang penggerak putaran rantai. Jika mata gigi sprocket sudah menipis runcing menyerupai sirip hiu, segera lakukan penggantian bersamaan dengan rantai link baru.",
          "4. Front Idler & Spring Recoil: Roda pemandu depan penahan hentakan batu. Periksa ketebalan bibir pemandu idler agar rantai tidak goyang melintir saat unit berbelok."
        ],
        "highlights": [
          "Lakukan rotasi bushing (turning pin & bushing) saat tingkat keausan mencapai 70–80% untuk memperpanjang usia pakai rantai hingga 30%.",
          "Jangan pasang rantai track link baru pada gigi sprocket yang sudah aus runcing karena akan merusak bushing baru dalam tempo singkat."
        ]
      },
      {
        "heading": "Pentingnya Penyetelan Ketegangan Rantai (Track Sag)",
        "content": [
          "Setiap jenis tanah membutuhkan setelan kelenturan rantai yang berbeda. Di tanah lempung basah, kendorkan setelan sag 10–15 mm lebih longgar dibanding standar karena tanah yang menempel di sela rel undercarriage akan membuat rantai menegang dengan sendirinya saat berputar.",
          "Rantai yang disetel terlalu kencang meningkatkan gesekan beban mesin hingga 15% dan memicu panas ekstrem pada bearing travel motor hidrolik."
        ]
      },
      {
        "heading": "Supplier Jual Spare Part Alat Berat OEM & Pengiriman Cepat",
        "content": [
          "Membutuhkan supplier jual spare part alat berat OEM maupun genuine untuk Excavator, Bulldozer, Wheel Loader, Dump Truck, dan Crane? Sentra Alat Berat menyediakan stok undercarriage, seal kit hidrolik, filter, pompa hidrolik, hingga komponen engine siap kirim ke seluruh lokasi proyek."
        ],
        "highlights": [
          "Jual Spare Part Alat Berat Komatsu, Caterpillar, Kobelco, Hitachi, SANY & Volvo.",
          "Garansi Kecocokan Part Number untuk meminimalkan downtime unit di lapangan.",
          "Harga Supplier Kompetitif & Pengiriman Ekspres ke Proyek Tambang maupun Konstruksi."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Kapan saat yang paling tepat mengganti satu set rantai undercarriage?",
        "answer": "Saat ketebalan link height dan diameter luar bushing sudah menipis mendekati batas service limit manual book (keausan di atas 100%), atau ketika rantai sudah berulang kali lepas (anjlok) meski sudah disetel pompa gemuk recoil."
      },
      {
        "question": "Apakah Sentra Alat Berat menjual undercarriage OEM dan Genuine?",
        "answer": "Ya, kami menyediakan suku cadang undercarriage Genuine pabrikan maupun OEM berkualitas heavy-duty (seperti Berco, ITR, dan CH) untuk unit Komatsu, Caterpillar, Kobelco, dan Hitachi."
      },
      {
        "question": "Bagaimana cara cek harga dan ketersediaan spare part alat berat di Sentra Alat Berat?",
        "answer": "Kirimkan part number, merek, dan tipe unit alat berat Anda kepada tim kami untuk pengecekan stok cepat dan penawaran harga resmi."
      },
      {
        "question": "Apakah tersedia pengiriman spare part alat berat ke lokasi tambang di luar Jawa?",
        "answer": "Ya, kami rutin mengirim suku cadang alat berat via kargo udara maupun laut ke Kalimantan, Sumatera, Sulawesi, hingga Papua."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "service-pompa-hidrolik-silinder-excavator",
    "title": "Jasa Service & Overhaul Pompa Hidrolik & Silinder Excavator Bocor: Solusi Cepat Lapangan",
    "metaDescription": "Layanan service perbaikan pompa hidrolik utama, seal kit silinder bocor, dan control valve alat berat excavator ke lokasi proyek di Indonesia.",
    "h1": "Jasa Service & Overhaul Perbaikan Sistem Hidrolik & Pompa Excavator Se-Indonesia",
    "leadParagraph": "Saat excavator Anda mulai loyo mengangkat beban galian, gerakan silinder arm melambat saat oli mulai panas, atau arm boom turun sendiri secara perlahan (hydraulic drift), jangan biarkan operator memaksakan kerja unit. Gejala tersebut adalah tanda peringatan bahwa sistem hidrolik mengalami kebocoran internal atau pompa hidrolik utama (main pump) mulai aus. Menunda perbaikan hidrolik bisa memicu kontaminasi serpihan gram besi ke seluruh sirkuit kontrol valve yang biaya perbaikannya berkali lipat lebih mahal.",
    "image": "/images/services/service-alat-berat.webp",
    "imageAlt": "Teknisi memeriksa tekanan pompa hidrolik utama excavator dengan pressure gauge",
    "imageCaption": "Pengujian tekanan hidrolik utama (main relief valve) untuk memulihkan tenaga galian unit.",
    "category": "Service Alat Berat",
    "tags": [
      "#service-hidrolik",
      "#pompa-hidrolik-excavator",
      "#seal-silinder-bocor",
      "#mekanik-alat-berat",
      "supplier spare part alat berat oem",
      "jual suku cadang excavator komatsu cat",
      "harga spare part alat berat",
      "toko spare part alat berat"
    ],
    "relatedService": {
      "label": "Layanan Service Alat Berat",
      "href": "/service-alat-berat/"
    },
    "datePublished": "2026-10-25",
    "dateModified": "2026-10-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Penyebab Tekanan Hidrolik Drop & Gejala Kerusakan Utama",
        "content": [
          "Tekanan kerja hidrolik excavator 20 ton modern berada di kisaran 34.3 hingga 37.3 MPa (sekitar 350–380 bar). Begitu tekanan ini drop akibat ausnya barel piston atau piringan klep (valve plate), daya gali unit akan merosot drastis.",
          "Penyebab umum meliputi temperatur oli hidrolik yang berlebihan (overheating) akibat pendingin oli tersumbat debu, atau keterlambatan penggantian filter return oli hidrolik sehingga partikel kotoran menggores dinding silinder hidrolik."
        ],
        "highlights": [
          "Penanganan seal kit silinder boom, arm, dan bucket menggunakan bahan polyurethane tahan temperatur tinggi.",
          "Kalibrasi ulang tekanan main relief valve dan pilot pressure menggunakan instrumen pressure gauge digital presisi.",
          "Flushing total tangki dan sirkuit selang hidrolik untuk memastikan bebas gram serpihan logam."
        ]
      },
      {
        "heading": "Keuntungan Layanan Mekanik Panggilan Sentra Alat Berat",
        "content": [
          "Membawa excavator rusak dari lokasi tambang atau proyek perbukitan ke bengkel kota butuh biaya sewa lowbed dan waktu berhari-hari. Tim mekanik Sentra Alat Berat siap datang langsung ke lokasi kerja Anda dengan membawa tooling hidrolik portabel, kit seal pengganti, dan unit tester tekanan untuk penanganan cepat di tempat."
        ]
      },
      {
        "heading": "Supplier Jual Spare Part Alat Berat OEM & Pengiriman Cepat",
        "content": [
          "Membutuhkan supplier jual spare part alat berat OEM maupun genuine untuk Excavator, Bulldozer, Wheel Loader, Dump Truck, dan Crane? Sentra Alat Berat menyediakan stok undercarriage, seal kit hidrolik, filter, pompa hidrolik, hingga komponen engine siap kirim ke seluruh lokasi proyek."
        ],
        "highlights": [
          "Jual Spare Part Alat Berat Komatsu, Caterpillar, Kobelco, Hitachi, SANY & Volvo.",
          "Garansi Kecocokan Part Number untuk meminimalkan downtime unit di lapangan.",
          "Harga Supplier Kompetitif & Pengiriman Ekspres ke Proyek Tambang maupun Konstruksi."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama waktu perbaikan kebocoran seal silinder arm excavator di lokasi?",
        "answer": "Penggantian seal kit silinder arm di lapangan umumnya membutuhkan waktu 4 hingga 8 jam kerja jika batang as piston silinder tidak mengalami luka baret yang parah."
      },
      {
        "question": "Apakah ada garansi setelah service sistem hidrolik?",
        "answer": "Ya, Sentra Alat Berat memberikan garansi service hidrolik hingga 3 bulan atau 500 jam operasi dengan ketentuan penggunaan oli dan filter hidrolik sesuai standar rekomendasi pabrikan."
      },
      {
        "question": "Bagaimana cara cek harga dan ketersediaan spare part alat berat di Sentra Alat Berat?",
        "answer": "Kirimkan part number, merek, dan tipe unit alat berat Anda kepada tim kami untuk pengecekan stok cepat dan penawaran harga resmi."
      },
      {
        "question": "Apakah tersedia pengiriman spare part alat berat ke lokasi tambang di luar Jawa?",
        "answer": "Ya, kami rutin mengirim suku cadang alat berat via kargo udara maupun laut ke Kalimantan, Sumatera, Sulawesi, hingga Papua."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "tips-memilih-filter-solar-oli-alat-berat",
    "title": "Supplier & Jual Filter Solar & Filter Oli Alat Berat Komatsu & Caterpillar",
    "metaDescription": "Panduan memilih filter solar (fuel water separator) dan filter oli mesin alat berat untuk mencegah kerusakan common rail injector akibat solar kotor.",
    "h1": "Supplier & Jual: Memilih Filter Solar & Oli Alat Berat Komatsu & Caterpillar",
    "leadParagraph": "Mesin diesel alat berat generasi terkini menggunakan teknologi Common Rail Direct Injection (CRDi) dengan tekanan semprot bahan bakar mencapai lebih dari 1.800 bar. Lubang nozel injector pada sistem ini berukuran mikroskopis dan sangat rentan tersumbat atau aus akibat partikel kotoran dan endapan air dalam solar B35. Memilih filter solar berkualitas tinggi dengan filtrasi 2–5 mikron adalah asuransi termurah untuk melindungi injector mesin berharga puluhan juta rupiah.",
    "image": "/images/services/spare-part-alat-berat.webp",
    "imageAlt": "Deretan filter oli dan filter bahan bakar diesel untuk alat berat",
    "imageCaption": "Filter solar dengan efisiensi mikron tinggi melindungi injector mesin diesel generasi baru.",
    "category": "Spare Part Alat Berat",
    "tags": [
      "#filter-solar-alat-berat",
      "#filter-oli-mesin",
      "#komatsu-caterpillar",
      "#suku-cadang",
      "supplier spare part alat berat oem",
      "jual suku cadang excavator komatsu cat",
      "harga spare part alat berat",
      "toko spare part alat berat"
    ],
    "relatedService": {
      "label": "Layanan Jual Spare Part",
      "href": "/spare-part-alat-berat/"
    },
    "datePublished": "2026-10-25",
    "dateModified": "2026-10-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Sistem Filtrasi Bertingkat: Pre-Filter Water Separator & Main Fuel Filter",
        "content": [
          "Pada alat berat Komatsu, Cat, Kobelco, maupun Hitachi, sistem bahan bakar diesel dibagi menjadi dua lapis proteksi:",
          "1. Pre-Filter / Fuel Water Separator: Menyaring kotoran kasar berukuran 10–30 mikron dan memisahkan butiran air yang terperangkap dalam solar. Air yang mengendap di dasar mangkuk kaca separator wajib dibuang (drain) setiap pagi sebelum memutar kunci kontak.",
          "2. Main Fuel Filter: Terletak setelah supply pump, memiliki pori kertas filter ultra-padat 2–5 mikron untuk menangkap partikel mikroskopis sebelum masuk ke pipa common rail bertekanan tinggi."
        ],
        "highlights": [
          "Jangan pernah menggunakan filter imitasi tanpa sertifikasi efisiensi mikron.",
          "Ganti filter solar setiap 250 hingga 500 jam operasi, atau lebih cepat bila indikator perbedaan tekanan di kabin menyala.",
          "Olesi karet seal filter dengan oli bersih sebelum dipasang, dan kencangkan dengan tangan tanpa menggunakan kunci rantai agar kaleng filter tidak penyok."
        ]
      },
      {
        "heading": "Supplier Jual Spare Part Alat Berat OEM & Pengiriman Cepat",
        "content": [
          "Membutuhkan supplier jual spare part alat berat OEM maupun genuine untuk Excavator, Bulldozer, Wheel Loader, Dump Truck, dan Crane? Sentra Alat Berat menyediakan stok undercarriage, seal kit hidrolik, filter, pompa hidrolik, hingga komponen engine siap kirim ke seluruh lokasi proyek."
        ],
        "highlights": [
          "Jual Spare Part Alat Berat Komatsu, Caterpillar, Kobelco, Hitachi, SANY & Volvo.",
          "Garansi Kecocokan Part Number untuk meminimalkan downtime unit di lapangan.",
          "Harga Supplier Kompetitif & Pengiriman Ekspres ke Proyek Tambang maupun Konstruksi."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Bagaimana cara memastikan nomor part filter cocok dengan unit alat berat saya?",
        "answer": "Cukup kirimkan foto pelat nama (nameplate) unit mesin atau nomor part lamanya via WhatsApp ke 0851 8300 3060. Tim suku cadang kami akan mencocokkan nomor part secara presisi di katalog suku cadang resmi pabrikan."
      },
      {
        "question": "Bagaimana cara cek harga dan ketersediaan spare part alat berat di Sentra Alat Berat?",
        "answer": "Kirimkan part number, merek, dan tipe unit alat berat Anda kepada tim kami untuk pengecekan stok cepat dan penawaran harga resmi."
      },
      {
        "question": "Apakah tersedia pengiriman spare part alat berat ke lokasi tambang di luar Jawa?",
        "answer": "Ya, kami rutin mengirim suku cadang alat berat via kargo udara maupun laut ke Kalimantan, Sumatera, Sulawesi, hingga Papua."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-excavator-breaker-pemecah-batu",
    "title": "Sewa Excavator Breaker untuk Pemecahan Batu Cadas & Bongkar Beton",
    "metaDescription": "Layanan sewa excavator breaker hidrolik (hydraulic rock breaker) untuk quarry batu kali, galian cadas perbukitan, dan pembongkaran struktur beton se-Indonesia.",
    "h1": "Sewa Excavator Breaker Hidrolik untuk Pemecah Batu & Pembongkaran Se-Indonesia",
    "leadParagraph": "Saat pekerjaan galian tanah terbentur formasi batuan cadas padat atau fondasi beton bertulang lama yang tidak mempan dikeruk bucket gigi excavator biasa, menggunakan hydraulic breaker adalah satu-satunya jalan keluar. Getaran pukulan pahat baja (chisel) berenergi impak ribuan joule sanggup meretakkan batu gunung dan membongkar struktur jembatan lama dalam tempo hitungan menit.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Excavator dengan attachment hydraulic breaker memecah bongkahan batu cadas keras",
    "imageCaption": "Excavator breaker hidrolik siap menuntaskan pekerjaan pembongkaran cadas dan beton bertulang.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#excavator-breaker",
      "#rock-breaker",
      "#pemecah-batu",
      "#sewa-alat-berat",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-25",
    "dateModified": "2026-10-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Kapasitas Pukulan Hydraulic Breaker & Pemilihan Chisel Pahat",
        "content": [
          "Memilih excavator breaker yang tepat harus menyesuaikan kelas tonase unit dengan ukuran chisel pahatnya. Untuk excavator kelas 20 ton, breaker yang digunakan biasanya memiliki bobot 1.6 hingga 1.8 ton dengan diameter pahat batang 135–140 mm.",
          "Bentuk mata pahat juga menentukan kecepatan kerja: tipe Moil Point (kerucut runcing) untuk batuan keras tak beraturan, tipe Chisel (pipih seperti obeng min) untuk memotong lapisan batu berlapis, dan tipe Blunt (tumpul rata) untuk meremukkan bongkahan batu besar di area stockpile crusher."
        ],
        "highlights": [
          "Energi pukulan impak mencapai 4.500 hingga 5.500 Joule per hantaman.",
          "Frekuensi pukulan berkisar 350 hingga 600 pukulan per menit (blows per minute).",
          "Sistem peredam getaran internal dan accumulator gas nitrogen untuk meredam hentakan balik ke boom excavator."
        ]
      },
      {
        "heading": "Tips Operasional: Jangan Memukul Batu Lebih dari 15 Detik di Titik yang Sama",
        "content": [
          "Operator breaker wajib menerapkan teknik kerja yang benar untuk mencegah kerusakan pahat dan silinder arm:",
          "1. Jangan pernah memukul pada satu titik batuan melebihi 15 detik berturut-turut. Bila batu belum retak, segera pindahkan posisi chisel beberapa inci ke sisi tepi batuan agar tercipta bidang patah bebas (free face).",
          "2. Jangan menggerakkan arm untuk mengungkit batu saat posisi pahat masih tertancap dalam rongga rekahan karena as pahat chisel bisa patah seketika.",
          "3. Lumasi pelat bush pahat menggunakan pasta gemuk khusus tahan panas (chisel paste molybdenum) setiap 2 jam pemakaian terus menerus."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa tarif sewa excavator breaker per jam?",
        "answer": "Tarif sewa excavator breaker kelas 20 ton berkisar antara Rp 300.000 hingga Rp 420.000 per jam kerja aktif, sebanding dengan beban kerja ekstrem pada sistem hidrolik dan konsumsi solar yang lebih tinggi."
      },
      {
        "question": "Apakah pahat chisel yang patah saat kerja ditanggung penyewa?",
        "answer": "Keausan wajar pada pahat chisel sudah termasuk dalam paket sewa kami. Namun patah akibat kelalaian operasional (seperti mengungkit batu secara paksa) diatur sesuai klausul perjanjian kerja sama sewa."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-bulldozer-rawa-lgp-lahan-gambut",
    "title": "Sewa Bulldozer Rawa LGP untuk Pembersihan Lahan Gambut & Kanal Sawit",
    "metaDescription": "Rental bulldozer rawa tipe LGP (Low Ground Pressure) bertapak sepatu lebar untuk pembukaan perkebunan kelapa sawit di tanah gambut lunak se-Indonesia.",
    "h1": "Sewa Bulldozer Rawa LGP untuk Pembukaan Lahan Gambut & Perkebunan Se-Indonesia",
    "leadParagraph": "Membuka lahan gambut untuk perkebunan kelapa sawit atau penataan kanal drainase di wilayah Riau, Jambi, maupun Kalimantan Barat memiliki tantangan yang sangat khas: daya dukung tanahnya sangat rendah. Bulldozer standar berbobot 20 ton bertapak sepatu sempit dijamin langsung amblas ke dalam kubangan gambut. Solusi satu-satunya adalah mengerahkan Bulldozer Rawa bertipe LGP (Low Ground Pressure) seperti Komatsu D85P atau D65P.",
    "image": "/images/units/bulldozer.webp",
    "imageAlt": "Bulldozer rawa tipe LGP melintasi lahan gambut lunak tanpa amblas",
    "imageCaption": "Bulldozer rawa LGP dengan tapak segitiga ekstra lebar siap bekerja di lahan basah gambut.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#bulldozer-rawa",
      "#bulldozer-lgp",
      "#lahan-gambut",
      "#kebun-sawit",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-26",
    "dateModified": "2026-10-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Teknologi Low Ground Pressure: Mencegah Alat Amblas di Atas Rawa",
        "content": [
          "Kunci keunggulan bulldozer rawa terletak pada distribusi tekanan tapak tanah (ground pressure). Dengan menggunakan sepatu track berbentuk segitiga bertapak lebar (swamp shoe) selebar 910 mm hingga 1.100 mm, tekanan alat berat ke atas tanah dipangkas hingga hanya sekitar 0.28–0.34 kg/cm²—bahkan lebih ringan dibanding injakan telapak kaki manusia.",
          "Track frame yang diperpanjang juga memberikan daya apung (flotation) yang stabil saat mendorong tumpukan gambut basah dan meratakan jalur rintisan tanggul kanal perkebunan."
        ],
        "highlights": [
          "Lebar tapak sepatu track segitiga 910–1.100 mm untuk daya apung optimal di lahan lunak.",
          "Pisau Straight Tilt Blade berpola lebar untuk mendorong vegetasi pakis dan gambut basah dalam volume besar.",
          "Sistem seal undercarriage kedap air untuk mencegah lumpur gambut masuk ke bearing roller."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah bulldozer rawa aman melintasi tunggul kayu tajam di lahan gambut?",
        "answer": "Aman, asalkan operator dibekali pengalaman merobohkan dan memotong tunggul secara bertahap agar tapak track shoe tidak tersangkut pada akar kayu keras."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5562",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-26",
    "dateModified": "2026-10-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5562",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-26",
    "dateModified": "2026-10-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-9008",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-27",
    "dateModified": "2026-10-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-9008",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-27",
    "dateModified": "2026-10-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-9008",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-27",
    "dateModified": "2026-10-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-1396",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-28",
    "dateModified": "2026-10-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-1397",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-28",
    "dateModified": "2026-10-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-1397",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-28",
    "dateModified": "2026-10-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0033",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-29",
    "dateModified": "2026-10-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0033",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-29",
    "dateModified": "2026-10-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0033",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-29",
    "dateModified": "2026-10-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8279",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-30",
    "dateModified": "2026-10-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8279",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-30",
    "dateModified": "2026-10-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8279",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-30",
    "dateModified": "2026-10-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-6724",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-6724",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-6724",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mobile-crane-50-ton-erection-konstruksi",
    "title": "Sewa Mobile Crane 50 Ton untuk Erection Baja & Girder Jembatan Se-Indonesia",
    "metaDescription": "Rental mobile crane 50 ton telescopic boom untuk lifting erection rangka baja bentang lebar, penempatan girder beton pracetak, dan relokasi mesin pabrik berat.",
    "h1": "Sewa Mobile Crane 50 Ton Telescopic Boom Proyek Erection & Infrastruktur Se-Indonesia",
    "leadParagraph": "Pekerjaan pengangkatan (lifting) struktur baja bentang lebar, penempatan girder jembatan beton pracetak, hingga relokasi tangki silo reaktor pabrik menuntut akurasi daya angkat dan radius kerja yang presisi tanpa toleransi kesalahan. Sentra Alat Berat menyediakan rental Mobile Crane 50 Ton dengan boom teleskopik hidrolik bersertifikasi Kemenaker dan rigger berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit mobile crane 50 ton mengangkat balok girder jembatan beton dengan outrigger terpasang kokoh",
    "imageCaption": "Mobile crane 50 ton telescopic boom siap melayani pengangkatan presisi erection baja se-Indonesia.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mobile-crane",
      "#crane-50-ton",
      "#erection-baja",
      "#lifting-plan",
      "#rental-crane",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Karakteristik & Kapasitas Load Chart Mobile Crane 50 Ton",
        "content": [
          "Angka 50 ton pada mobile crane merujuk pada kapasitas angkat maksimum pada radius kerja terpendek (biasanya 3 meter dari sumbu putar swing). Begitu boom teleskopik dipanjangkan hingga 38–40 meter dan radius kerja menjauh hingga 15–20 meter, kapasitas angkat aman (Safe Working Load / SWL) akan menurun mengikuti kurva load chart pabrikan.",
          "Unit mobile crane 50 ton kami dilengkapi sistem komputer Load Moment Indicator (LMI) digital otomatis yang menghentikan manuver hidrolik seketika bila beban melewati 90% dari batas aman, mencegah risiko crane terjungkit atau boom patah di lapangan."
        ],
        "highlights": [
          "Panjang jangkauan main boom hidrolik 10,6 meter hingga 40,5 meter plus extension jib 8,5 meter.",
          "Sistem kendali outrigger H-type hidrolik 4 titik dengan sensor leveling kemiringan tanah digital.",
          "Dilengkapi sertifikat riksa uji SILO aktif dari Disnaker dan operator mengantongi SIO Kelas I Migas/Kemenaker."
        ]
      },
      {
        "heading": "SOP Lifting Plan: Matras Baja Penahan Amblas Outrigger",
        "content": [
          "Kegagalan fatal pengoperasian mobile crane 90% disebabkan oleh amblesnya tanah di bawah sepatu outrigger saat boom memutar membawa beban. Sentra Alat Berat mewajibkan pemasangan plat baja tebal (steel plate mats) minimal 20 mm berukuran 1,5 x 1,5 meter di atas bantalan kayu balok keras di setiap titik outrigger guna meratakan tekanan beban ke tanah."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah sewa mobile crane 50 ton sudah termasuk rigger dan surat izin kerja?",
        "answer": "Ya, paket rental kami mencakup operator ber-SIO aktif, rigger/juru ikat bersertifikat, dan dokumen uji kelayakan SILO Disnaker untuk keperluan induksi safety HSE proyek Anda."
      },
      {
        "question": "Bagaimana cara menentukan apakah proyek membutuhkan crane 25 ton atau 50 ton?",
        "answer": "Kirimkan data berat beban terberat (ton) dan jarak terjauh (radius meter) dari posisi parkir crane ke titik pemasangan. Tim engineer kami akan membuatkan simulasi Lifting Plan dan Load Chart gratis untuk Anda."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-genset-silent-diesel-500-kva-proyek",
    "title": "Sewa Genset Silent Diesel 500 kVA Daya Proyek & Pengelasan Pipa Migas",
    "metaDescription": "Rental genset silent diesel 500 kVA (400 kW) 3-phase untuk suplai daya tower crane, batching plant beton, pengelasan pipa migas, dan backup daya darurat pabrik.",
    "h1": "Sewa Genset Silent Diesel 500 kVA untuk Proyek Konstruksi & Industri Se-Indonesia",
    "leadParagraph": "Ketiadaan jaringan listrik PLN di lokasi proyek rintisan, atau ketatnya jadwal pengecoran beton malam hari menuntut pasokan daya listrik yang stabil tanpa fluktuasi voltase. Genset Silent Diesel 500 kVA bertenaga mesin Cummins / Perkins adalah sumber tenaga andalan kontraktor untuk menggerakkan batching plant, pompa dewatering, dan mesin las pipa secara non-stop.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Genset silent diesel 500 kVA bersuara senyap siap menyuplai listrik proyek konstruksi",
    "imageCaption": "Genset silent 500 kVA dengan peredam suara soundproof canopy tebal siap kerja 24 jam.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-genset",
      "#genset-500-kva",
      "#genset-silent",
      "#listrik-proyek",
      "#genset-tambang",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Mesin Heavy-Duty & Efisiensi Konsumsi Solar",
        "content": [
          "Genset silent 500 kVA (output daya prima 400 kW pada faktor daya 0,8) didukung mesin diesel turbo intercooler 6-silinder yang menghasilkan tegangan 380/220 Volt 3-phase 50 Hz dengan toleransi regulasi voltase Automatic Voltage Regulator (AVR) di bawah +- 1%.",
          "Tingkat kebisingan diredam oleh kanopi berinsulasi rockwool padat hingga di bawah 70 dB(A) pada jarak 7 meter, sangat aman digunakan di area perumahan padat atau proyek rumah sakit tanpa mengganggu ketenangan sekitar."
        ],
        "highlights": [
          "Konsumsi bahan bakar solar efisien: berkisar 75–85 liter/jam pada beban kerja 75% prime rating.",
          "Dilengkapi tangki solar harian terintegrasi di dasar sasis kapasitas 800 liter untuk 10 jam operasi.",
          "Panel sinkron otomatis (Automatic Transfer Switch / ATS) opsional untuk peralihan instan saat PLN padam."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah sewa genset 500 kVA sudah termasuk kabel power dan teknisi operator?",
        "answer": "Ya, kami menyediakan paket sewa lengkap dengan kabel power tembaga NYY 4x1x185mm sepanjang 20–50 meter, panel distribusi, serta mekanik operator standby di lokasi."
      },
      {
        "question": "Berapa minimal durasi sewa genset diesel di Sentra Alat Berat?",
        "answer": "Kami melayani sewa harian untuk event/standby darurat, sewa bulanan untuk proyek konstruksi, hingga kontrak tahunan pabrik industri."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-tandem-roller-aspal-hotmix-jalan",
    "title": "Sewa Tandem Roller 8–10 Ton untuk Pemadatan Aspal Hotmix Jalan Raya Se-Indonesia",
    "metaDescription": "Rental tandem roller double drum 8 hingga 10 ton untuk pemadatan aspal hotmix jalan tol, sirkuit, dan landas pacu bandara. Dilengkapi sistem semprotan air otomatis.",
    "h1": "Sewa Tandem Roller Double Drum 8–10 Ton Pemadatan Aspal Hotmix Se-Indonesia",
    "leadParagraph": "Kualitas permukaan jalan aspal hotmix yang rata bebas gelombang dan kedap air sangat ditentukan oleh proses penggilasan pada rentang temperatur aspal yang tepat (110°C–140°C). Tandem Roller double drum dengan sistem vibrasi ganda adalah alat pemadat utama yang menjamin tercapainya kepadatan laboratorium standar Bina Marga.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Tandem roller double drum menggilas lapisan aspal hotmix jalan raya",
    "imageCaption": "Tandem roller 8 ton dengan sistem semprot air bertekanan anti-lengket aspal.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-tandem-roller",
      "#compactor-aspal",
      "#tandem-roller-8-ton",
      "#aspal-hotmix",
      "#jalan-tol",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Teknik Penggilasan Break-Down & Finishing Aspal Hotmix",
        "content": [
          "Tandem roller bekerja pada dua fase kritis pengaspalan: pemadatan awal (breakdown rolling) untuk mengunci agregat batu dan pemadatan akhir (finish rolling) untuk menghilangkan bekas jejak roda ban pneumatik.",
          "Kedua drum baja depan dan belakang dilengkapi bilah pembersih (scraper) dan nozel semprotan air bertekanan tinggi guna membasahi drum agar aspal panas tidak menempel pada drum baja dan mencuil permukaan jalan yang baru digelar asphalt finisher."
        ],
        "highlights": [
          "Pilihan frekuensi getar ganda (High & Low Amplitude) untuk menyesuaikan ketebalan lapisan aspal AC-WC atau AC-BC.",
          "Kemudi artikulasi hidrolik sudut belok tajam untuk manuver presisi di tikungan jalan.",
          "Kondisi unit terawat, bebas oli bocor yang dapat melarutkan aspal baru."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah tandem roller bisa digunakan untuk pemadatan tanah sirtu?",
        "answer": "Untuk lapisan pondasi tanah sirtu atau base course, disarankan menggunakan Vibro Roller Single Drum 10-12 ton dengan drum baja beralur padfoot atau drum polos berbobot lebih berat."
      },
      {
        "question": "Bagaimana sistem mobilisasi tandem roller ke lokasi proyek?",
        "answer": "Unit dimobilisasi menggunakan truk tronton towing derek khusus atau trailer lowbed sesuai regulasi beban sumbu jalan kelas III/II."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "panduan-uji-kelayakan-silo-alat-berat-disnaker",
    "title": "Jasa Sewa & Jual: Syarat Uji Riksa SILO & SIO Kemenaker Alat Berat Proyek",
    "metaDescription": "Syarat kepatuhan K3 sertifikasi Surat Izin Layak Operasi (SILO) dan Surat Izin Operator (SIO) alat berat excavator, crane, loader, dan genset dari Kemenaker/Disnaker.",
    "h1": "Jasa Sewa & Jual: Syarat Sertifikasi Uji Kelayakan SILO & SIO Alat Berat Proyek",
    "leadParagraph": "Memasuki kawasan proyek strategis nasional, kilang migas, maupun fasilitas tambang menuntut kepatuhan Keselamatan dan Kesehatan Kerja (K3) yang ketat. Alat berat tanpa dokumen Surat Izin Layak Operasi (SILO) aktif atau dikemudikan oleh operator tanpa lisensi Surat Izin Operator (SIO) resmi dari Kementerian Ketenagakerjaan akan langsung ditolak masuk gerbang proyek (*red-tag*).",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Pemeriksaan riksa uji berkala K3 alat berat proyek untuk sertifikasi SILO Kemenaker",
    "imageCaption": "Pemeriksaan riksa uji berkala memastikan unit alat berat memenuhi syarat SILO Kemenaker.",
    "category": "Panduan Teknis",
    "tags": [
      "#silo-alat-berat",
      "#sio-kemenaker",
      "#k3-proyek",
      "#inspeksi-alat-berat",
      "#disnaker",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Perbedaan Mendasar Dokumen SILO dan Lisensi SIO",
        "content": [
          "SILO (Surat Izin Layak Operasi) adalah sertifikat kelaikan teknis yang melekat pada UNIT ALAT BERAT itu sendiri. Diterbitkan setelah unit diperiksa secara fisik oleh Pengawas Ketenagakerjaan atau Perusahaan Jasa K3 (PJK3) terakreditasi, meliputi uji visual, uji fungsi sistem rem, kemudi, hidrolik, dan uji beban (*load test*). Masa berlaku SILO umumnya 1 tahun dan wajib diperpanjang.",
          "SIO (Surat Izin Operator) adalah lisensi kompetensi yang melekat pada DIRI OPERATOR yang mengemudikan alat. Diterbitkan setelah operator mengikuti pelatihan resmi K3 Pesawat Angkat dan Angkut (PAA) dan lulus ujian teori serta praktek kerja."
        ],
        "highlights": [
          "Dasar Hukum Wajib: Permenaker No. 8 Tahun 2020 tentang Keselamatan dan Kesehatan Kerja Pesawat Angkat dan Pesawat Angkut.",
          "Pemeriksaan NDT pada titik pin boom dan struktur rangka penahan beban.",
          "Semua unit rental di Sentra Alat Berat selalu dibekali dokumen SILO dan SIO aktif siap inspeksi HSE."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah unit sewa di Sentra Alat Berat bisa langsung dipakai di proyek BUMN yang mensyaratkan SILO?",
        "answer": "Bisa langsung operasional. Seluruh armada excavator, crane, dozer, dan dump truck kami memiliki riwayat inspeksi SILO berkala dan dokumen asli dapat diverifikasi langsung oleh tim HSE proyek Anda."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "overhaul-mesin-diesel-alat-berat-komatsu-caterpillar",
    "title": "Jasa Service & Overhaul Mesin Diesel Excavator Komatsu & CAT: Kalibrasi Bospom & Injector",
    "metaDescription": "Panduan teknis turun mesin (overhaul) diesel engine alat berat Komatsu SAA6D107E dan Caterpillar C7. Kalibrasi injector common rail, boring liner silinder, dan dyno test.",
    "h1": "Jasa Service & Overhaul Standar Overhaul Mesin Diesel Alat Berat Komatsu & Caterpillar Se-Indonesia",
    "leadParagraph": "Penurunan performa mesin diesel alat berat—seperti knalpot mengepulkan asap hitam pekat, tenaga hidrolik loyo saat menggali tanah keras, oli mesin berkurang drastis, hingga suara knocking ketukan di ruang bakar—merupakan indikasi jelas bahwa mesin diesel telah mencapai batas jam operasi kritis (8.000–12.000 jam) dan membutuhkan perbaikan turun mesin menyeluruh (General Overhaul).",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Pemeriksaan riksa uji berkala K3 alat berat proyek untuk sertifikasi SILO Kemenaker",
    "imageCaption": "Pemeriksaan riksa uji berkala memastikan unit alat berat memenuhi syarat SILO Kemenaker.",
    "category": "Service Alat Berat",
    "tags": [
      "#overhaul-alat-berat",
      "#mesin-diesel-komatsu",
      "#caterpillar-c7",
      "#kalibrasi-injektor",
      "#service-alat-berat",
      "jasa service alat berat panggilan",
      "jasa overhaul mesin & hidrolik alat berat",
      "bengkel alat berat berpengalaman",
      "biaya service alat berat"
    ],
    "relatedService": {
      "label": "Layanan Service Alat Berat",
      "href": "/service-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Langkah Kritis Rekondisi Ruang Bakar & Sistem Bahan Bakar Common Rail",
        "content": [
          "Pada mesin diesel generasi modern berteknologi Common Rail Direct Injection (seperti Komatsu SAA6D107E pada PC200-8), tekanan solar di dalam pipa rail mencapai 1.600 hingga 2.000 bar. Solar kotor berkadar air tinggi dari tangki lapangan cepat mengikis jarum nozzle injektor.",
          "Dalam proses overhaul, injector wajib dikalibrasi di bangku tes digital khusus untuk memastikan debit pengabutan solar seragam di semua silinder, mencegah panas pembakaran berlebih yang dapat melelehkan mahkota piston (*piston crown melting*)."
        ],
        "highlights": [
          "Penggantian liner silinder basah (wet sleeve liner) dan perakitan ring piston sesuai clearance buku pedoman shop manual.",
          "Pemeriksaan kerataan bidang blok silinder dan cylinder head menggunakan straight edge presisi toleransi 0,05 mm.",
          "Penggantian metal duduk (main bearing) dan metal jalan (con-rod bearing) standar genuine part."
        ]
      },
      {
        "heading": "Jasa Service Alat Berat Panggilan, Overhaul & Kontrak Maintenance",
        "content": [
          "Sedang mencari jasa service alat berat panggilan ke lokasi proyek, jasa overhaul engine & sistem hidrolik, atau kontrak maintenance armada? Tim mekanik berpengalaman Sentra Alat Berat siap menangani troubleshooting cepat agar produktivitas proyek tetap terjaga."
        ],
        "highlights": [
          "Jasa Service & Overhaul Excavator, Bulldozer, Crane, Loader, Vibro & Forklift.",
          "Layanan Mekanik On-Site ke Lokasi Proyek Konstruksi, Perkebunan & Tambang.",
          "Estimasi Biaya Perbaikan Transparan lengkap dengan dukungan pengadaan spare part."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi waktu pengerjaan overhaul mesin diesel excavator PC200?",
        "answer": "Proses overhaul dari pembongkaran, pembersihan komponen, rekondisi kruk as & silinder head, hingga perakitan dan uji running memakan waktu sekitar 7 hingga 12 hari kerja."
      },
      {
        "question": "Apakah pekerjaan overhaul mesin di Sentra Alat Berat disertai garansi?",
        "answer": "Ya, kami memberikan garansi servis dan suku cadang selama 1.000 jam kerja atau 6 bulan operasional."
      },
      {
        "question": "Berapa biaya jasa service alat berat panggilan ke lokasi proyek?",
        "answer": "Biaya service bergantung pada jenis kerusakan, kebutuhan penggantian suku cadang, serta jarak mobilisasi mekanik. Hubungi Sentra Alat Berat untuk konsultasi gejala kerusakan dan estimasi biaya."
      },
      {
        "question": "Apakah jasa service alat berat mencakup perbaikan pompa hidrolik dan sistem elektrikal?",
        "answer": "Ya, mekanik kami menangani perbaikan engine diesel, pompa dan silinder hidrolik, transmisi, undercarriage, hingga kelistrikan ECU alat berat."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-crawler-crane-80-ton-tiang-pancang",
    "title": "Sewa Crawler Crane 80 Ton untuk Pemancangan Spun Pile & Pengerjaan Pelabuhan",
    "metaDescription": "Rental crawler crane lattice boom 80 ton kapasitas berat untuk pekerjaan tiang pancang spun pile dermaga pelabuhan, jembatan bentang panjang, dan pondasi paku bumi.",
    "h1": "Sewa Crawler Crane 80 Ton Lattice Boom Pekerjaan Pondasi Pancang Se-Indonesia",
    "leadParagraph": "Pekerjaan pondasi tiang pancang spun pile di area perairan pesisir, dermaga pelabuhan, maupun rawa-rawa tidak dapat dijangkau oleh crane roda ban biasa. Crawler crane dengan roda rantai tapak lebar (crawler track) memiliki tekanan jejak tanah (ground bearing pressure) yang rendah dan sanggup bermanuver membawa beban gantungan (pick and carry) secara stabil di medan tanah lunak.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Sewa Crawler Crane 80 Ton untuk Pemancangan Spun Pile & Pengerjaan Pelabuhan",
    "imageCaption": "Sewa Crawler Crane 80 Ton Lattice Boom Pekerjaan Pondasi Pancang Se-Indonesia",
    "category": "Sewa Alat Berat",
    "tags": [
      "#crawler-crane",
      "#crane-80-ton",
      "#tiang-pancang",
      "#spun-pile",
      "#dermaga-pelabuhan",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-10-31",
    "dateModified": "2026-10-31",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Karakteristik Lattice Boom Baja Tarik Tinggi",
        "content": [
          "Struktur boom kisi baja (lattice boom) memberikan rasio bobot-terhadap-kekuatan yang superior dibandingkan boom teleskopik hidrolik, memungkinkan crane 80 ton mengangkat tiang spun pile berdiameter 600 mm lengkap dengan diesel hammer seberat belasan ton tanpa risiko lentur berlebih."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Bagaimana proses mobilisasi crawler crane ke lokasi proyek?",
        "answer": "Unit crawler crane dimobilisasi dalam bentuk modul terpisah (carbody, track shoe, counterweight, dan seksi lattice boom) menggunakan 4–6 unit trailer lowbed dan dirakit di lokasi kerja menggunakan mobile crane pembantu."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-pneumatic-tire-roller-ptr-jalan-tol",
    "title": "Sewa Pneumatic Tire Roller (PTR) 15–20 Ton untuk Kneading Seal Aspal Jalan Tol",
    "metaDescription": "Rental compactor ban karet Pneumatic Tire Roller (PTR) 15-20 ton untuk efek meremas (kneading effect) menutup pori permukaan aspal hotmix jalan tol dan bandara.",
    "h1": "Sewa Pneumatic Tire Roller (PTR) 15–20 Ton Pemadatan Aspal Hotmix Se-Indonesia",
    "leadParagraph": "Mencapai kepadatan aspal tanpa retak rambut (micro-fissures) membutuhkan aksi meremas fleksibel yang hanya bisa dihasilkan oleh roda ban pneumatik karet bertekanan tinggi. Pneumatic Tire Roller (PTR) 15–20 ton meratakan distribusi agregat halus ke sela-sela batu split dan menyegel permukaan jalan aspal agar benar-benar kedap dari rembesan air hujan.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Sewa Pneumatic Tire Roller (PTR) 15–20 Ton untuk Kneading Seal Aspal Jalan Tol",
    "imageCaption": "Sewa Pneumatic Tire Roller (PTR) 15–20 Ton Pemadatan Aspal Hotmix Se-Indonesia",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-ptr",
      "#pneumatic-tire-roller",
      "#pemadat-ban-karet",
      "#aspal-jalan-tol",
      "#kneading-effect",
      "supplier spare part alat berat oem",
      "jual suku cadang excavator komatsu cat",
      "harga spare part alat berat",
      "toko spare part alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-01",
    "dateModified": "2026-11-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Mekanisme Kneading Action Ban Pneumatik",
        "content": [
          "Susunan ban depan (4 roda) dan belakang (5 roda) yang saling bertumpang-tindih (overlapping) memastikan tidak ada jalur aspal yang terlewatkan saat roda melintas bolak-balik."
        ]
      },
      {
        "heading": "Supplier Jual Spare Part Alat Berat OEM & Pengiriman Cepat",
        "content": [
          "Membutuhkan supplier jual spare part alat berat OEM maupun genuine untuk Excavator, Bulldozer, Wheel Loader, Dump Truck, dan Crane? Sentra Alat Berat menyediakan stok undercarriage, seal kit hidrolik, filter, pompa hidrolik, hingga komponen engine siap kirim ke seluruh lokasi proyek."
        ],
        "highlights": [
          "Jual Spare Part Alat Berat Komatsu, Caterpillar, Kobelco, Hitachi, SANY & Volvo.",
          "Garansi Kecocokan Part Number untuk meminimalkan downtime unit di lapangan.",
          "Harga Supplier Kompetitif & Pengiriman Ekspres ke Proyek Tambang maupun Konstruksi."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Apakah ban PTR bisa diatur tekanan anginnya saat operasional?",
        "answer": "Ya, unit PTR modern dilengkapi sistem Central Tire Inflation System (CTIS) yang memungkinkan operator mengatur tekanan angin ban secara otomatis dari kabin sesuai temperatur aspal."
      },
      {
        "question": "Bagaimana cara cek harga dan ketersediaan spare part alat berat di Sentra Alat Berat?",
        "answer": "Kirimkan part number, merek, dan tipe unit alat berat Anda kepada tim kami untuk pengecekan stok cepat dan penawaran harga resmi."
      },
      {
        "question": "Apakah tersedia pengiriman spare part alat berat ke lokasi tambang di luar Jawa?",
        "answer": "Ya, kami rutin mengirim suku cadang alat berat via kargo udara maupun laut ke Kalimantan, Sumatera, Sulawesi, hingga Papua."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5876",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-01",
    "dateModified": "2026-11-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5876",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-01",
    "dateModified": "2026-11-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-1741",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-02",
    "dateModified": "2026-11-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-1741",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-02",
    "dateModified": "2026-11-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-1741",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-02",
    "dateModified": "2026-11-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8744",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-03",
    "dateModified": "2026-11-03",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8744",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-03",
    "dateModified": "2026-11-03",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8744",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-03",
    "dateModified": "2026-11-03",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-9121",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-04",
    "dateModified": "2026-11-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-9121",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-04",
    "dateModified": "2026-11-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-9121",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-04",
    "dateModified": "2026-11-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2774",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2774",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2775",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2034",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-06",
    "dateModified": "2026-11-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2034",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-06",
    "dateModified": "2026-11-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2034",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-06",
    "dateModified": "2026-11-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-3108",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-07",
    "dateModified": "2026-11-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-3108",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-07",
    "dateModified": "2026-11-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-3108",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-07",
    "dateModified": "2026-11-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-9606",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-9606",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-9606",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-4971",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-10",
    "dateModified": "2026-11-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-4971",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-10",
    "dateModified": "2026-11-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-4971",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-10",
    "dateModified": "2026-11-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-9036",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-11",
    "dateModified": "2026-11-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-9036",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-11",
    "dateModified": "2026-11-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-9036",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-11",
    "dateModified": "2026-11-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2660",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-12",
    "dateModified": "2026-11-12",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2660",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-12",
    "dateModified": "2026-11-12",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2660",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-12",
    "dateModified": "2026-11-12",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8382",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-13",
    "dateModified": "2026-11-13",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8382",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-13",
    "dateModified": "2026-11-13",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8382",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-13",
    "dateModified": "2026-11-13",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-5901",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-14",
    "dateModified": "2026-11-14",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5901",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-14",
    "dateModified": "2026-11-14",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5901",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-14",
    "dateModified": "2026-11-14",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-7075",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-15",
    "dateModified": "2026-11-15",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-7075",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-15",
    "dateModified": "2026-11-15",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-7075",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-15",
    "dateModified": "2026-11-15",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-6167",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-16",
    "dateModified": "2026-11-16",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-6167",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-16",
    "dateModified": "2026-11-16",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-6167",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-16",
    "dateModified": "2026-11-16",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0382",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-17",
    "dateModified": "2026-11-17",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0383",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-17",
    "dateModified": "2026-11-17",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0383",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-17",
    "dateModified": "2026-11-17",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0202",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-18",
    "dateModified": "2026-11-18",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0202",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-18",
    "dateModified": "2026-11-18",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0202",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-18",
    "dateModified": "2026-11-18",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-7709",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-19",
    "dateModified": "2026-11-19",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-7710",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-19",
    "dateModified": "2026-11-19",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-7710",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-19",
    "dateModified": "2026-11-19",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-4602",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-20",
    "dateModified": "2026-11-20",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-4602",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-20",
    "dateModified": "2026-11-20",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-4602",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-20",
    "dateModified": "2026-11-20",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-5189",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-21",
    "dateModified": "2026-11-21",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5189",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-21",
    "dateModified": "2026-11-21",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5189",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-21",
    "dateModified": "2026-11-21",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0837",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-22",
    "dateModified": "2026-11-22",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0837",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-22",
    "dateModified": "2026-11-22",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0837",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-22",
    "dateModified": "2026-11-22",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-4892",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-23",
    "dateModified": "2026-11-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-4892",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-23",
    "dateModified": "2026-11-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-4892",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-23",
    "dateModified": "2026-11-23",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-6941",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-24",
    "dateModified": "2026-11-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-6941",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-24",
    "dateModified": "2026-11-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-6941",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-24",
    "dateModified": "2026-11-24",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-9299",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-25",
    "dateModified": "2026-11-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-9299",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-25",
    "dateModified": "2026-11-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-9299",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-25",
    "dateModified": "2026-11-25",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8846",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-26",
    "dateModified": "2026-11-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8846",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-26",
    "dateModified": "2026-11-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8846",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-26",
    "dateModified": "2026-11-26",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0565",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-27",
    "dateModified": "2026-11-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0565",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-27",
    "dateModified": "2026-11-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0565",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-27",
    "dateModified": "2026-11-27",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-4635",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-28",
    "dateModified": "2026-11-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-4635",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-28",
    "dateModified": "2026-11-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-4635",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-28",
    "dateModified": "2026-11-28",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0280",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0280",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0280",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-7200",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-7200",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-7200",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-5772",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-01",
    "dateModified": "2026-12-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5772",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-01",
    "dateModified": "2026-12-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5772",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-01",
    "dateModified": "2026-12-01",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-1388",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-1388",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-1388",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-5472",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-04",
    "dateModified": "2026-12-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-5472",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-04",
    "dateModified": "2026-12-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-5472",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-04",
    "dateModified": "2026-12-04",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-0807",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-0807",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-0808",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-6017",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-6017",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-6017",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-05",
    "dateModified": "2026-12-05",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-6866",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-06",
    "dateModified": "2026-12-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-6866",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-06",
    "dateModified": "2026-12-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-6866",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-06",
    "dateModified": "2026-12-06",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8518",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-07",
    "dateModified": "2026-12-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8518",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-07",
    "dateModified": "2026-12-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8518",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-07",
    "dateModified": "2026-12-07",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2169",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2169",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2169",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-08",
    "dateModified": "2026-12-08",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2980",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2980",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2980",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-8404",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-10",
    "dateModified": "2026-12-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-8404",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-10",
    "dateModified": "2026-12-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-8404",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-10",
    "dateModified": "2026-12-10",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-mini-excavator-pc50-jawa-timur-2452",
    "title": "Sewa Mini Excavator PC50 di Jawa Timur: Solusi Proyek Galian Drainase Perkotaan & Ruang Sempit",
    "metaDescription": "Panduan sewa mini excavator 5 ton untuk proyek saluran air perumahan dan galian pipa jalan sempit. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Jawa Timur.",
    "h1": "Sewa Mini Excavator PC50 di Jawa Timur untuk Kebutuhan Galian Drainase Perkotaan & Ruang Sempit",
    "leadParagraph": "Proyek galian di gang sempit perkotaan atau halaman fasilitas umum tidak memungkinkan masuknya excavator 20 ton. Mini excavator PC50 dengan lebar bodi di bawah 2 meter dan zero tail swing adalah solusi lincah tanpa merusak pagar warga. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Jawa Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Mini Excavator PC50 beroperasi di proyek Jawa Timur",
    "imageCaption": "Armada Mini Excavator PC50 siap mobilisasi ke lokasi kerja Anda di Jawa Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-mini-excavator-pc50",
      "#alat-berat-jawa-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-11",
    "dateModified": "2026-12-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Mini Excavator PC50 di Wilayah Jawa Timur",
        "content": [
          "Pekerjaan galian drainase perkotaan & ruang sempit di area Jawa Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Mini Excavator PC50 ke lokasi kerja di Jawa Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-motor-grader-tambang-kalimantan-timur-2452",
    "title": "Sewa Motor Grader 14 Kaki di Kalimantan Timur: Solusi Proyek Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "metaDescription": "Layanan rental motor grader pisau 14 kaki untuk pemeliharaan jalan hauling tambang agar kecepatan truk stabil dan ban awet. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Kalimantan Timur.",
    "h1": "Sewa Motor Grader 14 Kaki di Kalimantan Timur untuk Kebutuhan Perawatan Rutin Jalan Hauling Tambang Batubara & Nikel",
    "leadParagraph": "Jalan angkut tambang yang bergelombang dan berlumpur bikin konsumsi solar dump truck boros dan ban mudah robek. Motor grader dengan moldboard 14 kaki menjaga kemiringan permukaan tetap rata dan bebas genangan air. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Kalimantan Timur dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Motor Grader 14 Kaki beroperasi di proyek Kalimantan Timur",
    "imageCaption": "Armada Motor Grader 14 Kaki siap mobilisasi ke lokasi kerja Anda di Kalimantan Timur.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-motor-grader-14-kaki",
      "#alat-berat-kalimantan-timur",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-11",
    "dateModified": "2026-12-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Motor Grader 14 Kaki di Wilayah Kalimantan Timur",
        "content": [
          "Pekerjaan perawatan rutin jalan hauling tambang batubara & nikel di area Kalimantan Timur menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Motor Grader 14 Kaki ke lokasi kerja di Kalimantan Timur?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  },
  {
    "slug": "sewa-vibro-padfoot-lempung-sumatera-selatan-2452",
    "title": "Sewa Vibro Roller Padfoot di Sumatera Selatan: Solusi Proyek Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "metaDescription": "Rental compactor drum kaki kambing (sheepfoot) 12 ton untuk memadatkan tanah timbunan liat basah dan oprit jembatan. Tersedia armada prima, operator bersertifikat SIO, dan dukungan teknisi siaga di Sumatera Selatan.",
    "h1": "Sewa Vibro Roller Padfoot di Sumatera Selatan untuk Kebutuhan Pemadatan Tanah Lempung Kohesif & Tanggul Waduk",
    "leadParagraph": "Memadatkan tanah lempung basah dengan roller drum halus hanya akan mengilapkan lapisan atas sementara bagian dalamnya tetap gembur. Drum kaki kambing (padfoot) meremas butiran tanah liat hingga air pori terperas keluar sempurna. Sentra Alat Berat siap memobilisasi armada ke lokasi proyek Anda di wilayah Sumatera Selatan dengan dukungan teknisi berpengalaman.",
    "image": "/images/services/sewa-alat-berat.webp",
    "imageAlt": "Unit Vibro Roller Padfoot beroperasi di proyek Sumatera Selatan",
    "imageCaption": "Armada Vibro Roller Padfoot siap mobilisasi ke lokasi kerja Anda di Sumatera Selatan.",
    "category": "Sewa Alat Berat",
    "tags": [
      "#sewa-vibro-roller-padfoot",
      "#alat-berat-sumatera-selatan",
      "#rental-proyek",
      "jasa sewa alat berat per jam",
      "jual alat berat baru & bekas",
      "harga rental alat berat bulanan",
      "vendor pengadaan alat berat"
    ],
    "relatedService": {
      "label": "Layanan Sewa Alat Berat",
      "href": "/sewa-alat-berat/"
    },
    "datePublished": "2026-12-11",
    "dateModified": "2026-12-11",
    "author": "Tim Teknis Sentra Alat Berat",
    "sections": [
      {
        "heading": "Spesifikasi Kerja & Keunggulan Vibro Roller Padfoot di Wilayah Sumatera Selatan",
        "content": [
          "Pekerjaan pemadatan tanah lempung kohesif & tanggul waduk di area Sumatera Selatan menuntut armada dengan kondisi hidrolik dan mesin diesel prima. Setiap unit yang kami berangkatkan telah lolos uji checklist 30 titik untuk memastikan tidak ada waktu terbuang akibat kendala mesin di lokasi.",
          "Dukungan ketersediaan suku cadang fast-moving dan mekanik yang siap meluncur ke basecamp proyek Anda menjamin operasional kerja berjalan sesuai jadwal."
        ],
        "highlights": [
          "Inspeksi menyeluruh pada mesin, transmisi, dan kebocoran silinder hidrolik sebelum mobilisasi.",
          "Operator berpengalaman dengan kepemilikan Surat Izin Operator (SIO) aktif dari Kemenaker.",
          "Jaminan jam breakdown transparan: argo jam sewa dihentikan bila unit mengalami gangguan teknis."
        ]
      },
      {
        "heading": "Jasa Sewa, Jual Beli & Harga Pengadaan Alat Berat Siap Kerja",
        "content": [
          "Membutuhkan jasa sewa/rental alat berat (per jam, harian, bulanan) atau mencari jual alat berat baru & bekas berkualitas siap kerja? Sentra Alat Berat menyediakan armada Excavator, Bulldozer, Mobile Crane, Dump Truck, Wheel Loader, Vibro Roller, hingga Forklift lengkap dengan operator ber-SIO dan dukungan mobilisasi nasional."
        ],
        "highlights": [
          "Jasa Sewa Alat Berat All-In maupun Unit Only dengan kondisi mesin prima dan terawat.",
          "Jual Alat Berat Baru & Rekondisi Berkualitas lengkap dokumen serta inspeksi teknis.",
          "Harga Sewa & Jual Alat Berat Transparan dengan mobilisasi cepat ke lokasi proyek."
        ]
      }
    ],
    "locationTable": {
      "heading": "Jangkauan Layanan & Estimasi Mobilisasi Proyek Se-Indonesia",
      "description": "Sentra Alat Berat melayani pengiriman armada dan dukungan teknisi ke seluruh wilayah proyek strategis Indonesia:",
      "rows": INDONESIA_PROJECT_LOCATIONS
    },
    "faqs": [
      {
        "question": "Berapa lama estimasi mobilisasi Vibro Roller Padfoot ke lokasi kerja di Sumatera Selatan?",
        "answer": "Waktu mobilisasi berkisar 1–3 hari kerja menggunakan trailer lowbed darat atau penyeberangan kapal ferry terkoordinasi."
      },
      {
        "question": "Apakah unit bisa disewa include operator dan bahan bakar solar?",
        "answer": "Bisa. Kami melayani skema sewa kering (unit saja) maupun skema sewa basah (include operator bersertifikat SIO dan solar industri resmi)."
      },
      {
        "question": "Berapa harga sewa alat berat per jam atau per bulan di Sentra Alat Berat?",
        "answer": "Tarif sewa alat berat ditentukan oleh jenis dan kapasitas unit, durasi kontrak (minimal jam/bulanan), skema include/exclude BBM & operator, serta biaya mobilisasi. Hubungi tim kami untuk daftar harga terbaru."
      },
      {
        "question": "Apakah Sentra Alat Berat juga melayani jual beli dan pengadaan unit untuk proyek?",
        "answer": "Ya, selain layanan rental, kami melayani jual beli alat berat baru maupun bekas terinspeksi beserta dukungan spare part dan servis purnajual."
      }
    ],
    "internalLinks": [
      {
        "anchorText": "layanan sewa alat berat proyek konstruksi",
        "href": "/sewa-alat-berat/",
        "context": "Konsultasikan ketersediaan unit dan jadwal mobilisasi di"
      },
      {
        "anchorText": "pencarian suku cadang spare part alat berat",
        "href": "/spare-part-alat-berat/",
        "context": "Komponen mesin diesel, filter, dan seal silinder tersedia di"
      },
      {
        "anchorText": "service perbaikan teknisi alat berat panggilan",
        "href": "/service-alat-berat/",
        "context": "Penanganan keluhan mesin dan hidrolik lapangan dapat diajukan di"
      },
      {
        "anchorText": "pengadaan unit alat berat baru dan rekondisi",
        "href": "/jual-alat-berat/",
        "context": "Cek katalog unit kerja siap pakai pada opsi"
      },
      {
        "anchorText": "pengajuan penawaran resmi via WhatsApp",
        "href": "/kontak/",
        "context": "Dapatkan rincian penawaran tertulis dengan menghubungi"
      }
    ]
  }
];

export function getAllPublishedArticles(): SeoArticle[] {
  return INITIAL_SEO_ARTICLES;
}

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  const cleanSlug = slug.replace(/^\/|\/$/g, '').replace(/^informasi-alat-berat\//, '');
  return INITIAL_SEO_ARTICLES.find((a) => a.slug === cleanSlug);
}
