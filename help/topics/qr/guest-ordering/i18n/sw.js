// Swahili — Guest QR menu: ordering (machine-drafted, awaiting native review).
export default {
  areas: {
    'guest-ordering': {
      title: 'Kuagiza kutoka mezani',
      description: 'Mgeni anachanganua msimbo wa QR ulio mezani na menyu inafunguka kwenye simu yake. Anachagua vyakula, anatuma oda moja kwa moja jikoni na kuifuatilia, bila programu wala kuingia.',
    },
  },
  topics: {
    'qr.guest-ordering.browse': {
      title: 'Kuangalia menyu',
      subtitle: 'Sehemu, vyakula maalum na kutafuta',
      about: 'Kuchanganua QR ya meza kunafungua menyu. Tafuta chakula kwa sehemu, kati ya vyakula maalum au kwa kutafuta.',
      steps: [
        'Changanua msimbo wa QR mezani. Menyu inafunguka, tayari imeunganishwa na meza yako.',
        'Gusa sehemu uanzie hapo, au {viewFull} uone vyakula vyote.',
        'Vyakula vyenye {featured} ni chaguo la jikoni, pamoja na picha na bei.',
        'Unatafuta kitu? Andika kwenye {search}.',
        'Au gusa jina la sehemu juu uende moja kwa moja kwenye vyakula vyake.',
        'Gusa chakula chochote uone picha, maelezo na machaguo yake.',
      ],
    },
    'qr.guest-ordering.dish': {
      title: 'Kuchagua chakula',
      subtitle: 'Machaguo, mzio na idadi',
      about: 'Kila chakula kinafunguka na picha, bei, kalori, mzio na machaguo unayoweza kufanya.',
      steps: [
        'Chakula kinafunguka na picha, maelezo mafupi na bei.',
        'Angalia alama ya mzio, kama {nuts}, na kalori kabla ya kuchagua.',
        'Machaguo yenye {required} lazima yachaguliwe kabla chakula hakijaongezwa.',
        'Gusa chaguo lako. Gharama ya ziada inaonekana pembeni na inaongezwa kwenye bei.',
        'Weka idadi unayotaka karibu na {quantity}.',
        'Gusa {addToOrder}. Chakula kinasubiri kwenye oda yako chini.',
      ],
    },
    'qr.guest-ordering.place-order': {
      title: 'Kutuma oda yako',
      subtitle: 'Iangalie, ongeza ujumbe kwa jikoni, itume',
      about: 'Oda yako inakusanya kila ulichoongeza. Iangalie, ongeza ujumbe au bakshishi, kisha uitume jikoni.',
      steps: [
        'Kila unachoongeza kinasubiri kwenye {yourOrder} chini ya menyu.',
        'Igusa kufungua oda yako. Badilisha idadi kwa kitufe cha kutoa na kuongeza.',
        'Andika mzio au matakwa kwa wapishi kwenye {notes}.',
        'Ongeza bakshishi ukipenda, na uangalie jumla.',
        'Gusa {placeOrder}. Unaiona mara ya mwisho kabla haijaenda jikoni.',
        'Gusa {confirm}. Oda inatumwa na haiwezi kufutwa kutoka simu yako.',
        'Ukurasa wa oda yako unafunguka na kuonyesha jikoni linafanya nini.',
      ],
    },
    'qr.guest-ordering.order-status': {
      title: 'Kufuatilia oda yako',
      subtitle: 'Jua lini imethibitishwa, inapikwa na iko tayari',
      about: 'Baada ya kuituma, ukurasa wa oda yako unafuatilia jikoni wenyewe na kuonyesha ulichoagiza.',
      steps: [
        'Ukurasa huu unaonyesha namba ya oda yako na meza yako.',
        'Vitone vinawaka inaposonga: {placed}, {confirmed}, {preparing}, {ready}.',
        'Wakati inapikwa, unaona takriban dakika ngapi zimebaki.',
        'Chini, angalia vyakula vyako na jumla ya bili.',
        'Unataka zaidi? Gusa {orderMore} uongeze vyakula kwa njia ile ile.',
      ],
    },
  },
};
