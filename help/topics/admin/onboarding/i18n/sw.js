export default {
  areas: {
    onboarding: {
      title: 'Mwongozo wa kuanza',
      description: 'Mwongozo wa kuanza unaandaa mgahawa mpya kwa hatua sita fupi: taarifa, matawi, meza, menyu ya kwanza, pesa na timu.',
    },
  },
  topics: {
    'admin.onboarding.welcome': {
      title: 'Anza mwongozo wa kuanza',
      subtitle: 'Thibitisha jina, nembo na taarifa za mgahawa wako',
      about: 'Mwongozo huu unakuongoza hadi uwe tayari kufungua. Ufungue wakati wowote kwa alama ya vitelezi chini ya menyu.',
      steps: [
        'Mwongozo wa kuanza unaandaa mgahawa wako kwa hatua sita fupi.',
        'Gusa {uploadLogo} kuongeza nembo ya mgahawa wako.',
        'Hakikisha jina ambalo wageni wataona, kwa Kiingereza na kwa Kiarabu.',
        'Ongeza barua pepe ya biashara, namba ya simu na mahali.',
        'Namba zote mbili zinachapishwa kwenye kila bili. Acha VAT wazi kama hujasajiliwa.',
        'Gusa {continue} kuhifadhi na kwenda hatua inayofuata.',
      ],
    },
    'admin.onboarding.branches-tables': {
      title: 'Ongeza matawi na meza',
      subtitle: 'Hatua ya 2 na 3 ya mwongozo',
      about: 'Ongeza maeneo yako mengine, kisha tengeneza meza za ukumbi wako. Kila meza inapata QR yake.',
      steps: [
        'Ongeza kila tawi lako hapa, au ruka kama una moja tu.',
        'Andika jina la tawi na gusa {add}.',
        'Gusa {continue} ukimaliza kuongeza matawi.',
        'Andika una meza ngapi na viti vya kila moja.',
        'Gusa {createTables}. Kila meza inapata QR yake.',
      ],
    },
    'admin.onboarding.menu': {
      title: 'Tengeneza menyu yako ya kwanza',
      subtitle: 'Kundi moja na vyakula vitatu kuanza',
      about: 'Anza menyu na kundi moja na vyakula vichache, ili wageni waone kitu wanaposkani.',
      steps: [
        'Anza menyu yako na kundi moja na angalau vyakula vitatu.',
        'Lipe jina kundi lako la kwanza, kwa Kiingereza na kwa Kiarabu.',
        'Andika jina la kila chakula na bei yake.',
        'Gusa {anotherDish} kuongeza vyakula zaidi.',
        'Gusa {saveContinue}. Unaweza kuongeza vingine baadaye kwenye Menyu.',
      ],
    },
    'admin.onboarding.settings': {
      title: 'Weka kodi, huduma na malipo ya QR',
      subtitle: 'Jinsi pesa zinavyoonekana kwenye bili zako',
      about: 'Weka kodi na ada ya huduma kwenye bili zako, chagua lini oda za QR zifike jikoni, na weka namba ya siri ya meneja.',
      steps: [
        'Weka sarafu, kodi na ada ya huduma kwa bili.',
        'Andika asilimia ya kodi na ya huduma kwa bili zako.',
        'Gusa {payFirst} kama wageni lazima walipe mtandaoni kabla jikoni kuanza.',
        'Weka namba ya siri ya meneja ili keshia waweze kughairi oda zilizoanza.',
        'Gusa {saveContinue} kuhifadhi mipangilio hii.',
      ],
    },
    'admin.onboarding.team-finish': {
      title: 'Alika timu yako na umalize',
      subtitle: 'Ongeza wafanyakazi, kisha angalia kilichobaki',
      about: 'Alika meneja au wahudumu, kisha ona orodha ya kilichokamilika na kilichobaki.',
      steps: [
        'Alika mameneja na wahudumu sasa, au baadaye kutoka Timu.',
        'Andika jina, kazi, barua pepe na nenosiri la muda.',
        'Chagua tawi wanaloweza kuona.',
        'Gusa {addTeamMember}. Wanaonekana kwenye orodha na alama ya vema.',
        'Gusa {finishSetup} kuona kilichokamilika na kilichobaki.',
        'Gusa {downloadQrs} kuchapisha QR kwa meza zako.',
      ],
    },
  },
};
