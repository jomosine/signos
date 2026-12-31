(function (root) {
  'use strict';

  var MONTH_NAMES_PT = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro'
  ];

  var ZODIAC_SIGNS = [
    {
      id: 'capricornio',
      name: 'Capricórnio',
      symbol: '\u2651\uFE0E',
      dateRange: '22 de dezembro – 19 de janeiro',
      shortDateRange: '22 dez – 19 jan',
      startMonth: 12,
      startDay: 22,
      endMonth: 1,
      endDay: 19,
      element: 'Terra',
      elementKey: 'terra',
      ruler: 'Saturno',
      quality: 'Cardinal',
      compatibility: ['Touro', 'Virgem', 'Escorpião'],
      traits: ['Determinação', 'Disciplina', 'Praticidade', 'Responsabilidade'],
      description:
        'Capricórnio combina ambição serena com grande senso de responsabilidade. Quem nasce sob este signo costuma construir conquistas duradouras passo a passo, valorizando a constância, a maturidade e objetivos bem definidos.',
      constellation: {
        stars: [
          [26, 76],
          [40, 62],
          [76, 56],
          [94, 46],
          [144, 16],
          [138, 32],
          [124, 86],
          [76, 86]
        ],
        starSizes: [2.4, 2.5, 1.7, 2.4, 2.7, 2.2, 2.8, 2.8],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 0],
          [1, 7]
        ]
      }
    },
    {
      id: 'aquario',
      name: 'Aquário',
      symbol: '\u2652\uFE0E',
      dateRange: '20 de janeiro – 18 de fevereiro',
      shortDateRange: '20 jan – 18 fev',
      startMonth: 1,
      startDay: 20,
      endMonth: 2,
      endDay: 18,
      element: 'Ar',
      elementKey: 'ar',
      ruler: 'Urano',
      quality: 'Fixo',
      compatibility: ['Gêmeos', 'Libra', 'Sagitário'],
      traits: ['Originalidade', 'Independência', 'Visão de futuro', 'Altruísmo'],
      description:
        'Aquário olha para o mundo com curiosidade inventiva e espírito livre. Apreciando ideias inovadoras e conexões autênticas, busca transformar a realidade ao redor sem abrir mão da própria singularidade.',
      constellation: {
        stars: [
          [146, 16],
          [76, 46],
          [66, 58],
          [68, 68],
          [80, 66],
          [90, 92],
          [110, 78],
          [128, 76],
          [144, 84],
          [104, 54],
          [126, 54]
        ],
        starSizes: [2.7, 2.6, 1.8, 1.8, 1.8, 2.3, 2.4, 1.7, 2.6, 1.8, 2.5],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 8],
          [1, 9],
          [9, 10]
        ]
      }
    },
    {
      id: 'peixes',
      name: 'Peixes',
      symbol: '\u2653\uFE0E',
      dateRange: '19 de fevereiro – 20 de março',
      shortDateRange: '19 fev – 20 mar',
      startMonth: 2,
      startDay: 19,
      endMonth: 3,
      endDay: 20,
      element: 'Água',
      elementKey: 'agua',
      ruler: 'Netuno',
      quality: 'Mutável',
      compatibility: ['Câncer', 'Escorpião', 'Touro'],
      traits: ['Sensibilidade', 'Imaginação', 'Empatia', 'Intuição'],
      description:
        'Peixes une profunda sensibilidade emocional a uma imaginação fértil e acolhedora. Guiado pela intuição e pela empatia, percebe sutilezas que passam despercebidas e transforma sentimentos em arte e cuidado.',
      constellation: {
        stars: [
          [18, 92],
          [30, 82],
          [30, 68],
          [42, 66],
          [38, 78],
          [50, 72],
          [64, 60],
          [92, 42],
          [116, 32],
          [132, 18],
          [126, 34],
          [122, 46],
          [118, 56],
          [114, 68]
        ],
        starSizes: [1.5, 1.8, 2.0, 1.8, 1.8, 1.8, 2.8, 1.8, 2.1, 1.8, 2.4, 1.7, 1.6, 2.3],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 1],
          [3, 5],
          [5, 6],
          [6, 7],
          [7, 8],
          [8, 9],
          [9, 10],
          [10, 11],
          [11, 12],
          [12, 13]
        ]
      }
    },
    {
      id: 'aries',
      name: 'Áries',
      symbol: '\u2648\uFE0E',
      dateRange: '21 de março – 20 de abril',
      shortDateRange: '21 mar – 20 abr',
      startMonth: 3,
      startDay: 21,
      endMonth: 4,
      endDay: 20,
      element: 'Fogo',
      elementKey: 'fogo',
      ruler: 'Marte',
      quality: 'Cardinal',
      compatibility: ['Leão', 'Sagitário', 'Gêmeos'],
      traits: ['Coragem', 'Iniciativa', 'Entusiasmo', 'Franqueza'],
      description:
        'Áries carrega a energia vibrante dos recomeços e da ação direta. Movido pela coragem e pela autenticidade, enfrenta desafios de frente e inspira quem está por perto com sua vitalidade espontânea.',
      constellation: {
        stars: [
          [24, 34],
          [108, 46],
          [136, 58],
          [142, 74]
        ],
        starSizes: [2.8, 2.6, 1.7, 2.8],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3]
        ]
      }
    },
    {
      id: 'touro',
      name: 'Touro',
      symbol: '\u2649\uFE0E',
      dateRange: '21 de abril – 20 de maio',
      shortDateRange: '21 abr – 20 mai',
      startMonth: 4,
      startDay: 21,
      endMonth: 5,
      endDay: 20,
      element: 'Terra',
      elementKey: 'terra',
      ruler: 'Vênus',
      quality: 'Fixo',
      compatibility: ['Virgem', 'Capricórnio', 'Câncer'],
      traits: ['Persistência', 'Lealdade', 'Sensualidade', 'Equilíbrio'],
      description:
        'Touro valoriza a estabilidade, o conforto e tudo o que é construído com calma e verdade. Com paciência firme e apreço pelos prazeres simples da vida, cria vínculos profundos e ambientes acolhedores.',
      constellation: {
        stars: [
          [44, 18],
          [30, 38],
          [78, 48],
          [62, 58],
          [76, 58],
          [76, 66],
          [86, 54],
          [90, 62],
          [100, 74],
          [132, 84],
          [138, 96]
        ],
        starSizes: [2.7, 1.8, 1.8, 1.7, 1.7, 1.7, 1.7, 1.7, 2.8, 1.7, 1.8],
        lines: [
          [0, 2],
          [1, 3],
          [3, 5],
          [5, 7],
          [7, 8],
          [2, 4],
          [4, 7],
          [2, 6],
          [6, 8],
          [8, 9],
          [9, 10]
        ]
      }
    },
    {
      id: 'gemeos',
      name: 'Gêmeos',
      symbol: '\u264A\uFE0E',
      dateRange: '21 de maio – 20 de junho',
      shortDateRange: '21 mai – 20 jun',
      startMonth: 5,
      startDay: 21,
      endMonth: 6,
      endDay: 20,
      element: 'Ar',
      elementKey: 'ar',
      ruler: 'Mercúrio',
      quality: 'Mutável',
      compatibility: ['Libra', 'Aquário', 'Áries'],
      traits: ['Versatilidade', 'Comunicação', 'Curiosidade', 'Agilidade'],
      description:
        'Gêmeos possui mente inquieta, ágil e apaixonada por novas descobertas. Comunica-se com leveza e humor, transitando com naturalidade entre diferentes assuntos, ideias e círculos sociais.',
      constellation: {
        stars: [
          [58, 22],
          [82, 26],
          [96, 34],
          [116, 42],
          [136, 46],
          [154, 46],
          [136, 60],
          [124, 74],
          [118, 90],
          [94, 62],
          [74, 58],
          [54, 52],
          [48, 38]
        ],
        starSizes: [2.7, 2.2, 1.7, 2.2, 2.3, 2.7, 2.2, 2.6, 1.8, 2.3, 1.7, 2.1, 1.7],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [4, 6],
          [6, 7],
          [7, 8],
          [7, 9],
          [9, 10],
          [10, 11],
          [11, 12],
          [12, 0],
          [3, 6]
        ]
      }
    },
    {
      id: 'cancer',
      name: 'Câncer',
      symbol: '\u264B\uFE0E',
      dateRange: '21 de junho – 22 de julho',
      shortDateRange: '21 jun – 22 jul',
      startMonth: 6,
      startDay: 21,
      endMonth: 7,
      endDay: 22,
      element: 'Água',
      elementKey: 'agua',
      ruler: 'Lua',
      quality: 'Cardinal',
      compatibility: ['Escorpião', 'Peixes', 'Touro'],
      traits: ['Acolhimento', 'Proteção', 'Memória afetiva', 'Intuição'],
      description:
        'Câncer encontra força na profundidade dos afetos e no valor das raízes. Protetor e intuitivo, cria laços sinceros e transforma sua sensibilidade em cuidado genuíno pelas pessoas que ama.',
      constellation: {
        stars: [
          [58, 18],
          [88, 44],
          [96, 56],
          [154, 70],
          [88, 92]
        ],
        starSizes: [2.7, 1.9, 2.0, 1.9, 2.8],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [2, 4]
        ]
      }
    },
    {
      id: 'leao',
      name: 'Leão',
      symbol: '\u264C\uFE0E',
      dateRange: '23 de julho – 22 de agosto',
      shortDateRange: '23 jul – 22 ago',
      startMonth: 7,
      startDay: 23,
      endMonth: 8,
      endDay: 22,
      element: 'Fogo',
      elementKey: 'fogo',
      ruler: 'Sol',
      quality: 'Fixo',
      compatibility: ['Áries', 'Sagitário', 'Libra'],
      traits: ['Generosidade', 'Carisma', 'Criatividade', 'Autoconfiança'],
      description:
        'Leão irradia calor, presença marcante e entusiasmo criativo. Com coração generoso e lealdade intensa, expressa-se com brilho próprio e incentiva os outros a reconhecerem o próprio valor.',
      constellation: {
        stars: [
          [152, 26],
          [134, 16],
          [116, 36],
          [118, 48],
          [140, 54],
          [146, 72],
          [76, 86],
          [46, 96],
          [72, 66]
        ],
        starSizes: [2.7, 1.8, 2.1, 2.3, 2.2, 2.7, 2.8, 2.4, 1.8],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 8],
          [8, 3]
        ]
      }
    },
    {
      id: 'virgem',
      name: 'Virgem',
      symbol: '\u264D\uFE0E',
      dateRange: '23 de agosto – 22 de setembro',
      shortDateRange: '23 ago – 22 set',
      startMonth: 8,
      startDay: 23,
      endMonth: 9,
      endDay: 22,
      element: 'Terra',
      elementKey: 'terra',
      ruler: 'Mercúrio',
      quality: 'Mutável',
      compatibility: ['Touro', 'Capricórnio', 'Câncer'],
      traits: ['Observação', 'Organização', 'Discernimento', 'Prestatividade'],
      description:
        'Virgem observa o mundo com atenção aos detalhes e inteligência prática. Busca aperfeiçoar o que toca com dedicação discreta, oferecendo apoio confiável e soluções claras no dia a dia.',
      constellation: {
        stars: [
          [22, 68],
          [46, 56],
          [56, 54],
          [66, 52],
          [86, 34],
          [70, 18],
          [106, 44],
          [120, 42],
          [140, 22],
          [94, 62],
          [92, 82],
          [64, 92],
          [54, 84],
          [42, 92]
        ],
        starSizes: [2.6, 1.9, 1.8, 1.9, 1.8, 2.5, 1.8, 1.8, 2.7, 1.8, 2.8, 1.8, 1.7, 2.5],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [4, 6],
          [6, 7],
          [7, 8],
          [6, 9],
          [9, 10],
          [10, 3],
          [10, 11],
          [11, 12],
          [12, 13]
        ]
      }
    },
    {
      id: 'libra',
      name: 'Libra',
      symbol: '\u264E\uFE0E',
      dateRange: '23 de setembro – 22 de outubro',
      shortDateRange: '23 set – 22 out',
      startMonth: 9,
      startDay: 23,
      endMonth: 10,
      endDay: 22,
      element: 'Ar',
      elementKey: 'ar',
      ruler: 'Vênus',
      quality: 'Cardinal',
      compatibility: ['Gêmeos', 'Aquário', 'Leão'],
      traits: ['Diplomacia', 'Senso estético', 'Justiça', 'Harmonia'],
      description:
        'Libra busca equilíbrio, diálogo e beleza nas relações e escolhas. Com olhar refinado e espírito conciliador, constrói pontes entre diferentes pontos de vista sem perder a elegância.',
      constellation: {
        stars: [
          [74, 16],
          [120, 20],
          [134, 56],
          [78, 48],
          [48, 70],
          [112, 84],
          [120, 94]
        ],
        starSizes: [2.6, 2.7, 2.5, 1.8, 2.6, 1.9, 2.4],
        lines: [
          [0, 1],
          [1, 2],
          [2, 0],
          [0, 3],
          [3, 4],
          [2, 5],
          [5, 6]
        ]
      }
    },
    {
      id: 'escorpiao',
      name: 'Escorpião',
      symbol: '\u264F\uFE0E',
      dateRange: '23 de outubro – 21 de novembro',
      shortDateRange: '23 out – 21 nov',
      startMonth: 10,
      startDay: 23,
      endMonth: 11,
      endDay: 21,
      element: 'Água',
      elementKey: 'agua',
      ruler: 'Plutão',
      quality: 'Fixo',
      compatibility: ['Câncer', 'Peixes', 'Capricórnio'],
      traits: ['Intensidade', 'Profundidade', 'Resiliência', 'Perspicácia'],
      description:
        'Escorpião vive emoções e propósitos com entrega total e olhar penetrante. Capaz de se reinventar diante das mudanças, valoriza a verdade, a lealdade e vínculos realmente profundos.',
      constellation: {
        stars: [
          [44, 60],
          [32, 72],
          [22, 74],
          [38, 88],
          [60, 86],
          [78, 80],
          [82, 64],
          [96, 48],
          [106, 38],
          [120, 34],
          [138, 26],
          [130, 18],
          [144, 38],
          [142, 52]
        ],
        starSizes: [2.7, 1.8, 1.5, 2.7, 2.1, 2.0, 1.7, 1.8, 2.1, 1.9, 2.5, 2.0, 1.7, 2.7],
        lines: [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 8],
          [8, 9],
          [9, 10],
          [10, 11],
          [10, 12],
          [12, 13]
        ]
      }
    },
    {
      id: 'sagitario',
      name: 'Sagitário',
      symbol: '\u2650\uFE0E',
      dateRange: '22 de novembro – 21 de dezembro',
      shortDateRange: '22 nov – 21 dez',
      startMonth: 11,
      startDay: 22,
      endMonth: 12,
      endDay: 21,
      element: 'Fogo',
      elementKey: 'fogo',
      ruler: 'Júpiter',
      quality: 'Mutável',
      compatibility: ['Áries', 'Leão', 'Aquário'],
      traits: ['Otimismo', 'Liberdade', 'Sabedoria', 'Espírito aventureiro'],
      description:
        'Sagitário é movido pela busca de horizontes amplos, conhecimento e liberdade. Com entusiasmo contagiante e sinceridade aberta, transforma cada jornada em uma oportunidade de crescimento.',
      constellation: {
        stars: [
          [44, 16],
          [60, 26],
          [76, 20],
          [66, 38],
          [76, 48],
          [86, 40],
          [98, 22],
          [96, 42],
          [108, 44],
          [104, 60],
          [122, 56],
          [140, 38],
          [114, 74],
          [38, 36],
          [26, 56],
          [44, 70],
          [52, 82],
          [76, 94],
          [64, 76]
        ],
        starSizes: [2.2, 1.7, 1.8, 1.7, 1.9, 1.7, 2.5, 2.3, 1.7, 1.7, 1.8, 2.6, 2.1, 1.8, 2.6, 1.8, 2.1, 2.3, 1.7],
        lines: [
          [0, 1],
          [1, 2],
          [1, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [5, 7],
          [7, 8],
          [8, 9],
          [9, 10],
          [10, 11],
          [9, 12],
          [3, 13],
          [13, 14],
          [14, 15],
          [15, 16],
          [16, 17],
          [16, 18]
        ]
      }
    }
  ];

  function createValidLocalDate(year, month, day) {
    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      !Number.isInteger(day) ||
      year < 1 ||
      year > 9999 ||
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31
    ) {
      return null;
    }

    var date = new Date(year, month - 1, day);
    date.setFullYear(year);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  /**
   * Parses "YYYY-MM-DD" or "DD/MM/YYYY" into local date parts without UTC shift.
   */
  function parseBirthDate(input) {
    if (typeof input !== 'string') {
      return null;
    }

    var trimmed = input.trim();
    if (!trimmed) {
      return null;
    }

    var year;
    var month;
    var day;
    var isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
    var brMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);

    if (isoMatch) {
      year = Number(isoMatch[1]);
      month = Number(isoMatch[2]);
      day = Number(isoMatch[3]);
    } else if (brMatch) {
      day = Number(brMatch[1]);
      month = Number(brMatch[2]);
      year = Number(brMatch[3]);
    } else {
      return null;
    }

    var date = createValidLocalDate(year, month, day);
    if (!date) {
      return null;
    }

    return {
      year: year,
      month: month,
      day: day,
      date: date
    };
  }

  function isValidMonthDay(month, day) {
    if (!Number.isInteger(month) || !Number.isInteger(day)) {
      return false;
    }
    return createValidLocalDate(2024, month, day) !== null;
  }

  /**
   * Returns the zodiac sign matching the given calendar month (1-12) and day (1-31).
   */
  function getZodiacSign(month, day) {
    if (!isValidMonthDay(month, day)) {
      return null;
    }

    for (var i = 0; i < ZODIAC_SIGNS.length; i += 1) {
      var sign = ZODIAC_SIGNS[i];
      if (sign.startMonth > sign.endMonth) {
        if (
          (month === sign.startMonth && day >= sign.startDay) ||
          (month === sign.endMonth && day <= sign.endDay)
        ) {
          return sign;
        }
      } else if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay) ||
        (month > sign.startMonth && month < sign.endMonth)
      ) {
        return sign;
      }
    }

    return null;
  }

  function isCuspDate(month, day) {
    if (!isValidMonthDay(month, day)) {
      return false;
    }

    for (var i = 0; i < ZODIAC_SIGNS.length; i += 1) {
      var sign = ZODIAC_SIGNS[i];
      if (
        (month === sign.startMonth && day === sign.startDay) ||
        (month === sign.endMonth && day === sign.endDay)
      ) {
        return true;
      }
    }

    return false;
  }

  function formatDatePt(year, month, day) {
    return day + ' de ' + MONTH_NAMES_PT[month - 1] + ' de ' + year;
  }

  function buildBirthdayDateForYear(year, birthMonth, birthDay) {
    var candidate = createValidLocalDate(year, birthMonth, birthDay);
    if (candidate) {
      return candidate;
    }
    // Feb 29 falls back to Feb 28 in non-leap years.
    if (birthMonth === 2 && birthDay === 29) {
      return createValidLocalDate(year, 2, 28);
    }
    return null;
  }

  function getBirthdayInfo(parsedDate, referenceDate) {
    if (
      !parsedDate ||
      !Number.isInteger(parsedDate.year) ||
      !Number.isInteger(parsedDate.month) ||
      !Number.isInteger(parsedDate.day)
    ) {
      return null;
    }

    var ref = referenceDate instanceof Date ? referenceDate : new Date();
    var today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
    var birth = new Date(parsedDate.year, parsedDate.month - 1, parsedDate.day);
    birth.setFullYear(parsedDate.year);

    var formattedDate = formatDatePt(parsedDate.year, parsedDate.month, parsedDate.day);
    var isBirthdayToday =
      today.getMonth() + 1 === parsedDate.month &&
      (today.getDate() === parsedDate.day ||
        (parsedDate.month === 2 &&
          parsedDate.day === 29 &&
          today.getMonth() === 1 &&
          today.getDate() === 28 &&
          createValidLocalDate(today.getFullYear(), 2, 29) === null));

    var age = null;
    if (birth.getTime() <= today.getTime()) {
      age = today.getFullYear() - parsedDate.year;
      var hasNotHadBirthdayYet =
        today.getMonth() + 1 < parsedDate.month ||
        (today.getMonth() + 1 === parsedDate.month && today.getDate() < parsedDate.day);
      if (
        hasNotHadBirthdayYet &&
        !(
          parsedDate.month === 2 &&
          parsedDate.day === 29 &&
          isBirthdayToday
        )
      ) {
        age -= 1;
      }
      if (age < 0) {
        age = 0;
      }
    }

    var nextBirthday;
    if (birth.getTime() > today.getTime()) {
      nextBirthday = birth;
    } else if (isBirthdayToday) {
      nextBirthday = today;
    } else {
      nextBirthday = buildBirthdayDateForYear(
        today.getFullYear(),
        parsedDate.month,
        parsedDate.day
      );
      if (nextBirthday.getTime() <= today.getTime()) {
        nextBirthday = buildBirthdayDateForYear(
          today.getFullYear() + 1,
          parsedDate.month,
          parsedDate.day
        );
      }
    }

    var msPerDay = 24 * 60 * 60 * 1000;
    var daysUntilNextBirthday = Math.round(
      (Date.UTC(
        nextBirthday.getFullYear(),
        nextBirthday.getMonth(),
        nextBirthday.getDate()
      ) -
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) /
        msPerDay
    );

    return {
      formattedDate: formattedDate,
      age: age,
      isBirthdayToday: isBirthdayToday,
      daysUntilNextBirthday: daysUntilNextBirthday
    };
  }

  function getSignById(id) {
    if (typeof id !== 'string') {
      return null;
    }
    for (var i = 0; i < ZODIAC_SIGNS.length; i += 1) {
      if (ZODIAC_SIGNS[i].id === id) {
        return ZODIAC_SIGNS[i];
      }
    }
    return null;
  }

  var ELEMENT_DYNAMIC = {
    'fogo+fogo': {
      relation: 'Mesmo elemento',
      bonus: 14,
      note: 'Combinação intensa, espontânea e cheia de iniciativa, mas que pede atenção para evitar disputas de ego.'
    },
    'terra+terra': {
      relation: 'Mesmo elemento',
      bonus: 14,
      note: 'Parceria sólida, prática e confiável, com foco em estabilidade e construção de longo prazo.'
    },
    'ar+ar': {
      relation: 'Mesmo elemento',
      bonus: 14,
      note: 'Troca intelectual ágil, curiosidade compartilhada e diálogo constante sobre ideias e planos.'
    },
    'agua+agua': {
      relation: 'Mesmo elemento',
      bonus: 14,
      note: 'Conexão emocional profunda, empatia natural e forte sintonia intuitiva entre os dois.'
    },
    'fogo+ar': {
      relation: 'Elementos complementares',
      bonus: 12,
      note: 'O Ar alimenta o Fogo com novas ideias, enquanto o Fogo traz entusiasmo e impulso para tirar planos do papel.'
    },
    'terra+agua': {
      relation: 'Elementos complementares',
      bonus: 12,
      note: 'A Terra oferece estrutura e acolhimento, enquanto a Água traz sensibilidade, afeto e profundidade.'
    }
  };

  function getElementDynamic(keyA, keyB) {
    var direct = ELEMENT_DYNAMIC[keyA + '+' + keyB] || ELEMENT_DYNAMIC[keyB + '+' + keyA];
    if (direct) {
      return direct;
    }
    return {
      relation: 'Elementos contrastantes',
      bonus: 2,
      note: 'Ritmos e linguagens diferentes que pedem escuta ativa, mas trazem grande potencial de aprendizado mútuo.'
    };
  }

  function resolveSignInput(signOrId) {
    if (!signOrId) {
      return null;
    }
    if (typeof signOrId === 'string') {
      return getSignById(signOrId);
    }
    if (typeof signOrId === 'object' && typeof signOrId.id === 'string') {
      return getSignById(signOrId.id);
    }
    return null;
  }

  function compareSigns(firstInput, secondInput) {
    var signA = resolveSignInput(firstInput);
    var signB = resolveSignInput(secondInput);
    if (!signA || !signB) {
      return null;
    }

    var isSameSign = signA.id === signB.id;
    var isDirectAffinity =
      signA.compatibility.indexOf(signB.name) !== -1 ||
      signB.compatibility.indexOf(signA.name) !== -1;

    var elementDynamic = getElementDynamic(signA.elementKey, signB.elementKey);
    var sameQuality = signA.quality === signB.quality;
    var qualityRelation = sameQuality ? 'Mesma modalidade' : 'Modalidades complementares';

    var score = 56 + elementDynamic.bonus;
    if (isDirectAffinity) {
      score += 18;
    }
    if (isSameSign) {
      score += 6;
    }
    score += sameQuality ? 3 : 6;

    if (score > 98) {
      score = 98;
    } else if (score < 50) {
      score = 50;
    }

    var level = 'Conexão desafiadora';
    if (score >= 85) {
      level = 'Alta sintonia';
    } else if (score >= 70) {
      level = 'Boa harmonia';
    }

    var affinityNote = isDirectAffinity
      ? signA.name + ' e ' + signB.name + ' possuem afinidade direta na roda zodiacal.'
      : isSameSign
        ? 'Por compartilharem o mesmo signo, há forte reconhecimento de valores e reações.'
        : 'A conexão cresce quando ambos respeitam suas diferenças de expressão.';

    return {
      signA: signA,
      signB: signB,
      score: score,
      level: level,
      isSameSign: isSameSign,
      isDirectAffinity: isDirectAffinity,
      elementRelation: elementDynamic.relation,
      qualityRelation: qualityRelation,
      summary: elementDynamic.note + ' ' + affinityNote,
      highlights: [
        { label: 'Elementos', value: signA.element + ' + ' + signB.element + ' (' + elementDynamic.relation + ')' },
        { label: 'Modalidades', value: signA.quality + ' + ' + signB.quality },
        { label: 'Afinidade direta', value: isDirectAffinity ? 'Sim' : isSameSign ? 'Mesmo signo' : 'Complementar' }
      ]
    };
  }

  var api = {
    ZODIAC_SIGNS: ZODIAC_SIGNS,
    parseBirthDate: parseBirthDate,
    getZodiacSign: getZodiacSign,
    isCuspDate: isCuspDate,
    getBirthdayInfo: getBirthdayInfo,
    getSignById: getSignById,
    compareSigns: compareSigns
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ZodiacApp = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
