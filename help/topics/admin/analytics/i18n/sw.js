export default {
  review: true,
  areas: {
    analytics: { title: 'Takwimu', description: 'Takwimu zinaonyesha jinsi mgahawa unavyoendelea katika kipindi: pesa zilizopatikana, oda, wastani wa bili, saa za shughuli nyingi na vyakula vinavyouzwa zaidi.' },
  },
  topics: {
    'admin.analytics.overview': {
      title: 'Kusoma takwimu',
      subtitle: 'Mapato, oda, wastani wa bili na wageni kwa haraka',
      about: 'Visanduku vya juu vinafupisha kipindi ulichochagua, na chati zinaonyesha ilivyokwenda siku kwa siku.',
      steps: [
        'Takwimu zinaonyesha jinsi mgahawa unavyoendelea katika kipindi fulani.',
        '{revenue} ni pesa zilizopatikana; {orders} ni bili ngapi zililipwa.',
        'Angalia wastani wa bili na kiasi kila mgeni anachotumia.',
        'Ona kiasi ulichotoa kwa punguzo na pointi za uaminifu.',
        'Mstari wa mapato unaonyesha siku zilizokuwa bora zaidi.',
      ],
    },
    'admin.analytics.change-period': {
      title: 'Kubadilisha kipindi',
      subtitle: 'Wiki, mwezi au miezi mitatu iliyopita — au tarehe zako',
      about: 'Kila namba kwenye ukurasa huu inafuata tarehe zilizo juu. Zibadilishe kulinganisha kipindi chochote.',
      steps: [
        'Tumia vitufe vya haraka {d7}, {d30} au {d90} kubadilisha kipindi.',
        'Gusa {d7} kuona siku saba zilizopita tu.',
        'Au gusa kisanduku cha tarehe ya kwanza na uchague siku ya kuanzia.',
        'Kila kisanduku na chati vinabadilika kufuata tarehe ulizochagua.',
        'Gusa {exportPdf} kuhifadhi au kushiriki ukurasa huu.',
      ],
    },
    'admin.analytics.busy-times': {
      title: 'Saa za shughuli nyingi na vyakula bora',
      subtitle: 'Panga wafanyakazi na stoku kulingana na mahitaji halisi',
      about: 'Ona wageni wanaagiza zaidi saa ngapi na vyakula gani vinauzwa zaidi, ili upange wafanyakazi na manunuzi.',
      steps: [
        '{ordersByHour} inaonyesha wageni wanaagiza zaidi saa ngapi.',
        'Nguzo ndefu zaidi ni saa zenye shughuli nyingi — weka wafanyakazi zaidi.',
        'Jedwali la {peakHours} linaonyesha siku na saa yenye shughuli nyingi pamoja.',
        'Visanduku vyeusi zaidi vinamaanisha oda nyingi zaidi wakati huo.',
        '{topDishes} inapanga vinavyouzwa zaidi — hakikisha viko kwenye stoku.',
      ],
    },
  },
};
