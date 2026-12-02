// Swahili — Guest QR menu: help at the table (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-service': {
      title: 'Msaada mezani',
      description: 'Vitufe viwili vya duara vinakaa pembeni mwa menyu: kengele nyeusi inamwita mhudumu na risiti nyeupe inaomba bili. Mgeni anaweza pia kubadilisha lugha na kutathmini ziara yake.',
    },
  },
  topics: {
    'qr.guest-service.call-waiter': {
      title: 'Kumwita mhudumu',
      subtitle: 'Omba huduma, na ujumbe ukipenda',
      about: 'Kitufe cha kengele kinamwita mfanyakazi mezani kwako, na ujumbe mfupi ukipenda.',
      steps: [
        'Unahitaji kitu? Kitufe cheusi cha kengele kinamwita mhudumu mezani kwako.',
        'Gusa kengele kufungua {callWaiter}.',
        'Ukipenda, andika unachohitaji, kama maji au leso zaidi.',
        'Gusa {ring}. Wafanyakazi wanaarifiwa mara moja.',
        'Kengele inaonyesha alama ya vema. Unaweza kupiga tena baada ya dakika moja.',
      ],
    },
    'qr.guest-service.request-bill': {
      title: 'Kuomba bili',
      subtitle: 'Wajulishe wafanyakazi uko tayari kulipa',
      about: 'Kitufe cha risiti juu ya kengele kinawaomba wafanyakazi walete bili mezani kwako.',
      steps: [
        'Uko tayari kuondoka? Kitufe cheupe juu ya kengele kinaomba bili yako.',
        'Kiguse. Dirisha dogo linauliza kama unataka bili yako.',
        'Gusa {confirmBill}. Mfanyakazi anaileta mezani kwako.',
        'Unaona {staffNotified}, na kitufe kinaonyesha alama ya vema kwa dakika moja.',
      ],
    },
    'qr.guest-service.feedback': {
      title: 'Kutathmini ziara yako',
      subtitle: 'Nyota kwa chakula na huduma',
      about: 'Baada ya kulipa, mgeni anaweza kutathmini ziara, chakula na huduma, na kuacha maneno machache.',
      steps: [
        'Baada ya kulipa, gusa {shareFeedback} uueleze mgahawa ilivyokuwa.',
        'Gusa nyota: moja ni mbaya, tano ni bora kabisa.',
        'Unaweza pia kutathmini {food} na {service} kila kimoja peke yake.',
        'Ongeza maneno machache ukipenda, kisha gusa {send}.',
        'Maneno yako yanafika moja kwa moja kwa mgahawa. Asante!',
      ],
    },
    'qr.guest-service.language': {
      title: 'Kiarabu au Kiingereza',
      subtitle: 'Badilisha menyu yote iwe kwa lugha yako',
      about: 'Menyu inafanya kazi kwa Kiingereza na Kiarabu. Kitufe kimoja juu kinabadilisha kila kitu.',
      steps: [
        'Menyu inafanya kazi kwa Kiingereza na kwa Kiarabu.',
        'Gusa {lang} juu ya menyu.',
        'Kila neno linabadilika, hata majina na maelezo ya vyakula.',
        'Gusa kitufe hicho hicho tena kurudi wakati wowote.',
      ],
    },
  },
};
