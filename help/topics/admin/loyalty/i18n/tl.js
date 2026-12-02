// Filipino — machine-drafted, waiting for native review.
export default {
  areas: {
    loyalty: {
      title: 'Loyalty',
      description: 'Ang Loyalty ay ang rewards club mo: nag-iipon ang guest ng points (o stamps sa café) sa bawat bill at ginagamit ito pagkatapos. Itakda ang patakaran, asikasuhin ang members, at padalhan sila ng offer.',
    },
  },
  topics: {
    'admin.loyalty.setup': {
      title: 'I-set up ang points program',
      subtitle: 'Paano kumikita ng points ang guest at magkano ang halaga',
      about: 'Itakda kung ilang points bawat rial, magkano ang isang point, at ang pinakamaliit na points na pwedeng gamitin. Makikita sa preview ang resulta.',
      steps: [
        'Binibigyan ng Loyalty ng points ang suki, na magagamit nila sa susunod na bill.',
        'Bigyan ng pangalan ang program na makikita ng guest.',
        'Itakda kung ilang points ang kita sa bawat rial na gastos.',
        'Itakda kung magkano sa rial ang isang point kapag ginamit ng guest.',
        'Itakda ang pinakamaliit na points na magagamit. Makikita ang resulta sa {preview}.',
        'I-tick ang {programActive} para makasali ang guest sa QR app at sa till.',
        'I-tap ang {savePoints}. Walang magbabago hangga\'t hindi mo sine-save.',
      ],
    },
    'admin.loyalty.punch-card': {
      title: 'Punch card para sa café',
      subtitle: 'Bumili ng ilan, libre ang susunod',
      about: 'Pwedeng gumamit ang café ng punch card imbes na points: may stamp ang bawat inumin, at kapag puno ang card, may isang libre. Isang program lang ang tumatakbo.',
      steps: [
        'Pwedeng gumamit ang café ng punch card: bumili ng ilang inumin, libre ang susunod.',
        'Bigyan ng pangalan ang card na makikita ng guest.',
        'Sa {stampsForFree}, itakda kung ilan ang bibilhin bago magkaroon ng libre.',
        'Sa menu, markahan ang mga item na may stamp bilang {punchItem}.',
        'I-tick ang {programActive}. Isang program lang ang tumatakbo sa isang pagkakataon.',
        'I-tap ang {savePunch}. Tatakbo ang punch card at hihinto ang points program.',
      ],
    },
    'admin.loyalty.member': {
      title: 'Hanapin ang isang member',
      subtitle: 'Balance, history at pag-adjust ng points',
      about: 'Hanapin ang kahit sinong member para makita ang balance at bawat point na kinita o ginamit, at magdagdag o magbawas ng points na may dahilan.',
      steps: [
        'Nasa {members} ang bawat guest sa club kasama ang kanilang points.',
        'Maghanap gamit ang pangalan, email o phone.',
        'I-tap ang {detail} para buksan ang member.',
        'Tingnan ang balance at bawat point na kinita o ginamit sa {history}.',
        'Para magdagdag o magbawas, i-type ang +50 o -20 at ang dahilan.',
        'I-tap ang {apply}. Maa-update ang balance at history.',
      ],
    },
    'admin.loyalty.add': {
      title: 'Magdagdag ng member nang mano-mano',
      subtitle: 'I-enroll ang guest na nagtanong sa counter',
      about: 'Kadalasan sumasali ang guest sa bayaran, pero pwede mo rin silang idagdag gamit lang ang phone number o email.',
      steps: [
        'May guest na gustong sumali sa counter? I-tap ang {addMember}.',
        'Ilagay ang phone o email nila — sapat na ang isa.',
        'Idagdag ang pangalan kung alam mo.',
        'I-tap ang {add}. Papasok sila sa listahan na may 0 points.',
      ],
    },
    'admin.loyalty.remove': {
      title: 'Tanggalin ang isang member',
      subtitle: 'Kapag gusto nang umalis ng guest sa club',
      about: 'Kapag tinanggal ang member, buburahin nang tuluyan ang card, points at history nila. Mananatili sa Outbox ang mga naipadalang message.',
      steps: [
        'Tanggalin lang ang member kapag sila mismo ang gustong umalis sa club.',
        'I-tap ang {removeX} sa dulo ng linya nila.',
        'Mabubura ang card, points at history nila. Hindi na ito maibabalik.',
        'I-tap ang {removeMember} para i-confirm.',
      ],
    },
    'admin.loyalty.whatsapp': {
      title: 'Magpadala ng offer sa WhatsApp',
      subtitle: 'Pabalikin ang suki gamit ang isang message',
      about: 'I-tick ang members at padalhan sila ng offer sa WhatsApp. Binabati ng bawat message ang guest gamit ang pangalan nila.',
      steps: [
        'Padalhan ang members ng offer sa WhatsApp para bumalik sila.',
        'I-tick ang members na gusto mo, o i-tap ang {everyone}.',
        'I-tap ang {waN}.',
        'Isulat ang offer sa isang linya, halimbawa 20% off sa lahat ng grill sa Huwebes.',
        'Tingnan ang preview: kusang lumalabas ang pangalan ng bawat member.',
        'Wala pang WhatsApp number? Ilagay sa Settings, o magpadala mula sa sariling phone.',
        'I-tap ang {openChat}: bubukas ang WhatsApp na handa na ang message.',
        'Kapag naipadala na lahat ng chat, i-tap ang {done}.',
      ],
    },
    'admin.loyalty.outbox': {
      title: 'Outbox at contact list',
      subtitle: 'Tingnan ang naipadala, i-export ang pwedeng ma-contact',
      about: 'Nasa Outbox ang bawat WhatsApp message na naipadala sa members. Sine-save ng Export contacts ang members na pwede mong ma-contact.',
      steps: [
        'Nasa {outbox} ang bawat WhatsApp message na naipadala sa members mo.',
        'I-tap ang {outbox} para buksan.',
        'Makikita sa bawat linya ang number, oras, at kung naipadala ito.',
        'I-tap ang {close} kapag tapos ka na.',
        'Sine-save ng {exportContacts} ang listahan ng members na pwede mong ma-contact.',
      ],
    },
  },
};
