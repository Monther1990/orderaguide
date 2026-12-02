// Tagalog — Room requests (machine-drafted, awaiting native review).
export default {
  areas: {
    'room-requests': {
      title: 'Mga request sa kuwarto',
      description: 'Ipinapakita ng screen ng special room ang bawat request ng uling, shisha, tubig at iba pa, pinakaluma muna. Bawat card ay may mesa, gaano katagal naghintay at ano ang dadalhin; markahan ito kapag sinimulan at kapag tapos na.',
    },
  },
  topics: {
    'special-room.room-requests.reading': {
      title: 'Pagbasa ng request',
      subtitle: 'Mesa, oras ng paghihintay, sino ang humiling at ano ang dadalhin',
      about: 'Bawat card sa screen ng special room ay isang request. Sinasabi nito kung ano ang dadalhin, sa aling mesa, at gaano na sila katagal naghihintay.',
      steps: [
        'Ipinapakita ng screen na ito ang lahat ng dapat ilabas ng special room, gaya ng uling at tubig.',
        'Ang malaking numero ay ang mesa. Ipinapakita ng orasan kung ilang minuto na itong naghihintay.',
        'Pagkalipas ng 10 minuto, pula na ang oras. Iyon muna ang dalhin.',
        'Ang {waiting} ay wala pang nagsisimula; ang {inProgress} ay may gumagawa na nito.',
        'Katabi ng tag: sino ang humiling — bisita, kaha, waiter, o isang pagkain sa order.',
        'Bawat linya ay kung ano ang dadalhin at ilan. Ang tala ng bisita ay nasa ilalim nito.',
        'Ang bilang sa itaas ay kung ilang request pa ang bukas.',
      ],
    },
    'special-room.room-requests.start-done': {
      title: 'Simulan at Tapos',
      subtitle: 'Ipakita sa team na ginagawa mo ito, saka alisin kapag nailabas na',
      about: 'Dalawang tap ang nagpapausad sa request: isa kapag sinimulan mo itong ihanda, isa kapag nakarating na sa mesa.',
      steps: [
        'Tumutunog ang bagong request at lumalabas sa screen na may pulang {waiting} na tag.',
        'Kapag sinimulan mo itong ihanda, i-tap ang {start}.',
        'Nagiging kulay-dalandan ang card at ipinapakita ang {inProgress}, kaya alam ng team.',
        'Kapag naihatid mo na sa mesa, i-tap ang {done}.',
        'Aalis ang card sa screen at bababa ang bilang sa itaas.',
        'Mabilis na trabaho? Puwede mong i-tap agad ang {done}, kahit walang {start}.',
        'Kapag nailabas na ang lahat, sasabihin ng screen ang {empty}',
      ],
    },
  },
};
