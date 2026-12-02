export default {
  areas: {
    credit: {
      title: 'Credit accounts',
      description: 'Ang credit accounts ay para sa mga kompanya o suking bisita na kumakain ngayon at nagbabayad mamaya. Itakda ang limit ng bawat isa, tingnan ang utang nila at ilagay ang mga bayad nila.',
    },
  },
  topics: {
    'admin.credit.new-account': {
      title: 'Pagbukas ng credit account',
      subtitle: 'Hayaang magbayad mamaya ang kompanya o suking bisita',
      about: 'Sa credit account, puwedeng kumain ngayon at magbayad mamaya ang pinagkakatiwalaang customer. Inilalagay ng POS ang bill nila sa account.',
      steps: [
        'Sa credit account, puwedeng kumain ngayon at magbayad mamaya ang suking customer.',
        'I-tap ang {newAccount}.',
        'I-type ang pangalan ng kompanya at ang taong kokontakin.',
        'Idagdag ang phone number at email nila.',
        'Maglagay ng credit limit. Hindi tatanggapin ng POS ang lampas dito.',
        'Magdagdag ng note, gaya ng paano at kailan sila nagbabayad.',
        'I-tap ang {createAccount}. Handa nang gamitin ang account sa POS.',
      ],
    },
    'admin.credit.receive-payment': {
      title: 'Pagtanggap ng bayad',
      subtitle: 'Bawasan ang utang kapag nagbayad ang customer',
      about: 'Kapag binayaran ng may-ari ng account ang utang niya, ilagay dito para bumaba ang balance.',
      steps: [
        'Ipinapakita ng {balanceOwed} kung magkano pa ang utang ng bawat account.',
        'I-tap ang account para buksan ang history nito.',
        'Nasa itaas ang utang at ang credit limit.',
        'I-type ang halagang natanggap at isang note, gaya ng cheque number.',
        'I-tap ang {receive}. Nadadagdag ang bayad at bumababa ang utang.',
        'I-tap ang {close} sa ibaba para bumalik sa listahan.',
      ],
    },
    'admin.credit.read-ledger': {
      title: 'Pagbasa ng history ng account',
      subtitle: 'Bawat bill at bayad, kasama kung sino ang gumawa',
      about: 'Bawat credit account ay may ledger ng bawat bill na inilagay dito at bawat bayad na natanggap.',
      steps: [
        'I-tap ang account para buksan ang ledger nito.',
        'Ipinapakita ng bill line ang order number, oras at kung sino ang nag-serve.',
        'Ipinapakita ng payment line kung sino ang naglagay at ang note, gaya ng cheque number.',
        'Ang {owes} ay ang utang ng account pagkatapos ng bawat line.',
        'Dinadala ng unang line ang utang mula sa nakaraang buwan.',
      ],
    },
    'admin.credit.edit-account': {
      title: 'Pagbago ng account',
      subtitle: 'Taasan ang limit o itigil ang bagong bill',
      about: 'Baguhin ang detalye o credit limit ng account, o i-off ito para wala nang bagong bill na mailalagay.',
      steps: [
        'I-tap ang {edit} sa account na gusto mong baguhin.',
        'Palitan ang credit limit, o burahin ito para walang limit.',
        'Alisin ang tick sa {active} para itigil ang bagong bill. Makokolekta pa rin ang utang.',
        'I-tap ang {save}. Makikita sa listahan ang bagong limit.',
      ],
    },
  },
};
