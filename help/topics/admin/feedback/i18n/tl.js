export default {
  areas: {
    feedback: {
      title: 'Feedback',
      description: 'Pagkatapos magbayad, puwedeng mag-rate ang mga guest sa pagkain, serbisyo at pagbisita, at mag-iwan ng comment. Lahat ay makikita dito sa Feedback, para makita mo agad ang mga problema.',
    },
  },
  topics: {
    'admin.feedback.overview': {
      title: 'Mga rating sa isang tingin',
      subtitle: 'Average na stars at takbo ng huling 30 araw',
      about: 'Sa taas ng page makikita ang buod ng iniisip ng mga guest: average na stars, ilan ang sumagot, at kumusta ang huling 30 araw.',
      steps: [
        'Makikita sa Feedback ang stars at comments na iniiwan ng guest pagkatapos magbayad.',
        'Ang mga card sa taas ay nagpapakita ng average na stars para sa kabuuan, pagkain at serbisyo.',
        'Ang {responses} ay kung ilang guest ang nag-rate ng kanilang pagbisita.',
        'Ang mga bar ay para sa huling 30 araw: mas mataas mas maganda, mas madilim mas maraming sagot.',
        'I-tap ang isang bar para makita ang average ng araw na iyon at ilang guest ang sumagot.',
      ],
    },
    'admin.feedback.read': {
      title: 'Pagbasa ng feedback ng guest',
      subtitle: 'Stars at comments mula sa bawat bayad na order',
      about: 'Bawat rating ay nakalista kasama ang order, table at petsa, at ang mismong sinulat ng guest kung meron.',
      steps: [
        'Sa ilalim ng mga bar ang rating ng bawat guest, pinakabago muna.',
        'Ang stars sa kaliwa ang kabuuang rating ng pagbisitang iyon.',
        'Ang linya sa ilalim nito ay may hiwalay na stars para sa pagkain at serbisyo.',
        'Sa kabilang side: ang order number, ang table at ang petsa.',
        'May mga guest na nagsusulat din ng comment. Basahin para malaman kung ano ang nagustuhan o kulang.',
        'Gamitin ang order number para hanapin ang bill sa Orders kung kailangan mong mag-follow up.',
      ],
    },
    'admin.feedback.filter': {
      title: 'Hanapin agad ang mga hindi masayang guest',
      subtitle: 'I-filter ang listahan ayon sa stars',
      about: 'Isang rating lang ang ipinapakita ng star filter bawat beses, kaya madaling makita at maaksyunan ang mababang rating.',
      steps: [
        'Gamitin ang filter para isang star rating lang ang makita bawat beses.',
        'I-tap ang {f2} para makita ang mababang rating.',
        'Basahin ang comment para malaman kung ano ang mali, tapos kausapin ang team.',
        'Kung makita mo ang {none}, walang guest na nagbigay ng rating na iyon.',
        'I-tap ang {all} para makita ulit lahat ng rating.',
      ],
    },
  },
};
