// Tagalog — Room device setup (machine-drafted, awaiting native review).
export default {
  areas: {
    'room-station': {
      title: 'Pag-set up ng device sa kuwarto',
      description: 'Inaayos ng bar sa itaas ang device sa kuwarto: kung ipapakita, ipi-print o pareho ang mga request, aling printer ang gagamitin, at ang tunog para sa mga bagong request.',
    },
  },
  topics: {
    'special-room.room-station.print-modes': {
      title: 'Screen, print o pareho',
      subtitle: 'Piliin kung paano hahawakan ng device na ito ang mga request',
      about: 'Bawat device sa kuwarto ang pumipili kung paano darating ang mga request: sa screen, sa papel, o pareho.',
      steps: [
        'Itinatakda ng button na ito kung paano tumatanggap ng request ang device. Bawat tap ay lilipat sa susunod.',
        '{screen}: sa screen na ito lang lumalabas ang mga request. Walang nagpi-print.',
        'I-tap nang isang beses para sa {both}: lalabas dito at ipi-print din sa device na ito.',
        'May ⎙ button na ngayon ang bawat card. I-tap ito para i-print ulit ang ticket.',
        'I-tap ulit para sa {printOnly}: nagiging simpleng listahan ng ticket ang screen.',
        'Kusang nagpi-print ang ticket at nagpapakita ng {printed}. Kailangan ng kopya? I-tap ang {printAgain}.',
        'Kapag nailabas na, i-tap ang {done} para alisin ito sa listahan.',
        'Itinatakda ng manager ang panimulang pili sa Admin, sa Settings, Kitchen.',
      ],
    },
    'special-room.room-station.printer': {
      title: 'Printer ng device na ito',
      subtitle: 'Piliin ang printer ng ticket ng kuwarto at subukan ito',
      about: 'Sa sarili nitong printer nagpi-print ang kuwarto, hindi sa kaha o kusina. Dito mo ito pipiliin, sa mismong device ng kuwarto.',
      steps: [
        'Bawat device sa kuwarto ay may sariling printer. I-set up ito dito, sa mismong device.',
        'I-tap ang {printers}. Titingnan muna kung tumatakbo ang print helper na QZ Tray.',
        'Pulang tuldok? Buksan ang QZ Tray sa computer na ito, saka i-tap ang {refresh}.',
        'Berdeng tuldok: tumatakbo ang QZ Tray at nakalista ang mga printer na nakita nito.',
        'Sa ilalim ng {roomTickets}, piliin ang printer para sa ticket ng kuwarto.',
        'O i-tap ang {useDefault} para gamitin ang karaniwang printer ng computer na ito.',
        'I-tap ang {testPrint} para subukan. Tinitingnan ng {testArabic} kung malinaw ang Arabic.',
        'I-tap ulit ang {printers} para isara. Sa device na ito lang naka-save ang pinili.',
      ],
    },
    'special-room.room-station.sound': {
      title: 'Tunog at koneksyon',
      subtitle: 'Marinig ang mga bagong request at malaman na live ang screen',
      about: 'Binibilang ng bar sa itaas ang mga bukas na request, tumutunog para sa bago, at sinasabi kung nakakonekta pa ang screen.',
      steps: [
        'Ipinapakita ng bar sa itaas kung ilan ang bukas na request, ang tunog at koneksyon.',
        'Kapag nakita mo ang {enableSound}, i-tap ito para tumunog ang mga bagong request.',
        'Ngayon, bawat bagong request ay tumutunog at lumalabas sa screen.',
        'I-tap ang {sound} para patahimikin. Magiging {muted} ito; i-tap ulit para buksan.',
        'Berde ang maliit na tuldok kapag live ang screen, at pula habang kumokonekta ulit.',
        'Panatilihing bukas ang screen na ito. Kusa itong nag-a-update, hindi kailangang i-reload.',
      ],
    },
  },
};
