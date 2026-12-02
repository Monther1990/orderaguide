// Tagalog — Waiter · Payment (machine-drafted, awaiting native review).
export default {
  areas: {
    collect: {
      title: 'Bayad',
      description: 'Singilin ang bill sa mesa, cash man o card, nang hindi pumupunta sa kaha. Saka bakantehin ang mesa para sa susunod na bisita.',
    },
  },
  topics: {
    'waiter.collect.cash': {
      title: 'Paniningil ng bayad',
      subtitle: 'Tumanggap ng cash, tingnan ang sukli, saka bakantehin ang mesa',
      about: 'Maningil sa mesa: kinukuwenta ng app ang sukli at isinasara ang bill.',
      steps: [
        'Maningil sa mesa gamit ang phone mo, cash man o card.',
        'Buksan ang mesa, tingnan ang mga pagkain at kabuuan, saka i-tap ang {collectBtn}.',
        'Napili ang {cash}. I-type ang halagang ibinigay ng bisita, tulad ng 20.',
        'Ipinapakita ng {change} ang isusukli, dito 5.930.',
        'I-tap ang {collect}. Nai-save ang bayad.',
        'Ipinapakita ng bill ang {paymentComplete}. Pag-alis ng bisita, i-tap ang {freeTable}.',
        'Bakante na ulit ang T-1, handa sa susunod na bisita.',
      ],
    },
    'waiter.collect.card': {
      title: 'Pagbayad gamit ang card',
      subtitle: 'I-swipe ang card sa terminal, saka itala dito',
      about: 'Ginagawa ang bayad sa card sa card machine, saka itinatala dito para maisara ang bill.',
      steps: [
        'Kapag card ang bayad ng bisita, itala rin ito dito para maisara ang bill.',
        'Buksan ang mesa at i-tap ang {collectBtn}.',
        'I-tap ang {card}. Hihilingin ng sheet na kumpirmahin ang halaga sa card.',
        'I-swipe ang card sa payment machine at hintaying maaprubahan.',
        'Saka i-tap ang {collect}. Mamarkahang bayad sa card ang bill.',
      ],
    },
  },
};
