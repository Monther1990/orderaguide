export default {
  areas: {
    reports: {
      title: 'Reporting System',
      description: 'Ang Reporting System ay library ng mga handang report para sa benta, tax, stock, staff at pera. Basahin sa screen, i-export, o gumawa ng sarili mo.',
    },
  },
  topics: {
    'admin.reports.find-and-read': {
      title: 'Paghanap ng report',
      subtitle: 'Maghanap sa library at buksan ang kahit anong report',
      about: 'Nasa Reporting System ang lahat ng handang report. Hanapin ang isa, basahin sa screen at palitan ang mga petsa.',
      steps: [
        'Nasa Reporting System ang lahat ng handang report, naka-grupo ayon sa paksa.',
        'Mag-type ng salita gaya ng “vat” sa search box para mabilis makita ang report.',
        'I-tap ang report na gusto mo, o pindutin ang Enter para buksan ang una.',
        'Huling 30 araw ang ipinapakita ng report hangga’t hindi mo pinapalitan ang petsa.',
        'I-tap ang petsa para piliin ang period na kailangan mo.',
        'I-tap ang {allReports} para bumalik sa library.',
      ],
    },
    'admin.reports.export': {
      title: 'Pag-export sa PDF o CSV',
      subtitle: 'Ipadala ang mga numero sa accountant mo',
      about: 'Bawat report ay puwedeng i-save bilang PDF para i-print, o CSV file para buksan sa Excel.',
      steps: [
        'Buksan ang kahit anong report sa library. Dito: ang daily sales report.',
        'Hinahanap ng search box ang isang bill, order o kitchen ticket sa report.',
        'Magpakita ng mas maraming row bawat page kung kailangan.',
        'I-tap ang {exportPdf} para sa kopyang ipi-print o ipapadala.',
        'I-tap ang {exportCsv} para buksan ang mga numero sa Excel.',
      ],
    },
    'admin.reports.custom-builder': {
      title: 'Paggawa ng sariling report',
      subtitle: 'Pumili ng data, column, filter at chart',
      about: 'Kung walang handang report na bagay, gumawa ng sarili mo sa apat na hakbang at i-save ito.',
      steps: [
        'Gumagawa ang Custom Report Builder ng sarili mong report sa apat na hakbang.',
        'Piliin kung tungkol saan ang report, tapos i-tap ang {next}.',
        'I-tap ang + para idagdag ang mga column na gusto mo, tapos {next} ulit.',
        'Piliin ang mga petsa at magdagdag ng kondisyon kung kailangan.',
        'I-grupo ang mga row kung gusto mo, at pumili ng table o chart.',
        'I-tap ang {build}. Lalabas ang resulta sa ibaba.',
        'Mag-type ng pangalan at i-tap ang {saveReport} para magamit ulit.',
      ],
    },
    'admin.reports.invoice-integrity': {
      title: 'Pag-check ng invoice',
      subtitle: 'Patunayang buo ang bawat bill at walang nawawala',
      about: 'Pinapatunayan ng check na ito na walang bill na binago pagkatapos i-issue at walang invoice number na nalaktawan.',
      steps: [
        'Buksan ang Invoice Integrity Check: pinapatunayan nitong walang bill na binago.',
        'Ang {intact} ay ibig sabihing pareho pa rin ang bill noong i-issue ito.',
        'Ang {skipped} ay nawawalang invoice number na dapat mong tingnan.',
        'I-tap ang {view} para buksan ang bill at ang verification code nito.',
        'Ang green na tick ay ibig sabihing hindi nagbago ang invoice mula nang i-issue.',
        'I-tap ang {close} para bumalik sa listahan.',
      ],
    },
  },
};
