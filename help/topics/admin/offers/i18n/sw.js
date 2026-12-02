// Swahili — machine-drafted, waiting for native review.
export default {
  areas: {
    offers: {
      title: 'Ofa',
      description: 'Ofa huwapa wageni bei nzuri zaidi au sababu ya kuagiza zaidi: misimbo ya punguzo, punguzo la haraka kwa wafanyakazi, ofa za msimu kati ya tarehe mbili, na mapendekezo kwenye kikapu.',
    },
  },
  topics: {
    'admin.offers.code': {
      title: 'Tengeneza msimbo wa punguzo',
      subtitle: 'Msimbo ambao mgeni au keshia huweka ili kupunguza bei',
      about: 'Msimbo wa punguzo hupunguza pesa kwenye bili. Unachagua kiasi, inahusu nini, bili ya chini, idadi ya matumizi na tarehe ya mwisho.',
      steps: [
        'Misimbo ya punguzo hupunguza pesa kwenye bili mgeni au keshia anapoitumia.',
        'Bonyeza {newCode} kutengeneza mpya.',
        'Andika msimbo rahisi kukumbuka, au bonyeza {generate} upate wa bahati nasibu.',
        'Ongeza maelezo, kisha weka thamani: asilimia, au kiasi maalum cha riyal.',
        'Ukipenda, kwenye {scope} weka kwa kundi moja au chakula kimoja tu.',
        'Weka bili ya chini, mara ngapi itatumika, na tarehe ya mwisho.',
        'Bonyeza {createCode}. Msimbo unafanya kazi mara moja.',
      ],
    },
    'admin.offers.quick': {
      title: 'Punguzo la haraka kwa wafanyakazi',
      subtitle: 'Bonyeza mara moja wakati wa malipo, bila msimbo',
      about: 'Punguzo la haraka ni kitufe ambacho mhudumu au keshia hubonyeza kabla ya malipo. Hakuna msimbo wala meneja, na ripoti zinaonyesha nani alilitoa.',
      steps: [
        'Punguzo la haraka ni kitufe wafanyakazi hubonyeza wakati wa malipo. Anza na {newCode}.',
        'Weka tiki kwenye {quick}.',
        'Msimbo hujaza wenyewe. Wafanyakazi hawauandiki — ni kwa kumbukumbu zako tu.',
        'Weka punguzo, kwa mfano 10%.',
        'Andika {caption}: wafanyakazi wanaiona kwenye kitufe, wageni kwenye bili.',
        'Bonyeza {createCode}. Kitufe sasa kinaonekana kaunta, mezani na kwa magari.',
      ],
    },
    'admin.offers.manage-codes': {
      title: 'Zima au fungua tena msimbo',
      subtitle: 'Simamisha msimbo, au uurudishe',
      about: 'Simamisha msimbo usiotakiwa kufanya kazi tena, au fungua tena uliosimamishwa au ulioisha muda. Historia yake hubaki kwenye ripoti.',
      steps: [
        'Kila msimbo unaonyesha umetumika mara ngapi na unafanya kazi hadi lini.',
        'Kusimamisha msimbo, bonyeza {remove}.',
        'Thibitisha kwa {remove}. Historia yake inabaki kwenye ripoti.',
        'Msimbo uliofifia umesimamishwa au umeisha. Bonyeza {reopen} kuurudisha.',
        'Kwa msimbo ulioisha, chagua tarehe mpya ya mwisho, au acha wazi.',
        'Bonyeza {reopen}. Wageni na wafanyakazi wanaweza kuutumia tena sasa.',
      ],
    },
    'admin.offers.seasonal': {
      title: 'Endesha ofa ya msimu',
      subtitle: 'Ofa ya moja kwa moja kati ya tarehe mbili',
      about: 'Ofa ya msimu, kama Siku ya Taifa au Ramadhani, hupunguzwa kwenye kila oda yenyewe kati ya tarehe mbili, au huonyesha bango kwenye menyu ya mgeni.',
      steps: [
        'Fungua {seasonal}: ofa hizi zinatumika zenyewe kati ya tarehe mbili.',
        'Bonyeza {newOffer}.',
        'Ipe jina kwa Kiingereza na kwa Kiarabu.',
        '{free} na {bogo} huonyesha bango tu kwa wageni. Bei hazibadiliki.',
        'Kwa punguzo la pesa, chagua {pct} na andika thamani, kwa mfano 20.',
        'Chagua tarehe ya kuanza na ya mwisho. Ofa inapunguzwa kwa kila bili katikati.',
        'Bonyeza {upload} kuweka picha ya bango kwa menyu ya mgeni.',
        'Bonyeza {createOffer}. Kadi inahesabu siku zilizobaki.',
      ],
    },
    'admin.offers.seasonal-end': {
      title: 'Maliza ofa mapema',
      subtitle: 'Soma kadi za ofa na usimamishe moja sasa',
      about: 'Kila ofa ya msimu ina kadi yenye tarehe na siku zilizobaki. Unaweza kumaliza ofa inayoendelea kabla ya siku yake ya mwisho.',
      steps: [
        'Kila kadi ya ofa inaonyesha tarehe, thamani na siku zilizobaki.',
        'Kusimamisha ofa inayoendelea mapema, bonyeza {endNow}.',
        'Bonyeza {endOffer}. Inaondoka kwenye menyu ya mgeni mara moja.',
        'Kadi inabaki kwenye ukurasa, imefifia na imeandikwa {ended}.',
      ],
    },
    'admin.offers.pairings': {
      title: 'Pendekeza kinachoendana',
      subtitle: 'Saidia wageni kuongeza kando au kinywaji sahihi',
      about: 'Mapendekezo huonyesha ushauri mdogo kwenye kikapu cha mgeni, kama karak pamoja na machboos, ili aagize kidogo zaidi.',
      steps: [
        'Fungua {pairings}: zinapendekeza kitu kinachoendana kwenye kikapu cha mgeni.',
        'Kwenye {whenCart}, chagua chakula — au kundi zima — kinachoanzisha pendekezo.',
        'Kwenye {suggest}, chagua kile mgeni anapaswa kuongeza.',
        'Andika maneno yako, au acha wazi ili {pairsWith} itumike.',
        'Bonyeza {createPairing}. Inaonekana kwenye orodha.',
        'Kusimamisha pendekezo, bonyeza {remove} kwenye mstari wake.',
      ],
    },
  },
};
