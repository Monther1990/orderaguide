// Filipino — POS orders (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-orders': {
      title: 'Pagkuha ng order',
      description: 'Ipinapakita ng till ang lahat ng mesa sa kaliwa at ang bukas na bill sa kanan. Dito sinisimulan ang order sa mesa, takeaway, walk-in, curbside at delivery, pinipili ang mga opsyon ng pagkain, at vino-void ang pagkain kung kailangan.',
    },
  },
  topics: {
    'pos.till-orders.floor': {
      title: 'Ang till sa isang tingin',
      subtitle: 'Mga mesa sa kaliwa, ang bukas na bill sa kanan',
      about: 'Mabilis na silip sa till: ang mga mesa, ang bahagi ng bill, ang mga button ng order at ang itaas na bar.',
      steps: [
        'Ipinapakita ng till ang lahat ng mesa sa isang gilid at ang bukas na bill sa kabila.',
        'Ang pulang guhit sa gilid ay ibig sabihing may nakaupong bisita. Makikita mo ang total, minuto at bilang ng bisita.',
        'I-tap ang isang mesa para buksan ang bill nito.',
        'Ang {addTakeaway} at ang mga button sa tabi nito ay nagsisimula ng order na walang mesa.',
        'Nasa itaas na bar ang {calls}, {printer}, at {closeDay} para sa dulo ng araw.',
        'Ang mga filter tulad ng {fOccupied} ay nagpapakonti ng mesang nakikita. Ipinapakita ng {map} ang plano ng kuwarto.',
      ],
    },
    'pos.till-orders.table': {
      title: 'Bagong order sa mesa',
      subtitle: 'Paupuin ang bisita, i-tap ang pagkain, ipadala sa kusina',
      about: 'Magsimula ng order para sa bisita sa bakanteng mesa at ipadala ito sa kusina.',
      steps: [
        'I-tap ang bakanteng mesa para magsimula ng order para sa mga bisitang nakaupo roon.',
        'I-tap ang {newOrder}, tapos i-tap kung ilan ang nakaupong bisita.',
        'I-tap ang {seatTable}. Bubukas ang menu para sa mesang ito.',
        'I-tap ang pagkain para idagdag sa order. I-tap ulit para sa isa pa.',
        'I-tap ang {reviewOrderBtn} para tingnan ang order bago ipadala.',
        'I-tap ang {send}. Matatanggap ng kusina ang order at magiging okupado ang mesa.',
      ],
    },
    'pos.till-orders.takeaway': {
      title: 'Takeaway at walk-in',
      subtitle: 'Order na walang mesa, may kusang pickup number',
      about: 'Magsimula ng takeaway o walk-in na order. Maghihintay ito sa hilera sa itaas hanggang mabayaran.',
      steps: [
        'Walang mesa ang takeaway at walk-in na order. Simulan ang mga ito sa hilerang ito.',
        'I-tap ang {addTakeaway}. Kusang ibinibigay ang pickup number.',
        'Hindi kailangan ang pangalan at phone number. I-type kung gusto mo.',
        'I-tap ang {createAdd}. Bubukas ang menu para sa order na ito.',
        'I-tap ang mga pagkain, tapos tingnan at ipadala, gaya ng order sa mesa.',
        'Maghihintay ang order sa hilerang ito hanggang magbayad at kunin ito ng bisita.',
        'Para sa bisitang kakain dito pero walang mesa, i-tap ang {addWalkin} at gawin din ang pareho.',
      ],
    },
    'pos.till-orders.curbside-delivery': {
      title: 'Curbside at delivery',
      subtitle: 'Order para sa sasakyang nasa labas o para sa isang address',
      about: 'Kailangan ng curbside ang plate number ng sasakyan; kailangan ng delivery ang address. Pagkatapos, magdagdag ng pagkain gaya ng dati.',
      steps: [
        'Ang curbside ay para sa bisitang naghihintay sa sasakyan nila. Ang delivery ay ipinapadala sa isang address.',
        'I-tap ang {addCurbside} at i-type ang plate number. Kailangan ito.',
        'Idagdag ang uri at kulay ng sasakyan para madaling makita, tapos i-tap ang {createAdd}.',
        'I-tap ang mga pagkain at ipadala sa kusina gaya ng dati.',
        'Para sa delivery, i-tap ang {addDelivery} at i-type ang address. Kailangan ito.',
        'I-tap ang {createAdd}, tapos idagdag ang mga pagkain sa parehong paraan.',
      ],
    },
    'pos.till-orders.options': {
      title: 'Mga opsyon sa pagkain',
      subtitle: 'Mga pagpipilian, tala para sa kusina, at pag-hold ng course',
      about: 'May mga pagkaing nagtatanong muna ng pagpipilian bago idagdag. Puwede ka ring magdagdag ng tala para sa kusina o mag-hold ng pagkain.',
      steps: [
        'May mga pagkaing may pagpipilian, tulad ng klase ng kanin.',
        'I-tap ang pagkain. Bubukas ang mga pagpipilian nito.',
        'Ang {required} ay ibig sabihing kailangang pumili ng isa. I-tap ang pagpipilian; may presyo ang mga dagdag.',
        'Gamitin ang − at + para sa higit sa isa, tapos i-tap ang {optAdd}.',
        'Mag-type ng tala para sa kusina sa ilalim ng pagkain, tulad ng walang sibuyas.',
        'I-tap ang {hold} para ipahuli ang course na ito. I-tap ulit para ipadala na.',
      ],
    },
    'pos.till-orders.void': {
      title: 'I-void ang pagkain',
      subtitle: 'Tanggalin sa bill ang naipadalang pagkain, may dahilan',
      about: 'Tinatanggal ng void ang pagkaing naipadala na. Kailangan nito ng dahilan at, para sa staff, ng passcode ng manager.',
      steps: [
        'Tinatanggal ng void ang pagkain sa bill matapos itong maipadala, halimbawa kung ibinalik ito.',
        'I-tap ang {void} sa linya ng pagkain.',
        'I-type ang dahilan. Makikita ito mamaya sa Void report.',
        'Ita-type ng manager ang passcode niya para pumayag. Hindi na ito kailangan ng mga manager mismo.',
        'I-tap ang {voidItem}. Matatanggal ang pagkain at bababa ang total ng bill.',
      ],
    },
  },
};
