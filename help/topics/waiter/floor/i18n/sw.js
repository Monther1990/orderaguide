// Swahili — Waiter · Tables (machine-drafted, awaiting native review).
export default {
  areas: {
    floor: {
      title: 'Meza',
      description: 'Kichupo cha Meza ni ukurasa mkuu wa mhudumu: kila meza na bili yake na muda. Gusa meza ili kuwaketisha wageni, kuchukua oda au kupokea malipo.',
    },
  },
  topics: {
    'waiter.floor.overview': {
      title: 'Skrini ya mhudumu',
      subtitle: 'Soma kadi za meza na vichupo vya chini',
      about: 'Kichupo cha Meza kinaonyesha kila meza ya ukumbi wako: nani ameketi, bili hadi sasa na kwa muda gani.',
      steps: [
        'Hii ni skrini yako kuu: meza zote za ukumbi mahali pamoja.',
        'Ukingo mwekundu unamaanisha wageni wameketi. Unaonyesha bili, dakika na idadi ya wageni.',
        'Meza zilizoandikwa {free} ziko wazi na tayari kwa wageni wapya.',
        'Vichupo vya chini vinakupeleka kati ya {tables}, {calls}, {orders} na vingine.',
        '{curbside} ni kwa magari yanayosubiri nje. {menu} inaonyesha vyakula na bei.',
        'Namba kwenye {orders} inahesabu oda zilizo tayari kuhudumiwa.',
        'Kitone cha kijani kinamaanisha uko mtandaoni. Miito na oda mpya huja zenyewe.',
      ],
    },
    'waiter.floor.seat': {
      title: 'Kuwaketisha wageni mezani',
      subtitle: 'Chagua meza wazi na useme idadi ya wageni',
      about: 'Waketishe wageni wanapoketi, ili timu nzima ione meza ina watu na ni wangapi.',
      steps: [
        'Wageni wakiketi, weka alama kwamba meza ina watu ili kila mtu ajue.',
        'Gusa meza wazi, hapa T-3, ili kuifungua.',
        'Gusa {seatGuests} chini ya namba ya meza.',
        'Gusa idadi ya wageni walioketi, kwa mfano 4.',
        'Kwa mgeni wa kawaida, gusa {addGuestDetails} kuandika jina.',
        'Gusa {seatTable}. Meza sasa inaonyesha idadi ya wageni.',
        'Gusa {close}. T-3 sasa ina ukingo mwekundu, saa na idadi ya wageni.',
      ],
    },
  },
};
