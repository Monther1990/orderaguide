// Tagalog — Guest QR menu: ordering (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-ordering': {
      title: 'Pag-order mula sa mesa',
      description: 'Ini-scan ng bisita ang QR code sa kanyang mesa at bubukas ang menu sa sarili niyang phone. Pipili siya ng pagkain, ipapadala ang order diretso sa kusina at susubaybayan ito, walang app at walang sign-in.',
    },
  },
  topics: {
    'qr.guest-ordering.browse': {
      title: 'Pagtingin sa menu',
      subtitle: 'Mga seksyon, piling pagkain at paghahanap',
      about: 'Ang pag-scan sa QR ng mesa ay nagbubukas ng menu. Hanapin ang pagkain ayon sa seksyon, sa mga pili o sa paghahanap.',
      steps: [
        'I-scan ang QR code sa mesa. Bubukas ang menu na nakakonekta na sa mesa mo.',
        'Pindutin ang isang seksyon, o ang {viewFull} para makita ang lahat ng pagkain.',
        'Ang mga may {featured} ay pili ng kusina, may larawan at presyo.',
        'May hinahanap? I-type ito sa {search}.',
        'O pindutin ang pangalan ng seksyon sa itaas para diretso sa mga pagkain nito.',
        'Pindutin ang kahit anong pagkain para makita ang larawan, detalye at mga pagpipilian.',
      ],
    },
    'qr.guest-ordering.dish': {
      title: 'Pagpili ng pagkain',
      subtitle: 'Mga pagpipilian, allergy at dami',
      about: 'Bawat pagkain ay bumubukas na may larawan, presyo, calories, allergy at mga pagpipilian.',
      steps: [
        'Bumubukas ang pagkain na may larawan, maikling paglalarawan at presyo.',
        'Tingnan ang tatak ng allergy, gaya ng {nuts}, at ang calories bago pumili.',
        'Ang mga pagpipiliang may {required} ay dapat piliin bago maidagdag ang pagkain.',
        'Pindutin ang pili mo. Ang dagdag na bayad ay nasa tabi at idinadagdag sa presyo.',
        'Itakda kung ilan ang gusto mo sa tabi ng {quantity}.',
        'Pindutin ang {addToOrder}. Naghihintay ang pagkain sa order mo sa ibaba.',
      ],
    },
    'qr.guest-ordering.place-order': {
      title: 'Pagpapadala ng order',
      subtitle: 'Suriin, maglagay ng tala para sa kusina, ipadala',
      about: 'Nasa order mo ang lahat ng idinagdag mo. Suriin ito, maglagay ng tala o tip, saka ipadala sa kusina.',
      steps: [
        'Lahat ng idinadagdag mo ay naghihintay sa {yourOrder} sa ibaba ng menu.',
        'Pindutin ito para buksan ang order mo. Baguhin ang dami gamit ang minus at plus.',
        'Isulat ang allergy o kahilingan para sa mga kusinero sa {notes}.',
        'Magdagdag ng tip kung gusto mo, at tingnan ang kabuuan.',
        'Pindutin ang {placeOrder}. Makikita mo ito sa huling pagkakataon bago sa kusina.',
        'Pindutin ang {confirm}. Naipadala na ang order at hindi na makakansela sa phone.',
        'Bubukas ang pahina ng order mo at ipapakita kung ano ang ginagawa ng kusina.',
      ],
    },
    'qr.guest-ordering.order-status': {
      title: 'Pagsubaybay sa order',
      subtitle: 'Alamin kung kailan kumpirmado, niluluto at handa',
      about: 'Pagkatapos ipadala, kusang sinusubaybayan ng pahina ng order ang kusina at ipinapakita ang inorder mo.',
      steps: [
        'Ipinapakita ng pahinang ito ang numero ng order mo at ang mesa mo.',
        'Umiilaw ang mga tuldok habang umuusad: {placed}, {confirmed}, {preparing}, {ready}.',
        'Habang niluluto, makikita mo kung mga ilang minuto pa.',
        'Sa ibaba, tingnan ang mga pagkain mo at ang kabuuan ng bill.',
        'Gusto pa? Pindutin ang {orderMore} at magdagdag ng pagkain sa parehong paraan.',
      ],
    },
  },
};
