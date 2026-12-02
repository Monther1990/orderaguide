export default {
  areas: {
    refunds: {
      title: 'Marejesho ya pesa',
      description: 'Hapa unarudisha pesa za oda iliyolipwa, yote au sehemu. Meneja anakubali kila ombi na hati rasmi ya marejesho inatolewa.',
    },
  },
  topics: {
    'admin.refunds.list': {
      title: 'Orodha ya marejesho',
      subtitle: 'Ona kila marejesho na chuja kwa hali',
      about: 'Kila ombi la marejesho linaingia kwenye orodha hii na kiasi, sababu na hali yake, ili ujue daima nini kilirudishwa.',
      steps: [
        'Marejesho ya pesa yanaonyesha kila ombi la kurudisha pesa za oda iliyolipwa, na hati yake ya marejesho.',
        'Kila mstari unaonyesha oda, kiasi, {full} au {partial}, na sababu.',
        'Hali inaonyesha ombi limefika wapi. Yaliyo {processed} yana namba ya hati ya marejesho.',
        'Gusa {pending} kuona maombi yanayomsubiri meneja.',
        'Gusa {rejected} kuona maombi yaliyokataliwa.',
        'Gusa {all} kuona marejesho yote tena.',
      ],
    },
    'admin.refunds.request': {
      title: 'Kuomba marejesho',
      subtitle: 'Rudisha pesa za oda nzima au mlo mmoja',
      about: 'Mgeni anapostahili kurudishiwa pesa, omba marejesho hapa pamoja na sababu. Kisha linasubiri meneja akubali.',
      steps: [
        'Tumia marejesho kurudisha pesa za oda iliyolipwa: bili nzima au sehemu yake.',
        'Gusa {newRefund}.',
        'Fungua {paidOrder}, andika namba ya oda au KOT, kisha chagua oda.',
        'Chagua {full} kwa bili nzima, au {partial} kwa sehemu yake.',
        'Kwa marejesho ya sehemu, andika kiasi cha kurudisha.',
        'Andika sababu. Inabaki kwenye kumbukumbu.',
        'Gusa {requestRefund}. Linasubiri kama {pending} hadi meneja akubali.',
      ],
    },
    'admin.refunds.approve': {
      title: 'Kubali au kataa marejesho',
      subtitle: 'Jibu maombi yanayosubiri na toa hati ya marejesho',
      about: 'Meneja anaangalia kila marejesho yanayosubiri. Kukubali kunatoa hati ya marejesho; kukataa kunabaki na pesa na kuandika sababu.',
      steps: [
        'Gusa {pending} kuona marejesho yanayosubiri jibu lako.',
        'Kila moja lina {approve} na {reject}. Kwanza angalia kiasi na sababu.',
        'Gusa {approve}. Hati ya marejesho inatolewa papo hapo.',
        'Kukataa moja, gusa {reject}.',
        'Andika sababu. Sababu inahifadhiwa pamoja na ombi.',
        'Gusa {reject} kuthibitisha. Mgeni harudishiwi pesa yoyote.',
        'Gusa {all}: moja sasa ni {processed}, jingine {rejected}.',
      ],
    },
    'admin.refunds.creditnote': {
      title: 'Kuchapisha hati ya marejesho',
      subtitle: 'Mpe mgeni nakala rasmi',
      about: 'Kila marejesho yaliyokubaliwa yana hati ya marejesho. Ni karatasi rasmi inayopunguza ankara ya kodi ya awali.',
      steps: [
        'Gusa {processed} kuona marejesho yaliyokubaliwa.',
        'Chini ya hali kuna namba ya hati ya marejesho. Inapunguza ankara ya awali.',
        'Gusa {printCn} kuchapisha nakala kwa mgeni au kwa faili zako.',
        'Dirisha la kuchapisha linaonyesha hati kwa Kiarabu na Kiingereza, pamoja na ankara.',
        'Inaonyesha kiasi kabla ya VAT, VAT na jumla iliyorudishwa.',
      ],
    },
  },
};
