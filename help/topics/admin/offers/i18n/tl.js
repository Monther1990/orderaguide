// Filipino — machine-drafted, waiting for native review.
export default {
  areas: {
    offers: {
      title: 'Mga offer',
      description: 'Ang mga offer ay nagbibigay sa guest ng mas magandang presyo o dahilan para umorder pa: discount code, quick discount para sa staff, seasonal offer sa pagitan ng dalawang petsa, at pairing sa cart.',
    },
  },
  topics: {
    'admin.offers.code': {
      title: 'Gumawa ng discount code',
      subtitle: 'Code na ilalagay ng guest o cashier para may bawas',
      about: 'Ang discount code ay nagbabawas sa bill. Ikaw ang pipili ng halaga, saan ito pwede, minimum na bill, ilang beses magagamit at kailan matatapos.',
      steps: [
        'Ang discount code ay nagbabawas sa bill kapag ginamit ng guest o cashier.',
        'I-tap ang {newCode} para gumawa ng bago.',
        'Mag-type ng code na madaling tandaan, o i-tap ang {generate} para sa random.',
        'Maglagay ng description, tapos ang halaga: percent, o fixed na rial.',
        'Kung gusto mo, sa {scope} pwede mo itong limitahan sa isang category o isang item.',
        'Ilagay ang minimum na bill, ilang beses magagamit, at ang end date.',
        'I-tap ang {createCode}. Gumagana na agad ang code.',
      ],
    },
    'admin.offers.quick': {
      title: 'Quick discount para sa staff',
      subtitle: 'Isang tap sa bayaran, walang code na ita-type',
      about: 'Ang quick discount ay button na tina-tap ng waiter o cashier bago magbayad. Walang code at hindi kailangan ng manager, at makikita sa report kung sino ang nagbigay.',
      steps: [
        'Ang quick discount ay button na tina-tap ng staff sa bayaran. Magsimula sa {newCode}.',
        'I-tick ang {quick}.',
        'Kusang napupuno ang code. Hindi ito tina-type ng staff — para lang sa record mo.',
        'Ilagay ang discount, halimbawa 10%.',
        'Isulat ang {caption}: makikita ito ng staff sa button at ng guest sa bill.',
        'I-tap ang {createCode}. Lalabas na ang button sa till, table at curbside.',
      ],
    },
    'admin.offers.manage-codes': {
      title: 'Itigil o buksan ulit ang code',
      subtitle: 'Itigil ang code, o ibalik ito',
      about: 'Itigil ang code na hindi na dapat gumana, o buksan ulit ang natigil o expired na code. Laging nasa report ang history nito.',
      steps: [
        'Makikita sa bawat code kung ilang beses nagamit at hanggang kailan ito gumagana.',
        'Para itigil ang code, i-tap ang {remove}.',
        'I-confirm gamit ang {remove}. Nananatili ang history nito sa report.',
        'Ang malabong code ay natigil o expired. I-tap ang {reopen} para ibalik.',
        'Sa expired na code, pumili ng bagong end date, o iwanang blangko.',
        'I-tap ang {reopen}. Pwede na itong gamitin ulit ng guest at staff.',
      ],
    },
    'admin.offers.seasonal': {
      title: 'Magpatakbo ng seasonal offer',
      subtitle: 'Kusang offer sa pagitan ng dalawang petsa',
      about: 'Ang seasonal offer, gaya ng National Day o Ramadan, ay kusang ibinabawas sa bawat order sa pagitan ng dalawang petsa, o nagpapakita ng banner sa menu ng guest.',
      steps: [
        'Buksan ang {seasonal}: kusang gumagana ang mga offer na ito sa pagitan ng dalawang petsa.',
        'I-tap ang {newOffer}.',
        'Bigyan ito ng pangalan sa English at sa Arabic.',
        'Ang {free} at {bogo} ay banner lang sa guest. Hindi nagbabago ang presyo.',
        'Para may bawas, piliin ang {pct} at i-type ang halaga, halimbawa 20.',
        'Piliin ang start at end date. Ibabawas ang offer sa bawat bill sa pagitan.',
        'I-tap ang {upload} para maglagay ng banner na larawan sa menu ng guest.',
        'I-tap ang {createOffer}. Binibilang ng card ang natitirang araw.',
      ],
    },
    'admin.offers.seasonal-end': {
      title: 'Tapusin nang maaga ang offer',
      subtitle: 'Basahin ang mga card at itigil ang isa ngayon',
      about: 'May card ang bawat seasonal offer na may petsa at natitirang araw. Pwede mong tapusin ang tumatakbong offer bago ang huling araw nito.',
      steps: [
        'Makikita sa bawat card ang petsa, halaga at ilang araw pa ang natitira.',
        'Para itigil nang maaga ang tumatakbong offer, i-tap ang {endNow}.',
        'I-tap ang {endOffer}. Agad itong mawawala sa menu ng guest.',
        'Mananatili ang card sa page, malabo at may markang {ended}.',
      ],
    },
    'admin.offers.pairings': {
      title: 'Mag-suggest ng pairing',
      subtitle: 'Tulungan ang guest na magdagdag ng tamang side o inumin',
      about: 'Ang pairing ay nagpapakita ng maliit na suggestion sa cart ng guest, gaya ng karak kasama ng machboos, para umorder pa sila nang kaunti.',
      steps: [
        'Buksan ang {pairings}: nagmumungkahi ito ng kapares na item sa cart ng guest.',
        'Sa {whenCart}, piliin ang dish — o buong category — na magsisimula nito.',
        'Sa {suggest}, piliin kung ano ang idadagdag ng guest.',
        'Isulat ang sarili mong label, o iwanang blangko para gamitin ang {pairsWith}.',
        'I-tap ang {createPairing}. Lalabas ito sa listahan.',
        'Para itigil ang suggestion, i-tap ang {remove} sa linya nito.',
      ],
    },
  },
};
