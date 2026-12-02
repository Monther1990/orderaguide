export default {
  areas: {
    zones: {
      title: 'Sehemu za jikoni',
      description: 'Sehemu zinagawa skrini ya jikoni kuwa vituo, kama jiko la moto au grill, ili kila mpishi aone vyakula anavyopika tu.',
    },
  },
  topics: {
    'admin.zones.create': {
      title: 'Gawa jikoni kuwa sehemu',
      subtitle: 'Tuma kila chakula kwenye kituo sahihi kwenye skrini ya jikoni',
      about: 'Sehemu ni kituo jikoni kwako. Vyakula vyake vinaonekana pamoja kwenye skrini ya jikoni, kwa rangi ya sehemu hiyo.',
      steps: [
        'Sehemu za jikoni zinamwonyesha kila mpishi vyakula anavyopika tu.',
        'Gusa {newZone} kuongeza kituo, kama grill.',
        'Andika jina la sehemu kwa Kiingereza na kwa Kiarabu.',
        'Chagua rangi ili wapishi waone tiketi za sehemu hii haraka.',
        'Weka alama kwenye vyakula ambavyo kituo hiki kinapika.',
        'Gusa {create}. Sasa vyakula hivi vinaenda kwenye skrini ya sehemu hii.',
      ],
    },
    'admin.zones.printer': {
      title: 'Chapisha sehemu kwenye printa yake',
      subtitle: 'Ipe kituo printa yake ya jikoni',
      about: 'Kama kituo kina printa yake ya jikoni, tiketi zake zinaweza kuchapishwa hapo badala ya printa kuu.',
      steps: [
        'Gusa {edit} kwenye sehemu kuibadilisha.',
        'Andika anwani ya printa ya jikoni kwenye {printerIp}.',
        'Gusa {save}. Sasa tiketi za sehemu hii zinachapishwa kwenye printa hiyo.',
        'Kadi sasa inaonyesha printa chini ya jina la sehemu.',
      ],
    },
    'admin.zones.edit-remove': {
      title: 'Badilisha au ondoa sehemu',
      subtitle: 'Hamisha vyakula kati ya sehemu au viunganishe tena',
      about: 'Toa vyakula kwenye sehemu, au ondoa sehemu nzima. Vyakula vyake vinarudi kwenye orodha kuu ya jikoni.',
      steps: [
        'Gusa {edit}, kisha ondoa alama kwenye chakula kukitoa kwenye sehemu.',
        'Gusa {save} kuhifadhi mabadiliko ya sehemu.',
        'Gusa {remove} kufuta sehemu usiyohitaji tena.',
        'Vyakula vyake vinarudi kwenye orodha kuu ya jikoni. Gusa {remove} kuthibitisha.',
      ],
    },
  },
};
