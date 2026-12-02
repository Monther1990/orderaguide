export default {
  review: true,
  areas: {
    analytics: { title: 'Analytics', description: 'Ipinapakita ng Analytics kung kumusta ang restaurant sa isang panahon: kinita, orders, average na bill, mga oras na matao at mga pinakamabentang dish.' },
  },
  topics: {
    'admin.analytics.overview': {
      title: 'Pagbasa ng analytics',
      subtitle: 'Kita, orders, average na bill at bisita sa isang tingin',
      about: 'Binubuod ng mga tile sa itaas ang napiling panahon, at ipinapakita ng charts kung paano ito araw-araw.',
      steps: [
        'Ipinapakita ng Analytics kung kumusta ang restaurant sa isang panahon.',
        'Ang {revenue} ay perang kinita; ang {orders} ay ilang bill ang nabayaran.',
        'Tingnan ang average na bill at magkano ang gastos ng bawat bisita.',
        'Tingnan kung magkano ang naibigay sa discounts at loyalty points.',
        'Ipinapakita ng revenue line kung aling mga araw ang pinakamalakas.',
      ],
    },
    'admin.analytics.change-period': {
      title: 'Pagpalit ng panahon',
      subtitle: 'Nakaraang linggo, buwan o tatlong buwan — o sariling petsa',
      about: 'Sumusunod sa mga petsa sa itaas ang bawat numero sa page na ito. Palitan ang mga ito para ikumpara ang kahit anong panahon.',
      steps: [
        'Gamitin ang quick buttons na {d7}, {d30} o {d90} para palitan ang panahon.',
        'I-tap ang {d7} para makita lang ang nakaraang pitong araw.',
        'O i-tap ang unang date box at pumili ng sariling simulang araw.',
        'Nagbabago ang bawat tile at chart ayon sa mga petsang pinili mo.',
        'I-tap ang {exportPdf} para i-save o i-share ang view na ito.',
      ],
    },
    'admin.analytics.busy-times': {
      title: 'Pinakamataong oras at pinakamabentang dish',
      subtitle: 'Planuhin ang staff at stock ayon sa totoong demand',
      about: 'Tingnan kung kailan pinakamaraming order at aling dish ang pinakamabenta, para maplano ang staff at pamimili.',
      steps: [
        'Ipinapakita ng {ordersByHour} kung kailan pinakamaraming order ang bisita.',
        'Ang mas mataas na bar ay mas matao na oras — magdagdag ng staff doon.',
        'Ipinapakita ng {peakHours} grid ang pinakamataong araw at oras nang sabay.',
        'Ang mas madilim na kahon ay mas maraming order sa oras na iyon.',
        'Inaayos ng {topDishes} ang pinakamabenta — siguraduhing laging may stock nito.',
      ],
    },
  },
};
