export default {
  review: true,
  areas: {
    accounting: { title: 'Accounting', description: 'Binibigay ng Accounting & Tax ang buod ng pera sa isang panahon — benta, discounts, VAT, tips, paano nagbayad ang bisita — at ang VAT na dapat mong bayaran.' },
  },
  topics: {
    'admin.accounting.sales-summary': {
      title: 'Buod ng benta',
      subtitle: 'Benta, discounts, VAT at tips sa kahit anong panahon',
      about: 'Gamitin ito sa dulo ng buwan o quarter para makita kung ano talaga ang nabenta, naibawas at nakolekta.',
      steps: [
        'Binubuod ng Accounting & Tax ang pera sa isang panahon.',
        'Piliin ang panahon gamit ang {d7}, {d30}, {d90} o ang date boxes.',
        'Ang gross sales bawas ang discounts ay ang net sales.',
        'Hiwalay ang VAT at tips — hindi ito kita mo.',
        'Ang {totalCollected} ay lahat ng perang pumasok.',
      ],
    },
    'admin.accounting.payment-methods': {
      title: 'Total ng cash, card at online',
      subtitle: 'Itugma ang kita sa bangko at sa card machine',
      about: 'Tingnan kung paano nagbayad ang bisita — cash, card, online o utang — para itugma sa bangko mo.',
      steps: [
        'Hinahati ng {collectedBy} ang kita ayon sa paraan ng pagbayad ng bisita.',
        'Ikumpara ang cash, card at online sa bangko at card machine mo.',
        'Ipinapakita ng {share} ang bahagi ng bawat paraan sa total.',
        'I-tap ang {exportCsv} para sa daily file para sa QuickBooks o Xero.',
      ],
    },
    'admin.accounting.vat-summary': {
      title: 'Buod ng VAT',
      subtitle: 'VAT sa benta bawas ang VAT na binayaran mo',
      about: 'Bago mag-file ng VAT, ipinapakita ng box na ito kung magkano ang babayaran mo para sa napiling mga petsa.',
      steps: [
        'Kinukuwenta ng {vatSummary} ang utang mo sa tax office.',
        'Nagsisimula ito sa VAT na siningil mo sa benta.',
        'Ibinabawas ang VAT na ibinalik mo at ang VAT na binayaran mo sa suppliers.',
        'Ang {vatNet} ay ang halagang babayaran para sa panahong ito.',
        'Itakda ang mga petsa sa VAT period mo bago mag-file.',
        'Suriin ang mga numero kasama ang accountant mo bago mag-file.',
      ],
    },
  },
};
