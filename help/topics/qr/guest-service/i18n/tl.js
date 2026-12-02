// Tagalog — Guest QR menu: help at the table (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-service': {
      title: 'Tulong sa mesa',
      description: 'May dalawang bilog na button sa sulok ng menu: ang itim na kampana ay tumatawag ng waiter at ang puting resibo ay humihingi ng bill. Puwede ring palitan ng bisita ang wika at i-rate ang pagbisita.',
    },
  },
  topics: {
    'qr.guest-service.call-waiter': {
      title: 'Pagtawag sa waiter',
      subtitle: 'Humingi ng serbisyo, may tala kung gusto',
      about: 'Ang button na kampana ay tumatawag ng staff sa mesa mo, may maikling tala kung gusto mo.',
      steps: [
        'May kailangan? Ang itim na kampana ay tumatawag ng waiter sa mesa mo.',
        'Pindutin ang kampana para buksan ang {callWaiter}.',
        'Kung gusto mo, isulat ang kailangan mo, gaya ng tubig o dagdag na napkin.',
        'Pindutin ang {ring}. Agad na naaabisuhan ang staff.',
        'May tsek ang kampana. Puwede kang tumawag ulit pagkalipas ng isang minuto.',
      ],
    },
    'qr.guest-service.request-bill': {
      title: 'Paghingi ng bill',
      subtitle: 'Ipaalam sa staff na handa ka nang magbayad',
      about: 'Ang button na resibo sa itaas ng kampana ay humihiling sa staff na dalhin ang bill sa mesa mo.',
      steps: [
        'Handa nang umalis? Ang puting button sa itaas ng kampana ay humihingi ng bill.',
        'Pindutin ito. May maliit na window na nagtatanong kung gusto mo ang bill.',
        'Pindutin ang {confirmBill}. Dadalhin ito ng staff sa mesa mo.',
        'Makikita mo ang {staffNotified}, at may tsek ang button nang isang minuto.',
      ],
    },
    'qr.guest-service.feedback': {
      title: 'Pag-rate ng pagbisita',
      subtitle: 'Mga bituin para sa pagkain at serbisyo',
      about: 'Pagkatapos magbayad, puwedeng i-rate ng bisita ang pagbisita, pagkain at serbisyo, at mag-iwan ng ilang salita.',
      steps: [
        'Pagkatapos magbayad, pindutin ang {shareFeedback} para sabihin kung kumusta ito.',
        'Pindutin ang mga bituin: isa ay mahina, lima ay napakahusay.',
        'Puwede mo ring i-rate ang {food} at ang {service} nang hiwalay.',
        'Magdagdag ng ilang salita kung gusto mo, saka pindutin ang {send}.',
        'Diretso sa restawran ang mga salita mo. Salamat!',
      ],
    },
    'qr.guest-service.language': {
      title: 'Arabic o Ingles',
      subtitle: 'Palitan ang buong menu sa wika mo',
      about: 'Gumagana ang menu sa Ingles at Arabic. Isang button sa itaas ang nagpapalit ng lahat.',
      steps: [
        'Gumagana ang menu sa Ingles at sa Arabic.',
        'Pindutin ang {lang} sa itaas ng menu.',
        'Nagpapalit ang bawat salita, pati pangalan at paglalarawan ng pagkain.',
        'Pindutin ulit ang parehong button para bumalik kahit kailan.',
      ],
    },
  },
};
