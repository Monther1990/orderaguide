// Swahili — POS payment (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-payment': {
      title: 'Bili na malipo',
      description: 'Kila kitu mwishoni mwa mlo: pokea pesa taslimu na urudishe chenji, kadi au kwa akaunti, gawa bili kati ya wageni, toa punguzo la haraka, tumia pointi za uaminifu na uchapishe bili.',
    },
  },
  topics: {
    'pos.till-payment.cash': {
      title: 'Pesa taslimu na chenji',
      subtitle: 'Andika anachokupa mgeni, mrudishie chenji',
      about: 'Pokea malipo ya pesa taslimu: kaunta inahesabu chenji, inaweka bili kuwa imelipwa na kuchapisha risiti.',
      steps: [
        'Mgeni akiwa tayari kulipa, bonyeza meza yake kuona anachodaiwa.',
        'Bonyeza {collect}. Dirisha la malipo linafunguka kwenye {cash}.',
        'Andika kwenye vitufe vya namba pesa taslimu anazokupa mgeni.',
        'Chenji ya kurudisha inaonekana kwa rangi ya kijani.',
        'Bonyeza {collect} kumaliza. Bili inaonyesha imelipwa na risiti inachapishwa.',
        'Wageni wakiondoka, bonyeza {freeTable} ili meza ionekane wazi tena.',
      ],
    },
    'pos.till-payment.card-account': {
      title: 'Kadi au kwa akaunti',
      subtitle: 'Andika malipo ya kadi, au weka kwenye akaunti ya kampuni',
      about: 'Andika malipo ya kadi baada ya mashine kuyakubali, au weka bili kwenye akaunti ya mteja itakayolipa baadaye.',
      steps: [
        'Malipo ya kadi na ya akaunti yanaanza kwa njia moja: bonyeza {collect}.',
        'Kwa kadi, bonyeza {card}, kisha pitisha kadi kwenye mashine ya malipo.',
        'Mashine ikikubali, bonyeza {recordCard}.',
        'Kwa kampuni inayolipa baadaye, bonyeza {onAccount}.',
        'Chagua akaunti. Unaona deni lake sasa na kikomo chake.',
        'Bonyeza {chargeAccount}. Bili inalipwa na kuongezwa kwenye akaunti hiyo.',
      ],
    },
    'pos.till-payment.split': {
      title: 'Kugawa bili',
      subtitle: 'Kila mgeni analipia vyakula vyake, au anachangia sehemu',
      about: 'Weka alama kwenye vyakula alivyokula mgeni mmoja, kisha vilipishe peke yake au vigawe kwa sehemu sawa, kila moja kwa pesa taslimu au kadi.',
      steps: [
        'Ili mgeni alipie vyakula vyake tu, weka alama kwenye alivyokula.',
        '{collect} sasa inachukua vyakula vilivyowekewa alama tu. Kuvigawa, bonyeza {splitBill}.',
        'Bonyeza idadi ya watu wanaochangia. Kila sehemu inaonekana chini ya namba.',
        'Pokea kila sehemu kwa kubonyeza {cash} au {card} kwenye mstari wake.',
        'Kila sehemu ikilipwa, mgawanyo unahifadhiwa na bili inaonyesha kilichobaki.',
      ],
    },
    'pos.till-payment.discount': {
      title: 'Punguzo la haraka',
      subtitle: 'Bonyeza mara moja kwenye dirisha la malipo, hakuna namba ya kuandika',
      about: 'Vitufe vya punguzo la haraka vinaonekana kwenye dirisha la malipo baada ya mmiliki kuviweka kwenye Admin → Offers.',
      steps: [
        'Punguzo la haraka ni vitufe ambavyo mmiliki anaweka kwenye Offers. Wafanyakazi wanabonyeza tu.',
        'Bonyeza {collect}. Vitufe vya punguzo vinaonekana juu ya dirisha.',
        'Bonyeza punguzo analopata mgeni. Linatoka kwenye bili papo hapo.',
        'Umechagua lisilo sahihi? Bonyeza {qdRemove} karibu nalo.',
        'Kisha pokea malipo kama kawaida.',
      ],
    },
    'pos.till-payment.loyalty': {
      title: 'Pointi za uaminifu kwenye kaunta',
      subtitle: 'Ongeza mgeni, pata pointi, tumia zawadi',
      about: 'Ongeza mwanachama wa uaminifu kwenye bili kwa simu au kadi. Akiwa na pointi za kutosha anaweza kutoa zawadi kwenye bili hii.',
      steps: [
        'Ongeza mgeni kwenye mpango wa uaminifu ili bili hii impatie pointi.',
        'Andika namba ya simu ya mgeni, au bonyeza {scan} kusoma kadi yake.',
        'Bonyeza {add}. Jina lake na pointi zake zinaonekana hapa.',
        'Akiwa na pointi za kutosha, bonyeza {emailCode} kumtumia namba ya siri.',
        'Andika namba anayosoma mgeni, kisha bonyeza {redeem}.',
        'Zawadi inatoka kwenye bili. Pointi mpya zinaongezwa baada ya kulipa.',
      ],
    },
    'pos.till-payment.print': {
      title: 'Kuchapisha bili',
      subtitle: 'Chapisha bili, na nini cha kufanya printa ikiwa imezimwa',
      about: 'Chapisha bili kwa wageni, na uone na utume tena chochote kilichosubiri wakati printa ilikuwa imezimwa.',
      steps: [
        'Unaweza kuchapisha bili ili wageni waikague kabla ya kulipa.',
        'Bonyeza kitufe cha printa karibu na {collect}. Bili inachapishwa papo hapo.',
        'Printa ikiwa imezimwa, bili inasubiri na {printer} inakuwa nyekundu pamoja na idadi.',
        'Bonyeza {printer} kuona kinachosubiri.',
        'Tengeneza printa, kisha bonyeza {tryAll} kuchapisha vyote vinavyosubiri.',
        'Alama hizi zinachapisha oda za jikoni zinapotumwa na risiti baada ya kulipwa.',
      ],
    },
  },
};
