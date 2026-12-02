// Tagalog — Kitchen tickets (machine-drafted, awaiting native review).
export default {
  areas: {
    tickets: {
      title: 'Mga tiket sa kusina',
      description: 'Bawat order na dapat lutuin ng kusina ay lumalabas bilang tiket, pinakaluma muna. Ipinapakita ng bawat tiket ang mga ulam, binibilang ang oras ng paghihintay, at lumilipat mula bago, inihahanda, hanggang handa habang pinipindot mo.',
    },
  },
  topics: {
    'kds.tickets.reading': {
      title: 'Pagbasa ng tiket',
      subtitle: 'Mesa, mga ulam, dagdag at mga kulay ng oras ng paghihintay',
      about: 'Bawat card sa screen ng kusina ay isang order. Sinasabi nito kung ano ang lulutuin, para kanino, at gaano na katagal naghihintay ang bisita.',
      steps: [
        'Ipinapakita ng screen ng kusina ang bawat order na lulutuin, isang tiket bawat isa, pinakaluma muna.',
        'Ang malaking numero ay ang mesa. Sa ilalim nito ang numero ng tiket at ang oras.',
        'Bawat linya ay isang ulam at ilan ang gagawin. Ang mga dagdag ay nasa ilalim na may +.',
        'Bumibilang ang orasan mula sa oras ng order: berde, tapos dilaw, tapos pula.',
        'Ang pulang {urgent} ay nangangahulugang matagal nang naghihintay ang bisita. Unahin ito.',
        'Ang berdeng {paid} ay nangangahulugang bayad na ang bisita. Tapusin at ihain.',
      ],
    },
    'kds.tickets.start-ready': {
      title: 'Simulan ang paghahanda → Handa',
      subtitle: 'Ipaalam sa lahat kung kailan ka nagsimulang magluto at kung handa na',
      about: 'Dalawang pindot ang nagpapausad sa tiket: isa kapag nagsimula kang magluto, isa kapag handa na ang pagkain.',
      steps: [
        'Dumarating ang mga bagong order sa screen na may pulang {new} at tunog.',
        'Kapag sinimulan mong lutuin ang isang tiket, pindutin ang {start}.',
        'Nagiging dilaw ang tiket at ipinapakita ang {preparing}, para alam ng lahat na niluluto ito.',
        'Kapag tapos na ang lahat ng ulam nito, pindutin ang {ready}.',
        'Nagiging berde ang tiket, saka nawawala sa screen. Handa nang ihain ang pagkain.',
      ],
    },
    'kds.tickets.sold-out': {
      title: 'Markahan ang ulam na ubos na',
      subtitle: 'Itigil ang pagbebenta ng ulam saanman, mula mismo sa tiket',
      about: 'Kapag naubusan ang kusina ng isang ulam, pindutin nang matagal ang pangalan nito sa anumang tiket para itigil agad ang pagbebenta.',
      steps: [
        'Naubos ang isang ulam? Maaari mong itigil ang pagbebenta nito mula mismo sa tiket.',
        'Pindutin nang matagal ang pangalan ng ulam hanggang maging pink ito.',
        'May lalabas na kahon para kumpirmahin. Mawawala ang ulam sa menu ng bisita, POS at waiter app.',
        'Maling ulam ang napindot? Pindutin ang {cancel} at walang magbabago.',
        'Pindutin ang {confirm86}. Hindi na ito maoorder ng mga bisita at staff.',
      ],
    },
  },
};
