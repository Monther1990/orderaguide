export default {
  review: true,
  areas: {
    accounting: { title: 'Uhasibu', description: 'Uhasibu na Kodi unatoa muhtasari wa pesa kwa kipindi — mauzo, punguzo, VAT, bakshishi, jinsi wageni walivyolipa — na VAT unayodaiwa.' },
  },
  topics: {
    'admin.accounting.sales-summary': {
      title: 'Muhtasari wa mauzo',
      subtitle: 'Mauzo, punguzo, VAT na bakshishi kwa kipindi chochote',
      about: 'Tumia hii mwisho wa mwezi au robo mwaka kuona hasa kilichouzwa, kilichopunguzwa na kilichokusanywa.',
      steps: [
        'Uhasibu na Kodi unajumlisha pesa za kipindi fulani.',
        'Chagua kipindi kwa {d7}, {d30}, {d90} au visanduku vya tarehe.',
        'Mauzo ghafi ukiondoa punguzo ndiyo mauzo halisi.',
        'VAT na bakshishi zinaonyeshwa peke yake — si mapato yako.',
        '{totalCollected} ni kila kitu kilichokusanywa.',
      ],
    },
    'admin.accounting.payment-methods': {
      title: 'Jumla za taslimu, kadi na mtandaoni',
      subtitle: 'Linganisha mapato na benki na mashine ya kadi',
      about: 'Ona jinsi wageni walivyolipa — taslimu, kadi, mtandaoni au kwa akaunti — ili ulinganishe na benki.',
      steps: [
        '{collectedBy} inagawa mapato kulingana na jinsi wageni walivyolipa.',
        'Linganisha taslimu, kadi na mtandaoni na benki yako na mashine ya kadi.',
        '{share} inaonyesha sehemu ya kila njia katika jumla.',
        'Gusa {exportCsv} kupata faili la kila siku kwa QuickBooks au Xero.',
      ],
    },
    'admin.accounting.vat-summary': {
      title: 'Muhtasari wa VAT',
      subtitle: 'VAT ya mauzo ukiondoa VAT uliyolipa',
      about: 'Kabla ya kuwasilisha VAT, kisanduku hiki kinaonyesha unadaiwa kiasi gani kwa tarehe ulizochagua.',
      steps: [
        '{vatSummary} inahesabu unachodaiwa na ofisi ya kodi.',
        'Inaanza na VAT uliyotoza kwenye mauzo.',
        'VAT uliyorejesha na VAT uliyolipa wasambazaji inaondolewa.',
        '{vatNet} ni kiasi cha kulipa kwa kipindi hiki.',
        'Weka tarehe za kipindi chako cha VAT kabla ya kuwasilisha.',
        'Hakiki takwimu na mhasibu wako kabla ya kuwasilisha.',
      ],
    },
  },
};
