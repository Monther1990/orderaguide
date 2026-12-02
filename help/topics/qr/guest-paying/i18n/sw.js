// Swahili — Guest QR menu: paying (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-paying': {
      title: 'Kulipa',
      description: 'Mgeni analipa kutoka ukurasa wa oda yake: mtandaoni kwa kadi ikiwa mgahawa unaruhusu, au kwa kumwita mhudumu alipwe mezani. Wanachama wa klabu ya zawadi hupata pointi pia.',
    },
  },
  topics: {
    'qr.guest-paying.pay-online': {
      title: 'Kulipa mtandaoni',
      subtitle: 'Lipa kwa kadi kutoka ukurasa wa oda',
      about: 'Lipa bili kwa kadi kutoka simu yako. Kitufe kinaonekana tu mgahawa ukikiwasha.',
      steps: [
        'Unaweza kulipa kutoka ukurasa wa oda yako, bila kusubiri bili.',
        'Gusa {payOnline}. Dirisha salama linafunguka, unalipa kwa kadi.',
        'Malipo yakifanikiwa, unaona {paymentConfirmed}.',
        'Oda yako sasa inaonyesha {paid}, pamoja na kiasi na saa.',
        'Gusa {viewReceipt} kuona risiti yako na kuihifadhi.',
      ],
    },
    'qr.guest-paying.pay-waiter': {
      title: 'Kulipa kwa mhudumu',
      subtitle: 'Mfanyakazi anakuja kupokea malipo',
      about: 'Unapendelea pesa taslimu au mashine ya kadi? Mwite mhudumu kutoka ukurasa wa oda na ulipe mezani.',
      steps: [
        'Ungependa kulipa kwa pesa au kadi mezani? Tumia ukurasa wa oda yako.',
        'Gusa {payWaiter}. Mfanyakazi anaarifiwa mara moja.',
        'Unaona {payWaiterDone}. Mlipe akifika mezani kwako.',
        'Unaposubiri, bado unaweza kugusa {orderMore}.',
      ],
    },
    'qr.guest-paying.rewards': {
      title: 'Kupata zawadi',
      subtitle: 'Jiunge na klabu ya zawadi kutoka oda yako',
      about: 'Mgahawa ukiwa na klabu ya zawadi, mgeni anajiunga kutoka oda yake na kupata pointi kila bili.',
      steps: [
        'Kwenye oda yako, {rewards} inaonyesha pointi ngapi oda hii inakupa.',
        'Kujiunga, andika barua pepe yako na namba ya simu hapa.',
        'Tuma oda yako kama kawaida. Unajiunga na klabu wakati huo huo.',
        'Pointi zinaongezwa unapolipa, na kadi inaonyesha ulichopata.',
      ],
    },
  },
};
