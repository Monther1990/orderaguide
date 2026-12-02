export default {
  areas: {
    tables: {
      title: 'Meza na QR',
      description: 'Hapa unaweka meza za ukumbi wako wa kulia. Kila meza ina QR yake: mgeni anaiskani kuona menyu na kuagiza moja kwa moja kwa meza hiyo.',
    },
  },
  topics: {
    'admin.tables.overview': {
      title: 'Meza zako kwa mtazamo mmoja',
      subtitle: 'Ona kila meza, viti vyake na kama inatumika',
      about: 'Meza na QR inaonyesha kila meza ukumbini pamoja na QR yake, na meza zipi zina wageni sasa hivi.',
      steps: [
        'Ukurasa huu unaonyesha kila meza ukumbini na QR iliyo juu yake.',
        'Ukingo mwekundu na {occupied} inamaanisha wageni wamekaa kwenye meza hiyo sasa.',
        'Kitone cha kijani na {free} inamaanisha meza iko wazi na tayari.',
        'Kila kadi pia inaonyesha meza ina viti vingapi.',
        'Washa {countVisits} kuona wageni wanaskani QR ya kila meza mara ngapi.',
      ],
    },
    'admin.tables.bulk-add': {
      title: 'Ongeza meza nyingi kwa mara moja',
      subtitle: 'Tengeneza meza za ukumbi mzima kwa mara moja',
      about: 'Kuongeza kwa wingi kunatengeneza meza nyingi zenye namba pamoja, kila moja na QR yake. Itumie unapoandaa ukumbi kwa mara ya kwanza.',
      steps: [
        'Gusa {bulkAdd} kutengeneza meza kadhaa kwa mara moja.',
        'Andika idadi ya meza unazotaka na viti vya kila moja.',
        'Acha mwanzo wa jina kama ulivyo, na chagua namba ya kuanzia.',
        'Angalia mfano kuona majina ya meza utakayopata.',
        'Gusa {create}. Meza mpya zinaonekana, kila moja na QR yake.',
      ],
    },
    'admin.tables.new-table': {
      title: 'Ongeza meza moja',
      subtitle: 'Ongeza meza moja, kama kibanda cha VIP',
      about: 'Ongeza meza moja unapoweka meza mpya ukumbini, kisha chapisha QR yake.',
      steps: [
        'Gusa {newTable} kuongeza meza moja, kama kibanda cha VIP.',
        'Ipe namba au jina, kwa mfano VIP-1.',
        'Weka {capacity} kuwa idadi ya viti ilivyo navyo.',
        'Gusa {createShowQr}. Meza inahifadhiwa na QR yake inafunguka.',
        'Gusa {print} kuchapisha QR na kuiweka kwenye meza mpya.',
      ],
    },
    'admin.tables.print-qr': {
      title: 'Chapisha au pakua QR',
      subtitle: 'Weka QR kwenye kila meza ili wageni waagize',
      about: 'Kila meza inahitaji QR yake iliyochapishwa. Chapisha QR ya meza moja, au chapisha na pakua zote kwa mara moja.',
      steps: [
        'Gusa {qr} kwenye meza kuona QR iliyo juu yake.',
        'Wageni wanaskani QR hii kufungua menyu na kuagiza kwa meza hii.',
        'Gusa {downloadPng} kuhifadhi picha kwenye kifaa chako.',
        'Au gusa {print} kuichapisha sasa hivi.',
        'Gusa {printAll} kuchapisha QR ya kila meza kwenye karatasi za A4.',
        'Gusa {exportZip} kupakua picha zote za QR kwa mara moja.',
      ],
    },
    'admin.tables.floor-map': {
      title: 'Chora ramani ya ukumbi',
      subtitle: 'Panga meza kwenye ramani inayofanana na ukumbi wako',
      about: 'Ramani inaonyesha kila sehemu ya mgahawa wako na meza mahali zilipo kweli, ili wafanyakazi wazipate haraka.',
      steps: [
        'Gusa {map} kupanga meza zako kwenye mchoro wa ukumbi.',
        'Gusa {createFirstArea}, andika jina kama Main Hall, kisha gusa {add}.',
        'Gusa meza kwenye orodha kuiweka kwenye ramani.',
        'Buruta kila meza hadi mahali ilipo kweli.',
        'Gusa meza kubadilisha umbo, idadi ya viti au ukubwa wake.',
        'Ongeza baa, mlango, mimea na zaidi kutoka {addDecor}.',
        'Gusa {saveLayout} kuhifadhi ramani. Wafanyakazi wataona ukumbi kama ulivyo.',
      ],
    },
    'admin.tables.remove': {
      title: 'Ondoa meza',
      subtitle: 'Ondoa meza usiyotumia tena',
      about: 'Ondoa meza inapotolewa ukumbini. Oda zake za zamani zinabaki kwenye historia.',
      steps: [
        'Gusa {remove} kwenye meza usiyotumia tena.',
        'Meza yenye wageni walioketi haiwezi kuondolewa; historia yake inahifadhiwa.',
        'Gusa {remove} kuthibitisha.',
        'Meza imeondoka kwenye orodha. Oda zake za zamani zinabaki kwenye ripoti.',
      ],
    },
  },
};
