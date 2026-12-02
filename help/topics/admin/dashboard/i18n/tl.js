// Filipino — Dashboard (machine-drafted, awaiting native review).
export default {
  areas: {
    dashboard: {
      title: 'Dashboard',
      description: 'Ang Dashboard ang unang screen pagka-sign in. Makikita dito ang benta, mga order, average na bill, mga na-cancel, pinaka-busy na oras at kung sino ang pinakamaraming nabenta.',
    },
  },
  topics: {
    'admin.dashboard.overview': {
      title: 'Pagbasa ng dashboard',
      subtitle: 'Benta, order, average na bill at cancel sa isang tingin',
      about: 'Ipinapakita ng Dashboard kung kumusta ang restaurant ngayon: magkano ang nabenta, ilang bill, at sino ang pinakamaraming nabenta.',
      steps: [
        'Ipinapakita ng Dashboard kung kumusta ang restaurant mo. Nagbubukas ito sa {today}.',
        'Ang {revenue} ay kabuuang benta mo sa napiling panahon.',
        'Binibilang ng {orders} ang mga bill; ang {avg} ay average na halaga ng isang bill.',
        'Ipinapakita ng {cancelled} kung ilang order ang na-cancel sa panahong iyon.',
        'Ipinapakita ng top performer card kung sino sa team ang pinakamaraming nabenta.',
        'I-tap ang {team} o {analytics} para makita ang buong detalye.',
      ],
    },
    'admin.dashboard.period': {
      title: 'Ngayon, 7 araw o 30 araw',
      subtitle: 'Palitan ang panahon ng lahat ng numero sa isang tap',
      about: 'Ang tatlong button sa itaas ang pumipili ng panahon. Sumusunod dito ang lahat ng card, ang dalawang chart at ang top performer.',
      steps: [
        'Pinipili ng mga button na ito ang panahon ng buong Dashboard. Nagsisimula ito sa {today}.',
        'I-tap ang {d7} para makita ang nakaraang linggo.',
        'I-tap ang {d30} para makita ang buong buwan. Nagbabago ang apat na card.',
        'Ipinapakita na ngayon ng revenue chart ang bawat araw ng buwan.',
        'Sumusunod din ang top performer sa panahong pinili mo.',
        'I-tap ang {today} para bumalik sa mga numero ngayong araw.',
      ],
    },
    'admin.dashboard.charts': {
      title: 'Pinaka-busy na oras at magandang araw',
      subtitle: 'Basahin ang revenue line at ang bars ng order kada oras',
      about: 'Ipinapakita ng dalawang chart kung kailan dumarating ang pera at order, para maplano mo ang staff, prep at delivery ng supplies.',
      steps: [
        'I-tap ang {d30}. Ipinapakita ng dalawang chart kung kailan dumarating ang pera at order.',
        'Ituro ang isang araw sa linya para makita ang benta ng araw na iyon.',
        'Bawat bar ay isang oras ng araw; mas mataas na bar, mas maraming order.',
        'Pinaka-busy dito ang 19:00 hanggang 22:00. Magdagdag ng staff sa oras na iyon.',
        'Ang tahimik na oras, gaya ng 9:00 hanggang 11:00, ay maganda para sa prep at delivery.',
      ],
    },
    'admin.dashboard.phone': {
      title: 'Ang Dashboard sa phone mo',
      subtitle: 'Parehong numero, nakaayos para sa maliit na screen',
      about: 'Sa phone, ipinapakita ng Dashboard ang parehong card nang sunod-sunod pababa, at bumubukas ang menu mula sa itaas.',
      steps: [
        'Sa phone, ipinapakita ng Dashboard ang mga card nang sunod-sunod pababa.',
        'Nasa ilalim ng title ang mga button ng panahon. I-tap ang {d30} para sa buwan.',
        'Mag-scroll pababa para makita ang mga chart at ang top performer.',
        'I-tap ang {menu} sa itaas para buksan ang menu at pumunta sa ibang bahagi.',
      ],
    },
  },
};
