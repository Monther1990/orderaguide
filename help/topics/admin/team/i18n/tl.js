export default {
  review: true,
  areas: {
    team: { title: 'Team', description: 'Sa Team mo idinadagdag ang mga nagtatrabaho dito, pinipili kung anong apps ang mabubuksan ng bawat isa, at itinatakda kung ano ang makikita ng branch manager.' },
  },
  topics: {
    'admin.team.add-member': {
      title: 'Pagdagdag ng team member',
      subtitle: 'Bigyan ng sariling sign-in ang bagong cashier, waiter o cook',
      about: 'May sariling sign-in ang bawat tao, kaya pipiliin mo ang apps na bubuksan niya at makikita mo kung sino ang gumawa ng ano.',
      steps: [
        'Nakalista sa Team ang lahat ng nagtatrabaho dito at ang apps na mabubuksan nila.',
        'I-tap ang {addMember} para bigyan ng sariling sign-in ang bagong tao.',
        'I-type ang pangalan at email niya — ito ang gagamitin niya sa sign-in.',
        'Pumili ng role, at ilagay ang mobile kung gusto niya ng code sa WhatsApp.',
        'I-tap ang {generate} para sa password. Opsyonal ang 6 o 8 digit na passcode.',
        'Iwan lang ang apps na kailangan niya, at piliin kung anong order ang hawak ng waiter.',
        'Ilagay ang bayad kada oras o buwanang sahod, tapos i-tap ang {add}.',
        "I-tap ang {copyBoth} at ipadala sa kanya — hindi na ipapakita ulit ang password.",
      ],
    },
    'admin.team.edit-member': {
      title: 'Pag-edit ng team member',
      subtitle: 'Palitan ang apps, password o sahod ng isang tao',
      about: 'I-update ang isang tao nang hindi siya idinadagdag ulit: bagong password, ibang apps o ibang sahod.',
      steps: [
        'Makikita sa bawat row ang role, apps at status ng isang tao.',
        'I-tap ang {edit} sa row niya para palitan ang detalye niya.',
        'Iwang blangko ang password para hindi magbago, o i-tap ang {generate} para sa bago.',
        'Lagyan o tanggalan ng check ang apps na puwede niyang buksan.',
        'Ang buwanang sahod ay nagdadagdag ng Payroll expense tuwing ika-28 ng buwan.',
        'I-tap ang {save}. Lalabas sa row niya ang bagong apps.',
      ],
    },
    'admin.team.role-and-disable': {
      title: 'Pagpalit ng role o pag-disable',
      subtitle: 'Gawing branch manager ang isang tao, o pigilan ang umalis na mag-sign in',
      about: 'Palitan ang role o pigilan ang sign-in ng isang tao mula mismo sa team table — walang nabubura.',
      steps: [
        'Ang role at sign-in ay pinapalitan diretso sa team table.',
        'I-tap ang role box sa row niya.',
        'Piliin ang {manager}, tapos i-tap ang {changeRole}. Kailangan niyang mag-sign in ulit.',
        'I-tap ang {disable} kapag may umalis na — hindi na siya makakapag-sign in.',
        'I-tap ang {enable} para papasukin siya ulit.',
      ],
    },
    'admin.team.manager-permissions': {
      title: 'Roles at permissions',
      subtitle: 'Piliin kung ano ang makikita at mababago ng branch manager',
      about: 'Itakda kung aling bahagi ng back office ang mabubuksan ng branch managers — halimbawa, itago ang kita.',
      steps: [
        'Itinatakda ng {roles} kung ano ang mabubuksan ng branch managers.',
        'Magsimula sa quick setup — bawat card ay handang set ng rules.',
        'I-tap ang {opsPreset} para itago ang sales, reports, kita ng shift at refunds.',
        'Ipinapakita ng bilang sa itaas kung ilan ang full, view only o nakatago.',
        'O ayusin ang bawat linya mo mismo: {hidden}, {viewOnly} o {fullAccess}.',
        'I-tap ang {saveAccess}. Ang susunod na page na bubuksan niya ay susunod sa bagong rules.',
        'Ang Analytics, Expenses, Accounting at Settings ay laging para sa owner lang.',
      ],
    },
  },
};
