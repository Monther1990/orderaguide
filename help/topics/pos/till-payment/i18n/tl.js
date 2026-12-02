// Filipino — POS payment (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-payment': {
      title: 'Bill at bayad',
      description: 'Lahat ng kailangan sa dulo ng kainan: tumanggap ng cash at magbigay ng sukli, card o on account, hatiin ang bill sa mga bisita, magbigay ng mabilis na discount, gumamit ng loyalty points at i-print ang bill.',
    },
  },
  topics: {
    'pos.till-payment.cash': {
      title: 'Cash na may sukli',
      subtitle: 'I-type ang iniabot ng bisita, ibalik ang sukli',
      about: 'Tumanggap ng bayad na cash: kinukuwenta ng till ang sukli, minamarkahang bayad ang bill at ini-print ang resibo.',
      steps: [
        'Kapag handa nang magbayad ang bisita, i-tap ang mesa niya para makita ang babayaran.',
        'I-tap ang {collect}. Bubukas ang bayaran sa {cash}.',
        'I-type sa keypad ang perang iniabot ng bisita.',
        'Lalabas na berde ang suklining ibabalik.',
        'I-tap ang {collect} para tapusin. Magiging bayad ang bill at ipi-print ang resibo.',
        'Kapag umalis na ang mga bisita, i-tap ang {freeTable} para bakante ulit ang mesa.',
      ],
    },
    'pos.till-payment.card-account': {
      title: 'Card o on account',
      subtitle: 'Itala ang bayad sa card, o i-charge sa account ng kompanya',
      about: 'Itala ang bayad sa card matapos itong aprubahan ng makina, o i-charge ang bill sa account na magbabayad mamaya.',
      steps: [
        'Pareho ang simula ng bayad sa card at sa account: i-tap ang {collect}.',
        'Para sa card, i-tap ang {card}, tapos gamitin ang card sa makina ng bayad.',
        'Kapag naaprubahan na ng makina, i-tap ang {recordCard}.',
        'Para sa kompanyang magbabayad mamaya, i-tap ang {onAccount}.',
        'Piliin ang account. Makikita mo ang utang nito ngayon at ang limit nito.',
        'I-tap ang {chargeAccount}. Bayad na ang bill at idinagdag ito sa account na iyon.',
      ],
    },
    'pos.till-payment.split': {
      title: 'Hatiin ang bill',
      subtitle: 'Bawat bisita ay nagbabayad ng sariling pagkain, o naghahati sa isang bahagi',
      about: 'I-tsek ang mga pagkain ng isang bisita, tapos singilin ang mga iyon lang o hatiin nang pantay, bawat bahagi sa cash o card.',
      steps: [
        'Para mabayaran ng bisita ang sarili niyang pagkain, i-tsek ang mga kinain niya.',
        'Ang {collect} ay sisingil na lang ng mga naka-tsek. Para hatiin ang mga ito, i-tap ang {splitBill}.',
        'I-tap kung ilang tao ang maghahati. Makikita ang bawat bahagi sa ilalim ng numero.',
        'Singilin ang bawat bahagi sa pag-tap ng {cash} o {card} sa linya nito.',
        'Kapag bayad na ang lahat ng bahagi, mase-save ang hati at ipapakita ng bill ang natitira.',
      ],
    },
    'pos.till-payment.discount': {
      title: 'Mabilis na discount',
      subtitle: 'Isang tap sa bayaran, walang code na ita-type',
      about: 'Lalabas ang mga button ng mabilis na discount sa bayaran kapag na-set up na ito ng may-ari sa Admin → Offers.',
      steps: [
        'Ang mabilis na discount ay mga button na sine-set up ng may-ari sa Offers. I-tap lang ito ng staff.',
        'I-tap ang {collect}. Lalabas ang mga button ng discount sa itaas.',
        'I-tap ang discount na para sa bisita. Agad itong babawas sa bill.',
        'Mali ang napili? I-tap ang {qdRemove} sa tabi nito.',
        'Tapos tanggapin ang bayad gaya ng dati.',
      ],
    },
    'pos.till-payment.loyalty': {
      title: 'Loyalty sa till',
      subtitle: 'Idagdag ang bisita, kumita ng points, gamitin ang reward',
      about: 'Magdagdag ng loyalty member sa bill gamit ang phone o card. Kapag sapat ang points, puwede niyang ibawas ang isang reward sa bill na ito.',
      steps: [
        'Idagdag ang bisita sa loyalty para kumita siya ng points sa bill na ito.',
        'I-type ang phone number ng bisita, o i-tap ang {scan} para basahin ang card niya.',
        'I-tap ang {add}. Lalabas dito ang pangalan at points niya.',
        'Kapag sapat ang points, i-tap ang {emailCode} para padalhan siya ng code.',
        'I-type ang code na babasahin ng bisita, tapos i-tap ang {redeem}.',
        'Babawas sa bill ang reward. Madadagdag ang bagong points kapag nabayaran na.',
      ],
    },
    'pos.till-payment.print': {
      title: 'Pag-print ng bill',
      subtitle: 'I-print ang bill, at ang gagawin kapag patay ang printer',
      about: 'Mag-print ng bill para sa mga bisita, at tingnan at ipadala ulit ang mga naghintay habang patay ang printer.',
      steps: [
        'Puwede mong i-print ang bill para matingnan ng bisita bago magbayad.',
        'I-tap ang printer button sa tabi ng {collect}. Agad mapi-print ang bill.',
        'Kapag patay ang printer, maghihintay ang bill at magiging pula ang {printer} na may bilang.',
        'I-tap ang {printer} para makita ang naghihintay.',
        'Ayusin ang printer, tapos i-tap ang {tryAll} para i-print lahat ng naghihintay.',
        'Ang mga tsek na ito ay nagpi-print ng kitchen ticket kapag ipinadala at ng resibo kapag bayad na.',
      ],
    },
  },
};
