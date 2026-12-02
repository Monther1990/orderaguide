export default {
  areas: {
    tables: {
      title: 'Mga Table at QR',
      description: 'Dito mo ise-set up ang mga table sa dining area mo. May sariling QR code ang bawat table: ini-scan ito ng guest para makita ang menu at mag-order diretso sa table na iyon.',
    },
  },
  topics: {
    'admin.tables.overview': {
      title: 'Mabilis na tingin sa mga table mo',
      subtitle: 'Makita ang bawat table, ang mga upuan nito, at kung may nakaupo',
      about: 'Ipinapakita ng Mga Table at QR ang lahat ng table mo kasama ang QR code nila, at kung aling table ang may guest ngayon.',
      steps: [
        'Nandito ang lahat ng table mo at ang QR code na nakalagay sa bawat isa.',
        'Kapag pula ang gilid at may {occupied}, may guest na nakaupo sa table ngayon.',
        'Kapag may berdeng tuldok at {free}, bakante at handa ang table.',
        'Makikita rin sa bawat card kung ilan ang upuan ng table.',
        'I-on ang {countVisits} para makita kung gaano kadalas ini-scan ang QR ng bawat table.',
      ],
    },
    'admin.tables.bulk-add': {
      title: 'Magdagdag ng maraming table nang sabay',
      subtitle: 'Gawin ang lahat ng table ng isang kuwarto nang isang beses',
      about: 'Sa bulk add, sabay-sabay na nagagawa ang maraming table na may numero, at may sariling QR code ang bawat isa. Gamitin ito sa unang set up ng kuwarto.',
      steps: [
        'Pindutin ang {bulkAdd} para gumawa ng maraming table nang sabay.',
        'Ilagay kung ilang table ang gusto mo at ilang upuan bawat isa.',
        'Iwan ang simula ng pangalan, at piliin kung anong numero magsisimula.',
        'Tingnan ang preview para makita ang mga pangalan ng table.',
        'Pindutin ang {create}. Lalabas ang mga bagong table, may sariling QR code ang bawat isa.',
      ],
    },
    'admin.tables.new-table': {
      title: 'Magdagdag ng isang table',
      subtitle: 'Magdagdag ng isang table, tulad ng VIP booth',
      about: 'Magdagdag ng isang table kapag may bago kang inilagay sa kuwarto, tapos i-print ang QR code nito.',
      steps: [
        'Pindutin ang {newTable} para magdagdag ng isang table, tulad ng VIP booth.',
        'Bigyan ito ng numero o pangalan, halimbawa VIP-1.',
        'Ilagay sa {capacity} kung ilan ang upuan nito.',
        'Pindutin ang {createShowQr}. Mase-save ang table at bubukas ang QR code nito.',
        'Pindutin ang {print} para i-print ang code at ilagay sa bagong table.',
      ],
    },
    'admin.tables.print-qr': {
      title: 'I-print o i-download ang mga QR code',
      subtitle: 'Lagyan ng QR ang bawat table para makapag-order ang guests',
      about: 'Kailangan ng bawat table ang naka-print na QR code. I-print ang code ng isang table, o i-print at i-download lahat nang sabay.',
      steps: [
        'Pindutin ang {qr} sa isang table para makita ang code nito.',
        'Ini-scan ng guests ang code na ito para buksan ang menu at mag-order sa table na ito.',
        'Pindutin ang {downloadPng} para i-save ang picture sa device mo.',
        'O pindutin ang {print} para i-print agad.',
        'Pindutin ang {printAll} para i-print ang QR ng lahat ng table sa A4 na papel.',
        'Pindutin ang {exportZip} para i-download lahat ng QR picture nang sabay.',
      ],
    },
    'admin.tables.floor-map': {
      title: 'Iguhit ang floor map mo',
      subtitle: 'Ayusin ang mga table sa map na kamukha ng kuwarto mo',
      about: 'Ipinapakita ng map ang bawat kuwarto ng restaurant mo at kung saan talaga nakapuwesto ang mga table, para mabilis silang mahanap ng staff.',
      steps: [
        'Pindutin ang {map} para ayusin ang mga table sa plano ng kuwarto mo.',
        'Pindutin ang {createFirstArea}, mag-type ng pangalan tulad ng Main Hall, tapos pindutin ang {add}.',
        'Pumili ng table sa listahan para ilagay ito sa map.',
        'Hilahin ang bawat table sa tunay nitong puwesto.',
        'Pindutin ang table para palitan ang hugis, bilang ng upuan, o laki nito.',
        'Idagdag ang bar, pasukan, halaman at iba pa mula sa {addDecor}.',
        'Pindutin ang {saveLayout} para i-save ang map. Makikita na ng staff ang totoong kuwarto.',
      ],
    },
    'admin.tables.remove': {
      title: 'Magtanggal ng table',
      subtitle: 'Alisin ang table na hindi mo na ginagamit',
      about: 'Tanggalin ang table kapag inalis na ito sa kuwarto. Mananatili sa history ang mga dati nitong order.',
      steps: [
        'Pindutin ang {remove} sa table na hindi mo na ginagamit.',
        'Hindi matatanggal ang table na may nakaupong guest. Naka-save ang history nito.',
        'Pindutin ang {remove} para kumpirmahin.',
        'Wala na ang table sa listahan. Nasa reports pa rin ang mga dati nitong order.',
      ],
    },
  },
};
