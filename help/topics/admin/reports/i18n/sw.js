export default {
  areas: {
    reports: {
      title: 'Mfumo wa Ripoti',
      description: 'Mfumo wa Ripoti ni maktaba ya ripoti zilizo tayari za mauzo, kodi, stoo, wafanyakazi na pesa. Zisome kwenye skrini, zitoe nje, au tengeneza yako.',
    },
  },
  topics: {
    'admin.reports.find-and-read': {
      title: 'Kutafuta ripoti',
      subtitle: 'Tafuta kwenye maktaba na ufungue ripoti yoyote',
      about: 'Mfumo wa Ripoti una kila ripoti iliyo tayari. Tafuta moja, isome kwenye skrini na ubadilishe tarehe zake.',
      steps: [
        'Mfumo wa Ripoti una kila ripoti iliyo tayari, zimepangwa kwa mada.',
        'Andika neno kama “vat” kwenye kisanduku cha kutafuta ili kupata ripoti haraka.',
        'Gusa ripoti unayotaka, au bonyeza Enter kufungua ya kwanza.',
        'Ripoti inaonyesha siku 30 zilizopita hadi ubadilishe tarehe.',
        'Gusa tarehe ili kuchagua kipindi unachohitaji.',
        'Gusa {allReports} kurudi kwenye maktaba.',
      ],
    },
    'admin.reports.export': {
      title: 'Kutoa PDF au CSV',
      subtitle: 'Tuma namba kwa mhasibu wako',
      about: 'Kila ripoti inaweza kuhifadhiwa kama PDF ya kuchapisha, au faili la CSV la kufungua kwenye Excel.',
      steps: [
        'Fungua ripoti yoyote kutoka maktaba. Hapa: ripoti ya mauzo ya kila siku.',
        'Kisanduku cha kutafuta kinapata bili, oda au tiketi ya jikoni ndani ya ripoti.',
        'Onyesha mistari zaidi kwa kila ukurasa ukihitaji.',
        'Gusa {exportPdf} upate nakala ya kuchapisha au kutuma.',
        'Gusa {exportCsv} kufungua namba kwenye Excel.',
      ],
    },
    'admin.reports.custom-builder': {
      title: 'Kutengeneza ripoti yako',
      subtitle: 'Chagua data, safu, vichujio na chati',
      about: 'Kama hakuna ripoti iliyo tayari inayofaa, tengeneza yako kwa hatua nne na uihifadhi.',
      steps: [
        'Custom Report Builder hutengeneza ripoti yako mwenyewe kwa hatua nne.',
        'Chagua ripoti inahusu nini, kisha gusa {next}.',
        'Gusa + kuongeza safu unazotaka, kisha {next} tena.',
        'Chagua tarehe na ongeza sharti ukihitaji.',
        'Panga mistari kwa makundi ukitaka, na uchague jedwali au chati.',
        'Gusa {build}. Matokeo yanaonekana chini.',
        'Andika jina na ugusa {saveReport} ili kuihifadhi kwa wakati ujao.',
      ],
    },
    'admin.reports.invoice-integrity': {
      title: 'Ukaguzi wa usalama wa ankara',
      subtitle: 'Thibitisha kila bili iko salama na hakuna inayokosekana',
      about: 'Ukaguzi huu unathibitisha kuwa hakuna bili iliyobadilishwa baada ya kutolewa na hakuna namba ya ankara iliyorukwa.',
      steps: [
        'Fungua Invoice Integrity Check: inathibitisha hakuna bili iliyobadilishwa baadaye.',
        '{intact} maana yake bili iko kama ilivyotolewa kabisa.',
        '{skipped} inaonyesha namba ya ankara inayokosekana unayopaswa kuangalia.',
        'Gusa {view} kufungua bili na namba yake ya uthibitisho.',
        'Tiki ya kijani maana yake ankara haijabadilika tangu ilipotolewa.',
        'Gusa {close} kurudi kwenye orodha.',
      ],
    },
  },
};
