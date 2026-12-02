
export const jpkPathway = {
  description:
    "Jabatan Pembangunan Kemahiran (JPK) menyelaras Sistem Persijilan Kemahiran Malaysia (SPKM) berasaskan Standard Kemahiran Pekerjaan Kebangsaan (NOSS). Pelajar tidak semestinya perlu menamatkan Tahap 1 hingga Tahap 5 secara berturutan kerana sesetengah program boleh dimulakan pada tahap tertentu mengikut NOSS, syarat kemasukan dan struktur program.",

  levels: [
    {
      code: "SKM 1",
      tahap: "Tahap 1",
      name: "Sijil Kemahiran Malaysia Tahap 1",
      description:
        "Peringkat asas yang menumpukan keupayaan melaksanakan aktiviti kerja rutin dan operasi asas mengikut prosedur yang ditetapkan, lazimnya di bawah penyeliaan.",
    },
    {
      code: "SKM 2",
      tahap: "Tahap 2",
      name: "Sijil Kemahiran Malaysia Tahap 2",
      description:
        "Peringkat pertengahan yang membangunkan keupayaan melaksanakan pelbagai aktiviti kerja termasuk tugasan bukan rutin dengan tahap tanggungjawab dan kebolehan berdikari yang lebih tinggi.",
    },
    {
      code: "SKM 3",
      tahap: "Tahap 3",
      name: "Sijil Kemahiran Malaysia Tahap 3",
      description:
        "Peringkat mahir yang melibatkan pelaksanaan tugasan teknikal yang lebih kompleks dan bukan rutin, penyelesaian masalah, tanggungjawab terhadap hasil kerja serta kebolehan membimbing orang lain.",
    },
    {
      code: "DKM",
      tahap: "Tahap 4",
      name: "Diploma Kemahiran Malaysia",
      description:
        "Peringkat diploma yang menekankan kemahiran teknikal lanjutan, penyelesaian masalah, perancangan operasi serta tanggungjawab penyeliaan dan pengurusan.",
    },
    {
      code: "DLKM",
      tahap: "Tahap 5",
      name: "Diploma Lanjutan Kemahiran Malaysia",
      description:
        "Peringkat diploma lanjutan yang menumpukan kepakaran teknikal lanjutan, perancangan strategik, pengurusan dan keupayaan membuat keputusan dalam tugasan yang kompleks.",
    },
  ],

  note:
    "Tempoh latihan sebenar tidak seragam bagi setiap program. Keperluan tempoh latihan bergantung pada Standard Kemahiran Pekerjaan Kebangsaan (NOSS) yang berkenaan, struktur program, tahap permulaan kemasukan, mod latihan serta ketetapan JPK semasa.",
};

export const kpmPathway = {
  description:
    "Laluan pendidikan vokasional di bawah Kementerian Pendidikan Malaysia (KPM) menggabungkan pembelajaran akademik dengan latihan kemahiran teknikal dan praktikal.",

  levels: [
    {
      code: "SVM",
      tahap: "Peringkat Sijil",
      name: "Sijil Vokasional Malaysia (SVM)",
      description:
        "Kelayakan sijil vokasional dalam laluan pendidikan vokasional KPM yang menggabungkan komponen akademik dan vokasional bagi membina pengetahuan serta kemahiran asas dalam bidang pilihan.",
      duration: "2 tahun",
      entry:
        "Peralihan ke peringkat Diploma Vokasional Malaysia (DVM) tidak berlaku secara automatik; ia tertakluk kepada pencapaian akademik, kompetensi vokasional dan syarat kemasukan yang ditetapkan oleh KPM.",
    },
    {
      code: "DVM",
      tahap: "Peringkat Diploma",
      name: "Diploma Vokasional Malaysia (DVM)",
      description:
        "Peringkat diploma yang memperkukuh penguasaan kemahiran teknikal, pengetahuan vokasional dan latihan praktikal termasuk pengalaman kerja melalui latihan industri.",
      duration: "2 tahun 6 bulan (termasuk 6 bulan OJT)",
      entry:
        "Terbuka kepada lepasan SVM yang memenuhi syarat kelayakan dan kemasukan yang ditetapkan. Graduan yang menyempurnakan kesemua keperluan program akan dianugerahkan Diploma Vokasional Malaysia (DVM).",
    },
  ],

  note:
    "Bagi murid yang tidak memenuhi syarat kelayakan untuk menyambung pengajian ke peringkat Diploma Vokasional Malaysia (DVM), terdapat laluan alternatif berasaskan kemahiran melalui pensijilan Sijil Kemahiran Malaysia (SKM), tertakluk kepada struktur program, penawaran aliran dan tahap kompetensi yang dicapai.",
};

