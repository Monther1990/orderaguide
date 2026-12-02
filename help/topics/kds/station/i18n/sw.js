// Swahili — Your kitchen station (machine-drafted, awaiting native review).
export default {
  areas: {
    station: {
      title: 'Kituo chako cha jikoni',
      description: 'Upau wa juu unaandaa skrini hii kwa kituo chako: sehemu gani ionyeshe, kama tiketi zionekane, zichapishwe au vyote viwili, na sauti ya oda mpya.',
    },
  },
  topics: {
    'kds.station.zones': {
      title: 'Sehemu: ona vyakula vyako tu',
      subtitle: 'Onyesha kituo kimoja, kama jiko la moto, kwenye skrini hii',
      about: 'Kama jikoni lako limegawanywa kuwa sehemu, kila skrini inaweza kuonyesha vyakula vya kituo chake tu.',
      steps: [
        'Sehemu zinaruhusu kila kituo cha kupikia kuona vyakula vyake tu.',
        '{allZones} inaonyesha tiketi zote za jikoni zima.',
        'Gusa kituo chako, kwa mfano {hotKitchen}.',
        'Tiketi zenye vyakula vyako tu ndizo zinabaki. Vyakula vingine vinafifia ili uviruke.',
        'Nukta ya rangi inaonyesha chakula ni cha kituo gani.',
        'Gusa {allZones} kuona jikoni zima tena. Skrini inakumbuka chaguo lako.',
        'Meneja anaweka sehemu na vyakula vyake kwenye Admin, chini ya sehemu za jikoni.',
      ],
    },
    'kds.station.print-modes': {
      title: 'Njia za kuchapisha',
      subtitle: 'Onyesha tiketi kwenye skrini, zichapishe, au vyote viwili',
      about: 'Kila skrini ya jikoni inachagua yenyewe jinsi inavyopokea oda: kwenye skrini, kwenye karatasi, au vyote viwili.',
      steps: [
        'Kitufe hiki kinaamua jinsi skrini hii inavyopokea oda. Kila mguso unaenda kwenye chaguo linalofuata.',
        '{screen}: tiketi zinaonekana kwenye skrini hii tu. Hakuna kinachochapishwa.',
        'Gusa mara moja kwa {both}: tiketi zinaonekana hapa na pia zinachapishwa kwenye kifaa hiki.',
        'Gusa tena kwa {printOnly}: skrini inakuwa kituo cha kuchapisha.',
        'Oda mpya zinachapishwa zenyewe. Ambazo bado hazijachapishwa zinasubiri hapa; gusa {print}.',
        'Unahitaji nakala nyingine? Gusa {printAgain}.',
        'Gusa {testPrint} kujaribu printa. Acha skrini hii wazi wakati wa kazi.',
      ],
    },
    'kds.station.sound': {
      title: 'Sauti na tahadhari',
      subtitle: 'Sikia oda mpya na ujue skrini imeunganishwa',
      about: 'Upau wa juu unalia kwa oda mpya, unaonyesha saa, na unakuambia kama skrini bado imeunganishwa.',
      steps: [
        'Upau wa juu unaonyesha saa, mpangilio wa sauti na muunganisho.',
        'Gusa {enableSound} ili oda mpya ziweze kulia.',
        'Sasa kila oda mpya inatoa sauti na kuingia kwenye skrini.',
        'Gusa {soundOn} kunyamazisha tahadhari. Kisha inasoma {muted}; gusa tena kurudisha.',
        'Nukta karibu na saa ni ya kijani ikiwa imeunganishwa, na nyekundu inapounganisha upya.',
        'Ujumbe mfupi unakuambia meza inapoita au chakula kinapoondolewa kwenye oda.',
      ],
    },
  },
};
