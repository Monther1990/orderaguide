// Filipino — Orders (machine-drafted, awaiting native review).
export default {
  areas: {
    orders: {
      title: 'Orders',
      description: 'Ipinapakita ng Orders ang bawat table at kung ano ang nangyayari doon ngayon, at puwede mong balikan ang mga bill ng kahit anong araw. Pang-tingin lang ito; sa POS ang bayad.',
    },
  },
  topics: {
    'admin.orders.live-floor': {
      title: 'Bantayan ang mga table nang live',
      subtitle: 'Tingnan kung aling table ang open, humihingi ng bill o tumatawag',
      about: 'Ipinapakita ng Live tab ang bawat table at ang nangyayari doon ngayon. Pang-tingin lang ito; sa POS ang bayad.',
      steps: [
        'Ipinapakita ng {live} ang bawat table at ang nangyayari doon ngayon.',
        'Ang pulang card na may {open} ay may nakaupong guest at bukas na bill.',
        'Ang puting card na may {empty} ay bakante para sa bagong guest.',
        'Binibilang ng numero sa tabi ng tabs ang mga table na may bukas na bill.',
        'Ang orange ay {bill}; ang madilim na pula ay {calling}. Unahin ang mga table na ito.',
        'Kusang nag-a-update ang floor; i-tap ang {refresh} para ma-update agad.',
      ],
    },
    'admin.orders.open-bill': {
      title: 'Pagbukas ng bill ng table',
      subtitle: 'I-tap ang table para makita ang bawat ulam at ang natitirang bayad',
      about: 'I-tap ang isang table sa live floor para makita ang bukas na bill: bawat order, bawat ulam at ang natitirang babayaran.',
      steps: [
        'I-tap ang kahit anong table para makita ang bill: bawat ulam at ang natitirang bayad.',
        'I-tap ang {t1} para buksan ang bill nito.',
        'Ang {outstanding} ay ang halagang kailangan pang bayaran ng table na ito.',
        'Bawat order ay may numero, oras at status sa kusina, gaya ng {preparing}.',
        'Nakalista ang bawat ulam kasama ang presyo, tapos ang subtotal at tax.',
        'Pinagsasama ng {sessionTotal} ang lahat ng order sa table na ito.',
        'I-tap ang {t3}: walang bill ang bakanteng table.',
      ],
    },
    'admin.orders.filters': {
      title: 'Pag-filter ng floor',
      subtitle: 'Ipakita lang ang mga table na kailangan ka',
      about: 'Ang mga chip sa itaas ng mga table ay nagpapakita ng isang uri lang ng table, para mabilis mong makita ang kailangan ka.',
      steps: [
        'Ang mga chip sa itaas ng mga table ay nagpapakita ng isang uri lang ng table.',
        'I-tap ang {open} para makita lang ang mga table na may guest.',
        'I-tap ang {bill} para makita ang mga table na naghihintay magbayad. Wala ngayon.',
        'I-tap ang {calling} para makita ang mga guest na pumindot ng call button.',
        'I-tap ang {empty} para makita kung aling table ang bakante.',
        'I-tap ang {all} para makita ulit ang buong floor.',
      ],
    },
    'admin.orders.pickup-strip': {
      title: 'Pickup, curbside at delivery',
      subtitle: 'Sundan ang mga order na wala sa table',
      about: 'Ang mga pickup, curbside at delivery order ay nasa isang strip sa itaas ng mga table, para makita kung alin ang bayad na at alin ang ready.',
      steps: [
        'Ang mga order na wala sa table ay lumalabas sa strip na ito sa itaas ng floor.',
        'Ipinapakita ng curbside card ang plate number ng kotse, para mahanap ng staff.',
        'Ang {owing} ay perang hindi pa bayad, at ang {cooking} ay niluluto pa sa kusina.',
        'Ang berdeng gilid at {ready} ay ibig sabihing puwede nang iabot ang order.',
        'I-tap ang {c101} para makita ang buong bill nito.',
      ],
    },
    'admin.orders.day-orders': {
      title: 'Day orders',
      subtitle: 'Pumili ng kahit anong petsa at tingnan ang bill ng bawat table',
      about: 'Dito mo mababalikan ang lahat ng bill ng isang araw, table por table. Nagbubukas ito sa araw ngayon.',
      steps: [
        'Ipinapakita ng {day} ang lahat ng bill ng isang araw, table por table.',
        'Ipinapakita ng linyang ito kung ilang table ang nag-order at ang total ng araw.',
        'I-tap ang petsa para pumili ng ibang araw.',
        'I-tap ang {prev} para bumalik ng isang buwan, tapos i-tap ang araw na gusto mo.',
        'Ang curbside order ay card gaya ng {c101}, kasama ang plate ng kotse.',
        'I-tap ang {today} sa calendar para bumalik sa araw ngayon.',
      ],
    },
    'admin.orders.day-bills': {
      title: 'Mga bill ng nakaraang araw',
      subtitle: 'Mga curbside bill at table na maraming bill',
      about: 'Buksan ang kahit anong card sa Day orders para makita ang lahat ng bill nito sa araw na iyon: sino ang nag-serve, kung bayad na, at ang tip.',
      steps: [
        'Sa {day}, i-tap ang card para makita ang mga bill nito sa araw na iyon. I-tap ang {c101}.',
        'Bawat bill ay may numero, kitchen ticket, oras at status.',
        'Ang berdeng total na may {paid} sa ilalim ay ibig sabihing bayad na ang bill.',
        'I-tap ang {t7}: may 8 bill ang table na ito noong araw na iyon.',
        'Pinagsasama ng {dayTotal} ang lahat ng bill ng table na ito sa araw na iyon.',
        'Ipinapakita ng bawat bill kung sino ang nag-serve, at ang {tip} kung nag-iwan ang guest.',
      ],
    },
  },
};
