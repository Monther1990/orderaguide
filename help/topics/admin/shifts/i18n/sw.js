export default {
  review: true,
  areas: {
    shifts: { title: 'Zamu', description: 'Zamu inaonyesha kila zamu ya keshia na mapato yake na tofauti ya pesa taslimu. Kufunga Siku ndipo unahesabu droo na kufunga siku.' },
  },
  topics: {
    'admin.shifts.z-report': {
      title: 'Historia ya zamu na Z-report',
      subtitle: 'Ona zamu moja ilipata kiasi gani na kama pesa zililingana',
      about: 'Baada ya keshia kufunga zamu yake, angalia hapa ilipata kiasi gani na kama pesa alizohesabu zililingana.',
      steps: [
        'Zamu inaonyesha kila zamu ya keshia na pesa taslimu, kadi na tofauti yake.',
        'Gusa kisanduku cha tarehe na uchague siku ili kuona zamu za siku hiyo tu.',
        'Namba nyekundu chini ya {discrepancy} inamaanisha pesa zilizohesabiwa hazikulingana.',
        'Gusa {zReport} kwenye zamu kufungua muhtasari wake.',
        'Inaonyesha pesa za mwanzo, mauzo, bakshishi, marejesho na pesa zilizohesabiwa.',
        'Gusa {exportPdf} kuhifadhi au kuchapisha nakala.',
        'Gusa {close} kurudi kwenye orodha.',
      ],
    },
    'admin.shifts.day-close': {
      title: 'Kufunga siku',
      subtitle: 'Hesabu droo na uthibitishe jumla za siku',
      about: 'Mwisho wa siku, linganisha kile mfumo unachotarajia na pesa ulizohesabu, kisha funga siku.',
      steps: [
        '{dayClose} inajumlisha kila kitu tawi lilipata leo.',
        'Angalia jumla: zilizokusanywa, taslimu, kadi, mtandaoni, bakshishi na marejesho.',
        '{expected} ni pesa za mwanzo pamoja na taslimu, ukiondoa marejesho.',
        'Bili zilizo wazi zinahamia kesho — hazikuzuii kufunga siku.',
        'Andika pesa ulizohesabu kwenye {cashInDrawer}, na jumla ya mashine ya kadi.',
        'Ongeza maelezo kama kuna upungufu au ziada.',
        'Gusa {closeDay}. Siku inaingia kwenye {recentCloses} hapo chini.',
      ],
    },
    'admin.shifts.recent-closes': {
      title: 'Siku zilizofungwa awali',
      subtitle: 'Linganisha pesa zilizotarajiwa na zilizohesabiwa kwa siku zilizopita',
      about: 'Angalia tena siku zilizofungwa: kilichotarajiwa kwenye droo, kilichohesabiwa, na tofauti.',
      steps: [
        '{recentCloses} inaorodhesha kila siku iliyofungwa kwenye tawi hili.',
        'Linganisha pesa zilizotarajiwa na zilizohesabiwa — {variance} inaonyesha tofauti.',
        'Chagua tarehe ya zamani kuona tena jumla zote za siku hiyo.',
        'Mauzo yaliyowekwa kwenye akaunti ya mkopo ya mteja yanaonekana kama {onAccount}.',
        'Gusa {void} tu kufungua tena siku iliyofungwa kwa makosa.',
      ],
    },
  },
};
