// Swahili — Orders (machine-drafted, awaiting native review).
export default {
  areas: {
    orders: {
      title: 'Oda',
      description: 'Oda inaonyesha kila meza na kinachoendelea hapo sasa, na unaweza kuangalia bili za siku yoyote. Ni kwa kuangalia tu; malipo hufanyika kwenye POS.',
    },
  },
  topics: {
    'admin.orders.live-floor': {
      title: 'Angalia meza zako moja kwa moja',
      subtitle: 'Ona meza zipi ziko wazi, zinaomba bili au zinaita',
      about: 'Kichupo cha Live kinaonyesha kila meza na kinachoendelea sasa. Ni kwa kuangalia tu; malipo hufanyika kwenye POS.',
      steps: [
        '{live} inaonyesha kila meza na kinachoendelea hapo sasa hivi.',
        'Kadi nyekundu zenye {open} zina wageni na bili iliyo wazi.',
        'Kadi nyeupe zenye {empty} ziko tayari kwa wageni wapya.',
        'Namba karibu na vichupo inahesabu meza zenye bili iliyo wazi.',
        'Rangi ya machungwa ni {bill}; nyekundu iliyokolea ni {calling}. Nenda huko kwanza.',
        'Sakafu inajisasisha yenyewe; bonyeza {refresh} kusasisha mara moja.',
      ],
    },
    'admin.orders.open-bill': {
      title: 'Kufungua bili ya meza',
      subtitle: 'Bonyeza meza uone kila mlo na kiasi kinachodaiwa',
      about: 'Bonyeza meza kwenye sakafu ya Live uone bili yake: kila oda, kila mlo na kiasi kilichobaki kulipwa.',
      steps: [
        'Bonyeza meza yoyote uone bili yake: kila mlo na kiasi kinachodaiwa.',
        'Bonyeza {t1} kufungua bili yake.',
        '{outstanding} ni kiasi ambacho meza hii bado inadaiwa.',
        'Kila oda inaonyesha namba, saa na hali jikoni, kama {preparing}.',
        'Kila mlo umeandikwa na bei yake, kisha jumla ndogo na kodi.',
        '{sessionTotal} inajumlisha oda zote za meza hii.',
        'Bonyeza {t3}: meza tupu haina bili.',
      ],
    },
    'admin.orders.filters': {
      title: 'Kuchuja sakafu',
      subtitle: 'Onyesha meza zinazokuhitaji tu',
      about: 'Vitufe juu ya meza vinaonyesha aina moja tu ya meza, ili upate haraka zile zinazokuhitaji.',
      steps: [
        'Vitufe juu ya meza vinaonyesha aina moja tu ya meza.',
        'Bonyeza {open} kuona meza zenye wageni tu.',
        'Bonyeza {bill} kupata meza zinazosubiri kulipa. Hakuna sasa.',
        'Bonyeza {calling} kupata wageni waliobonyeza kitufe cha kuita.',
        'Bonyeza {empty} kuona meza zilizo tupu.',
        'Bonyeza {all} kuona sakafu yote tena.',
      ],
    },
    'admin.orders.pickup-strip': {
      title: 'Kuchukua, garini na usafirishaji',
      subtitle: 'Fuatilia oda ambazo haziko mezani',
      about: 'Oda za kuchukua, za garini na za usafirishaji zinaonekana kwenye mstari juu ya meza, ili uone zilizolipwa na zilizo tayari.',
      steps: [
        'Oda ambazo haziko mezani zinaonekana kwenye mstari huu juu ya sakafu.',
        'Kadi za garini zinaonyesha namba ya gari, ili wafanyakazi walipate gari.',
        '{owing} ni pesa bado kulipwa, na {cooking} ina maana jikoni bado wanapika.',
        'Ukingo wa kijani na {ready} vina maana oda inaweza kukabidhiwa.',
        'Bonyeza {c101} kuona bili yake kamili.',
      ],
    },
    'admin.orders.day-orders': {
      title: 'Oda za siku',
      subtitle: 'Chagua tarehe yoyote uone bili za kila meza',
      about: 'Hapa unaweza kuangalia bili zote za siku moja, meza kwa meza. Inafunguka kwenye leo.',
      steps: [
        '{day} inaonyesha bili zote za siku moja, meza kwa meza.',
        'Mstari huu unaonyesha meza ngapi ziliagiza na jumla ya siku.',
        'Bonyeza tarehe kuchagua siku nyingine.',
        'Bonyeza {prev} kurudi mwezi mmoja, kisha bonyeza siku unayotaka.',
        'Oda za garini zinaonekana kama kadi kama {c101}, zenye namba ya gari.',
        'Bonyeza {today} kwenye kalenda kurudi leo.',
      ],
    },
    'admin.orders.day-bills': {
      title: 'Bili za siku iliyopita',
      subtitle: 'Bili za garini na meza zenye bili nyingi',
      about: 'Fungua kadi yoyote kwenye Oda za siku uone bili zake zote za siku hiyo: nani alihudumia, kama imelipwa, na bakshishi.',
      steps: [
        'Kwenye {day}, bonyeza kadi uone bili zake za siku hiyo. Bonyeza {c101}.',
        'Kila bili inaonyesha namba, tiketi ya jikoni, saa na hali.',
        'Jumla ya kijani yenye {paid} chini yake ina maana bili imelipwa.',
        'Bonyeza {t7}: meza hii ilikuwa na bili 8 siku hiyo.',
        '{dayTotal} inajumlisha bili zote za meza hii kwa siku hiyo.',
        'Kila bili inaonyesha nani alihudumia, na {tip} kama mgeni aliacha.',
      ],
    },
  },
};
