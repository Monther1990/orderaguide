// Swahili — Dashboard (machine-drafted, awaiting native review).
export default {
  areas: {
    dashboard: {
      title: 'Dashibodi',
      description: 'Dashibodi ni skrini ya kwanza baada ya kuingia. Inaonyesha mauzo, oda, wastani wa bili, oda zilizoghairiwa, saa zenye shughuli nyingi na nani aliuza zaidi.',
    },
  },
  topics: {
    'admin.dashboard.overview': {
      title: 'Kusoma dashibodi',
      subtitle: 'Mauzo, oda, wastani wa bili na zilizoghairiwa kwa mtazamo mmoja',
      about: 'Dashibodi inaonyesha mgahawa unavyoendelea sasa: umeuza kiasi gani, bili ngapi, na nani aliuza zaidi.',
      steps: [
        'Dashibodi inaonyesha jinsi mgahawa wako unavyoendelea. Inafunguka kwenye {today}.',
        '{revenue} ni jumla uliyouza katika kipindi ulichochagua.',
        '{orders} inahesabu bili; {avg} ni wastani wa kiasi cha bili moja.',
        '{cancelled} inaonyesha oda ngapi zilighairiwa katika kipindi hicho.',
        'Kadi ya mfanyakazi bora inaonyesha nani kwenye timu aliuza zaidi.',
        'Bonyeza {team} au {analytics} kuona maelezo kamili.',
      ],
    },
    'admin.dashboard.period': {
      title: 'Leo, siku 7 au siku 30',
      subtitle: 'Badilisha kipindi cha namba zote kwa kubonyeza mara moja',
      about: 'Vitufe vitatu vya juu vinachagua kipindi. Kadi zote, chati mbili na mfanyakazi bora hufuata kipindi hicho.',
      steps: [
        'Vitufe hivi vinachagua kipindi cha dashibodi nzima. Inaanza na {today}.',
        'Bonyeza {d7} kuona wiki iliyopita.',
        'Bonyeza {d30} kuona mwezi mzima. Kadi zote nne zinabadilika.',
        'Chati ya mapato sasa inaonyesha kila siku ya mwezi.',
        'Mfanyakazi bora pia hufuata kipindi unachochagua.',
        'Bonyeza {today} kurudi kwenye namba za leo.',
      ],
    },
    'admin.dashboard.charts': {
      title: 'Saa zenye shughuli na siku bora',
      subtitle: 'Soma mstari wa mapato na nguzo za oda kwa saa',
      about: 'Chati mbili zinaonyesha pesa na oda zinapoingia, ili upange wafanyakazi, maandalizi na kupokea mizigo.',
      steps: [
        'Bonyeza {d30}. Chati mbili zinaonyesha pesa na oda zinapoingia.',
        'Elekeza kwenye siku kwenye mstari kuona mapato ya siku hiyo.',
        'Kila nguzo ni saa moja ya siku; nguzo ndefu ina maana oda nyingi.',
        'Saa zenye shughuli nyingi hapa ni 19:00 hadi 22:00. Weka wafanyakazi zaidi.',
        'Saa tulivu, kama 9:00 hadi 11:00, ni nzuri kwa maandalizi na kupokea mizigo.',
      ],
    },
    'admin.dashboard.phone': {
      title: 'Dashibodi kwenye simu yako',
      subtitle: 'Namba zile zile, zimepangwa kwa skrini ndogo',
      about: 'Kwenye simu, dashibodi inaonyesha kadi zile zile moja chini ya nyingine, na menyu hufunguka juu.',
      steps: [
        'Kwenye simu, dashibodi inaonyesha kadi moja chini ya nyingine.',
        'Vitufe vya kipindi viko chini ya kichwa. Bonyeza {d30} kwa mwezi.',
        'Sogeza chini kuona chati na mfanyakazi bora.',
        'Bonyeza {menu} juu kufungua menyu na kwenda sehemu nyingine.',
      ],
    },
  },
};
