// Swahili — POS orders (machine-drafted, awaiting native review).
export default {
  areas: {
    'till-orders': {
      title: 'Kupokea oda',
      description: 'Kaunta inaonyesha kila meza upande wa kushoto na bili iliyo wazi upande wa kulia. Anza hapa oda za meza, za kuchukua, za mteja asiye na meza, za kuchukulia garini na za kupelekewa, chagua machaguo ya chakula, na futa chakula inapohitajika.',
    },
  },
  topics: {
    'pos.till-orders.floor': {
      title: 'Kaunta kwa haraka',
      subtitle: 'Meza upande wa kushoto, bili iliyo wazi upande wa kulia',
      about: 'Ziara fupi ya kaunta: meza, sehemu ya bili, vitufe vya oda na upau wa juu.',
      steps: [
        'Kaunta inaonyesha kila meza upande mmoja na bili iliyo wazi upande mwingine.',
        'Mstari mwekundu pembeni unamaanisha wageni wamekaa. Unaona jumla, dakika na idadi ya wageni.',
        'Bonyeza meza kufungua bili yake.',
        '{addTakeaway} na vitufe vilivyo karibu nacho vinaanza oda zisizo na meza.',
        'Upau wa juu una {calls}, {printer}, na {closeDay} kwa mwisho wa siku.',
        'Vichujio kama {fOccupied} vinapunguza meza zinazoonekana. {map} inaonyesha ramani ya ukumbi.',
      ],
    },
    'pos.till-orders.table': {
      title: 'Oda mpya kwenye meza',
      subtitle: 'Kalisha wageni, bonyeza vyakula, tuma jikoni',
      about: 'Anza oda kwa wageni walio kwenye meza iliyo wazi na uitume jikoni.',
      steps: [
        'Bonyeza meza iliyo wazi kuanza oda kwa wageni waliokaa hapo.',
        'Bonyeza {newOrder}, kisha bonyeza idadi ya wageni waliokaa.',
        'Bonyeza {seatTable}. Menyu inafunguka kwa meza hii.',
        'Bonyeza chakula kukiongeza kwenye oda. Bonyeza tena kuongeza kimoja zaidi.',
        'Bonyeza {reviewOrderBtn} kukagua oda kabla haijatumwa.',
        'Bonyeza {send}. Jiko linapokea oda na meza inakuwa na wageni.',
      ],
    },
    'pos.till-orders.takeaway': {
      title: 'Kuchukua na mteja asiye na meza',
      subtitle: 'Oda bila meza, zenye namba ya kuchukulia ya moja kwa moja',
      about: 'Anza oda ya kuchukua au ya mteja asiye na meza. Inasubiri kwenye mstari wa juu hadi ilipwe.',
      steps: [
        'Oda za kuchukua na za mteja asiye na meza hazina meza. Zianze kutoka mstari huu.',
        'Bonyeza {addTakeaway}. Namba ya kuchukulia inatolewa yenyewe.',
        'Jina na namba ya simu si lazima. Ziandike ukipenda.',
        'Bonyeza {createAdd}. Menyu inafunguka kwa oda hii.',
        'Bonyeza vyakula, kisha vikague na uvitume, kama oda ya meza.',
        'Oda inasubiri kwenye mstari huu hadi mgeni alipe na aichukue.',
        'Kwa mgeni anayekula hapa bila meza, bonyeza {addWalkin} na ufanye vivyo hivyo.',
      ],
    },
    'pos.till-orders.curbside-delivery': {
      title: 'Kuchukulia garini na kupelekewa',
      subtitle: 'Oda kwa gari lililo nje au kwa anwani',
      about: 'Kuchukulia garini kunahitaji namba ya gari; kupelekewa kunahitaji anwani. Kisha ongeza vyakula kama kawaida.',
      steps: [
        'Kuchukulia garini ni kwa wageni wanaosubiri ndani ya gari lao. Kupelekewa ni kwenda kwenye anwani.',
        'Bonyeza {addCurbside} na uandike namba ya gari. Ni lazima.',
        'Ongeza aina na rangi ya gari ili kulitambua, kisha bonyeza {createAdd}.',
        'Bonyeza vyakula na uvitume jikoni kama kawaida.',
        'Kwa kupelekewa, bonyeza {addDelivery} na uandike anwani. Ni lazima.',
        'Bonyeza {createAdd}, kisha ongeza vyakula kwa njia ile ile.',
      ],
    },
    'pos.till-orders.options': {
      title: 'Machaguo ya chakula',
      subtitle: 'Machaguo, maelezo kwa jiko, na kusubirisha awamu',
      about: 'Baadhi ya vyakula vinaomba chaguo kabla ya kuongezwa. Unaweza pia kuongeza maelezo kwa jiko au kusubirisha chakula.',
      steps: [
        'Baadhi ya vyakula vina machaguo, kama aina ya wali.',
        'Bonyeza chakula. Machaguo yake yanafunguka kwenye dirisha.',
        '{required} maana yake lazima uchague kimoja. Bonyeza chaguo; nyongeza zinaonyesha bei yake.',
        'Tumia − na + kwa zaidi ya kimoja, kisha bonyeza {optAdd}.',
        'Andika maelezo kwa jiko chini ya chakula, kama bila vitunguu.',
        'Bonyeza {hold} kusubirisha awamu hii. Bonyeza tena kuiachilia.',
      ],
    },
    'pos.till-orders.void': {
      title: 'Kufuta chakula',
      subtitle: 'Toa chakula kilichotumwa kwenye bili, pamoja na sababu',
      about: 'Kufuta kunaondoa chakula ambacho kimeshatumwa. Kunahitaji sababu na, kwa wafanyakazi, namba ya siri ya meneja.',
      steps: [
        'Kufuta kunatoa chakula kwenye bili baada ya kutumwa, kwa mfano kama kimerudishwa.',
        'Bonyeza {void} kwenye mstari wa chakula.',
        'Andika sababu. Itaonekana baadaye kwenye ripoti ya vilivyofutwa.',
        'Meneja anaandika namba yake ya siri kukubali. Mameneja wenyewe hawahitaji hatua hii.',
        'Bonyeza {voidItem}. Chakula kinaondoka na jumla ya bili inapungua.',
      ],
    },
  },
};
