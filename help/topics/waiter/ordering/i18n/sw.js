// Swahili — Waiter · Orders (machine-drafted, awaiting native review).
export default {
  areas: {
    ordering: {
      title: 'Oda',
      description: 'Chukua oda mezani kwa picha za vyakula, hudumia vilivyo tayari jikoni, na andika oda zilizotoka kwenye programu za usafirishaji.',
    },
  },
  topics: {
    'waiter.ordering.take-order': {
      title: 'Kuchukua oda kwa picha',
      subtitle: 'Gusa vyakula, chagua machaguo, ongeza maelezo, tuma',
      about: 'Chukua oda mezani kwa simu yako. Jikoni wanaipata mara tu unapoituma.',
      steps: [
        'Chukua oda mezani kwa kugusa picha za vyakula.',
        'Fungua meza, gusa {newOrder}, gusa idadi ya wageni, kisha {seatTable}.',
        'Gusa picha ya chakula kukiongeza. Namba nyekundu inaonyesha umeongeza vingapi.',
        'Chakula kikiwa na machaguo, kama wali hapa, chagua kimoja na gusa {add}.',
        'Gusa {reviewOrder} chini kuhakiki oda.',
        'Andika maelezo kwa jikoni chini ya chakula, kwa mfano bila vitunguu.',
        'Gusa {sendN}. Jikoni wanapata oda papo hapo.',
      ],
    },
    'waiter.ordering.serve': {
      title: 'Kuhudumia vyakula vilivyo tayari',
      subtitle: 'Ona kilicho tayari jikoni na uweke alama kimehudumiwa',
      about: 'Kichupo cha Oda kinaorodhesha kila oda iliyomalizwa jikoni, ili kisisubiri muda mrefu kwenye pass.',
      steps: [
        '{orders} inaonyesha vyakula vilivyo tayari jikoni, vinavyosubiri kwenye pass.',
        'Kila kadi inaonyesha meza, tiketi ya jikoni na muda.',
        'Unabeba chakula kimoja? Gusa mstari wake na utapata alama ya tiki.',
        'Gusa {deliver} oda nzima ikifika mezani.',
        'Kadi inaondoka kwenye orodha na namba kwenye {orders} inapungua.',
      ],
    },
    'waiter.ordering.other-system': {
      title: 'Oda kutoka mfumo mwingine',
      subtitle: 'Andika oda ya Talabat kwa jikoni na stoo',
      about: 'Kwa oda zilizolipiwa kwenye programu kama Talabat. Kitufe kinaonekana tu mgahawa wako ukiwasha mifumo mingine.',
      steps: [
        'Oda za Talabat tayari zimelipiwa. Ziandike hapa ili jikoni wazione.',
        'Kwenye {menu}, gusa {newOsys} juu.',
        'Talabat tayari imechaguliwa. Andika {theirRef} kutoka programu yao.',
        'Gusa {addItems}, kisha gusa vyakula kama oda nyingine yoyote.',
        'Gusa {reviewOrder}. Inaonyesha oda tayari imelipiwa kwenye Talabat.',
        'Gusa {osysSend}. Jikoni, stoo na ripoti zote zinaona mauzo.',
        'Oda za Talabat za leo ziko juu, ikiwa moja inahitaji kufutwa.',
      ],
    },
  },
};
