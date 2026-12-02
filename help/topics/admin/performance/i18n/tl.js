export default {
  review: true,
  areas: {
    performance: { title: 'Team performance', description: 'Inaayos ng Team performance ang staff ayon sa bentang inilagay nila, kasama ang rating ng bisita at kung gaano kabilis nilang naisi-serve ang handang dish.' },
  },
  topics: {
    'admin.performance.ranking': {
      title: 'Sino ang pinakamaraming benta',
      subtitle: 'Staff na nakaayos ayon sa bentang inilagay nila',
      about: 'Tingnan kung sinong staff ang may pinakamaraming benta, para gantimpalaan sila o makita kung sino ang kailangan ng tulong.',
      steps: [
        'Inaayos ng Team performance ang staff ayon sa bentang inilagay nila.',
        'Ipinapakita ng pulang bar ang bahagi ng bawat isa sa benta.',
        'Ikumpara ang orders, kita at average na bill ng bawat isa.',
        'I-tap ang {days7} o {days30} para palitan ang panahon.',
        'Ang benta ay binibilang para sa kung sino ang naglagay ng order.',
      ],
    },
    'admin.performance.service-quality': {
      title: 'Service rating at bilis',
      subtitle: 'Rating ng bisita at kung gaano kabilis umabot ang dish sa mesa',
      about: 'Tingnan kung paano nire-rate ng bisita ang bawat isa at gaano katagal naghihintay ang handang pagkain bago i-serve.',
      steps: [
        'Ipinapakita ng {service} ang average na rating ng bisita sa bawat isa.',
        'Mas maraming punong bituin, mas masayang bisita.',
        'Binibilang ng {delivered} ang mga dish na minarkahan nilang na-serve na.',
        'Ang {avgDelivery} ay tagal ng paghihintay ng handang pagkain — mas mababa, mas maganda.',
        'Gamitin ito para gantimpalaan ang magaling, o itakda ang commission nila sa {team}.',
      ],
    },
  },
};
