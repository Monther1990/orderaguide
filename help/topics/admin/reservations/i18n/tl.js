export default {
  areas: {
    reservations: {
      title: 'Mga Reservation',
      description: 'Ang Mga Reservation ang listahan mo ng booking ng table: tingnan kung sino ang darating bawat araw, isulat ang mga bagong booking, at markahan ang mga guest kapag dumating o hindi dumating.',
    },
  },
  topics: {
    'admin.reservations.calendar': {
      title: 'Ang booking calendar',
      subtitle: 'Tingnan kung sino ang naka-book bawat araw',
      about: 'Makikita sa calendar kung ilang booking ang bawat araw. I-tap ang isang araw para makita ang mga guest, oras at table nito.',
      steps: [
        'Ang Mga Reservation ang listahan mo ng booking ng table: isang calendar at ang mga booking bawat araw.',
        'Bubukas ito sa araw ngayon. Gamitin ang {prev} at {next} para lumipat ng buwan.',
        'Ang pulang numero sa ilalim ng araw ay kung ilang booking ang araw na iyon.',
        'I-tap ang isang araw para makita ang mga booking: guest, ilang tao, table at oras.',
        'Ang kulay sa gilid ang status: pula naghihintay, dilaw kumpirmado, berde tapos na.',
        'Ang mga cancelled at hindi dumating ay malabo at hindi kasama sa pulang numero.',
      ],
    },
    'admin.reservations.add': {
      title: 'Paggawa ng reservation',
      subtitle: 'Isulat ang booking ng table sa loob ng isang minuto',
      about: 'Kapag tumawag o nagpa-book ang guest, isulat dito ang booking para alam ng team kung sino ang darating at kailan.',
      steps: [
        'Makikita sa Mga Reservation ang lahat ng booking ng table, araw-araw.',
        'I-tap ang araw na gustong pumunta ng guest.',
        'I-tap ang {newRes}.',
        'I-type ang pangalan at phone number ng guest.',
        'Nakalagay na ang petsa. Ilagay ang oras at kung ilang tao.',
        'Pumili ng table ngayon, o iwanang {unassigned}.',
        'Magdagdag ng notes, gaya ng birthday o high chair.',
        'I-tap ang {reserve}. Mase-save ang booking bilang naghihintay ng kumpirmasyon.',
      ],
    },
    'admin.reservations.manage': {
      title: 'Kumpirmahin, paupuin o i-cancel',
      subtitle: 'Ituloy ang bawat booking sa araw na iyon',
      about: 'May mga button ang bawat booking card para sa susunod na hakbang, kaya kita ng lahat kung sino ang kumpirmado, nakaupo o hindi darating.',
      steps: [
        'Buksan ang araw. May mga button ang bawat booking para ituloy ito habang tumatakbo ang gabi.',
        'Kailangan ng sagot ang naghihintay na booking. Kapag napagkasunduan na sa guest, i-tap ang {confirm}.',
        'Ang mga kumpirmadong booking ay may {seat}, {noShow} at {cancel}.',
        'Pagdating ng guest, i-tap ang {seat}. Kapag tapos na sila, i-tap ang {complete}.',
        'Kung hindi talaga dumating ang guest, i-tap ang {noShow}. Lalabo ang card.',
        'Kung tumawag ang guest para mag-cancel, i-tap ang {cancel}.',
      ],
    },
  },
};
