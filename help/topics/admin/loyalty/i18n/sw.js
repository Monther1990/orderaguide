// Swahili — machine-drafted, waiting for native review.
export default {
  areas: {
    loyalty: {
      title: 'Uaminifu',
      description: 'Uaminifu ni klabu yako ya zawadi: wageni hukusanya pointi (au mihuri kwenye mikahawa) kwa kila bili na kuzitumia baadaye. Weka sheria, hudumia wanachama na uwatumie ofa.',
    },
  },
  topics: {
    'admin.loyalty.setup': {
      title: 'Weka mpango wa pointi',
      subtitle: 'Jinsi wageni wanavyopata pointi na thamani yake',
      about: 'Amua riyal moja inaleta pointi ngapi, pointi moja ina thamani gani, na kiwango cha chini wageni wanachoweza kutumia. Onyesho linaonyesha matokeo.',
      steps: [
        'Uaminifu huwazawadia wageni wa kawaida pointi wanazotumia kwenye bili zijazo.',
        'Upe mpango jina ambalo wageni wataliona.',
        'Weka pointi ngapi kwa kila riyal inayotumika.',
        'Weka thamani ya pointi moja kwa riyal wageni wanapoitumia.',
        'Weka pointi chache zaidi mgeni anazoweza kutumia. Kisanduku {preview} kinaonyesha matokeo.',
        'Weka tiki {programActive} ili wageni wajiunge kwenye programu ya QR na kaunta.',
        'Bonyeza {savePoints}. Hakuna kinachobadilika mpaka uhifadhi.',
      ],
    },
    'admin.loyalty.punch-card': {
      title: 'Kadi ya mihuri kwa mikahawa',
      subtitle: 'Nunua kadhaa, inayofuata ni bure',
      about: 'Mikahawa inaweza kutumia kadi ya mihuri badala ya pointi: kila kinywaji hupata muhuri, na kadi ikijaa mgeni hupata kimoja bure. Mpango mmoja tu kwa wakati mmoja.',
      steps: [
        'Mikahawa inaweza kutumia kadi ya mihuri: nunua vinywaji kadhaa, kinachofuata ni bure.',
        'Ipe kadi jina ambalo wageni wataliona.',
        'Kwenye {stampsForFree}, weka ngapi za kununua kabla ya kimoja bure.',
        'Kwenye menyu, weka alama vyakula vinavyopata muhuri kama {punchItem}.',
        'Weka tiki {programActive}. Mpango mmoja tu unaendeshwa kwa wakati mmoja.',
        'Bonyeza {savePunch}. Kadi ya mihuri inaanza na mpango wa pointi unasimama.',
      ],
    },
    'admin.loyalty.member': {
      title: 'Tafuta mwanachama',
      subtitle: 'Salio, historia na kurekebisha pointi',
      about: 'Tafuta mwanachama yeyote uone salio lake na kila pointi aliyopata au kutumia, na uongeze au upunguze pointi kwa sababu.',
      steps: [
        '{members} inaonyesha kila mgeni kwenye klabu na pointi zake.',
        'Tafuta kwa jina, barua pepe au simu.',
        'Bonyeza {detail} kufungua mwanachama.',
        'Ona salio lake, na kila pointi aliyopata au kutumia kwenye {history}.',
        'Kuongeza au kupunguza pointi, andika +50 au -20 na sababu.',
        'Bonyeza {apply}. Salio na historia vinasasishwa.',
      ],
    },
    'admin.loyalty.add': {
      title: 'Ongeza mwanachama kwa mkono',
      subtitle: 'Sajili mgeni anayeomba kaunta',
      about: 'Kwa kawaida wageni hujiunga wakati wa malipo, lakini unaweza kumwongeza mwenyewe kwa namba ya simu au barua pepe tu.',
      steps: [
        'Mgeni anaomba kujiunga kaunta? Bonyeza {addMember}.',
        'Weka simu au barua pepe yake — moja inatosha.',
        'Ongeza jina lake kama unalijua.',
        'Bonyeza {add}. Anaingia kwenye orodha akiwa na pointi 0.',
      ],
    },
    'admin.loyalty.remove': {
      title: 'Ondoa mwanachama',
      subtitle: 'Mgeni anapoomba kuondoka kwenye klabu',
      about: 'Kuondoa mwanachama hufuta kadi, pointi na historia yake milele. Ujumbe uliotumwa tayari unabaki kwenye Outbox.',
      steps: [
        'Ondoa mwanachama tu anapoomba kuondoka kwenye klabu.',
        'Bonyeza {removeX} mwisho wa mstari wake.',
        'Kadi, pointi na historia yake vinafutwa. Hili haliwezi kurudishwa.',
        'Bonyeza {removeMember} kuthibitisha.',
      ],
    },
    'admin.loyalty.whatsapp': {
      title: 'Tuma ofa kwa WhatsApp',
      subtitle: 'Rudisha wageni wa kawaida kwa ujumbe',
      about: 'Weka tiki kwa wanachama na uwatumie ofa kwa WhatsApp. Kila ujumbe unamsalimu mgeni kwa jina lake.',
      steps: [
        'Watumie wanachama ofa kwa WhatsApp ili warudi.',
        'Weka tiki kwa wanachama unaowataka, au bonyeza {everyone}.',
        'Bonyeza {waN}.',
        'Andika ofa kwa mstari mmoja, kwa mfano punguzo la 20% kwa kila choma Alhamisi.',
        'Angalia onyesho: jina la kila mwanachama linajaa lenyewe.',
        'Bado huna namba ya WhatsApp? Iweke kwenye Mipangilio, au tuma kwa simu yako.',
        'Bonyeza {openChat}: WhatsApp inafunguka na ujumbe tayari kutumwa.',
        'Ukimaliza kutuma kila mazungumzo, bonyeza {done}.',
      ],
    },
    'admin.loyalty.outbox': {
      title: 'Outbox na orodha ya mawasiliano',
      subtitle: 'Ona kilichotumwa, hamisha unaoweza kuwafikia',
      about: 'Outbox inaonyesha kila ujumbe wa WhatsApp uliotumwa kwa wanachama. Kuhamisha mawasiliano kunahifadhi wanachama unaoweza kuwafikia.',
      steps: [
        '{outbox} inahifadhi kila ujumbe wa WhatsApp uliotumwa kwa wanachama wako.',
        'Bonyeza {outbox} kuifungua.',
        'Kila mstari unaonyesha namba, saa, na kama ulitumwa.',
        'Bonyeza {close} ukimaliza.',
        '{exportContacts} inahifadhi orodha ya wanachama unaoweza kuwasiliana nao.',
      ],
    },
  },
};
