export default {
  areas: {
    curbside: {
      title: 'QR ya kuagiza ukiwa garini',
      description: 'QR hizi zinawekwa mlangoni au kwenye maegesho. Mgeni anaskani, anaagiza na kulipa akiwa garini, na wafanyakazi wanampelekea oda.',
    },
  },
  topics: {
    'admin.curbside.overview': {
      title: 'Kuagiza ukiwa garini kunavyofanya kazi',
      subtitle: 'Wageni wanaagiza hadi garini kupitia QR mlangoni',
      about: 'QR ya garini inawaruhusu wageni kuagiza na kulipa wakiwa garini. Hapa unatengeneza QR na kuona kama kila moja inapokea oda.',
      steps: [
        'QR ya garini inawaruhusu wageni kuagiza na kulipa wakiwa garini.',
        'Mgeni anaskani QR yako mlangoni au kwenye maegesho.',
        'Anaagiza kwa simu na kuandika jina lake na gari lake.',
        'Ikishalipwa, oda inafika jikoni na mnaipeleka garini.',
        'Kila QR inaonyesha {live} wakati inapokea oda.',
      ],
    },
    'admin.curbside.new-code': {
      title: 'Tengeneza na chapisha QR ya garini',
      subtitle: 'Tengeneza QR kwa kila mlango au sehemu ya maegesho',
      about: 'Tengeneza QR moja kwa kila mahali wageni wanaegesha au kusubiri, kisha ichapishe na uibandike hapo.',
      steps: [
        'Gusa {newCode} kutengeneza QR mpya ya garini.',
        'Ipe jina ili ujue imebandikwa wapi, kama Parking Lot 2.',
        'Gusa {createShowQr}. QR inatengenezwa na inafunguka.',
        'Gusa {print} kuichapisha kwa mlango wako au maegesho.',
        'Au gusa {downloadPng} kutuma picha kwa duka la kuchapisha.',
        'Gusa {close} ukimaliza. QR mpya iko kwenye orodha yako.',
      ],
    },
    'admin.curbside.manage-code': {
      title: 'Simamisha, badilisha jina au shiriki QR',
      subtitle: 'Panga QR zako bila kuchapisha upya',
      about: 'Kila QR ina swichi na vitufe vya haraka. Isimamishe kwa muda, badilisha jina au shiriki kiungo chake — QR iliyochapishwa inaendelea kufanya kazi.',
      steps: [
        'Kila QR ina vitufe vya haraka chini yake vya kuitunza.',
        'Zima swichi kusimamisha kwa muda oda kutoka QR hii.',
        'Gusa {rename} kubadilisha jina lake. QR iliyochapishwa inaendelea kufanya kazi.',
        'Gusa {copyLink} kushiriki kiungo cha kuagiza kwenye ujumbe.',
        'Ndani ya {qrPrint}, gusa {share} kutuma QR kutoka simu yako.',
      ],
    },
    'admin.curbside.hours': {
      title: 'Weka saa za kuagiza',
      subtitle: 'Pokea oda za garini tu wakati mko wazi',
      about: 'Chagua saa ambazo wageni wanaweza kuagiza. Ni saa zako za kufungua, kwa hiyo zinahusu pia QR za meza.',
      steps: [
        'Hapa unachagua saa ambazo wageni wanaweza kuagiza.',
        'Washa hii ili oda zisiingie wakati mmefunga.',
        'Chagua {same} na weka saa ya kufungua na ya kufunga.',
        'Au chagua {perDay} kuipa kila siku saa zake.',
        'Gusa {saveHours}. Saa hizi zinahusu pia QR za meza.',
      ],
    },
    'admin.curbside.count-visits': {
      title: 'Ona kila QR inatumika mara ngapi',
      subtitle: 'Hesabu skani na oda zilizolipwa kwa kila QR',
      about: 'Kuhesabu ziara kunaonyesha watu wangapi wanafungua kila QR na wangapi kati yao wanalipia oda.',
      steps: [
        '{countVisits} inaonyesha watu wangapi wanafungua kila QR na wangapi wanaagiza.',
        'Iwashe. QR iliyochapishwa inabaki ile ile — hakuna cha kuchapisha upya.',
        'Kisha kila QR inaonyesha ziara zake na oda zake zilizolipwa.',
        'Linganisha QR zako kuona mahali gani panaleta oda nyingi zaidi.',
      ],
    },
  },
};
