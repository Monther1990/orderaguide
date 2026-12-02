// Swahili — POS shift (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-shift': {
      title: 'Zamu na siku',
      description: 'Kila keshia anafungua zamu yake kwa pesa zilizo kwenye droo, na kuifunga kwa kuhesabu droo na ripoti ya Z. Wakati wa kufunga, meneja anafunga siku nzima.',
    },
  },
  topics: {
    'pos.till-shift.open': {
      title: 'Kufungua zamu yako',
      subtitle: 'Hesabu droo kabla ya oda ya kwanza',
      about: 'Kabla ya oda ya kwanza, kaunta inauliza pesa zilizo kwenye droo ili zamu iweze kukaguliwa baadaye.',
      steps: [
        'Kabla ya oda ya kwanza, kaunta inakuomba ufungue zamu yako.',
        'Hesabu pesa taslimu zilizo kwenye droo na uziandike kama pesa za kuanzia.',
        'Bonyeza {shiftDay} au {shiftNight}, au andika jina lako mwenyewe la zamu.',
        'Bonyeza {openShift}. Zamu yako inaanza na kaunta iko tayari.',
        'Upau wa juu sasa unaonyesha zamu yako imekuwa wazi kwa muda gani.',
      ],
    },
    'pos.till-shift.close-shift': {
      title: 'Kufunga zamu yako',
      subtitle: 'Hesabu droo na usome ripoti yako ya Z',
      about: 'Mwisho wa zamu yako, hesabu droo. Kisha ripoti ya Z inaonyesha mauzo yako na tofauti yoyote ya pesa.',
      steps: [
        'Mwisho wa zamu yako, hesabu droo na uifunge hapa.',
        'Bonyeza {closeShift} juu.',
        'Hesabu pesa taslimu zilizo kwenye droo na uandike jumla.',
        'Bonyeza {closeShift} kumaliza. Ripoti ya Z inafunguka.',
        'Inaonyesha mauzo yako, pesa zinazotarajiwa na pesa ulizohesabu.',
        'Tofauti isiyo 0.000 inaonekana kwa rangi nyekundu. Bonyeza {done}.',
      ],
    },
    'pos.till-shift.close-day': {
      title: 'Kufunga siku',
      subtitle: 'Kagua mapato ya leo na ufunge siku',
      about: 'Wakati wa kufunga, meneja anakagua pesa za leo, anahesabu droo na kufunga siku.',
      steps: [
        'Wakati wa kufunga, meneja anafunga siku kutoka kwenye kaunta.',
        'Bonyeza {closeDay}. Pesa za leo zinajumlishwa kwa ajili yako.',
        '{expectedInDrawer} ni pesa taslimu zinazopaswa kuwa kwenye droo sasa.',
        'Meza ambazo bado ziko wazi zinahamia kesho, kwa hiyo bado unaweza kufunga.',
        'Hesabu droo na uandike kiasi chini ya {countedCash}. Kikilingana kinaonekana kwa kijani.',
        'Bonyeza {closeDay} kufunga jumla za siku.',
      ],
    },
  },
};
