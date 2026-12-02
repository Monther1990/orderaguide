export default {
  review: true,
  areas: {
    team: { title: 'Timu', description: 'Timu ni mahali unapoongeza watu wanaofanya kazi hapa, unachagua programu ambazo kila mmoja anaweza kufungua, na unaamua mameneja wa tawi wataona nini.' },
  },
  topics: {
    'admin.team.add-member': {
      title: 'Kuongeza mfanyakazi',
      subtitle: 'Mpe keshia, mhudumu au mpishi mpya akaunti yake ya kuingia',
      about: 'Kila mtu ana akaunti yake ya kuingia, hivyo unachagua programu anazofungua na unaona nani alifanya nini.',
      steps: [
        'Timu inaonyesha kila anayefanya kazi hapa na programu anazoweza kufungua.',
        'Gusa {addMember} kumpa mtu mpya akaunti yake ya kuingia.',
        'Andika jina na barua pepe yake — ataingia kwa barua pepe hii.',
        'Chagua cheo, na weka simu kama anataka misimbo kupitia WhatsApp.',
        'Gusa {generate} kupata nenosiri. Nambari ya siri ya tarakimu 6 au 8 ni hiari.',
        'Acha programu anazohitaji tu, na chagua oda ambazo mhudumu atashughulikia.',
        'Weka malipo ya saa au mshahara wa mwezi, kisha gusa {add}.',
        'Gusa {copyBoth} na umtumie — nenosiri halitaonyeshwa tena.',
      ],
    },
    'admin.team.edit-member': {
      title: 'Kubadilisha taarifa za mfanyakazi',
      subtitle: 'Badilisha programu, nenosiri au malipo ya mtu',
      about: 'Sasisha mtu bila kumwongeza upya: nenosiri jipya, programu nyingine au malipo tofauti.',
      steps: [
        'Kila mstari unaonyesha cheo, programu na hali ya mtu.',
        'Gusa {edit} kwenye mstari wake kubadilisha taarifa zake.',
        'Acha nenosiri wazi ili libaki lile lile, au gusa {generate} kupata jipya.',
        'Weka au ondoa alama kwenye programu anazoruhusiwa kufungua.',
        'Mshahara wa mwezi unaongeza gharama ya mishahara tarehe 28 kila mwezi.',
        'Gusa {save}. Programu mpya zinaonekana kwenye mstari wake.',
      ],
    },
    'admin.team.role-and-disable': {
      title: 'Kubadilisha cheo au kuzima',
      subtitle: 'Mfanye mtu meneja wa tawi, au mzuie aliyeondoka kuingia',
      about: 'Badilisha cheo au zuia mtu kuingia moja kwa moja kwenye jedwali la timu — hakuna kinachofutwa.',
      steps: [
        'Cheo na kuingia hubadilishwa moja kwa moja kwenye jedwali la timu.',
        'Gusa kisanduku cha cheo kwenye mstari wake.',
        'Chagua {manager}, kisha gusa {changeRole}. Ataingia tena upya.',
        'Gusa {disable} mtu akiondoka — hataweza kuingia tena.',
        'Gusa {enable} kumruhusu aingie tena.',
      ],
    },
    'admin.team.manager-permissions': {
      title: 'Vyeo na ruhusa',
      subtitle: 'Chagua mameneja wa tawi wanaweza kuona na kubadilisha nini',
      about: 'Amua sehemu za ofisi ambazo mameneja wa tawi wanaweza kufungua — kwa mfano, kuficha mapato.',
      steps: [
        '{roles} inaamua mameneja wa tawi wanaweza kufungua nini.',
        'Anza na mpangilio tayari — kila kadi ni seti ya sheria tayari.',
        'Gusa {opsPreset} kuficha mauzo, ripoti, mapato ya zamu na marejesho.',
        'Hesabu juu inaonyesha sehemu ngapi ni kamili, za kuona tu au zimefichwa.',
        'Au weka kila mstari mwenyewe: {hidden}, {viewOnly} au {fullAccess}.',
        'Gusa {saveAccess}. Ukurasa ujao atakaofungua utafuata sheria mpya.',
        'Takwimu, Matumizi, Uhasibu na Mipangilio daima ni za mmiliki tu.',
      ],
    },
  },
};
