import {enhancementGroups,enhancementTools} from './enhancement-data.mjs';
// RC15 R6 — active calculator definitions only. Original educational summaries.
export const groups=[
  [
    "infusion",
    "Infus",
    "Cairan, metabolik & hemodinamik"
  ],
  [
    "gcs",
    "Glasgow Coma Scale",
    "Neurologi, sedasi & neonatus"
  ],
  [
    "norton",
    "Norton Scale",
    "Pengkajian & skrining"
  ],
  [
    "abg",
    "AGD",
    "Cairan, metabolik & hemodinamik"
  ],
  [
    "osm",
    "Osmolalitas Serum",
    "Cairan, metabolik & hemodinamik"
  ],
  [
    "rass",
    "RASS",
    "Neurologi, sedasi & neonatus"
  ],
  [
    "map",
    "MAP",
    "Cairan, metabolik & hemodinamik"
  ],
  [
    "bmi",
    "IMT Asia-Pasifik",
    "Pengkajian & skrining"
  ],
  [
    "douglas",
    "Metode Douglas",
    "Manajemen keperawatan"
  ]
];
export const tools=[
  {
    "id": "drip",
    "group": "infusion",
    "name": "Cari tetesan",
    "description": "Menghitung kecepatan infus gravitasi dari volume, faktor tetes dan waktu.",
    "formula": "TPM = volume (mL) × faktor tetes (tetes/mL) ÷ waktu (menit).",
    "limit": "Gunakan hanya volume dan durasi sesuai instruksi terapi. Verifikasi faktor tetes pada label set, pembulatan dan laju aktual; bukan rekomendasi pemberian obat.",
    "refs": [
      {
        "title": "OpenStax Clinical Nursing Skills, 13.3 Intravenous Infusion",
        "url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion"
      }
    ],
    "fields": [
      {
        "key": "volume",
        "label": "Volume cairan (total atau tersisa)",
        "unit": "mL",
        "min": 0.001,
        "max": 10000000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "hours",
        "label": "Jam",
        "unit": "jam",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number",
        "optional": true
      },
      {
        "key": "minutes",
        "label": "Menit",
        "unit": "menit",
        "min": 0,
        "max": 59,
        "step": 1,
        "type": "number",
        "optional": true
      },
      {
        "key": "factor",
        "label": "Faktor tetes pada label set",
        "type": "select",
        "options": [
          [
            "15",
            "Makro 15 tetes/mL"
          ],
          [
            "20",
            "Makro 20 tetes/mL"
          ],
          [
            "60",
            "Mikro 60 tetes/mL"
          ]
        ]
      }
    ],
    "example": {
      "volume": "500",
      "hours": "8",
      "minutes": "0",
      "factor": "20"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "volume",
    "group": "infusion",
    "name": "Cari volume",
    "description": "Menghitung volume cairan berdasarkan laju tetes dan durasi.",
    "formula": "Volume (mL) = TPM × waktu (menit) ÷ faktor tetes.",
    "limit": "Gunakan hanya volume dan durasi sesuai instruksi terapi. Verifikasi faktor tetes pada label set, pembulatan dan laju aktual; bukan rekomendasi pemberian obat.",
    "refs": [
      {
        "title": "OpenStax Clinical Nursing Skills, 13.3 Intravenous Infusion",
        "url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion"
      }
    ],
    "fields": [
      {
        "key": "drops",
        "label": "Tetes per menit",
        "unit": "tpm",
        "min": 0.001,
        "max": 10000000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "hours",
        "label": "Jam",
        "unit": "jam",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number",
        "optional": true
      },
      {
        "key": "minutes",
        "label": "Menit",
        "unit": "menit",
        "min": 0,
        "max": 59,
        "step": 1,
        "type": "number",
        "optional": true
      },
      {
        "key": "factor",
        "label": "Faktor tetes pada label set",
        "type": "select",
        "options": [
          [
            "15",
            "Makro 15 tetes/mL"
          ],
          [
            "20",
            "Makro 20 tetes/mL"
          ],
          [
            "60",
            "Mikro 60 tetes/mL"
          ]
        ]
      }
    ],
    "example": {
      "drops": "20",
      "hours": "8",
      "minutes": "0",
      "factor": "20"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "duration",
    "group": "infusion",
    "name": "Cari waktu habis",
    "description": "Menghitung durasi dari volume tersisa dan laju tetes.",
    "formula": "Waktu (menit) = volume × faktor tetes ÷ TPM.",
    "limit": "Gunakan hanya volume dan durasi sesuai instruksi terapi. Verifikasi faktor tetes pada label set, pembulatan dan laju aktual; bukan rekomendasi pemberian obat.",
    "refs": [
      {
        "title": "OpenStax Clinical Nursing Skills, 13.3 Intravenous Infusion",
        "url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion"
      }
    ],
    "fields": [
      {
        "key": "volume",
        "label": "Volume cairan (total atau tersisa)",
        "unit": "mL",
        "min": 0.001,
        "max": 10000000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "drops",
        "label": "Tetes per menit",
        "unit": "tpm",
        "min": 0.001,
        "max": 10000000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "factor",
        "label": "Faktor tetes pada label set",
        "type": "select",
        "options": [
          [
            "15",
            "Makro 15 tetes/mL"
          ],
          [
            "20",
            "Makro 20 tetes/mL"
          ],
          [
            "60",
            "Mikro 60 tetes/mL"
          ]
        ]
      }
    ],
    "example": {
      "volume": "500",
      "drops": "20",
      "factor": "20"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "pump",
    "group": "infusion",
    "name": "Kecepatan mL/jam",
    "description": "Menghitung laju volumetrik.",
    "formula": "Laju (mL/jam) = volume × 60 ÷ waktu (menit).",
    "limit": "Gunakan hanya volume dan durasi sesuai instruksi terapi. Verifikasi faktor tetes pada label set, pembulatan dan laju aktual; bukan rekomendasi pemberian obat.",
    "refs": [
      {
        "title": "OpenStax Clinical Nursing Skills, 13.3 Intravenous Infusion",
        "url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion"
      }
    ],
    "fields": [
      {
        "key": "volume",
        "label": "Volume cairan (total atau tersisa)",
        "unit": "mL",
        "min": 0.001,
        "max": 10000000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "hours",
        "label": "Jam",
        "unit": "jam",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number",
        "optional": true
      },
      {
        "key": "minutes",
        "label": "Menit",
        "unit": "menit",
        "min": 0,
        "max": 59,
        "step": 1,
        "type": "number",
        "optional": true
      }
    ],
    "example": {
      "volume": "500",
      "hours": "8",
      "minutes": "0"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "gcs",
    "group": "gcs",
    "name": "Glasgow Coma Scale",
    "description": "Menilai respons mata, verbal dan motorik.",
    "formula": "E 1–4 + V 1–5 + M 1–6. Total 3–15 hanya jika semua dapat dinilai.",
    "limit": "Jika ada NT (not testable), laporkan setiap komponen tanpa total. Jangan mengganti NT dengan 1. Gunakan prosedur assessment resmi.",
    "refs": [
      {
        "title": "Glasgow Coma Scale — assessment aid and FAQ",
        "url": "https://www.glasgowcomascale.org/"
      }
    ],
    "fields": [
      {
        "key": "e",
        "label": "Eye",
        "type": "select",
        "options": [
          [
            "4",
            "4 — Spontan"
          ],
          [
            "3",
            "3 — Terhadap suara"
          ],
          [
            "2",
            "2 — Terhadap tekanan"
          ],
          [
            "1",
            "1 — Tidak ada"
          ],
          [
            "NT",
            "NT — tidak dapat dinilai"
          ]
        ]
      },
      {
        "key": "v",
        "label": "Verbal",
        "type": "select",
        "options": [
          [
            "5",
            "5 — Orientasi baik"
          ],
          [
            "4",
            "4 — Bingung"
          ],
          [
            "3",
            "3 — Kata"
          ],
          [
            "2",
            "2 — Suara"
          ],
          [
            "1",
            "1 — Tidak ada"
          ],
          [
            "NT",
            "NT — tidak dapat dinilai"
          ]
        ]
      },
      {
        "key": "motor",
        "label": "Motor",
        "type": "select",
        "options": [
          [
            "6",
            "6 — Ikuti perintah"
          ],
          [
            "5",
            "5 — Lokalisasi"
          ],
          [
            "4",
            "4 — Fleksi normal"
          ],
          [
            "3",
            "3 — Fleksi abnormal"
          ],
          [
            "2",
            "2 — Ekstensi"
          ],
          [
            "1",
            "1 — Tidak ada"
          ],
          [
            "NT",
            "NT — tidak dapat dinilai"
          ]
        ]
      }
    ],
    "example": {
      "e": "4",
      "v": "5",
      "motor": "6"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "norton",
    "group": "norton",
    "name": "Norton Scale",
    "description": "Menilai lima domain risiko luka tekan.",
    "formula": "Jumlah lima domain 1–4, total 5–20. Skor ≤14 menandakan risiko menurut acuan AHRQ.",
    "limit": "Tidak menggantikan pemeriksaan kulit dan faktor risiko lain. Skor >14 tidak menyingkirkan risiko; kategori lokal bertingkat tidak tersedia.",
    "refs": [
      {
        "title": "AHRQ — Tools and Resources, Norton Scale",
        "url": "https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureulcer/tool/pu7b.html"
      }
    ],
    "fields": [
      {
        "key": "physical",
        "label": "Kondisi fisik",
        "type": "select",
        "options": [
          [
            "1",
            "1 — Sangat buruk"
          ],
          [
            "2",
            "2 — Buruk"
          ],
          [
            "3",
            "3 — Cukup"
          ],
          [
            "4",
            "4 — Baik"
          ]
        ]
      },
      {
        "key": "mental",
        "label": "Kondisi mental",
        "type": "select",
        "options": [
          [
            "1",
            "1 — Stupor"
          ],
          [
            "2",
            "2 — Bingung"
          ],
          [
            "3",
            "3 — Apatis"
          ],
          [
            "4",
            "4 — Sadar penuh (alert)"
          ]
        ]
      },
      {
        "key": "activity",
        "label": "Aktivitas",
        "type": "select",
        "options": [
          [
            "1",
            "1 — Tirah baring"
          ],
          [
            "2",
            "2 — Kursi"
          ],
          [
            "3",
            "3 — Jalan dibantu"
          ],
          [
            "4",
            "4 — Jalan mandiri"
          ]
        ]
      },
      {
        "key": "mobility",
        "label": "Mobilitas",
        "type": "select",
        "options": [
          [
            "1",
            "1 — Tidak bergerak"
          ],
          [
            "2",
            "2 — Sangat terbatas"
          ],
          [
            "3",
            "3 — Sedikit terbatas"
          ],
          [
            "4",
            "4 — Penuh"
          ]
        ]
      },
      {
        "key": "continence",
        "label": "Inkontinensia",
        "type": "select",
        "options": [
          [
            "1",
            "1 — Urine dan feses"
          ],
          [
            "2",
            "2 — Biasanya urine"
          ],
          [
            "3",
            "3 — Kadang"
          ],
          [
            "4",
            "4 — Tidak ada"
          ]
        ]
      }
    ],
    "example": {
      "physical": "2",
      "mental": "3",
      "activity": "1",
      "mobility": "2",
      "continence": "3"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa",
    "review": "AHRQ menampilkan instrumen dengan izin pemegang hak. Izin distribusi digital Ruang Ners belum terkonfirmasi; QA lokal saja."
  },
  {
    "id": "abg",
    "group": "abg",
    "name": "Analisis Gas Darah",
    "description": "Interpretasi pola asam-basa arteri berdasarkan Merck/MSD Manual, dengan analisis kompensasi dan elektrolit opsional.",
    "formula": "Henderson–Hasselbalch: pH = 6,1 + log₁₀(HCO₃ / (0,03 × PaCO₂)); PaCO₂ dalam mmHg. Winter: PaCO₂ = 1,5 × HCO₃ + 8 ± 2. Alkalosis metabolik: kenaikan PaCO₂ 0,6–0,75 per kenaikan HCO₃ 1, batas kompensasi 55 mmHg. Asidosis respiratorik: HCO₃ naik 1–2 (akut) atau 3–4 (kronik) per kenaikan PaCO₂ 10. Alkalosis respiratorik: HCO₃ turun 1–2 (akut) atau 4–5 (kronik) per penurunan PaCO₂ 10. AG = Na − Cl − HCO₃ serum; delta gap = AG − nilai AG normal, ditambahkan pada HCO₃ serum. Pada albumin rendah, batas acuan AG turun 2,5 per penurunan albumin 1 g/dL.",
    "limit": "Interpretasi edukasi, bukan diagnosis pasti atau rekomendasi terapi. pH normal tidak menyingkirkan gangguan campuran. Gunakan elektrolit serum dan HCO₃ kimia dari waktu yang relevan; tanpa elektrolit analisis belum lengkap. Durasi klinis diperlukan untuk membedakan akut dan kronik. Tidak menilai oksigenasi.",
    "refs": [
      {
        "title": "MSD Manual Professional — Acid-Base Disorders",
        "url": "https://www.msdmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-disorders?autoredirectid=37399&media=print"
      },
      {
        "title": "Merck Manual — Primary Changes and Compensations",
        "url": "https://www.merckmanuals.com/professional/multimedia/table/primary-changes-and-compensations-in-simple-acid-base-disorders"
      },
      {
        "title": "MSD Manual — Acid-Base Regulation",
        "url": "https://www.msdmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      }
    ],
    "fields": [
      {
        "key": "ph",
        "label": "pH",
        "unit": "",
        "min": 6,
        "max": 8,
        "step": "any",
        "type": "number"
      },
      {
        "key": "co2",
        "label": "PaCO₂",
        "unit": "mmHg",
        "min": 0.01,
        "max": 300,
        "step": "any",
        "type": "number"
      },
      {
        "key": "hco3",
        "label": "HCO₃",
        "unit": "mmol/L",
        "min": 0.01,
        "max": 100,
        "step": "any",
        "type": "number"
      },
      {
        "key": "na",
        "label": "Natrium serum",
        "unit": "mmol/L",
        "min": 1,
        "max": 250,
        "step": "any",
        "type": "number",
        "optional": true,
        "advanced": true
      },
      {
        "key": "cl",
        "label": "Klorida serum",
        "unit": "mmol/L",
        "min": 1,
        "max": 250,
        "step": "any",
        "type": "number",
        "optional": true,
        "advanced": true
      },
      {
        "key": "serumHco3",
        "label": "HCO₃ serum (kimia)",
        "unit": "mmol/L",
        "min": 0.01,
        "max": 100,
        "step": "any",
        "type": "number",
        "optional": true,
        "advanced": true
      },
      {
        "key": "albumin",
        "label": "Albumin",
        "unit": "g/dL",
        "min": 0.01,
        "max": 10,
        "step": "any",
        "type": "number",
        "optional": true,
        "advanced": true
      },
      {
        "key": "normalGap",
        "label": "AG normal laboratorium",
        "unit": "mmol/L",
        "min": 1,
        "max": 30,
        "step": "any",
        "type": "number",
        "optional": true,
        "advanced": true
      }
    ],
    "example": {
      "ph": "7.30",
      "co2": "30",
      "hco3": "14"
    },
    "sourceReview": "Telaah ulang R6 · Merck Manual Professional Edition · QA",
    "version": "Merck Manual Professional Edition",
    "status": "qa"
  },
  {
    "id": "osm",
    "group": "osm",
    "name": "Osmolalitas serum",
    "description": "Menghitung osmolalitas total dan efektif (tonisitas).",
    "formula": "Efektif = 2Na + glukosa/18; total = efektif + BUN/2,8 atau ureum/6 (mg/dL). Gap = nilai terukur − osmolalitas total hitung.",
    "limit": "Gunakan natrium terukur (mmol/L), glukosa dan BUN/ureum mg/dL. Hasil hitung bukan hasil pengukuran laboratorium; tidak menilai solut lain atau terapi.",
    "refs": [
      {
        "title": "Osmometer — NCBI Bookshelf, Smithline-Gardner formula",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK589659/"
      },
      {
        "title": "Hyponatremia Demystified (2023)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9993811/"
      }
    ],
    "fields": [
      {
        "key": "na",
        "label": "Natrium terukur",
        "unit": "mmol/L",
        "min": 0.01,
        "max": 300,
        "step": "any",
        "type": "number"
      },
      {
        "key": "glucose",
        "label": "Glukosa",
        "unit": "mg/dL",
        "min": 0.01,
        "max": 5000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "kind",
        "label": "Jenis hasil nitrogen",
        "type": "select",
        "options": [
          [
            "bun",
            "BUN (mg/dL)"
          ],
          [
            "urea",
            "Ureum (mg/dL)"
          ]
        ]
      },
      {
        "key": "nitrogen",
        "label": "BUN atau ureum sesuai pilihan",
        "unit": "mg/dL",
        "min": 0,
        "max": 5000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "measured",
        "label": "Osmolalitas terukur (opsional)",
        "unit": "mOsm/kg",
        "min": 0.01,
        "max": 2000,
        "step": "any",
        "type": "number",
        "optional": true
      }
    ],
    "example": {
      "na": "140",
      "glucose": "100",
      "kind": "urea",
      "nitrogen": "30"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "rass",
    "group": "rass",
    "name": "Richmond Agitation-Sedation Scale",
    "description": "Menilai tingkat agitasi dan sedasi pada pasien ICU dewasa.",
    "formula": "Satu level −5 hingga +4, tidak dijumlahkan. Nilai melalui observasi, respons suara, kemudian rangsangan fisik sesuai protokol.",
    "limit": "Tidak menggantikan pemeriksaan klinis; tidak berlaku untuk pasien dengan blok neuromuskular. Target individual berdasarkan instruksi klinis.",
    "refs": [
      {
        "title": "Sessler et al. RASS, 2002; PMID 12421743",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12421743/"
      },
      {
        "title": "Ely et al. Monitoring Sedation Status (2003)",
        "url": "https://jamanetwork.com/journals/jama/fullarticle/196696"
      }
    ],
    "fields": [
      {
        "key": "score",
        "label": "Level hasil observasi",
        "type": "select",
        "options": [
          [
            "4",
            "+4 — agresif, membahayakan"
          ],
          [
            "3",
            "+3 — sangat gelisah, menarik alat"
          ],
          [
            "2",
            "+2 — gerak non-tujuan, melawan ventilator"
          ],
          [
            "1",
            "+1 — gelisah tanpa agresi"
          ],
          [
            "0",
            "0 — sadar dan tenang"
          ],
          [
            "-1",
            "−1 — kontak mata terhadap suara >10 detik"
          ],
          [
            "-2",
            "−2 — kontak mata terhadap suara kurang dari 10 detik"
          ],
          [
            "-3",
            "−3 — bergerak terhadap suara tanpa kontak mata"
          ],
          [
            "-4",
            "−4 — respons fisik saja"
          ],
          [
            "-5",
            "−5 — tidak merespons suara atau rangsangan fisik"
          ]
        ]
      }
    ],
    "example": {
      "score": "-1"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa",
    "review": "Rujukan Sessler 2002 dan Ely 2003; verifikasi izin distribusi digital."
  },
  {
    "id": "map",
    "group": "map",
    "name": "Mean Arterial Pressure",
    "description": "Menghitung rata-rata tekanan arteri dari tekanan darah sistolik dan diastolik.",
    "formula": "MAP = (SBP + 2 × DBP) ÷ 3.",
    "limit": "MAP hitung merupakan pendekatan, terutama pada frekuensi jantung biasa; tidak menggantikan pengukuran hemodinamik atau target individual.",
    "refs": [
      {
        "title": "DeMers & Wachs. Physiology, Mean Arterial Pressure",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK538226/"
      }
    ],
    "fields": [
      {
        "key": "sbp",
        "label": "Sistolik",
        "unit": "mmHg",
        "min": 0.01,
        "max": 500,
        "step": "any",
        "type": "number"
      },
      {
        "key": "dbp",
        "label": "Diastolik",
        "unit": "mmHg",
        "min": 0.01,
        "max": 500,
        "step": "any",
        "type": "number"
      }
    ],
    "example": {
      "sbp": "120",
      "dbp": "80"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "bmi",
    "group": "bmi",
    "name": "IMT Asia-Pasifik",
    "description": "Menghitung indeks massa tubuh dewasa berdasarkan berat dan tinggi badan.",
    "formula": "IMT = BB (kg) ÷ TB (m)². <18,5 kurang; 18,5–<23 normal; 23–<25 overweight; 25–<30 obesitas I; ≥30 obesitas II.",
    "limit": "Versi Asia-Pacific 2000, bukan batas global WHO. Tidak sesuai untuk anak atau kehamilan; edema/asites dan komposisi tubuh dapat mengganggu interpretasi.",
    "refs": [
      {
        "title": "WHO WPRO — The Asia-Pacific perspective (2000)",
        "url": "https://library.wpro.who.int/cgi-bin/koha/opac-detail.pl?biblionumber=5128"
      },
      {
        "title": "Penerapan klasifikasi WPRO 2000 — Scientific Reports 2022",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8770619/"
      }
    ],
    "fields": [
      {
        "key": "weight",
        "label": "Berat badan",
        "unit": "kg",
        "min": 0.01,
        "max": 1000,
        "step": "any",
        "type": "number"
      },
      {
        "key": "height",
        "label": "Tinggi badan",
        "unit": "cm",
        "min": 0.01,
        "max": 300,
        "step": "any",
        "type": "number"
      }
    ],
    "example": {
      "weight": "65",
      "height": "165"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa"
  },
  {
    "id": "douglas",
    "group": "douglas",
    "name": "Douglas — kebutuhan per shift",
    "description": "Menghitung kebutuhan perawat berdasarkan jumlah pasien pada tiga tingkat ketergantungan yang sudah dinilai.",
    "formula": "Pagi = 0,17M + 0,27P + 0,36T; sore = 0,14M + 0,15P + 0,30T; malam = 0,07M + 0,10P + 0,20T.",
    "limit": "Hasil perhitungan per shift, bukan formasi pegawai. Minimal 1–2 jam/24 jam (dominan mandiri, bantuan terbatas); partial 3–4 jam (bantuan sebagian ADL, pengawasan lebih sering); total 5–6 jam (bantuan sebagian besar/seluruh ADL dan pemantauan intensif). Petugas menentukan kategori dari penilaian klinis, bukan satu indikator atau skor Barthel. Pembulatan ke atas per shift ditampilkan sebagai simulasi kebutuhan bilangan utuh, bukan standar staffing; sesuaikan acuity, kompetensi, beban tidak langsung dan kebijakan unit.",
    "refs": [
      {
        "title": "Panduan pengkajian manajemen keperawatan — LMS SPADA",
        "url": "https://lmsspada.kemdiktisaintek.go.id/pluginfile.php/149657/mod_resource/content/2/panduan%20pengkajian%20manajemen%20keperawatan.pdf"
      },
      {
        "title": "Manajemen Kepemimpinan dalam Praktek Keperawatan — sumber RSUD Kanujoso",
        "url": "https://rsudkanujoso.kaltimprov.go.id/storage/buku/file/TeOEtiK2m3O8VukCKzaXAC9NehIogBtNJVEgcAfM.pdf"
      }
    ],
    "fields": [
      {
        "key": "minimal",
        "label": "Jumlah minimal care",
        "unit": "pasien",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number"
      },
      {
        "key": "partial",
        "label": "Jumlah partial care",
        "unit": "pasien",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number"
      },
      {
        "key": "total",
        "label": "Jumlah total care",
        "unit": "pasien",
        "min": 0,
        "max": 10000,
        "step": 1,
        "type": "number"
      }
    ],
    "example": {
      "minimal": "8",
      "partial": "10",
      "total": "6"
    },
    "sourceReview": "Telaah sumber 9 Desember 2026 · QA",
    "version": "Referensi instrumen",
    "status": "qa",
    "review": "Rujukan pembelajaran manajemen keperawatan; bukan standar jumlah minimal legal atau otomatis."
  }
];
groups.push(...enhancementGroups);
tools.push(...enhancementTools);
export const infusionFluids=['NaCl 0,9%','Ringer Laktat (RL)','D5%','D5% ½ NS','D5% NS','NaCl 0,45%','Ringer Asetat (RA)','Lainnya'];
for(const t of tools.filter(t=>t.group==='infusion'))t.fields.unshift({key:'fluid',label:'Jenis cairan',type:'select',optional:true,options:infusionFluids.map(x=>[x,x])},{key:'fluidOther',label:'Nama cairan lainnya',type:'text',when:['fluid','Lainnya']});
export const byTool=id=>tools.find(t=>t.id===id);
