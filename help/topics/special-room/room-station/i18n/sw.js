// Swahili — Room device setup (machine-drafted, awaiting native review).
export default {
  areas: {
    'room-station': {
      title: 'Kuandaa kifaa cha chumba',
      description: 'Upau wa juu unaandaa kifaa kilicho chumbani: kama maombi yaonekane, yachapishwe au yote mawili, printa ipi itumike, na sauti ya maombi mapya.',
    },
  },
  topics: {
    'special-room.room-station.print-modes': {
      title: 'Skrini, kuchapisha au vyote',
      subtitle: 'Chagua jinsi kifaa hiki kinavyoshughulikia maombi',
      about: 'Kila kifaa chumbani kinajichagulia jinsi maombi yanavyokifikia: kwenye skrini, kwenye karatasi, au vyote.',
      steps: [
        'Kitufe hiki kinaweka jinsi kifaa hiki kinavyopokea maombi. Kila mguso unaenda kwa kinachofuata.',
        '{screen}: maombi yanaonekana kwenye skrini hii tu. Hakuna kinachochapishwa.',
        'Gusa mara moja kwa {both}: maombi yanaonekana hapa na pia yanachapishwa kwenye kifaa hiki.',
        'Sasa kila kadi ina kitufe ⎙. Kiguse kuchapisha tiketi hiyo tena.',
        'Gusa tena kwa {printOnly}: skrini inakuwa orodha rahisi ya tiketi.',
        'Tiketi zinajichapisha na kuonyesha {printed}. Unahitaji nakala? Gusa {printAgain}.',
        'Kazi ikishatoka, gusa {done} kuiondoa kwenye orodha.',
        'Meneja huweka chaguo la kuanzia kwenye Admin, chini ya Mipangilio, Jikoni.',
      ],
    },
    'special-room.room-station.printer': {
      title: 'Printa ya kifaa hiki',
      subtitle: 'Chagua printa ya tiketi za chumba na uijaribu',
      about: 'Chumba kinachapisha kwenye printa yake, si ya kaunta wala ya jikoni. Unaichagua hapa, kwenye kifaa cha chumba chenyewe.',
      steps: [
        'Kila kifaa cha chumba kinachapisha kwenye printa yake. Iandae hapa, kwenye kifaa chenyewe.',
        'Gusa {printers}. Kwanza kinakagua kama programu ya uchapishaji QZ Tray inafanya kazi.',
        'Nukta nyekundu? Fungua QZ Tray kwenye kompyuta hii, kisha gusa {refresh}.',
        'Nukta ya kijani: QZ Tray inafanya kazi na printa ilizozipata zimeorodheshwa.',
        'Chini ya {roomTickets}, chagua printa ya tiketi za chumba.',
        'Au gusa {useDefault} kutumia printa ya kawaida ya kompyuta hii.',
        'Gusa {testPrint} kuijaribu. {testArabic} hukagua kama Kiarabu kinachapishwa vizuri.',
        'Gusa {printers} tena kufunga. Chaguo linahifadhiwa kwenye kifaa hiki tu.',
      ],
    },
    'special-room.room-station.sound': {
      title: 'Sauti na muunganisho',
      subtitle: 'Sikia maombi mapya na ujue skrini imeunganishwa',
      about: 'Upau wa juu unahesabu maombi yaliyo wazi, unalia kwa mapya, na unakuambia kama skrini bado imeunganishwa.',
      steps: [
        'Upau wa juu unaonyesha maombi mangapi yako wazi, sauti na muunganisho.',
        'Ukiona {enableSound}, kiguse ili maombi mapya yaweze kulia.',
        'Sasa kila ombi jipya linalia kengele na kutokea kwenye skrini.',
        'Gusa {sound} kuinyamazisha. Kisha inasoma {muted}; gusa tena kuiwasha.',
        'Nukta ndogo ni ya kijani skrini ikiwa hai, na nyekundu inapounganisha upya.',
        'Acha skrini hii wazi. Inajisasisha yenyewe, hakuna haja ya kupakia upya.',
      ],
    },
  },
};
