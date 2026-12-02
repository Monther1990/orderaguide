// Tagalog — Waiter · Orders (machine-drafted, awaiting native review).
export default {
  areas: {
    ordering: {
      title: 'Mga order',
      description: 'Kumuha ng order sa mesa gamit ang larawan ng pagkain, ihain ang handa na sa kusina, at itala ang mga order mula sa delivery apps.',
    },
  },
  topics: {
    'waiter.ordering.take-order': {
      title: 'Pagkuha ng order gamit ang larawan',
      subtitle: 'I-tap ang pagkain, pumili ng opsyon, magdagdag ng note, ipadala',
      about: 'Kunin ang order sa mesa gamit ang phone mo. Natatanggap ito ng kusina pagkapadala mo.',
      steps: [
        'Kunin ang order sa mesa sa pag-tap sa larawan ng mga pagkain.',
        'Buksan ang mesa, i-tap ang {newOrder}, i-tap kung ilan ang bisita, saka {seatTable}.',
        'I-tap ang larawan ng pagkain para idagdag. Ipinapakita ng pulang numero kung ilan na.',
        'Kung may pagpipilian ang pagkain, tulad ng kanin dito, pumili ng isa at i-tap ang {add}.',
        'I-tap ang {reviewOrder} sa ibaba para tingnan ang order.',
        'Sumulat ng note para sa kusina sa ilalim ng pagkain, halimbawa walang sibuyas.',
        'I-tap ang {sendN}. Agad na natatanggap ng kusina ang order.',
      ],
    },
    'waiter.ordering.serve': {
      title: 'Paghahain ng handang pagkain',
      subtitle: 'Tingnan kung ano ang handa sa kusina at markahang naihain',
      about: 'Nasa tab na Mga order ang bawat order na tapos na sa kusina, para walang matagal na naghihintay sa pass.',
      steps: [
        'Ipinapakita ng {orders} ang mga pagkaing handa na sa kusina, naghihintay sa pass.',
        'Bawat card ay may mesa, kitchen ticket at oras.',
        'Isang pagkain ang dala mo? I-tap ang linya nito at magkakaroon ito ng tsek.',
        'I-tap ang {deliver} kapag nasa mesa na ang buong order.',
        'Mawawala ang card sa listahan at bababa ang numero sa {orders}.',
      ],
    },
    'waiter.ordering.other-system': {
      title: 'Order mula sa ibang sistema',
      subtitle: 'Itala ang Talabat order para sa kusina at stock',
      about: 'Para sa mga order na bayad na sa app tulad ng Talabat. Lumalabas lang ang button kapag naka-on ang ibang sistema sa restaurant mo.',
      steps: [
        'Bayad na ang mga Talabat order. Itala ang mga ito dito para makita ng kusina.',
        'Sa {menu}, i-tap ang {newOsys} sa itaas.',
        'Napili na ang Talabat. I-type ang {theirRef} mula sa app nila.',
        'I-tap ang {addItems}, saka i-tap ang mga pagkain gaya ng ibang order.',
        'I-tap ang {reviewOrder}. Makikitang bayad na ang order sa Talabat.',
        'I-tap ang {osysSend}. Makikita ng kusina, stock at reports ang benta.',
        'Nasa itaas ang mga Talabat order ngayong araw, kung may kailangang i-cancel.',
      ],
    },
  },
};
