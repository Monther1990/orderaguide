export default {
  areas: {
    credit: {
      title: 'Akaunti za mkopo',
      description: 'Akaunti za mkopo ni akaunti za kampuni au wageni wa kawaida wanaokula sasa na kulipa baadaye. Weka kikomo cha kila moja, ona wanadaiwa kiasi gani na andika malipo yao.',
    },
  },
  topics: {
    'admin.credit.new-account': {
      title: 'Kufungua akaunti ya mkopo',
      subtitle: 'Ruhusu kampuni au mgeni wa kawaida kulipa baadaye',
      about: 'Akaunti za mkopo huruhusu wateja wanaoaminika kula sasa na kulipa baadaye. POS huweka bili zao kwenye akaunti.',
      steps: [
        'Akaunti za mkopo huruhusu wateja wanaoaminika kula sasa na kulipa baadaye.',
        'Gusa {newAccount}.',
        'Andika jina la kampuni na mtu wa kuwasiliana naye.',
        'Ongeza namba yao ya simu na barua pepe.',
        'Weka kikomo cha mkopo. POS inakataa kiasi kinachozidi hicho.',
        'Ongeza maelezo, kama wanavyolipa na lini.',
        'Gusa {createAccount}. Akaunti iko tayari kutumika kwenye POS.',
      ],
    },
    'admin.credit.receive-payment': {
      title: 'Kupokea malipo',
      subtitle: 'Punguza deni mteja anapolipa',
      about: 'Mwenye akaunti akilipa anachodaiwa, kiandike hapa ili deni lipungue.',
      steps: [
        '{balanceOwed} inaonyesha kila akaunti bado inadaiwa kiasi gani.',
        'Gusa akaunti kufungua historia yake.',
        'Juu unaona deni na kikomo cha mkopo.',
        'Andika kiasi ulichopokea na maelezo, kama namba ya hundi.',
        'Gusa {receive}. Malipo yanaongezwa na deni linapungua.',
        'Gusa {close} chini kurudi kwenye orodha.',
      ],
    },
    'admin.credit.read-ledger': {
      title: 'Kusoma historia ya akaunti',
      subtitle: 'Kila bili na malipo, pamoja na aliyefanya',
      about: 'Kila akaunti ya mkopo ina daftari la kila bili iliyowekwa juu yake na kila malipo yaliyopokelewa.',
      steps: [
        'Gusa akaunti kufungua daftari lake.',
        'Mstari wa bili unaonyesha namba ya oda, saa na aliyehudumia.',
        'Mstari wa malipo unaonyesha aliyeyaandika na maelezo, kama namba ya hundi.',
        '{owes} ni deni la akaunti baada ya kila mstari.',
        'Mstari wa kwanza unaleta deni kutoka mwezi uliopita.',
      ],
    },
    'admin.credit.edit-account': {
      title: 'Kubadilisha akaunti',
      subtitle: 'Ongeza kikomo au simamisha bili mpya',
      about: 'Badilisha taarifa za akaunti au kikomo cha mkopo, au izime ili bili mpya zisiwekwe.',
      steps: [
        'Gusa {edit} kwenye akaunti unayotaka kubadilisha.',
        'Badilisha kikomo cha mkopo, au kiache wazi kusiwe na kikomo.',
        'Ondoa tiki kwenye {active} kusimamisha bili mpya. Deni bado linaweza kukusanywa.',
        'Gusa {save}. Orodha inaonyesha kikomo kipya.',
      ],
    },
  },
};
