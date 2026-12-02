// Swahili — Waiter · Curbside (machine-drafted, awaiting native review).
export default {
  areas: {
    cars: {
      title: 'Magari',
      description: 'Hii ni kwa wageni wanaobaki ndani ya gari. Chukua oda pamoja na namba ya gari, kisha mkabidhi jikoni wakimaliza.',
    },
  },
  topics: {
    'waiter.cars.new-car': {
      title: 'Oda mpya ya gari',
      subtitle: 'Chukua oda ya mgeni anayesubiri ndani ya gari',
      about: 'Oda kwa mgeni aliye kwenye maegesho: vyakula kwanza, kisha namba ya gari ili timu ilipate.',
      steps: [
        '{curbside} ni kwa wageni wanaoagiza wakiwa ndani ya gari nje.',
        'Gusa {newCurb}, kisha gusa vyakula anavyotaka mgeni.',
        'Gusa {reviewOrder}, kisha {carStep} kusema ni gari lipi.',
        'Andika {plate}, kama 12345 AB, na gusa kitufe cha aina ya gari.',
        'Namba ya simu si lazima. Ukiiweka, mgeni anajiunga na mpango wako wa uaminifu.',
        'Gusa {payLater} kuituma jikoni, au {collect} kupokea malipo sasa.',
        'Gari sasa linasubiri kwenye orodha na namba yake na namba ya kuchukua.',
      ],
    },
    'waiter.cars.deliver': {
      title: 'Kukabidhi kwenye gari',
      subtitle: 'Pokea malipo, kisha kabidhi oda ikiwa tayari',
      about: 'Oda ya gari ikiwa tayari, pokea malipo na uweke alama imekabidhiwa unapoikabidhi.',
      steps: [
        'Jikoni wakimaliza oda ya gari, kadi yake inakuwa kijani na kumetameta.',
        'Gusa kadi ya gari kufungua oda yake.',
        'Bado haijalipwa? Karatasi inaonyesha {payFirst}.',
        'Gusa {collect}, chagua {card} au pesa taslimu, na upokee malipo.',
        'Sasa gusa {deliveredToCar} unapomkabidhi mgeni mfuko.',
        'Gari linaondoka kwenye orodha. {noCars} maana yake wote wamehudumiwa.',
      ],
    },
  },
};
