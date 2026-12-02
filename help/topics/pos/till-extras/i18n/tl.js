// Filipino — POS calls and screen tools (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-extras': {
      title: 'Mga tawag at gamit sa screen',
      description: 'Mga katulong sa paligid ng mga mesa: tawag ng bisita para sa waiter o sa bill, mga filter at mapa ng kuwarto, at ang Orders, Rush at Sound na button sa itaas na bar.',
    },
  },
  topics: {
    'pos.till-extras.calls': {
      title: 'Mga tawag sa floor',
      subtitle: 'Sagutin ang bisitang tumatawag ng waiter o humihingi ng bill',
      about: 'Puwedeng tumawag ng waiter o humingi ng bill ang bisita mula sa QR menu ng mesa. Lalabas dito ang mga tawag.',
      steps: [
        'Puwedeng tumawag ng waiter o humingi ng bill ang bisita mula sa QR menu ng mesa nila.',
        'Ang numero sa {calls} ay kung ilan ang naghihintay. I-tap ito.',
        'Ipinapakita ng bawat card ang mesa, ang gusto ng bisita at kung gaano na katagal.',
        'I-tap ang {onMyWay} para malaman ng bisita na may papunta na.',
        'Kapag tapos na, i-tap ang {resolve}. Unti-unting mawawala ang tawag.',
      ],
    },
    'pos.till-extras.filters-map': {
      title: 'Mga filter at ang mapa',
      subtitle: 'Mabilis na hanapin ang tamang mesa kapag puno ang kuwarto',
      about: 'Ipinapakita ng filter ang mga mesang kailangan mo lang. Ipinapakita ng mapa ang mga mesa ayon sa ayos nila sa kuwarto mo.',
      steps: [
        'Tinutulungan ka ng mga filter na mabilis makahanap ng mesa kapag puno ang kuwarto.',
        'I-tap ang {fOccupied} para makita lang ang mga mesang may bisita.',
        'Ipinapakita ng {fBill} at {fCalling} ang mga mesang naghihintay sa iyo.',
        'I-tap ang {fAll} para makita ulit ang lahat ng mesa.',
        'I-tap ang {map} para makita ang mga mesa ayon sa ayos nila sa kuwarto mo.',
        'Iginuguhit ang mapa sa Admin sa ilalim ng Tables & QR. Laging gumagana ang {grid}.',
      ],
    },
    'pos.till-extras.top-bar': {
      title: 'Orders, Rush at Sound',
      subtitle: 'Ang mga button sa itaas ng till',
      about: 'Ipinapakita ng itaas na bar kung nakarating na sa system ang mga order, binubuksan at pinapatay ang Rush, at pinapatahimik ang till na ito.',
      steps: [
        'Sa tabi ng orasan, ang berdeng tuldok ay ibig sabihing online ang till.',
        'Ipinapakita ng {ordersBtn} kung nakarating na sa system ang bawat order.',
        'Tina-tap ng may-ari at manager ang {rush} kapag sobrang dami ng tao. Nagiging kulay kahel ito.',
        'I-tap ulit ito kapag kumalma na.',
        'Tumutunog ang {sound} para sa bagong order at tawag. Kapag tinap ito, ang till na ito lang ang tatahimik.',
        'Panatilihing bukas ang tunog habang may serbisyo para walang tawag na makaligtaan.',
      ],
    },
  },
};
