// Tagalog — Guest QR menu: paying (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-paying': {
      title: 'Pagbabayad',
      description: 'Nagbabayad ang bisita mula sa pahina ng order: online gamit ang card kung pinapayagan ng restawran, o tatawag ng waiter para magbayad sa mesa. Ang mga miyembro ng rewards club ay nakakakuha rin ng puntos.',
    },
  },
  topics: {
    'qr.guest-paying.pay-online': {
      title: 'Pagbabayad online',
      subtitle: 'Magbayad gamit ang card mula sa pahina ng order',
      about: 'Bayaran ang bill gamit ang card mula sa sarili mong phone. Lumalabas lang ang button kung binuksan ito ng restawran.',
      steps: [
        'Puwede kang magbayad mula sa pahina ng order, nang hindi naghihintay ng bill.',
        'Pindutin ang {payOnline}. Bubukas ang ligtas na window para magbayad gamit ang card.',
        'Kapag pumasok ang bayad, makikita mo ang {paymentConfirmed}.',
        'Ipinapakita na ngayon ng order mo ang {paid}, kasama ang halaga at oras.',
        'Pindutin ang {viewReceipt} para makita at i-save ang resibo mo.',
      ],
    },
    'qr.guest-paying.pay-waiter': {
      title: 'Pagbabayad sa waiter',
      subtitle: 'May staff na pupunta para tanggapin ang bayad',
      about: 'Mas gusto ang cash o card machine? Tumawag ng waiter mula sa pahina ng order at magbayad sa mesa.',
      steps: [
        'Gusto mong magbayad ng cash o card sa mesa? Gamitin ang pahina ng order mo.',
        'Pindutin ang {payWaiter}. Agad na naaabisuhan ang isang staff.',
        'Makikita mo ang {payWaiterDone}. Magbayad pagdating nila sa mesa mo.',
        'Habang naghihintay, puwede mo pa ring pindutin ang {orderMore}.',
      ],
    },
    'qr.guest-paying.rewards': {
      title: 'Pag-ipon ng rewards',
      subtitle: 'Sumali sa rewards club mula sa order mo',
      about: 'Kung may rewards club ang restawran, sumasali ang bisita mula sa order niya at nag-iipon ng puntos sa bawat bill.',
      steps: [
        'Sa order mo, ipinapakita ng {rewards} kung ilang puntos ang makukuha mo.',
        'Para sumali, i-type dito ang email at mobile number mo.',
        'Ipadala ang order gaya ng dati. Sabay ka nang sasali sa club.',
        'Idinadagdag ang puntos kapag nagbayad ka, at may card na nagpapakita nito.',
      ],
    },
  },
};
