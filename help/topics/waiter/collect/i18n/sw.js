// Swahili — Waiter · Payment (machine-drafted, awaiting native review).
export default {
  areas: {
    collect: {
      title: 'Malipo',
      description: 'Pokea bili mezani, kwa pesa taslimu au kadi, bila kwenda kwa keshia. Kisha iachie meza kwa wageni wanaofuata.',
    },
  },
  topics: {
    'waiter.collect.cash': {
      title: 'Kupokea malipo',
      subtitle: 'Pokea pesa, ona chenji, kisha iachie meza',
      about: 'Pokea malipo mezani: programu inahesabu chenji na kufunga bili.',
      steps: [
        'Pokea malipo mezani kwa simu yako, kwa pesa taslimu au kadi.',
        'Fungua meza, hakiki vyakula na jumla, kisha gusa {collectBtn}.',
        '{cash} imechaguliwa. Andika kiasi anachokupa mgeni, kama 20.',
        '{change} inaonyesha chenji ya kurudisha, hapa 5.930.',
        'Gusa {collect}. Malipo yanahifadhiwa.',
        'Bili inaonyesha {paymentComplete}. Wageni wakiondoka, gusa {freeTable}.',
        'T-1 iko wazi tena, tayari kwa wageni wanaofuata.',
      ],
    },
    'waiter.collect.card': {
      title: 'Kulipa kwa kadi',
      subtitle: 'Pitisha kadi kwenye mashine, kisha iandike hapa',
      about: 'Malipo ya kadi yanafanyika kwenye mashine ya kadi, kisha yanaandikwa hapa ili bili ifungwe.',
      steps: [
        'Mgeni akilipa kwa kadi, iandike hapa pia ili bili ifungwe.',
        'Fungua meza na gusa {collectBtn}.',
        'Gusa {card}. Karatasi inakuomba uthibitishe kiasi cha kadi.',
        'Pitisha kadi kwenye mashine ya malipo na usubiri ikubaliwe.',
        'Kisha gusa {collect}. Bili inawekwa alama imelipwa kwa kadi.',
      ],
    },
  },
};
