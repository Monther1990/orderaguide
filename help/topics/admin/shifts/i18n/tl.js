export default {
  review: true,
  areas: {
    shifts: { title: 'Shifts', description: 'Ipinapakita ng Shifts ang bawat shift ng cashier, ang kinita nito at ang diperensya sa cash. Sa Day Close mo binibilang ang drawer at isinasara ang araw.' },
  },
  topics: {
    'admin.shifts.z-report': {
      title: 'History ng shift at Z-report',
      subtitle: 'Tingnan kung magkano ang kinita ng isang shift at kung tugma ang cash',
      about: 'Pagkatapos isara ng cashier ang shift niya, tingnan dito kung magkano ang kinita at kung tugma ang binilang na cash.',
      steps: [
        'Nakalista sa Shifts ang bawat shift ng cashier, kasama ang cash, card at diperensya.',
        'I-tap ang date box at pumili ng araw para makita lang ang shifts ng araw na iyon.',
        'Ang pulang numero sa ilalim ng {discrepancy} ay ibig sabihing hindi tugma ang cash.',
        'I-tap ang {zReport} sa isang shift para buksan ang buod nito.',
        'Makikita ang panimulang cash, benta, tips, refunds at ang binilang na cash.',
        'I-tap ang {exportPdf} para magtabi o mag-print ng kopya.',
        'I-tap ang {close} para bumalik sa listahan.',
      ],
    },
    'admin.shifts.day-close': {
      title: 'Pagsara ng araw',
      subtitle: 'Bilangin ang drawer at i-lock ang total ng araw',
      about: 'Sa dulo ng araw, ikumpara ang inaasahan ng system sa cash na binilang mo, tapos isara ang araw.',
      steps: [
        'Pinagsasama ng {dayClose} ang lahat ng kinita ng branch ngayong araw.',
        'Tingnan ang totals: nakolekta, cash, card, online, tips at refunds.',
        'Ang {expected} ay ang float dagdag ang cash, bawas ang refunds.',
        'Ang bukas na bills ay lilipat bukas — hindi ka nito pipigilang magsara.',
        'I-type ang cash na binilang mo sa {cashInDrawer}, at ang total ng card machine.',
        'Magdagdag ng note kung may kulang o sobra.',
        'I-tap ang {closeDay}. Mapupunta ang araw sa {recentCloses} sa ibaba.',
      ],
    },
    'admin.shifts.recent-closes': {
      title: 'Mga nakaraang day close',
      subtitle: 'Ikumpara ang inaasahan at binilang na cash ng mga nakaraang araw',
      about: 'Balikan ang mga araw na naisara na: ang inaasahan sa drawer, ang binilang, at ang diperensya.',
      steps: [
        'Nakalista sa {recentCloses} ang bawat araw na isinara sa branch na ito.',
        'Ikumpara ang inaasahan at binilang na cash — ipinapakita ng {variance} ang diperensya.',
        'Pumili ng nakaraang petsa para makita ulit ang buong totals ng araw na iyon.',
        'Ang benta na inilista sa utang ng customer ay makikita sa {onAccount}.',
        'I-tap lang ang {void} para buksan ulit ang araw na naisara nang mali.',
      ],
    },
  },
};
