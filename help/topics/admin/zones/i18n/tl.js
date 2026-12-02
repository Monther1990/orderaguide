export default {
  areas: {
    zones: {
      title: 'Mga zone ng kusina',
      description: 'Hinahati ng zones ang kitchen screen sa mga station, tulad ng hot kitchen o grill, para makita lang ng bawat cook ang mga pagkaing siya ang gumagawa.',
    },
  },
  topics: {
    'admin.zones.create': {
      title: 'Hatiin ang kusina sa mga zone',
      subtitle: 'Ipadala ang bawat pagkain sa tamang station sa kitchen screen',
      about: 'Ang zone ay isang station sa kusina mo. Magkakasamang lumalabas ang mga pagkain nito sa kitchen screen, sa kulay ng zone.',
      steps: [
        'Sa kitchen zones, nakikita lang ng bawat cook ang mga pagkaing siya ang gumagawa.',
        'Pindutin ang {newZone} para magdagdag ng station, tulad ng grill.',
        'Pangalanan ang zone sa English at sa Arabic.',
        'Pumili ng kulay para mabilis makita ng cooks ang tickets ng zone na ito.',
        'I-tick ang mga pagkaing ginagawa ng station na ito.',
        'Pindutin ang {create}. Sa screen na ng zone na ito pupunta ang mga pagkaing ito.',
      ],
    },
    'admin.zones.printer': {
      title: 'Mag-print ng zone sa sarili nitong printer',
      subtitle: 'Bigyan ang isang station ng sariling kitchen printer',
      about: 'Kung may sariling kitchen printer ang isang station, doon puwedeng mag-print ang tickets nito sa halip na sa main printer.',
      steps: [
        'Pindutin ang {edit} sa isang zone para baguhin ito.',
        'I-type ang address ng kitchen printer mo sa {printerIp}.',
        'Pindutin ang {save}. Sa printer na iyon na magpi-print ang tickets ng zone na ito.',
        'Makikita na sa card ang printer sa ilalim ng pangalan ng zone.',
      ],
    },
    'admin.zones.edit-remove': {
      title: 'Baguhin o tanggalin ang zone',
      subtitle: 'Ilipat ang mga pagkain sa ibang zone o pagsamahin ulit',
      about: 'Alisin ang mga pagkain sa isang zone, o tanggalin ang zone. Babalik ang mga pagkain nito sa main kitchen list.',
      steps: [
        'Pindutin ang {edit}, tapos alisin ang tick sa pagkain para alisin ito sa zone.',
        'Pindutin ang {save} para i-update ang zone.',
        'Pindutin ang {remove} para burahin ang zone na hindi mo na kailangan.',
        'Babalik ang mga pagkain nito sa general kitchen queue. Pindutin ang {remove} para kumpirmahin.',
      ],
    },
  },
};