export const mqfPathway = {
  description:
    "Tahap 6 hingga Tahap 8 merupakan peringkat pengajian tinggi di bawah Kerangka Kelayakan Malaysia (MQF), bukan sambungan automatik daripada tahap pensijilan JPK. Peluang menyambung pengajian bergantung pada kelayakan terdahulu yang diiktiraf, syarat khas program, pemindahan kredit atau keperluan kemasukan lain yang terpakai.",

  levels: [
    {
      level: "Tahap 6",
      name: "Ijazah Sarjana Muda",
      icon: "🎓",
      description:
        "Peringkat pengajian tinggi yang membangunkan pengetahuan mendalam, kemahiran profesional, pemikiran kritis dan keupayaan menyelesaikan masalah dalam bidang pengkhususan.",
    },
    {
      level: "Tahap 7",
      name: "Ijazah Sarjana",
      icon: "📚",
      description:
        "Peringkat pascasiswazah yang menekankan penguasaan ilmu lanjutan, penyelidikan, analisis kritis dan kepakaran dalam sesuatu bidang.",
    },
    {
      level: "Tahap 8",
      name: "Kelayakan Kedoktoran / PhD",
      icon: "🏆",
      description:
        "Peringkat kedoktoran yang menumpukan penyelidikan lanjutan, penjanaan ilmu baharu atau amalan profesional pada tahap tertinggi, termasuk kelayakan Doktor Falsafah (PhD).",
    },
  ],

  degreeRoutes: {
    tag: "LALUAN YANG BERPOTENSI • TVET KE IJAZAH",
    title: "Laluan TVET untuk Sambung ke Ijazah",
    description:
      "Pemegang kelayakan tertentu seperti DKM, DLKM atau DVM berpeluang memohon kemasukan ke program Ijazah Sarjana Muda yang berkaitan. Tidak semua laluan memerlukan kelayakan yang sama—peluang kemasukan bergantung pada kelayakan yang diiktiraf serta syarat program yang dipohon.",
    targetTitle: "Ijazah Sarjana Muda",
    targetNote: "Tertakluk kepada syarat kemasukan",
    sources: [
      {
        step: "DKM",
        stepSub: "Tahap 4",
        label: "Laluan JPK • Berpotensi",
        description:
          "Berpotensi dipertimbangkan untuk memohon program ijazah tertentu tanpa semestinya memiliki DLKM terlebih dahulu, bergantung pada kelayakan dan syarat program.",
      },
      {
        step: "DLKM",
        stepSub: "Tahap 5",
        label: "Laluan JPK • Berpotensi",
        description:
          "Berpotensi dipertimbangkan bagi permohonan ke program ijazah yang berkaitan, namun bukan kelayakan wajib bagi semua pelajar TVET sebelum ke peringkat ijazah.",
      },
      {
        step: "DVM",
        stepSub: "",
        label: "Laluan KPM • Berpotensi",
        description:
          "Berpotensi memohon ke program ijazah yang menerima kelayakan DVM, tertakluk kepada syarat kemasukan, kesesuaian bidang dan penilaian institusi.",
      },
    ],
    warning:
      "Kemasukan tidak automatik dan tidak dijamin bagi mana-mana pemegang kelayakan TVET. Semua laluan di atas hanyalah laluan yang berpotensi dan bergantung pada kelayakan terdahulu yang diiktiraf, syarat am dan syarat khas program, pencapaian minimum, kesesuaian bidang, pemindahan kredit (jika berkaitan) serta ketetapan institusi. Kelayakan SKM Tahap 1 hingga 3 pula lazimnya tidak membawa terus ke peringkat ijazah secara automatik.",
  },

  postgraduate: {
    title: "Laluan Lanjutan Selepas Ijazah Sarjana Muda",
    description:
      "Pemegang Ijazah Sarjana Muda berpeluang memohon ke peringkat Ijazah Sarjana, dan seterusnya ke kelayakan kedoktoran seperti Doktor Falsafah (PhD). Namun, peralihan ini tidak berlaku secara automatik—memiliki Ijazah Sarjana tidak menjamin kemasukan ke program PhD kerana kemasukan tertakluk kepada syarat dan penilaian universiti.",
    steps: [
      {
        badge: "MQF Tahap 6",
        name: "Ijazah Sarjana Muda",
      },
      {
        badge: "MQF Tahap 7",
        name: "Ijazah Sarjana",
      },
      {
        badge: "MQF Tahap 8",
        name: "Kelayakan Kedoktoran / PhD",
      },
    ],
    caption:
      "Nota: Laluan di atas menggambarkan potensi pengajian lanjutan sahaja, bukan peralihan automatik. Setiap peringkat bergantung pada syarat kemasukan universiti dan kelayakan program.",
  },

  note:
    "Tahap 6 hingga Tahap 8 ialah tahap kelayakan dalam Kerangka Kelayakan Malaysia (MQF), bukan sambungan automatik daripada SKM, DKM atau DLKM. Kemasukan ke program Ijazah Sarjana Muda, Ijazah Sarjana dan Kelayakan Kedoktoran / PhD bergantung pada kelayakan terdahulu yang diiktiraf, syarat khas program, pemindahan kredit atau keperluan kemasukan lain yang terpakai.",
};
