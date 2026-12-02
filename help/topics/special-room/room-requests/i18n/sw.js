// Swahili — Room requests (machine-drafted, awaiting native review).
export default {
  areas: {
    'room-requests': {
      title: 'Maombi ya chumba',
      description: 'Skrini ya chumba maalum inaonyesha kila ombi la mkaa, shisha, maji na mengineyo, la zamani kwanza. Kila kadi inaonyesha meza, muda wa kusubiri na cha kupeleka; weka alama unapoanza na unapomaliza.',
    },
  },
  topics: {
    'special-room.room-requests.reading': {
      title: 'Kusoma ombi',
      subtitle: 'Meza, muda wa kusubiri, nani ameomba na cha kupeleka',
      about: 'Kila kadi kwenye skrini ya chumba maalum ni ombi moja. Inakuambia cha kupeleka, kwa meza ipi, na wamesubiri kwa muda gani.',
      steps: [
        'Skrini hii inaonyesha kila kitu chumba maalum kinapaswa kupeleka, kama mkaa na maji.',
        'Namba kubwa ni meza. Saa inaonyesha ombi limesubiri dakika ngapi.',
        'Baada ya dakika 10 muda unakuwa mwekundu. Peleka hilo kwanza.',
        '{waiting} maana yake hakuna aliyeanza bado; {inProgress} maana yake mtu analishughulikia.',
        'Kando ya alama: nani ameomba — mgeni, kaunta, mhudumu, au chakula kwenye oda.',
        'Kila mstari ni cha kupeleka na idadi yake. Maelezo ya mgeni yanaonekana chini yake.',
        'Namba iliyo juu inaonyesha maombi mangapi bado yako wazi.',
      ],
    },
    'special-room.room-requests.start-done': {
      title: 'Anza na Maliza',
      subtitle: 'Onyesha timu kuwa unalishughulikia, kisha liondoe likiisha',
      about: 'Miguso miwili inasogeza ombi: mmoja unapoanza kuliandaa, mwingine linapofika mezani.',
      steps: [
        'Ombi jipya linalia na kutokea kwenye skrini likiwa na alama nyekundu {waiting}.',
        'Unapoanza kuliandaa, gusa {start}.',
        'Kadi inakuwa ya rangi ya chungwa na kuonyesha {inProgress}, ili timu ijue linashughulikiwa.',
        'Ukishalipeleka mezani, gusa {done}.',
        'Kadi inaondoka kwenye skrini na namba iliyo juu inapungua.',
        'Kazi ya haraka? Unaweza kugusa {done} moja kwa moja, bila {start}.',
        'Kila kitu kikitoka, skrini inasema {empty}',
      ],
    },
  },
};
