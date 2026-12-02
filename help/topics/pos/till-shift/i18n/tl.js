// Filipino — POS shift (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-shift': {
      title: 'Shift at araw',
      description: 'Bawat kahera ay nagbubukas ng shift gamit ang perang nasa drawer at isinasara ito sa pagbilang at Z-report. Sa pagsasara, isinasara ng manager ang buong araw.',
    },
  },
  topics: {
    'pos.till-shift.open': {
      title: 'Pagbukas ng iyong shift',
      subtitle: 'Bilangin ang drawer bago ang unang order',
      about: 'Bago ang unang order, hihingin ng till ang perang nasa drawer para masuri ang shift mamaya.',
      steps: [
        'Bago ang unang order, hihilingin ng till na buksan mo ang iyong shift.',
        'Bilangin ang pera sa drawer at i-type ito bilang panimulang pera.',
        'I-tap ang {shiftDay} o {shiftNight}, o i-type ang sarili mong pangalan para sa shift.',
        'I-tap ang {openShift}. Magsisimula ang shift mo at handa na ang till.',
        'Makikita na sa itaas na bar kung gaano katagal nang bukas ang shift mo.',
      ],
    },
    'pos.till-shift.close-shift': {
      title: 'Pagsara ng iyong shift',
      subtitle: 'Bilangin ang drawer at basahin ang Z-report',
      about: 'Sa dulo ng shift mo, bilangin ang drawer. Ipapakita ng Z-report ang benta mo at anumang kulang o sobra sa pera.',
      steps: [
        'Sa dulo ng shift mo, bilangin ang drawer at isara ang shift dito.',
        'I-tap ang {closeShift} sa itaas.',
        'Bilangin ang pera sa drawer at i-type ang kabuuan.',
        'I-tap ang {closeShift} para tapusin. Bubukas ang Z-report.',
        'Ipinapakita nito ang benta mo, ang perang dapat nasa drawer at ang perang binilang mo.',
        'Kapag ang diperensya ay hindi 0.000, pula ito. I-tap ang {done}.',
      ],
    },
    'pos.till-shift.close-day': {
      title: 'Pagsara ng araw',
      subtitle: 'Suriin ang kita ngayong araw at i-lock ang araw',
      about: 'Sa pagsasara, sinusuri ng manager ang pera ngayong araw, binibilang ang drawer at isinasara ang araw.',
      steps: [
        'Sa pagsasara, isinasara ng manager ang araw mula sa till.',
        'I-tap ang {closeDay}. Kusa nang pinagsasama ang pera ngayong araw.',
        'Ang {expectedInDrawer} ay ang perang dapat nasa drawer ngayon.',
        'Ang mga mesang bukas pa ay lilipat sa bukas, kaya puwede mo pa ring isara ang araw.',
        'Bilangin ang drawer at i-type ito sa {countedCash}. Berde ito kapag tugma.',
        'I-tap ang {closeDay} para i-lock ang kabuuan ng araw.',
      ],
    },
  },
};
