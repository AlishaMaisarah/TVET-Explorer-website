// Programme directory data.
// evidenceStatus:
// - "document-confirmed": programme details appear in the supplied document
// - "needs-verification": general/sample programme information; not confirmed by the document
//
// certificationType:
// - "single-tier": one combined certification pathway
// - "separate-levels": levels are offered as separate stages
// - "not-confirmed": the document does not confirm the arrangement

export const coursesData = [
  // =========================================================
  // AUTOMOTIVE
  // =========================================================
  {
    id: "auto",
    slug: "teknologi-automotif",
    fieldId: "automotive",
    name: "Teknologi Automotif",
    programCode: "",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran dalam penyelenggaraan, pemeriksaan dan pembaikan kenderaan bermotor.",
    shortDescription:
      "Mempelajari asas penyelenggaraan dan pembaikan kenderaan.",
    subjects: [
      "Asas sistem automotif",
      "Penyelenggaraan enjin",
      "Sistem brek dan suspensi",
      "Sistem elektrik kenderaan",
      "Pemeriksaan dan diagnosis kerosakan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Mekanik automotif",
      "Juruteknik servis kenderaan",
      "Pembantu pusat servis"
    ],
    furtherStudy: [
      "Peringkat kemahiran automotif yang lebih tinggi",
      "Pengkhususan dalam bidang automotif"
    ]
  },
  {
    id: "auto-light-vehicle-skm2",
    slug: "perkhidmatan-pembaikan-kenderaan-ringan-skm2",
    fieldId: "automotive",
    name: "Perkhidmatan Pembaikan Kenderaan Ringan",
    programCode: "G452-002-2:2018",
    levels: ["SKM Tahap 2"],
    duration: "15 bulan",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge",
    description:
      "Latihan kemahiran dalam kerja servis, pemeriksaan dan pembaikan asas kenderaan ringan.",
    shortDescription:
      "Fokus kepada kerja servis dan pembaikan kenderaan ringan.",
    subjects: [
      "Pemeriksaan kenderaan ringan",
      "Penyelenggaraan berkala",
      "Servis komponen kenderaan",
      "Pengenalpastian kerosakan",
      "Asas pembaikan kenderaan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu mekanik",
      "Juruteknik servis kenderaan ringan",
      "Pembantu pusat servis automotif"
    ],
    furtherStudy: [
      "SKM Tahap 3 dalam bidang berkaitan"
    ]
  },
  {
    id: "auto-diagnostic-skm3",
    slug: "servis-diagnostik-kenderaan-ringan-skm3",
    fieldId: "automotive",
    name: "Servis Diagnostik Kenderaan Ringan",
    programCode: "G452-002-3:2018",
    levels: ["SKM Tahap 3"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "ECO Autotronics / Iman Motors Academy / WAG Auto Academy / Titan College",
    description:
      "Latihan dalam pemeriksaan, diagnosis dan penyelenggaraan sistem kenderaan ringan menggunakan kaedah serta peralatan diagnostik.",
    shortDescription:
      "Mempelajari diagnosis kerosakan dan servis kenderaan ringan.",
    subjects: [
      "Diagnosis sistem enjin",
      "Diagnosis sistem elektrik kenderaan",
      "Pemeriksaan sistem kenderaan",
      "Penggunaan peralatan diagnostik",
      "Penyelenggaraan dan pembaikan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik diagnostik automotif",
      "Juruteknik servis kenderaan",
      "Penyelia bengkel automotif"
    ],
    furtherStudy: [
      "Peringkat kemahiran automotif yang lebih tinggi"
    ]
  },
  {
    id: "autoev",
    slug: "servis-kenderaan-elektrik-hibrid",
    fieldId: "automotive",
    name: "Servis Kenderaan Elektrik dan Hibrid",
    programCode: "G452-007-3:2019S",
    levels: ["SKM Tahap 3"],
    duration: "15 bulan",
    certificationType: "single-tier",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge / JV Skill",
    description:
      "Latihan kemahiran berkaitan pemeriksaan, servis dan penyelenggaraan kenderaan elektrik serta hibrid.",
    shortDescription:
      "Fokus kepada teknologi dan penyelenggaraan kenderaan elektrik serta hibrid.",
    subjects: [
      "Pengenalan teknologi kenderaan elektrik",
      "Sistem kenderaan hibrid",
      "Keselamatan kerja voltan tinggi",
      "Pemeriksaan komponen elektrik",
      "Servis dan penyelenggaraan kenderaan elektrik"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik kenderaan elektrik",
      "Juruteknik servis kenderaan hibrid",
      "Pembantu pusat servis EV"
    ],
    furtherStudy: [
      "Pengkhususan teknologi kenderaan elektrik"
    ]
  },

  // =========================================================
  // AUTOMATION AND MECHATRONICS
  // =========================================================
  {
    id: "automasi-industri",
    slug: "kejuruteraan-automasi-industri",
    fieldId: "automasi",
    name: "Kejuruteraan Automasi Industri",
    programCode:
      "MC-091-2:2013 / MC-091-3:2013 / MC-091-4:2013",
    levels: ["SKM Tahap 2", "SKM Tahap 3", "Tahap 4"],
    duration: "",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Kolej Dayatech",
    description:
      "Program kemahiran berkaitan sistem automasi yang digunakan dalam operasi dan proses industri.",
    shortDescription:
      "Mempelajari sistem automasi dan operasi peralatan industri.",
    subjects: [
      "Asas automasi industri",
      "Sistem kawalan",
      "Komponen pneumatik dan hidraulik",
      "Penyelenggaraan sistem automasi",
      "Pengendalian peralatan industri"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik automasi",
      "Juruteknik penyelenggaraan industri",
      "Pembantu jurutera kawalan"
    ],
    furtherStudy: [
      "Peringkat kemahiran automasi yang lebih tinggi"
    ]
  },
  {
    id: "meka",
    slug: "teknologi-mekatronik",
    fieldId: "mekatronik",
    name: "Teknologi Mekatronik",
    programCode: "",
    levels: ["SKM Tahap 2", "SKM Tahap 3", "Tahap 4"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Bidang yang menggabungkan elemen mekanikal, elektrik, elektronik dan sistem kawalan.",
    shortDescription:
      "Menggabungkan kemahiran mekanikal, elektronik dan automasi.",
    subjects: [
      "Asas mekanikal",
      "Asas elektronik",
      "Sistem kawalan",
      "Penyelenggaraan peralatan",
      "Sistem mekatronik"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Juruteknik mekatronik",
      "Juruteknik penyelenggaraan",
      "Juruteknik automasi"
    ],
    furtherStudy: [
      "Peringkat kemahiran mekatronik yang lebih tinggi"
    ]
  },

  // =========================================================
  // ELECTRICAL
  // =========================================================
  {
    id: "elec",
    slug: "teknologi-elektrik",
    fieldId: "electrical",
    name: "Teknologi Elektrik",
    programCode: "",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran berkaitan pemasangan, pemeriksaan dan penyelenggaraan sistem elektrik.",
    shortDescription:
      "Mempelajari asas pemasangan dan penyelenggaraan elektrik.",
    subjects: [
      "Asas elektrik",
      "Pendawaian elektrik",
      "Keselamatan elektrik",
      "Pemeriksaan pepasangan",
      "Penyelenggaraan sistem elektrik"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Pembantu juruteknik elektrik",
      "Juruteknik penyelenggaraan",
      "Pembantu pendawai elektrik"
    ],
    furtherStudy: [
      "Peringkat kemahiran elektrik yang lebih tinggi"
    ]
  },
  {
    id: "elektrik-satu-fasa",
    slug: "pemasangan-penyelenggaraan-elektrik-satu-fasa",
    fieldId: "electrical",
    name: "Pemasangan dan Penyelenggaraan Elektrik – Satu Fasa",
    programCode: "F432-005-2:2019",
    levels: ["SKM Tahap 2"],
    duration: "15 bulan",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge",
    description:
      "Latihan kemahiran dalam pemasangan dan penyelenggaraan pepasangan elektrik satu fasa.",
    shortDescription:
      "Fokus kepada kerja pemasangan dan penyelenggaraan elektrik satu fasa.",
    subjects: [
      "Asas pemasangan elektrik",
      "Pendawaian satu fasa",
      "Pengujian pepasangan",
      "Keselamatan elektrik",
      "Penyelenggaraan sistem elektrik"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu juruteknik elektrik",
      "Pembantu pendawai",
      "Juruteknik penyelenggaraan"
    ],
    furtherStudy: [
      "SKM Tahap 3 dalam bidang elektrik"
    ]
  },
  {
    id: "elektrik-tiga-fasa-mtsa",
    slug: "pemasangan-penyelenggaraan-elektrik-tiga-fasa-mtsa",
    fieldId: "electrical",
    name: "Pemasangan dan Penyelenggaraan Elektrik – Tiga Fasa",
    programCode: "F432-005-3:2019S",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "16 bulan",
    certificationType: "single-tier",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "MTSA",
    description:
      "Latihan kemahiran berkaitan pemasangan, pengujian dan penyelenggaraan sistem elektrik tiga fasa.",
    shortDescription:
      "Mempelajari pemasangan dan penyelenggaraan sistem elektrik tiga fasa.",
    subjects: [
      "Sistem elektrik tiga fasa",
      "Pemasangan pepasangan tiga fasa",
      "Pengujian dan pemeriksaan",
      "Keselamatan elektrik",
      "Penyelenggaraan sistem tiga fasa"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik elektrik",
      "Juruteknik penyelenggaraan",
      "Pembantu penyelia elektrik"
    ],
    furtherStudy: [
      "Peringkat kemahiran elektrik yang lebih tinggi"
    ]
  },

  // =========================================================
  // WELDING
  // =========================================================
  {
    id: "weld",
    slug: "teknologi-kimpalan",
    fieldId: "welding",
    name: "Teknologi Kimpalan",
    programCode: "",
    levels: ["SKM Tahap 3", "Tahap 4"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran berkaitan proses kimpalan, penyediaan bahan dan pemeriksaan hasil kimpalan.",
    shortDescription:
      "Mempelajari teknik kimpalan dan amalan keselamatan bengkel.",
    subjects: [
      "Asas proses kimpalan",
      "Penyediaan bahan kerja",
      "Teknik kimpalan",
      "Keselamatan bengkel",
      "Pemeriksaan hasil kimpalan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Jurukimpal",
      "Pembantu fabrikasi logam",
      "Juruteknik bengkel"
    ],
    furtherStudy: [
      "Peringkat kemahiran kimpalan yang lebih tinggi"
    ]
  },
  {
    id: "kimpalan-kepingan-logam",
    slug: "kimpalan-arka-kepingan-logam",
    fieldId: "welding",
    name: "Kejuruteraan Kimpalan Arka Kepingan Logam",
    programCode: "C259-008-3:2025",
    levels: ["SKM Tahap 3"],
    duration: "15 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge",
    description:
      "Latihan kemahiran dalam proses kimpalan arka bagi kerja kepingan logam mengikut prosedur dan amalan keselamatan.",
    shortDescription:
      "Fokus kepada proses kimpalan arka untuk kepingan logam.",
    subjects: [
      "Persediaan bahan kepingan logam",
      "Proses kimpalan arka",
      "Teknik penyambungan logam",
      "Pemeriksaan hasil kimpalan",
      "Keselamatan kerja kimpalan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Jurukimpal",
      "Pekerja fabrikasi logam",
      "Pembantu juruteknik kimpalan"
    ],
    furtherStudy: [
      "Pengkhususan kemahiran kimpalan"
    ]
  },
  {
    id: "kimpalan-arka-berperisai",
    slug: "proses-kimpalan-arka-logam-berperisai",
    fieldId: "welding",
    name: "Proses Kimpalan Arka Logam Berperisai",
    programCode: "C259-008-3:2022",
    levels: ["SKM Tahap 3"],
    duration: "18 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "MTSA",
    description:
      "Latihan kemahiran dalam proses kimpalan arka logam berperisai, termasuk penyediaan bahan dan pemeriksaan sambungan.",
    shortDescription:
      "Mempelajari proses kimpalan arka logam berperisai.",
    subjects: [
      "Asas kimpalan arka logam berperisai",
      "Penyediaan bahan kerja",
      "Teknik kimpalan",
      "Pemeriksaan sambungan kimpalan",
      "Keselamatan kerja"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Jurukimpal",
      "Pekerja fabrikasi",
      "Juruteknik kimpalan"
    ],
    furtherStudy: [
      "Pengkhususan kemahiran kimpalan"
    ]
  },

  // =========================================================
  // EARLY CHILDHOOD EDUCATION
  // =========================================================
  {
    id: "pakk",
    slug: "pengasuhan-pendidikan-awal-kanak-kanak",
    fieldId: "earlychild",
    name: "Pengasuhan dan Pendidikan Awal Kanak-Kanak",
    programCode: "T982-001-3:2017",
    levels: ["SKM Tahap 3"],
    duration: "15 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge",
    description:
      "Program latihan kemahiran berkaitan pengasuhan, perkembangan dan pendidikan awal kanak-kanak.",
    shortDescription:
      "Mempelajari amalan pengasuhan dan pendidikan kanak-kanak.",
    subjects: [
      "Perkembangan awal kanak-kanak",
      "Keselamatan dan kesihatan kanak-kanak",
      "Pengurusan aktiviti pembelajaran",
      "Amalan pengasuhan",
      "Pengurusan persekitaran pembelajaran"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pengasuh kanak-kanak",
      "Pembantu pendidik awal kanak-kanak",
      "Pembantu pusat jagaan"
    ],
    furtherStudy: [
      "Peringkat kemahiran pendidikan awal kanak-kanak yang lebih tinggi"
    ]
  },
  {
    id: "pakk-penyeliaan",
    slug: "penyeliaan-pengasuhan-pendidikan-perkembangan-awal-kanak-kanak",
    fieldId: "earlychild",
    name: "Penyeliaan Pengasuhan dan Pendidikan Perkembangan Awal Kanak-Kanak",
    programCode: "T982-001-4:2018",
    levels: ["DKM Tahap 4"],
    duration: "",
    certificationType: "single-tier",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Kolej Ambitious",
    description:
      "Program peringkat lanjutan yang memberi tumpuan kepada penyeliaan operasi pengasuhan dan pendidikan perkembangan awal kanak-kanak.",
    shortDescription:
      "Fokus kepada penyeliaan dan pengurusan perkhidmatan pendidikan awal kanak-kanak.",
    subjects: [
      "Penyeliaan operasi pusat jagaan",
      "Pengurusan perkhidmatan pengasuhan",
      "Perancangan aktiviti perkembangan",
      "Pemantauan amalan pengasuhan",
      "Pengurusan tenaga kerja"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Penyelia pusat jagaan",
      "Penyelia pendidikan awal kanak-kanak",
      "Pengurus operasi pusat asuhan"
    ],
    furtherStudy: [
      "Laluan pendidikan atau latihan lanjutan yang berkaitan"
    ]
  },
  {
    id: "pendidikan-prasekolah",
    slug: "pendidikan-prasekolah",
    fieldId: "earlychild",
    name: "Pendidikan Pra Sekolah",
    programCode: "P854-009-4:2020",
    levels: ["DKM Tahap 4"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Kolej Dayatech",
    description:
      "Program berkaitan pendidikan prasekolah yang memberi tumpuan kepada perancangan dan pelaksanaan pengalaman pembelajaran kanak-kanak.",
    shortDescription:
      "Mempelajari perancangan dan pengendalian aktiviti pendidikan prasekolah.",
    subjects: [
      "Perkembangan kanak-kanak",
      "Perancangan pembelajaran prasekolah",
      "Pelaksanaan aktiviti pembelajaran",
      "Pengurusan persekitaran prasekolah",
      "Penilaian perkembangan kanak-kanak"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu pendidik prasekolah",
      "Pendidik awal kanak-kanak",
      "Pembantu pengurusan prasekolah"
    ],
    furtherStudy: [
      "Laluan pendidikan atau latihan lanjutan yang berkaitan"
    ]
  },

  // =========================================================
  // CULINARY AND PASTRY
  // =========================================================
  {
    id: "kulinari",
    slug: "seni-kulinari",
    fieldId: "kulinari",
    name: "Seni Kulinari",
    programCode: "",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran dalam penyediaan makanan, teknik memasak dan operasi dapur.",
    shortDescription:
      "Mempelajari kemahiran asas penyediaan dan penghasilan makanan.",
    subjects: [
      "Asas penyediaan makanan",
      "Teknik memasak",
      "Keselamatan dan kebersihan makanan",
      "Pengendalian peralatan dapur",
      "Pengurusan operasi dapur"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Pembantu chef",
      "Kru dapur",
      "Pembantu penyediaan makanan"
    ],
    furtherStudy: [
      "Peringkat kemahiran kulinari yang lebih tinggi"
    ]
  },
  {
    id: "seni-kulinari-penyediaan",
    slug: "seni-kulinari-penyediaan-pembuatan-makanan",
    fieldId: "kulinari",
    name: "Seni Kulinari – Penyediaan dan Pembuatan Makanan",
    programCode: "HT-012-2/3:2012",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "1 tahun 9 bulan",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Silverspoon",
    description:
      "Latihan kemahiran dalam penyediaan dan pembuatan makanan, termasuk teknik memasak serta amalan operasi dapur.",
    shortDescription:
      "Fokus kepada penyediaan dan pembuatan makanan secara profesional.",
    subjects: [
      "Penyediaan bahan makanan",
      "Teknik memasak",
      "Pembuatan makanan",
      "Kebersihan dan keselamatan makanan",
      "Pengurusan dapur"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu chef",
      "Kru dapur",
      "Penyedia makanan"
    ],
    furtherStudy: [
      "Peringkat kemahiran kulinari yang lebih tinggi"
    ]
  },
  {
    id: "operasi-seni-kulinari",
    slug: "operasi-seni-kulinari",
    fieldId: "kulinari",
    name: "Operasi Seni Kulinari",
    programCode: "I561-005-3:2022",
    levels: ["SKM Tahap 3"],
    duration: "18 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge / MTSA / Kolej Ambitious",
    description:
      "Program latihan kemahiran berkaitan operasi dapur, penyediaan makanan dan pengendalian aktiviti perkhidmatan kulinari.",
    shortDescription:
      "Mempelajari operasi dapur dan penyediaan makanan dalam industri kulinari.",
    subjects: [
      "Operasi dapur",
      "Penyediaan makanan",
      "Pengendalian bahan mentah",
      "Kebersihan dan keselamatan makanan",
      "Pengurusan operasi kulinari"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Kru dapur",
      "Pembantu chef",
      "Penyelia operasi dapur"
    ],
    furtherStudy: [
      "Peringkat kemahiran kulinari yang lebih tinggi"
    ]
  },
  {
    id: "pastri",
    slug: "seni-pastri-pembuatan-pastrii",
    fieldId: "pastri",
    name: "Seni Pastri",
    programCode: "HT-014-2/3:2011",
    levels: ["SKM Tahap 2", "SKM Tahap 3"],
    duration: "",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Silverspoon",
    description:
      "Program latihan kemahiran dalam penyediaan, pembuatan dan penghiasan produk pastri serta bakeri.",
    shortDescription:
      "Mempelajari teknik menghasilkan produk pastri dan bakeri.",
    subjects: [
      "Asas pembuatan pastri",
      "Teknik membakar",
      "Penyediaan doh dan adunan",
      "Penghasilan kek dan pencuci mulut",
      "Penghiasan produk pastri"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu pastri",
      "Pembuat kek",
      "Pembantu bakeri"
    ],
    furtherStudy: [
      "Peringkat kemahiran pastri yang lebih tinggi"
    ]
  },

  // =========================================================
  // AIR-CONDITIONING AND HVAC
  // =========================================================
  {
    id: "aircond",
    slug: "teknologi-penyaman-udara",
    fieldId: "aircond",
    name: "Teknologi Penyaman Udara",
    programCode: "",
    levels: ["SKM Tahap 3"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran dalam pemasangan, servis dan penyelenggaraan sistem penyaman udara.",
    shortDescription:
      "Mempelajari pemasangan dan penyelenggaraan sistem penyaman udara.",
    subjects: [
      "Asas sistem penyejukan",
      "Pemasangan penyaman udara",
      "Servis dan penyelenggaraan",
      "Pengesanan kerosakan",
      "Keselamatan kerja"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Juruteknik penyaman udara",
      "Pembantu juruteknik HVAC",
      "Juruteknik penyelenggaraan"
    ],
    furtherStudy: [
      "Peringkat kemahiran HVAC yang lebih tinggi"
    ]
  },
  {
    id: "hvac-pemasangan",
    slug: "pemasangan-penyelenggaraan-penyaman-udara",
    fieldId: "aircond",
    name: "Pemasangan dan Penyelenggaraan Penyaman Udara",
    programCode: "F432-007-3:2020",
    levels: ["SKM Tahap 3"],
    duration: "20 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "Eakon Academy / FutureEdge",
    description:
      "Latihan kemahiran dalam pemasangan, pengujian, servis dan penyelenggaraan sistem penyaman udara.",
    shortDescription:
      "Fokus kepada pemasangan dan penyelenggaraan sistem penyaman udara.",
    subjects: [
      "Pemasangan sistem penyaman udara",
      "Pemeriksaan sistem penyejukan",
      "Servis dan penyelenggaraan",
      "Pengesanan kerosakan",
      "Keselamatan dan pengendalian peralatan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik penyaman udara",
      "Juruteknik HVAC",
      "Juruteknik penyelenggaraan bangunan"
    ],
    furtherStudy: [
      "Peringkat kemahiran HVAC yang lebih tinggi"
    ]
  },

  // =========================================================
  // BEAUTY
  // =========================================================

  {
    id: "perkhidmatan-kecantikan",
    slug: "perkhidmatan-kecantikan-skm1",
    fieldId: "beauty",
    name: "Perkhidmatan Kecantikan",
    programCode: "S960-002-1:2020",
    levels: ["SKM Tahap 1"],
    duration: "5 bulan",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "AF TVET Academy",
    description:
      "Program kemahiran asas dalam perkhidmatan kecantikan dan penjagaan pelanggan.",
    shortDescription:
      "Pengenalan kepada kemahiran asas perkhidmatan kecantikan.",
    subjects: [
      "Asas perkhidmatan kecantikan",
      "Persediaan ruang rawatan",
      "Kebersihan dan keselamatan",
      "Pengendalian peralatan asas",
      "Khidmat pelanggan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Pembantu salon",
      "Pembantu pusat kecantikan",
      "Pembantu juruterapi kecantikan"
    ],
    furtherStudy: [
      "SKM Tahap 2 dalam bidang berkaitan"
    ]
  },
  {
    id: "terapi-kecantikan",
    slug: "perkhidmatan-terapi-kecantikan",
    fieldId: "beauty",
    name: "Perkhidmatan Terapi Kecantikan",
    programCode: "S960-002-2:2020",
    levels: ["SKM Tahap 2"],
    duration: "",
    certificationType: "separate-levels",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "AF TVET Academy",
    description:
      "Latihan kemahiran dalam pelaksanaan perkhidmatan terapi kecantikan dan penjagaan pelanggan.",
    shortDescription:
      "Mempelajari teknik terapi kecantikan dan perkhidmatan pelanggan.",
    subjects: [
      "Teknik terapi kecantikan",
      "Persediaan rawatan",
      "Pengendalian peralatan terapi",
      "Kebersihan dan keselamatan",
      "Khidmat pelanggan"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruterapi kecantikan",
      "Pembantu pusat terapi",
      "Pembantu salon"
    ],
    furtherStudy: [
      "Peringkat kemahiran kecantikan yang lebih tinggi"
    ]
  },

  // =========================================================
  // INFORMATION TECHNOLOGY
  // =========================================================
  {
    id: "tsc",
    slug: "teknologi-sistem-komputer",
    fieldId: "it",
    name: "Teknologi Sistem Komputer",
    programCode: "",
    levels: ["SKM Tahap 3", "DKM Tahap 4"],
    duration: "",
    certificationType: "not-confirmed",
    evidenceStatus: "needs-verification",
    sampleNote: true,
    description:
      "Program latihan kemahiran berkaitan pemasangan, konfigurasi, penyelenggaraan dan sokongan sistem komputer.",
    shortDescription:
      "Mempelajari perkakasan, perisian dan penyelenggaraan komputer.",
    subjects: [
      "Asas perkakasan komputer",
      "Pemasangan sistem operasi",
      "Penyelenggaraan komputer",
      "Penyelesaian masalah komputer",
      "Asas rangkaian komputer"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan institusi latihan.",
    careers: [
      "Juruteknik komputer",
      "Pembantu sokongan IT",
      "Juruteknik penyelenggaraan komputer"
    ],
    furtherStudy: [
      "Peringkat kemahiran teknologi maklumat yang lebih tinggi"
    ]
  },
  {
    id: "rangkaian-komputer",
    slug: "perkhidmatan-rangkaian-komputer",
    fieldId: "it",
    name: "Perkhidmatan Rangkaian Komputer",
    programCode: "IT-030-3:2013",
    levels: ["SKM Tahap 3"],
    duration: "15 bulan",
    certificationType: "not-confirmed",
    evidenceStatus: "document-confirmed",
    sampleNote: false,
    sourceName: "FutureEdge",
    description:
      "Program latihan kemahiran dalam pemasangan, konfigurasi, penyelenggaraan dan sokongan rangkaian komputer.",
    shortDescription:
      "Fokus kepada pemasangan dan penyelenggaraan rangkaian komputer.",
    subjects: [
      "Asas rangkaian komputer",
      "Pemasangan peralatan rangkaian",
      "Konfigurasi rangkaian",
      "Penyelenggaraan rangkaian",
      "Penyelesaian masalah rangkaian"
    ],
    entryReq: "Tertakluk kepada syarat kemasukan program.",
    careers: [
      "Juruteknik rangkaian",
      "Pembantu pentadbir rangkaian",
      "Juruteknik sokongan IT"
    ],
    furtherStudy: [
      "Peringkat kemahiran rangkaian komputer yang lebih tinggi"
    ]
  },

];

export const getCoursesByField = (fieldId) =>
  coursesData.filter((course) => course.fieldId === fieldId);

export const getCourseBySlug = (slug) =>
  coursesData.find((course) => course.slug === slug);

export const getVerifiedCourses = () =>
  coursesData.filter(
    (course) => course.evidenceStatus === "document-confirmed"
  );