// Swahili — Kitchen tickets (machine-drafted, awaiting native review).
export default {
  areas: {
    tickets: {
      title: 'Tiketi za jikoni',
      description: 'Kila oda ambayo jikoni linapaswa kupika inaonekana kama tiketi, ya zamani kwanza. Kila tiketi inaonyesha vyakula, inahesabu muda wa kusubiri, na inahama kutoka mpya hadi inaandaliwa hadi tayari unapoigusa.',
    },
  },
  topics: {
    'kds.tickets.reading': {
      title: 'Kusoma tiketi',
      subtitle: 'Meza, vyakula, nyongeza na rangi za muda wa kusubiri',
      about: 'Kila kadi kwenye skrini ya jikoni ni oda moja. Inakuambia upike nini, kwa nani, na mgeni amesubiri kwa muda gani.',
      steps: [
        'Skrini ya jikoni inaonyesha kila oda ya kupika, tiketi moja kwa kila oda, ya zamani kwanza.',
        'Namba kubwa ni meza. Chini yake kuna namba ya tiketi na saa ya oda.',
        'Kila mstari ni chakula kimoja na idadi ya kupika. Nyongeza zinaonekana chini yake na alama +.',
        'Saa inahesabu tangu oda ilipoingia: kijani, kisha njano, kisha nyekundu.',
        '{urgent} kwa rangi nyekundu ina maana mgeni amesubiri sana. Pika hii kwanza.',
        'Alama ya kijani {paid} ina maana mgeni amelipa. Maliza na uhudumie.',
      ],
    },
    'kds.tickets.start-ready': {
      title: 'Anza kuandaa → Tayari',
      subtitle: 'Waambie wote unapoanza kupika na chakula kinapokuwa tayari',
      about: 'Miguso miwili inasogeza tiketi: mmoja unapoanza kupika, mwingine chakula kikiwa tayari.',
      steps: [
        'Oda mpya zinaingia kwenye skrini na alama nyekundu {new} na sauti.',
        'Unapoanza kupika tiketi, gusa {start}.',
        'Tiketi inakuwa ya njano na kuonyesha {preparing}, ili wote wajue inapikwa.',
        'Vyakula vyote vikiwa tayari, gusa {ready}.',
        'Tiketi inakuwa ya kijani, kisha inaondoka kwenye skrini. Chakula kiko tayari kuhudumiwa.',
      ],
    },
    'kds.tickets.sold-out': {
      title: 'Weka chakula kimeisha',
      subtitle: 'Simamisha uuzaji wa chakula kila mahali, moja kwa moja kutoka tiketi',
      about: 'Chakula kikiisha jikoni, bonyeza na ushikilie jina lake kwenye tiketi yoyote ili kiache kuuzwa mara moja.',
      steps: [
        'Chakula kimeisha? Unaweza kusimamisha uuzaji wake moja kwa moja kutoka tiketi.',
        'Bonyeza na ushikilie jina la chakula mpaka liwe la waridi.',
        'Kisanduku kinauliza uthibitishe. Chakula kitaondoka kwenye menyu ya wageni, POS na programu ya mhudumu.',
        'Umebonyeza chakula kisicho sahihi? Gusa {cancel} na hakuna kitakachobadilika.',
        'Gusa {confirm86}. Wageni na wafanyakazi hawawezi kukiagiza tena.',
      ],
    },
  },
};
