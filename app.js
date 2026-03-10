/* ═══════════════════════════════════════════════
   UTM Timetable Generator — data.js
   Re-parsed with correct slot durations
   Total courses: 143
═══════════════════════════════════════════════ */

const COURSES = {
  "BIC10003": {
    "name": "FUNDAMENTAL MATHEMATICS FOR COMPUTER SCIENCE",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sitihajara",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC10103": {
    "name": "STRUKTUR DISKRIT",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC10203": {
    "name": "ALGORITMA DAN PENGATURCARAAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sfadzlun",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S6 K",
          "type": "Lecture",
          "lecturer": "I-suriati",
          "venue": "I-BT2"
        }
      ],
      "S6": [
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sfadzlun",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S6 K",
          "type": "Lecture",
          "lecturer": "I-suriati",
          "venue": "I-BT2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC10204": {
    "name": "ALGORITMA DAN PENGATURCARAAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC10303": {
    "name": "ALGEBRA",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sitihajara",
          "venue": "I-BT4"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 T",
          "type": "Tutorial",
          "lecturer": "I-sitihajara",
          "venue": "I-BT3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC10403": {
    "name": "STRUKTUR DATA",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "01:00 - 02:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nordiana",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nordiana",
          "venue": "I-MKK-ARA"
        }
      ],
      "S2": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "01:00 - 02:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nordiana",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-nordiana",
          "venue": "I-MKK-ARAS 2"
        }
      ],
      "S5": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "01:00 - 02:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nordiana",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-zarin",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S6": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "01:00 - 02:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nordiana",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S6 A",
          "type": "Lab/Amali",
          "lecturer": "I-zarin",
          "venue": "I-MFD-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC10404": {
    "name": "STRUKTUR DATA",
    "sections": {
      "S9": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "05:00 - 06:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-liyap",
          "venue": "I-MKK-ARA"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC10503": {
    "name": "SENIBINA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC10603": {
    "name": "STATISTIK",
    "sections": {
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-radiah",
          "venue": "I-BT3"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-radiah",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC20803": {
    "name": "SISTEM PENGOPERASIAN",
    "sections": {
      "S5": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-suhaimiabd",
          "venue": "I-BT3"
        },
        {
          "day": "Thursday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-suhaimiabd",
          "venue": "I-ARUBA-A"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC20904": {
    "name": "PENGATURCARAAN BERORIENTASIKAN OBJEK",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurafiqah",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurafiqah",
          "venue": "I-MPI-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC21003": {
    "name": "ANALISA DAN REKA BENTUK SISTEM",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-BT4"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-faradila",
          "venue": "I-MFD-ARA"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-BT4"
        }
      ],
      "S5": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-BT4"
        },
        {
          "day": "Thursday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-yusliza",
          "venue": "I-MKP-ARA"
        }
      ],
      "S7": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-BT4"
        },
        {
          "day": "Thursday",
          "time_start": "05:00 - 06:00",
          "time_end": "08:00 - 09:00 (eve)",
          "duration": 3,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-hanifah",
          "venue": "I-MGA-ARA"
        }
      ],
      "S8": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "02:00 - 03:00",
          "duration": 6,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-BT4"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00 (eve)",
          "time_end": "10:00 - 11:00 (eve)",
          "duration": 2,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-hanifah",
          "venue": "I-MGA-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC21102": {
    "name": "ETIKA PROFESIONAL DAN KESELAMATAN PEKERJAAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC21203": {
    "name": "PEMBANGUNAN WEB",
    "sections": {
      "S7": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-noraziah",
          "venue": "I-BT4"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-noraziah",
          "venue": "I-MM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIC21303": {
    "name": "RANGKAIAN KOMPUTER",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-zana",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-rahmi",
          "venue": "I-CISCO-AR"
        }
      ],
      "S3": [
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-zana",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "07:00 - 08:00",
          "time_end": "10:00 - 11:00 (eve)",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-nasar",
          "venue": "I-CISCO-AR"
        }
      ],
      "S4": [
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-zana",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "07:00 - 08:00",
          "time_end": "10:00 - 11:00 (eve)",
          "duration": 3,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-nasar",
          "venue": "I-CISCO-ARAS 2"
        }
      ],
      "S5": [
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-zana",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-zana",
          "venue": "I-CISCO-ARA"
        }
      ],
      "S8": [
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-zana",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-shamsulk",
          "venue": "I-CISCO-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC21404": {
    "name": "PANGKALAN DATA",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-zana",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S2": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "05:00 - 06:00",
          "time_end": "09:00 - 10:00 (eve)",
          "duration": 4,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-zana",
          "venue": "I-ISYS-ARAS"
        }
      ],
      "S3": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-rabatul",
          "venue": "I-MKP-ARA"
        }
      ],
      "S4": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-rabatul",
          "venue": "I-MKP-ARAS 1"
        }
      ],
      "S5": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-xhtay",
          "venue": "I-MSK-ARAS 3"
        }
      ],
      "S7": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-rsyazwani",
          "venue": "I-MRM-ARAS 0"
        }
      ],
      "S8": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-rsyazwani",
          "venue": "I-MRM-ARAS 0"
        }
      ],
      "S9": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-rabatul",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-xhtay",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "01:00 - 02:00",
          "duration": 5,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-liyap",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "07:00 - 08:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rsyazwani",
          "venue": "I-PERP-BT9-GS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC22003": {
    "name": "INTERAKSI MANUSIA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC31502": {
    "name": "KREATIVITI DAN INOVASI",
    "sections": {
      "S2": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-ysuhaila",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-PERP-BT8-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-farhan",
          "venue": "I-PERP-BT8-GS"
        }
      ],
      "S3": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-ysuhaila",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-PERP-BT8-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-farhan",
          "venue": "I-PERP-BT8-GS"
        }
      ],
      "S7": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-ysuhaila",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-PERP-BT8-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-farhan",
          "venue": "I-PERP-BT8-GS"
        }
      ],
      "S8": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-ysuhaila",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-ezak",
          "venue": "I-PERP-BT8-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-farhan",
          "venue": "I-PERP-BT8-GS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC31602": {
    "name": "PROJEK SARJANA MUDA I",
    "sections": {
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-yusliza",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-halina",
          "venue": "I-BT4"
        }
      ],
      "S7": [
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-yusliza",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-halina",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIC31704": {
    "name": "PROJEK SARJANA MUDA II",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC31802": {
    "name": "KEUSAHAWANAN SIBER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIC31903": {
    "name": "TEKNOKEUSAHAWANAN",
    "sections": {
      "S7": [
        {
          "day": "Tuesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-deden",
          "venue": "I-BT3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIE10103": {
    "name": "PRINSIP KEJURUTERAAN PERISIAN",
    "sections": {
      "S3": [
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-norhanim",
          "venue": "I-BT2"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-norhanim",
          "venue": "I-MP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIE20103": {
    "name": "KEJURUTERAAN KEPERLUAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIE20203": {
    "name": "REKA BENTUK PERISIAN",
    "sections": {
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-norhanim",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-norhanim",
          "venue": "I-MPPER-ARA"
        }
      ],
      "S4": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-norhanim",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-nrliyana",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIE20303": {
    "name": "ALGORITMA DAN KEKOMPLEKSAN",
    "sections": {
      "S3": [
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-samad",
          "venue": "I-AUDITORI"
        },
        {
          "day": "Monday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-samad",
          "venue": "I-MSD-ARAS"
        }
      ],
      "S4": [
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-samad",
          "venue": "I-AUDITORI"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-samad",
          "venue": "I-MSK-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIE20404": {
    "name": "PENGATURCARAAN VISUAL",
    "sections": {
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "05:00 - 06:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-zanes",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-zanes",
          "venue": "I-MSK-ARA"
        }
      ],
      "S4": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "05:00 - 06:00",
          "duration": 5,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-zanes",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-zanes",
          "venue": "I-MSK-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIE30503": {
    "name": "PENGURUSAN PROJEK PERISIAN",
    "sections": {
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-noraini",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-noraini",
          "venue": "I-MPPER-AR"
        }
      ],
      "S4": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-noraini",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-noraini",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIE30803": {
    "name": "PENGUJIAN PERISIAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIE33003": {
    "name": "KESELAMATAN KEJURUTERAAN PERISIAN",
    "sections": {
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-ruhaya",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-ruhaya",
          "venue": "I-ISYS-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIE33103": {
    "name": "PENGATURCARAAN DOTNET",
    "sections": {
      "S5": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-shahreen",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "04:00 - 05:00",
          "duration": 2,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-shahreen",
          "venue": "I-MPI-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIE33503": {
    "name": "TOPIK-TOPIK KHAS KEJURUTERAAN PERISIAN",
    "sections": {
      "S3": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-hamdi",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-hamdi",
          "venue": "I-ISYS-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIK10103": {
    "name": "PRINSIP KEJURUTERAAN PERISIAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIK10203": {
    "name": "ALGORITMA DAN PENGATURCARAAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIK10303": {
    "name": "SENIBINA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIK10403": {
    "name": "ANALISIS DAN REKABENTUK SISTEM",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-hanani",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S2": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-hanani",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-hanani",
          "venue": "I-MP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIK10503": {
    "name": "PEMBANGUNAN PERISIAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ariffin",
          "venue": "I-FSKTM-BS1"
        }
      ],
      "S2": [
        {
          "day": "Tuesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ariffin",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-ariffin",
          "venue": "I-MKP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIK10602": {
    "name": "STRUKTUR DISKRIT",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurezayana",
          "venue": "I-FSKTM-BS1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIK10703": {
    "name": "SISTEM PENGOPERASIAN",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-abdullahm",
          "venue": "I-PERP-BT1-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-abdullahm",
          "venue": "I-ARUBA-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIK10803": {
    "name": "KEJURUTERAAN KEPERLUAN",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ruhaya",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-ruhaya",
          "venue": "I-MKP-ARAS 1"
        }
      ],
      "S2": [
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ruhaya",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Monday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-ruhaya",
          "venue": "I-MKP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIK10903": {
    "name": "STRUKTUR DATA",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-halid",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-halid",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-halid",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Tuesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-halid",
          "venue": "I-MP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIK20503": {
    "name": "Jaminan Kualiti Perisian",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ysuhaila",
          "venue": "I-BT4"
        },
        {
          "day": "Monday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-ysuhaila",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIK20703": {
    "name": "ETIKA PROFESIONAL DAN KESELAMATAN PEKERJAAN",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rozita",
          "venue": "I-BT1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIK20803": {
    "name": "KREATIVITI DAN INOVASI",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIK30603": {
    "name": "PENGATURCARAAN DOTNET",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIK31003": {
    "name": "SPECIAL TOPICS IN SOFTWARE ENGINEERING",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-halid",
          "venue": "I-BT1"
        },
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-halid",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIM10103": {
    "name": "ASAS PENGKOMPUTERAN MULTIMEDIA",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM10203": {
    "name": "TEKNOLOGI AUDIO DAN VIDEO DIGITAL",
    "sections": {
      "S7": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-azizanis",
          "venue": "I-PERP-BT8-"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-azizanis",
          "venue": "I-MM-ARAS 0"
        }
      ],
      "S8": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-azizanis",
          "venue": "I-PERP-BT8-"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-azizanis",
          "venue": "I-MM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIM10603": {
    "name": "GRAFIK KOMPUTER",
    "sections": {
      "S7": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-nhaniza",
          "venue": "I-PERP-BT8"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-ezak",
          "venue": "I-MM-ARAS 0"
        }
      ],
      "S8": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-nhaniza",
          "venue": "I-PERP-BT8"
        },
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-ezak",
          "venue": "I-MM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIM20404": {
    "name": "SISTEM DAN APLIKASI MULTIMEDIA",
    "sections": {
      "S7": [
        {
          "day": "Wednesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-rahayu",
          "venue": "I-AUDITORIUM"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-rahayu",
          "venue": "I-MGA-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIM20603": {
    "name": "GRAFIK KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM20703": {
    "name": "ANIMASI KOMPUTER",
    "sections": {
      "S7": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-fakri",
          "venue": "I-PERP-BT6-"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-fakri",
          "venue": "I-MRM-ARAS"
        }
      ],
      "S8": [
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-fakri",
          "venue": "I-PERP-BT6-"
        },
        {
          "day": "Wednesday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-fakri",
          "venue": "I-MRM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIM20903": {
    "name": "PEMBANGUNAN PERISIAN MULTIMEDIA",
    "sections": {
      "S7": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-halina",
          "venue": "I-BT3"
        },
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-halina",
          "venue": "I-MRM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIM30503": {
    "name": "INTERAKSI MANUSIA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM30603": {
    "name": "PEMBANGUNAN APLIKASI MUDAH ALIH",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM30702": {
    "name": "PENGURUSAN PROJEK MULTIMEDIA",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM30703": {
    "name": "PENGURUSAN PROJEK MULTIMEDIA",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM30803": {
    "name": "REALITI MAYA",
    "sections": {
      "S7": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-samihah",
          "venue": "I-PERP-BT9"
        },
        {
          "day": "Tuesday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-samihah",
          "venue": "I-MRM-ARAS 0"
        }
      ],
      "S8": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S8 K",
          "type": "Lecture",
          "lecturer": "I-samihah",
          "venue": "I-PERP-BT9"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-samihah",
          "venue": "I-MRM-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIM33103": {
    "name": "PEMBANGUNAN PERMAINAN KOMPUTER",
    "sections": {
      "S7": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-fakri",
          "venue": "I-BT3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIM33203": {
    "name": "PEMPROSESAN IMEJ",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIM33403": {
    "name": "TEKNOLOGI KESELAMATAN MULTIMEDIA",
    "sections": {
      "S7": [
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-norasri",
          "venue": "I-BT2"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-norasri",
          "venue": "I-MGA-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIM33603": {
    "name": "TOPIK-TOPIK KHAS PENGKOMPUTERAN MULTIMEDIA",
    "sections": {
      "S7": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-suriati",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-suriati",
          "venue": "I-MM-ARAS 0"
        }
      ],
      "S8": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-suriati",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S8 A",
          "type": "Lab/Amali",
          "lecturer": "I-suriati",
          "venue": "I-MM-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIM33703": {
    "name": "TEKNOLOGI VIDEO DIGITAL",
    "sections": {
      "S7": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S7 K",
          "type": "Lecture",
          "lecturer": "I-azizanis",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S7 A",
          "type": "Lab/Amali",
          "lecturer": "I-azizanis",
          "venue": "I-MGA-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIS10103": {
    "name": "ASAS KESELAMATAN MAKLUMAT",
    "sections": {
      "S2": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-zubaile",
          "venue": "I-AUDITORI"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-zubaile",
          "venue": "I-C12-101-"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIS20303": {
    "name": "KESELAMATAN WEB",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-khairulm",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-hairuln",
          "venue": "I-PERP-BT5"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-khairulm",
          "venue": "I-CISCO-ARA"
        }
      ],
      "S13": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-khairulm",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-hairuln",
          "venue": "I-PERP-BT5"
        },
        {
          "day": "Thursday",
          "time_start": "07:00 - 08:00",
          "time_end": "10:00 - 11:00 (eve)",
          "duration": 3,
          "section": "S13 A",
          "type": "Lab/Amali",
          "lecturer": "I-hairuln",
          "venue": "I-MTW-ARA"
        }
      ],
      "S2": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-khairulm",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-hairuln",
          "venue": "I-PERP-BT5"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-khairulm",
          "venue": "I-MKK-ARAS"
        }
      ],
      "S5": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-khairulm",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-hairuln",
          "venue": "I-PERP-BT5"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-hairuln",
          "venue": "I-MTW-ARA"
        }
      ],
      "S9": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-khairulm",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-hairuln",
          "venue": "I-PERP-BT5"
        },
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "04:00 - 05:00",
          "duration": 4,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-khairulm",
          "venue": "I-MKK-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS20403": {
    "name": "KRIPTOGRAFI",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sofianajwa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-sofianajwa",
          "venue": "I-MKK-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIS20404": {
    "name": "KRIPTOGRAFI",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "06:00 - 07:00",
          "duration": 5,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurziadah",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurziadah",
          "venue": "I-MFD-ARAS"
        }
      ],
      "S2": [
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "06:00 - 07:00",
          "duration": 5,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurziadah",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurziadah",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S9": [
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "06:00 - 07:00",
          "duration": 5,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurziadah",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurziadah",
          "venue": "I-MKK-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS20503": {
    "name": "KESELAMATAN PERISIAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-hidayahar",
          "venue": "I-B8-T2-GS"
        }
      ],
      "S9": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-hidayahar",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-hidayahar",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS30603": {
    "name": "KESELAMATAN PENGKOMPUTERAN MUDAH ALIH DAN TANPA WAYAR",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIS30703": {
    "name": "PENGURUSAN PROJEK KESELAMATAN MAKLUMAT",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-azma",
          "venue": "I-CISCO-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIS30803": {
    "name": "JENAYAH KOMPUTER DAN FORENSIK DIGITAL",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S10 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-azma",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S10": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S10 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S10 A",
          "type": "Lab/Amali",
          "lecturer": "I-norbakiah",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S2": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S10 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-azma",
          "venue": "I-MKP-ARA"
        }
      ],
      "S9": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S10 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-PERP-BT1"
        },
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-norbakiah",
          "venue": "I-MFD-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS30903": {
    "name": "KESELAMATAN KOMUNIKASI DAN RANGKAIAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIS33103": {
    "name": "KEJURUTERAAN KESELAMATAN KORPORAT",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "02:00 - 03:00",
          "time_end": "04:00 - 05:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-norbakiah",
          "venue": "I-MKK-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIS33203": {
    "name": "PIAWAIAN KESELAMATAN MAKLUMAT",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-C12-101-G"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rahmi",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-rahmi",
          "venue": "I-MFD-ARAS 2"
        }
      ],
      "S2": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-norbakiah",
          "venue": "I-C12-101-G"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rahmi",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-norbakiah",
          "venue": "I-MFD-ARA"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS33303": {
    "name": "KESELAMATAN INFRASTRUKTUR KRITIKAL",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIS33403": {
    "name": "TOPIK-TOPIK KHAS KESELAMATAN MAKLUMAT",
    "sections": {
      "S2": [
        {
          "day": "Thursday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-feresa",
          "venue": "I-AUDITORI"
        },
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-feresa",
          "venue": "I-ISYS-ARAS 1"
        }
      ],
      "S9": [
        {
          "day": "Thursday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-feresa",
          "venue": "I-AUDITORI"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-feresa",
          "venue": "I-C12-101-"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIS33703": {
    "name": "PENILAIAN DAN PENGUJIAN KESELAMATAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-malik",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-malik",
          "venue": "I-ISYS-ARAS"
        }
      ],
      "S9": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S9 K",
          "type": "Lecture",
          "lecturer": "I-malik",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-malik",
          "venue": "I-MKK-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT10103": {
    "name": "KEJURUTERAAN PERISIAN",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nazri",
          "venue": "I-PERP-BT5-GS"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nazri",
          "venue": "I-MP-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT10303": {
    "name": "PENGATURCARAAN KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT10703": {
    "name": "STRUKTUR DATA DAN ALGORITMA",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-azah",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-azah",
          "venue": "I-ISYS-ARA"
        }
      ],
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "04:00 - 05:00",
          "time_end": "07:00 - 08:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-azah",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdfirdaus",
          "venue": "I-ISYS-ARA"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT11003": {
    "name": "STRUKTUR DISKRIT",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdfirdaus",
          "venue": "I-BT4"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 T",
          "type": "Tutorial",
          "lecturer": "I-mdfirdaus",
          "venue": "I-BT3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT11203": {
    "name": "PRINSIP TEKNOLOGI MAKLUMAT",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT11603": {
    "name": "STATISTIK",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-radiah",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-radiah",
          "venue": "I-MSK-ARAS"
        }
      ],
      "S2": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-radiah",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-radiah",
          "venue": "I-MSK-ARAS 3"
        }
      ],
      "S3": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-radiah",
          "venue": "I-FSKTM-BS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-radiah",
          "venue": "I-MSK-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20103": {
    "name": "ANALISIS REKABENTUK SISTEM",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rozlini",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-rozlini",
          "venue": "I-ISYS-ARAS"
        }
      ],
      "S3": [
        {
          "day": "Monday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rozlini",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-rozlini",
          "venue": "I-ISYS-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20303": {
    "name": "SENIBINA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT20403": {
    "name": "SISTEM PENGOPERASIAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdshukri",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdshukri",
          "venue": "I-ARUBA-ARAS 2"
        }
      ],
      "S2": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdshukri",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdshukri",
          "venue": "I-ARUBA-ARAS 2"
        }
      ],
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdshukri",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdshukri",
          "venue": "I-ARUBA-ARAS 2"
        }
      ],
      "S4": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdshukri",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdshukri",
          "venue": "I-ARUBA-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20502": {
    "name": "KREATIVITI & INOVASI",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT20603": {
    "name": "PENGATURCARAAN BERORIENTASIKAN OBJEK",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-yana",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-yana",
          "venue": "I-MP-ARAS"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-yana",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-yana",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-yana",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-yana",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S4": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-yana",
          "venue": "I-AUDITORIU"
        },
        {
          "day": "Thursday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-yana",
          "venue": "I-MP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20703": {
    "name": "RANGKAIAN DAN KOMUNIKASI DATA",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-firkhan",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-firkhan",
          "venue": "I-CISCO-ARA"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-firkhan",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-firkhan",
          "venue": "I-CISCO-ARA"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-firkhan",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-firkhan",
          "venue": "I-CISCO-ARAS 2"
        }
      ],
      "S4": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-firkhan",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-firkhan",
          "venue": "I-CISCO-ARAS 2"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20803": {
    "name": "SISTEM PANGKALAN DATA",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-shahdatun",
          "venue": "I-BT1"
        },
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-mnazim",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S3 K",
          "type": "Lecture",
          "lecturer": "I-shahdatun",
          "venue": "I-BT1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT20903": {
    "name": "KECERDASAN BUATAN",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-norlida",
          "venue": "I-BT4"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-norlida",
          "venue": "I-MSD-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT21202": {
    "name": "ETIKA PROFESIONAL DAN KESELAMATAN PEKERJAAN",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-helmy",
          "venue": "I-BT2"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT21303": {
    "name": "INTERAKSI MANUSIA KOMPUTER",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT21403": {
    "name": "ASAS KESELAMATAN MAKLUMAT",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-shamsulm",
          "venue": "I-BT1"
        },
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-shamsulm",
          "venue": "I-MKK-ARAS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT21503": {
    "name": "PEMBANGUNAN WEB",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-feresa",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "02:00 - 03:00",
          "duration": 4,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-feresa",
          "venue": "I-C12-101-GS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT22103": {
    "name": "TEKNOLOGI SISTEM BERSEPADU",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT8-"
        },
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nasar",
          "venue": "I-C12-101-GS"
        }
      ],
      "S2": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nasar",
          "venue": "I-PERP-BT8-"
        },
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-nasar",
          "venue": "I-C12-101-G"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT22203": {
    "name": "RANGKAIAN LANJUTAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT22303": {
    "name": "PENGURUSAN MAKLUMAT",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-noramalina",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Thursday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-noramalina",
          "venue": "I-MPPER-ARAS 1"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-noramalina",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-noramalina",
          "venue": "I-MPPER-ARAS 1"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-noramalina",
          "venue": "I-PERP-BT9-"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-noramalina",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT22403": {
    "name": "PARADIGMA SISTEM",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-aizi",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-aizi",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S2": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-aizi",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Wednesday",
          "time_start": "03:00 - 04:00",
          "time_end": "05:00 - 06:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-aizi",
          "venue": "I-MP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT30303": {
    "name": "SISTEM BANTUAN KEPUTUSAN",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-noramalina",
          "venue": "I-PERP-BT6-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "10:00 - 11:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-noramalina",
          "venue": "I-MSD-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT30403": {
    "name": "PENGURUSAN PROJEK",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT30502": {
    "name": "PERANCANGAN SUMBER ENTERPRISE",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT30503": {
    "name": "PERANCANGAN SUMBER ENTERPRISE",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-shahdatun",
          "venue": "I-BT2"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-shahdatun",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT30603": {
    "name": "PENGURUSAN PERHUBUNGAN PELANGGAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT30803": {
    "name": "SISTEM MAKLUMAT PENGURUSAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT31502": {
    "name": "KEUSAHAWANAN KREATIVITI DAN INOVASI",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-aminy",
          "venue": "I-PERP-BT8-GS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT33603": {
    "name": "PERLOMBONGAN DATA",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT33703": {
    "name": "PEMBANGUNAN SISTEM FUZZY",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-azizulr",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-norlida",
          "venue": "I-MSD-ARAS"
        }
      ],
      "S2": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-azizulr",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "02:00 - 03:00",
          "time_end": "04:00 - 05:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-azizulr",
          "venue": "I-MSD-ARAS 0"
        }
      ],
      "S3": [
        {
          "day": "Friday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-azizulr",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-azizulr",
          "venue": "I-MSD-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT33803": {
    "name": "PENGATURCARAAN JAVA",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "02:00 - 03:00",
          "time_end": "06:00 - 07:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdzaki",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "02:00 - 03:00",
          "time_end": "06:00 - 07:00",
          "duration": 4,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdzaki",
          "venue": "I-ISYS-ARA"
        }
      ],
      "S2": [
        {
          "day": "Monday",
          "time_start": "02:00 - 03:00",
          "time_end": "06:00 - 07:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdzaki",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdzaki",
          "venue": "I-MP-ARAS 1"
        }
      ],
      "S4": [
        {
          "day": "Monday",
          "time_start": "02:00 - 03:00",
          "time_end": "06:00 - 07:00",
          "duration": 4,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-mdzaki",
          "venue": "I-B8-T1-GS"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-mdzaki",
          "venue": "I-MKP-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT33902": {
    "name": "KEUSAHAWANAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT34002": {
    "name": "PROJEK SARJANA MUDA I",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nureize",
          "venue": "I-B8-T1-GS"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIT34103": {
    "name": "Pembangunan Aplikasi Mudah Alih",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-haziqr",
          "venue": "I-MPPER-AR"
        }
      ],
      "S3": [
        {
          "day": "Tuesday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-haziqr",
          "venue": "I-MPPER-ARAS 1"
        }
      ],
      "S4": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S4 A",
          "type": "Lab/Amali",
          "lecturer": "I-haziqr",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT34303": {
    "name": "PEMBELAJARAN MESIN",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-shuhaida",
          "venue": "I-B8-T2-GS"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-shuhaida",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Monday",
          "time_start": "04:00 - 05:00",
          "time_end": "06:00 - 07:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-mnazim",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIT34403": {
    "name": "PEMBELAJARAN MENDALAM",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIT34503": {
    "name": "SAINS DATA",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-suziyanti",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-rozita",
          "venue": "I-MM-ARAS"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-suziyanti",
          "venue": "I-B8-T2-GS"
        }
      ],
      "S3": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S2 K",
          "type": "Lecture",
          "lecturer": "I-suziyanti",
          "venue": "I-B8-T2-GS"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S3 A",
          "type": "Lab/Amali",
          "lecturer": "I-suziyanti",
          "venue": "I-MSD-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIW10103": {
    "name": "ASAS TEKNOLOGI WEB",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIW10203": {
    "name": "APLIKASI WEB",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIW20303": {
    "name": "REKABENTUK WEB",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurulaswa",
          "venue": "I-MPI-ARAS 3"
        }
      ],
      "S10": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Tuesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S10 A",
          "type": "Lab/Amali",
          "lecturer": "I-xhtay",
          "venue": "I-MTW-ARAS 3"
        }
      ],
      "S2": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Thursday",
          "time_start": "05:00 - 06:00",
          "time_end": "07:00 - 08:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurulaswa",
          "venue": "I-MPI-ARAS 3"
        }
      ],
      "S5": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Friday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-hana",
          "venue": "I-MPI-ARAS 3"
        }
      ],
      "S6": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S6 A",
          "type": "Lab/Amali",
          "lecturer": "I-hana",
          "venue": "I-MPI-ARAS"
        }
      ],
      "S9": [
        {
          "day": "Wednesday",
          "time_start": "11:00 - 12:00",
          "time_end": "12:00 - 01:00",
          "duration": 1,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-hana",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "02:00 - 03:00",
          "time_end": "05:00 - 06:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurulaswa",
          "venue": "I-PERP-BT1-"
        },
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "02:00 - 03:00",
          "duration": 2,
          "section": "S9 A",
          "type": "Lab/Amali",
          "lecturer": "I-xhtay",
          "venue": "I-MTW-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIW20404": {
    "name": "TEKNOLOGI SERVIS WEB",
    "sections": {
      "S5": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "01:00 - 02:00",
          "duration": 3,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-rosmamalmi",
          "venue": "I-PERP-BT10-GS"
        },
        {
          "day": "Thursday",
          "time_start": "11:00 - 12:00",
          "time_end": "01:00 - 02:00",
          "duration": 2,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-rosmamalmi",
          "venue": "I-MTW-ARA"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIW20503": {
    "name": "PENGATURCARAAN DOTNET",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurafiqah",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Thursday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S1 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurafiqah",
          "venue": "I-MPI-ARAS 3"
        }
      ],
      "S2": [
        {
          "day": "Tuesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurafiqah",
          "venue": "I-PERP-BT5-"
        },
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S2 A",
          "type": "Lab/Amali",
          "lecturer": "I-nurafiqah",
          "venue": "I-MPPER-ARAS 1"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIW30503": {
    "name": "PENGURUSAN PROJEK WEB",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIW33003": {
    "name": "SISTEM PENGURUSAN KANDUNGAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIW33103": {
    "name": "PANGKALAN DATA TERAGIH",
    "sections": {},
    "hasMultipleSections": false
  },
  "BIW33403": {
    "name": "PENGKOMPUTERAN PERVASIF",
    "sections": {
      "S5": [
        {
          "day": "Monday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S5 K",
          "type": "Lecture",
          "lecturer": "I-suhaimiabd",
          "venue": "I-PERP-BT8-GS"
        },
        {
          "day": "Tuesday",
          "time_start": "08:00 - 09:00",
          "time_end": "12:00 - 01:00",
          "duration": 4,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-suhaimiabd",
          "venue": "I-MPI-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "BIW33503": {
    "name": "TOPIK-TOPIK KHAS TEKNOLOGI WEB",
    "sections": {
      "S13": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-zuraidin",
          "venue": "I-PERP-BT6"
        }
      ],
      "S6": [
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-zuraidin",
          "venue": "I-PERP-BT6"
        },
        {
          "day": "Friday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S6 A",
          "type": "Lab/Amali",
          "lecturer": "I-zuraidin",
          "venue": "I-ISYS-ARA"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIW33703": {
    "name": "PENGKOMPUTERAN AWAN",
    "sections": {
      "S13": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-zuraidin",
          "venue": "I-BT2"
        },
        {
          "day": "Tuesday",
          "time_start": "03:00 - 04:00",
          "time_end": "06:00 - 07:00",
          "duration": 3,
          "section": "S13 A",
          "type": "Lab/Amali",
          "lecturer": "I-zuraidin",
          "venue": "I-MPI-ARAS 3"
        }
      ],
      "S6": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S13 K",
          "type": "Lecture",
          "lecturer": "I-zuraidin",
          "venue": "I-BT2"
        },
        {
          "day": "Tuesday",
          "time_start": "01:00 - 02:00",
          "time_end": "03:00 - 04:00",
          "duration": 2,
          "section": "S6 A",
          "type": "Lab/Amali",
          "lecturer": "I-tajudin",
          "venue": "I-MTW-ARAS 3"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BIW33803": {
    "name": "INTERNET OF THINGS",
    "sections": {
      "S5": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S6 K",
          "type": "Lecture",
          "lecturer": "I-nayef",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Monday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S5 A",
          "type": "Lab/Amali",
          "lecturer": "I-nayef",
          "venue": "I-MTW-ARAS 3"
        }
      ],
      "S6": [
        {
          "day": "Wednesday",
          "time_start": "01:00 - 02:00",
          "time_end": "04:00 - 05:00",
          "duration": 3,
          "section": "S6 K",
          "type": "Lecture",
          "lecturer": "I-nayef",
          "venue": "I-FSKTM-BS1"
        },
        {
          "day": "Thursday",
          "time_start": "08:00 - 09:00",
          "time_end": "11:00 - 12:00",
          "duration": 3,
          "section": "S6 A",
          "type": "Lab/Amali",
          "lecturer": "I-nayef",
          "venue": "I-MPI-ARAS"
        }
      ]
    },
    "hasMultipleSections": true
  },
  "BPB31303": {
    "name": "KEJURUTERAAN INDUSTRI",
    "sections": {},
    "hasMultipleSections": false
  },
  "BPK20802": {
    "name": "KEUSAHAWANAN",
    "sections": {},
    "hasMultipleSections": false
  },
  "CIC10103": {
    "name": "ALGORITHM DESIGN AND ANALYSIS",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-samad",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CIC10203": {
    "name": "RESEARCH METHODOLOGY",
    "sections": {
      "S1": [
        {
          "day": "Friday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-rozaida",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CIE10403": {
    "name": "SOFTWARE VERIFICATION & VALIDATION",
    "sections": {},
    "hasMultipleSections": false
  },
  "CIE10503": {
    "name": "SOFTWARE AND SYSTEM SECURITY",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-ruhaya",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CIE10603": {
    "name": "ADVANCE SOFTWARE DEVELOPMENT",
    "sections": {
      "S1": [
        {
          "day": "Monday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-shamsulm",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CIE10703": {
    "name": "SOFTWARE ENGINEERING MANAGEMENT",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-noraini",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CII10303": {
    "name": "ADVANCE NETWORK SECURITY",
    "sections": {},
    "hasMultipleSections": false
  },
  "CII10603": {
    "name": "INFORMATION SECURITY MANAGEMENT",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nurziadah",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "CII10803": {
    "name": "CYBER SECURITY ASSESSMENT AND PENETRATION TESTING",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-malik",
          "venue": "I-MS-ARAS 0"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "MIC10103": {
    "name": "Information Technology Governance",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "09:00 - 10:00",
          "time_end": "12:00 - 01:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-norasri",
          "venue": "I-BT3"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "MIC10203": {
    "name": "ICT Strategic Planning",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-muhaini",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "MIC10303": {
    "name": "Applied Data Visualization",
    "sections": {
      "S1": [
        {
          "day": "Wednesday",
          "time_start": "10:00 - 11:00",
          "time_end": "12:00 - 01:00",
          "duration": 2,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-aminy",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "MIC10403": {
    "name": "Information Security Management",
    "sections": {
      "S1": [
        {
          "day": "Thursday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-sfadzlun",
          "venue": "I-BT4"
        }
      ]
    },
    "hasMultipleSections": false
  },
  "MIC10503": {
    "name": "Business Process Reengineering",
    "sections": {
      "S1": [
        {
          "day": "Tuesday",
          "time_start": "12:00 - 01:00",
          "time_end": "03:00 - 04:00",
          "duration": 3,
          "section": "S1 K",
          "type": "Lecture",
          "lecturer": "I-nrliyana",
          "venue": "I-PERP-BT10-GS"
        }
      ]
    },
    "hasMultipleSections": false
  }
};
