// Tagalog — Your kitchen station (machine-drafted, awaiting native review).
export default {
  areas: {
    station: {
      title: 'Ang iyong istasyon sa kusina',
      description: 'Inaayos ng itaas na bar ang screen na ito para sa iyong istasyon: aling zone ang ipapakita, kung lalabas ang mga tiket, ipi-print, o pareho, at ang tunog para sa mga bagong order.',
    },
  },
  topics: {
    'kds.station.zones': {
      title: 'Mga zone: makita lang ang iyong mga ulam',
      subtitle: 'Ipakita ang isang istasyon lang, gaya ng mainit na kusina, sa screen na ito',
      about: 'Kung hinati ang iyong kusina sa mga zone, bawat screen ay makakapagpakita lang ng mga ulam ng sarili nitong istasyon.',
      steps: [
        'Hinahayaan ng mga zone ang bawat istasyon na makita lang ang mga ulam na ginagawa nito.',
        'Ipinapakita ng {allZones} ang bawat tiket ng buong kusina.',
        'Pindutin ang iyong istasyon, halimbawa {hotKitchen}.',
        'Ang mga tiket lang na may iyong mga ulam ang natitira. Kumukupas ang ibang ulam para malampasan mo.',
        'Ipinapakita ng may kulay na tuldok kung saang istasyon kabilang ang ulam.',
        'Pindutin ang {allZones} para makita ulit ang buong kusina. Tinatandaan ng screen ang pinili mo.',
        'Ang manager ang nag-aayos ng mga zone at mga ulam nito sa Admin, sa Kitchen zones.',
      ],
    },
    'kds.station.print-modes': {
      title: 'Mga paraan ng pag-print',
      subtitle: 'Ipakita ang mga tiket sa screen, i-print, o pareho',
      about: 'Bawat screen sa kusina ang pumipili kung paano tatanggap ng order: sa screen, sa papel, o pareho.',
      steps: [
        'Itinatakda ng button na ito kung paano tumatanggap ng order ang screen. Bawat pindot ay lilipat sa susunod.',
        '{screen}: sa screen na ito lang lumalabas ang mga tiket. Walang napi-print.',
        'Pindutin nang isang beses para sa {both}: lalabas dito ang mga tiket at ipi-print din sa device na ito.',
        'Pindutin ulit para sa {printOnly}: nagiging istasyon ng pag-print ang screen.',
        'Kusang napi-print ang mga bagong order. Ang hindi pa napi-print ay naghihintay dito; pindutin ang {print}.',
        'Kailangan ng isa pang kopya? Pindutin ang {printAgain}.',
        'Pindutin ang {testPrint} para subukan ang printer. Panatilihing bukas ang screen habang may serbisyo.',
      ],
    },
    'kds.station.sound': {
      title: 'Tunog at mga alerto',
      subtitle: 'Marinig ang mga bagong order at malaman na nakakonekta ang screen',
      about: 'Tumutunog ang itaas na bar para sa mga bagong order, ipinapakita ang oras, at sinasabi kung nakakonekta pa ang screen.',
      steps: [
        'Ipinapakita ng itaas na bar ang oras, ang setting ng tunog at ang koneksyon.',
        'Pindutin ang {enableSound} para tumunog ang mga bagong order.',
        'Bawat bagong order ay may tunog na ngayon at lumalabas sa screen.',
        'Pindutin ang {soundOn} para patahimikin ang alerto. Magiging {muted} ito; pindutin ulit para ibalik.',
        'Berde ang tuldok sa tabi ng orasan kapag konektado, at pula habang kumokonekta ulit.',
        'May maikling mensahe kapag tumawag ang isang mesa o may ulam na tinanggal sa order.',
      ],
    },
  },
};
