export default {
  areas: {
    onboarding: {
      title: 'Gabay sa setup',
      description: 'Inihahanda ng Setup guide ang bagong restaurant sa anim na maikling hakbang: detalye, branches, mga table, unang menu, pera at team.',
    },
  },
  topics: {
    'admin.onboarding.welcome': {
      title: 'Simulan ang setup guide',
      subtitle: 'Tiyakin ang pangalan, logo at detalye ng restaurant mo',
      about: 'Ginagabayan ka ng Setup guide para maging handa sa pagbubukas. Buksan ito kahit kailan mula sa sliders icon sa ibaba ng menu.',
      steps: [
        'Inihahanda ng Setup guide ang restaurant mo sa anim na maikling hakbang.',
        'Pindutin ang {uploadLogo} para idagdag ang logo ng restaurant mo.',
        'Tingnan ang pangalang makikita ng guests, sa English at sa Arabic.',
        'Idagdag ang business email, phone number at lokasyon mo.',
        'Naka-print ang dalawang numero sa bawat bill. Iwang blangko ang VAT kung hindi ka rehistrado.',
        'Pindutin ang {continue} para i-save at pumunta sa susunod na hakbang.',
      ],
    },
    'admin.onboarding.branches-tables': {
      title: 'Magdagdag ng branches at mga table',
      subtitle: 'Hakbang 2 at 3 ng setup guide',
      about: 'Idagdag ang iba mo pang lokasyon, tapos gawin ang mga table sa kuwarto mo. May sariling QR code ang bawat table.',
      steps: [
        'Idagdag dito ang bawat lokasyon mo, o laktawan kung isa lang ang meron ka.',
        'I-type ang pangalan ng branch at pindutin ang {add}.',
        'Pindutin ang {continue} kapag naidagdag mo na ang branches.',
        'Ilagay kung ilan ang table mo at ilang upuan bawat isa.',
        'Pindutin ang {createTables}. May sariling QR code ang bawat table.',
      ],
    },
    'admin.onboarding.menu': {
      title: 'Gawin ang una mong menu',
      subtitle: 'Isang category at tatlong pagkain para magsimula',
      about: 'Simulan ang menu sa isang category at ilang pagkain, para may makita ang guests pag nag-scan sila.',
      steps: [
        'Simulan ang menu mo sa isang category at kahit tatlong pagkain.',
        'Pangalanan ang una mong category, sa English at sa Arabic.',
        'I-type ang pangalan ng bawat pagkain at ang presyo nito.',
        'Pindutin ang {anotherDish} para magdagdag pa ng pagkain.',
        'Pindutin ang {saveContinue}. Puwede mong idagdag ang iba mamaya sa Menu.',
      ],
    },
    'admin.onboarding.settings': {
      title: 'Itakda ang tax, service at QR payment',
      subtitle: 'Paano gumagana ang pera sa mga bill mo',
      about: 'Itakda ang tax at service sa mga bill mo, piliin kung kailan papasok sa kusina ang QR orders, at maglagay ng manager passcode.',
      steps: [
        'Itakda ang currency, tax at service charge para sa bill.',
        'Ilagay ang porsiyento ng tax at service para sa mga bill mo.',
        'Pindutin ang {payFirst} kung kailangang magbayad online ang guests bago magsimula ang kusina.',
        'Maglagay ng manager passcode para makapag-cancel ang cashiers ng nasimulang order.',
        'Pindutin ang {saveContinue} para i-save ang settings na ito.',
      ],
    },
    'admin.onboarding.team-finish': {
      title: 'Imbitahan ang team mo at tapusin',
      subtitle: 'Magdagdag ng staff, tapos tingnan kung ano pa ang kulang',
      about: 'Mag-imbita ng manager o servers, tapos tingnan ang checklist ng tapos na at ng kulang pa.',
      steps: [
        'Imbitahan ang managers at servers ngayon, o mamaya mula sa Team.',
        'Ilagay ang pangalan, role, email at pansamantalang password nila.',
        'Piliin kung aling outlet ang makikita nila.',
        'Pindutin ang {addTeamMember}. Lalabas sila sa listahan na may tsek.',
        'Pindutin ang {finishSetup} para makita kung ano ang tapos na at ano pa ang kulang.',
        'Pindutin ang {downloadQrs} para i-print ang mga ito para sa mga table mo.',
      ],
    },
  },
};
