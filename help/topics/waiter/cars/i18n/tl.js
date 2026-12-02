// Tagalog — Waiter · Curbside (machine-drafted, awaiting native review).
export default {
  areas: {
    cars: {
      title: 'Mga sasakyan',
      description: 'Para ito sa mga bisitang nananatili sa sasakyan. Kunin ang order kasama ang plaka, saka iabot kapag tapos na ang kusina.',
    },
  },
  topics: {
    'waiter.cars.new-car': {
      title: 'Bagong order sa sasakyan',
      subtitle: 'Kunin ang order ng bisitang naghihintay sa sasakyan',
      about: 'Order para sa bisita sa paradahan: pagkain muna, saka ang plaka para mahanap ng team ang sasakyan.',
      steps: [
        'Ang {curbside} ay para sa mga bisitang umoorder mula sa sasakyan sa labas.',
        'I-tap ang {newCurb}, saka i-tap ang mga pagkaing gusto ng bisita.',
        'I-tap ang {reviewOrder}, saka {carStep} para sabihin kung aling sasakyan.',
        'I-type ang {plate}, tulad ng 12345 AB, at i-tap ang brand ng sasakyan.',
        'Opsyonal ang mobile number. Kapag mayroon, sasali ang bisita sa loyalty program mo.',
        'I-tap ang {payLater} para ipadala sa kusina, o {collect} para maningil ngayon.',
        'Naghihintay na ang sasakyan sa listahan kasama ang plaka at pickup number.',
      ],
    },
    'waiter.cars.deliver': {
      title: 'Pag-abot sa sasakyan',
      subtitle: 'Maningil, saka iabot ang order kapag handa na',
      about: 'Kapag handa na ang order ng sasakyan, maningil at markahang naiabot habang ibinibigay mo ito.',
      steps: [
        'Kapag tapos na ng kusina ang order ng sasakyan, nagiging berde at kumikislap ang card.',
        'I-tap ang card ng sasakyan para buksan ang order.',
        'Hindi pa bayad? Nakasulat sa sheet ang {payFirst}.',
        'I-tap ang {collect}, piliin ang {card} o cash, at maningil.',
        'Ngayon i-tap ang {deliveredToCar} habang iniaabot ang supot sa bisita.',
        'Mawawala ang sasakyan sa listahan. Ang {noCars} ay ibig sabihing naihain na ang lahat.',
      ],
    },
  },
};
