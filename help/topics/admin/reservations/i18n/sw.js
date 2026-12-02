export default {
  areas: {
    reservations: {
      title: 'Uhifadhi wa meza',
      description: 'Uhifadhi wa meza ni daftari lako la kuhifadhi meza: ona nani anakuja kila siku, andika nafasi mpya, na weka alama wageni wanapofika au wasipokuja.',
    },
  },
  topics: {
    'admin.reservations.calendar': {
      title: 'Kalenda ya uhifadhi',
      subtitle: 'Ona nani amehifadhi kila siku',
      about: 'Kalenda inaonyesha idadi ya nafasi kila siku. Gusa siku kuona wageni, saa na meza zao.',
      steps: [
        'Uhifadhi wa meza ni daftari lako la kuhifadhi meza: kalenda na nafasi za kila siku.',
        'Inafunguka kwenye leo. Tumia {prev} na {next} kubadili mwezi.',
        'Namba nyekundu chini ya siku inaonyesha idadi ya nafasi za siku hiyo.',
        'Gusa siku kuona nafasi zake: mgeni, idadi ya watu, meza na saa.',
        'Ukingo wenye rangi unaonyesha hali: nyekundu inasubiri, njano imethibitishwa, kijani imekamilika.',
        'Nafasi zilizofutwa na wasiofika zinafifia na hazihesabiwi kwenye namba nyekundu.',
      ],
    },
    'admin.reservations.add': {
      title: 'Kuhifadhi meza',
      subtitle: 'Andika nafasi ya meza chini ya dakika moja',
      about: 'Mgeni anapopiga simu au akiomba kuhifadhi, andika nafasi hapa ili timu ijue nani anakuja na lini.',
      steps: [
        'Uhifadhi wa meza unaonyesha kila nafasi ya meza, siku kwa siku.',
        'Gusa siku ambayo mgeni anataka kuja.',
        'Gusa {newRes}.',
        'Andika jina la mgeni na namba ya simu.',
        'Tarehe tayari imejazwa. Weka saa na idadi ya watu.',
        'Chagua meza sasa, au iache {unassigned}.',
        'Ongeza maelezo yoyote, kama siku ya kuzaliwa au kiti cha mtoto.',
        'Gusa {reserve}. Nafasi inahifadhiwa ikisubiri kuthibitishwa.',
      ],
    },
    'admin.reservations.manage': {
      title: 'Thibitisha, mketishe au futa',
      subtitle: 'Songesha kila nafasi siku hiyo',
      about: 'Kila kadi ya nafasi ina vitufe vya hatua inayofuata, ili kila mtu aone nani amethibitishwa, ameketi au hatakuja.',
      steps: [
        'Fungua siku. Kila nafasi ina vitufe vya kuisongesha jioni inavyoendelea.',
        'Nafasi inayosubiri inahitaji jibu. Mkikubaliana na mgeni, gusa {confirm}.',
        'Nafasi zilizothibitishwa zinapata {seat}, {noShow} na {cancel}.',
        'Mgeni akifika, gusa {seat}. Wakimaliza, gusa {complete}.',
        'Mgeni asipokuja kabisa, gusa {noShow}. Kadi inafifia.',
        'Mgeni akipiga simu kufuta, gusa {cancel}.',
      ],
    },
  },
};
