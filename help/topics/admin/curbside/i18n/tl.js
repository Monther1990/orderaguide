export default {
  areas: {
    curbside: {
      title: 'Curbside QR',
      description: 'Inilalagay ang curbside codes sa pinto o sa parking. Ini-scan ito ng guest, nag-o-order at nagbabayad mula sa kotse, at dinadala ng staff ang order palabas.',
    },
  },
  topics: {
    'admin.curbside.overview': {
      title: 'Paano gumagana ang curbside order',
      subtitle: 'Nag-o-order ang guests papunta sa kotse nila gamit ang QR sa pinto',
      about: 'Sa Curbside QR, puwedeng mag-order at magbayad ang guests mula sa kotse nila. Dito mo ginagawa ang mga code at makikita kung tumatanggap ng order ang bawat isa.',
      steps: [
        'Sa Curbside QR, puwedeng mag-order at magbayad ang guests mula sa kotse.',
        'Ini-scan ng guest ang code mo sa pinto o sa parking.',
        'Nag-o-order sila sa phone at inilalagay ang pangalan at kotse nila.',
        'Kapag bayad na, papasok ang order sa kusina at dadalhin mo ito palabas.',
        'Nakalagay ang {live} sa bawat code na tumatanggap ng order.',
      ],
    },
    'admin.curbside.new-code': {
      title: 'Gumawa at mag-print ng curbside code',
      subtitle: 'Gumawa ng code para sa bawat pinto o parking area',
      about: 'Gumawa ng isang code para sa bawat lugar kung saan pumaparada o naghihintay ang guests, tapos i-print ito at idikit doon.',
      steps: [
        'Pindutin ang {newCode} para gumawa ng bagong curbside QR.',
        'Bigyan ito ng pangalan para alam mo kung saan nakalagay, tulad ng Parking Lot 2.',
        'Pindutin ang {createShowQr}. Magagawa ang code at bubukas ang QR nito.',
        'Pindutin ang {print} para i-print ito para sa pinto o parking.',
        'O pindutin ang {downloadPng} para ipadala ang picture sa printing shop.',
        'Pindutin ang {close} kapag tapos ka na. Nasa listahan mo na ang bagong code.',
      ],
    },
    'admin.curbside.manage-code': {
      title: 'I-pause, palitan ang pangalan o i-share ang code',
      subtitle: 'Ayusin ang mga code nang hindi nagpi-print ulit',
      about: 'May switch at mabilis na buttons ang bawat code. I-pause ito, palitan ang pangalan, o i-share ang link nito. Gumagana pa rin ang naka-print na QR.',
      steps: [
        'May mabilis na buttons sa ilalim ng bawat code para alagaan ito.',
        'I-off ang switch para i-pause ang mga order mula sa code na ito.',
        'Pindutin ang {rename} para palitan ang pangalan. Gumagana pa rin ang naka-print na QR.',
        'Pindutin ang {copyLink} para i-share ang order link sa isang message.',
        'Sa {qrPrint}, pindutin ang {share} para ipadala ang code mula sa phone mo.',
      ],
    },
    'admin.curbside.hours': {
      title: 'Itakda ang oras ng pag-order',
      subtitle: 'Tumanggap lang ng curbside order habang bukas ka',
      about: 'Piliin ang oras kung kailan puwedeng mag-order ang guests. Ito ang oras ng bukas mo, kaya para rin ito sa QR code ng mga table.',
      steps: [
        'Dito mo pipiliin ang oras kung kailan puwedeng mag-order ang guests.',
        'I-on ito para walang order na papasok habang sarado ka.',
        'Piliin ang {same} at ilagay ang oras ng bukas at sara.',
        'O piliin ang {perDay} para may sariling oras ang bawat araw.',
        'Pindutin ang {saveHours}. Para rin ang oras na ito sa QR code ng mga table.',
      ],
    },
    'admin.curbside.count-visits': {
      title: 'Tingnan kung gaano kadalas ginagamit ang bawat code',
      subtitle: 'Bilangin ang scans at bayad na order sa bawat code',
      about: 'Ipinapakita ng count visits kung ilang tao ang nagbubukas ng bawat code at ilan sa kanila ang nagbabayad ng order.',
      steps: [
        'Ipinapakita ng {countVisits} kung ilang tao ang nagbubukas ng bawat code at ilan ang nag-o-order.',
        'I-on ito. Pareho pa rin ang naka-print na QR, walang kailangang i-print ulit.',
        'Makikita na sa bawat code ang visits at bayad na order nito.',
        'Ikumpara ang mga code mo para makita kung aling puwesto ang may pinakamaraming order.',
      ],
    },
  },
};
