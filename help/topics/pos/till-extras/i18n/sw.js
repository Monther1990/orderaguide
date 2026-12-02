// Swahili — POS calls and screen tools (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-extras': {
      title: 'Miito na zana za skrini',
      description: 'Visaidizi vilivyo karibu na meza: miito ya wageni wanaoita mhudumu au kuomba bili, vichujio na ramani ya ukumbi, na vitufe vya Orders, Rush na Sound kwenye upau wa juu.',
    },
  },
  topics: {
    'pos.till-extras.calls': {
      title: 'Miito ya ukumbini',
      subtitle: 'Jibu wageni wanaoita mhudumu au kuomba bili',
      about: 'Wageni wanaweza kuita mhudumu au kuomba bili kutoka menyu ya QR ya meza. Miito inaonekana hapa.',
      steps: [
        'Wageni wanaweza kuita mhudumu au kuomba bili kutoka menyu ya QR ya meza yao.',
        'Namba kwenye {calls} inaonyesha wangapi wanasubiri. Ibonyeze.',
        'Kila kadi inaonyesha meza, anachotaka mgeni na tangu lini.',
        'Bonyeza {onMyWay} ili mgeni ajue mtu anakuja.',
        'Ikimalizika, bonyeza {resolve}. Mwito unafifia na kuondoka.',
      ],
    },
    'pos.till-extras.filters-map': {
      title: 'Vichujio na ramani',
      subtitle: 'Pata meza sahihi haraka ukumbi ukiwa na watu wengi',
      about: 'Vichujio vinaonyesha meza unazohitaji tu. Ramani inaonyesha meza zilivyopangwa kama kwenye ukumbi wako.',
      steps: [
        'Vichujio vinakusaidia kupata meza haraka ukumbi ukiwa na watu wengi.',
        'Bonyeza {fOccupied} kuona meza zenye wageni tu.',
        '{fBill} na {fCalling} zinaonyesha meza zinazokusubiri.',
        'Bonyeza {fAll} kuona kila meza tena.',
        'Bonyeza {map} kuona meza zilivyopangwa kama kwenye ukumbi wako.',
        'Ramani inachorwa kwenye Admin chini ya Tables & QR. {grid} inafanya kazi kila wakati.',
      ],
    },
    'pos.till-extras.top-bar': {
      title: 'Orders, Rush na Sound',
      subtitle: 'Vitufe vilivyo juu ya kaunta',
      about: 'Upau wa juu unaonyesha kama oda zimefika kwenye seva, unawasha na kuzima Rush, na unanyamazisha kaunta hii.',
      steps: [
        'Karibu na saa, nukta ya kijani inamaanisha kaunta iko mtandaoni.',
        '{ordersBtn} inaonyesha kama kila oda imefika kwenye seva.',
        'Wamiliki na mameneja wanabonyeza {rush} wakati wa shughuli nyingi sana. Inakuwa rangi ya machungwa.',
        'Ibonyeze tena kazi ikipungua.',
        '{sound} inalia kwa oda mpya na miito. Kuibonyeza kunanyamazisha kaunta hii tu.',
        'Acha sauti ikiwa imewashwa wakati wa kazi ili usikose mwito wowote.',
      ],
    },
  },
};
