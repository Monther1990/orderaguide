export default {
  areas: {
    refunds: {
      title: 'Mga Refund',
      description: 'Dito ka nagbabalik ng pera para sa bayad na order, buo o bahagi lang. Ina-approve ng manager ang bawat request at may opisyal na credit note na ilalabas.',
    },
  },
  topics: {
    'admin.refunds.list': {
      title: 'Ang listahan ng refund',
      subtitle: 'Tingnan lahat ng refund at i-filter ayon sa status',
      about: 'Lahat ng refund request ay pumapasok sa listahang ito kasama ang halaga, dahilan at status, kaya lagi mong alam kung ano ang naibalik.',
      steps: [
        'Nasa Mga Refund ang lahat ng request na ibalik ang pera ng bayad na order, kasama ang credit note nito.',
        'Bawat row ay may order, halaga, {full} o {partial}, at dahilan.',
        'Ang status ang nagsasabi kung nasaan na ito. Ang mga {processed} ay may credit-note number.',
        'I-tap ang {pending} para makita ang mga request na naghihintay pa sa manager.',
        'I-tap ang {rejected} para makita ang mga request na tinanggihan.',
        'I-tap ang {all} para makita ulit lahat ng refund.',
      ],
    },
    'admin.refunds.request': {
      title: 'Paghingi ng refund',
      subtitle: 'Ibalik ang pera para sa buong order o isang ulam',
      about: 'Kapag kailangang ibalik ang pera ng guest, mag-request ng refund dito kasama ang dahilan. Maghihintay ito na i-approve ng manager.',
      steps: [
        'Gamitin ang refund para ibalik ang pera ng bayad na order: buong bill o bahagi nito.',
        'I-tap ang {newRefund}.',
        'Buksan ang {paidOrder}, i-type ang order number o KOT, at piliin ang order.',
        'Piliin ang {full} para sa buong bill, o {partial} para sa bahagi nito.',
        'Kung bahagi lang, i-type ang halagang ibabalik.',
        'Isulat ang dahilan. Mananatili ito sa record.',
        'I-tap ang {requestRefund}. Maghihintay ito bilang {pending} hanggang i-approve ng manager.',
      ],
    },
    'admin.refunds.approve': {
      title: 'I-approve o i-reject ang refund',
      subtitle: 'Sagutin ang mga naghihintay na request at ilabas ang credit note',
      about: 'Tinitingnan ng manager ang bawat naghihintay na refund. Kapag in-approve, lalabas ang credit note; kapag ni-reject, hindi ibabalik ang pera at itatala ang dahilan.',
      steps: [
        'I-tap ang {pending} para makita ang mga refund na naghihintay ng sagot mo.',
        'Bawat isa ay may {approve} at {reject}. Tingnan muna ang halaga at dahilan.',
        'I-tap ang {approve}. Lalabas agad ang credit note.',
        'Para tanggihan ang isa, i-tap ang {reject}.',
        'I-type kung bakit. Itatago ang dahilan kasama ng request.',
        'I-tap ang {reject} para kumpirmahin. Walang perang ibabalik sa guest.',
        'I-tap ang {all}: ang isa ay {processed} na, ang isa ay {rejected}.',
      ],
    },
    'admin.refunds.creditnote': {
      title: 'Pag-print ng credit note',
      subtitle: 'Bigyan ang guest ng opisyal na kopya',
      about: 'Bawat na-approve na refund ay may credit note. Ito ang opisyal na papel na nagbabawas sa orihinal na tax invoice.',
      steps: [
        'I-tap ang {processed} para makita ang mga refund na na-approve.',
        'Sa ilalim ng status ang credit-note number. Binabawasan nito ang orihinal na invoice.',
        'I-tap ang {printCn} para mag-print ng kopya para sa guest o sa files mo.',
        'Makikita sa print window ang credit note sa Arabic at English, kasama ang invoice.',
        'Makikita rito ang halaga bago ang VAT, ang VAT at ang kabuuang ibinalik.',
      ],
    },
  },
};
