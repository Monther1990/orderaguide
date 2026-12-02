// admin.onboarding.menu — Step 4: one category and three dishes.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MenuStep, MoneyStep, SetupPage } from './screens.jsx';
import { L } from './labels.js';

const D = [
  { name: 'Chicken Machboos', price: '3.500', at: 8 },
  { name: 'Lamb Shuwa', price: '4.800', at: 40 },
  { name: 'Grilled Prawns', price: '5.200', at: 70 },
];

export default function Menu() {
  const s = useStage();
  const next = s.after(4, 20);
  const dishes = D.map((d) => {
    const nameEnd = d.at + 2 + d.name.length;
    return {
      name: s.typed(d.name, 2, d.at + 2, 30),
      price: s.typed(d.price, 2, nameEnd + 2, 20),
      focus: s.after(2, d.at) && !s.after(2, nameEnd) ? 'name' : s.after(2, nameEnd) && !s.after(2, nameEnd + 12) ? 'price' : null,
    };
  });
  if (s.after(3, 16)) dishes.push({ appear: s.prog(3, 16, 8) });
  const st = {
    cat: s.typed('Mains', 1, 14, 14),
    catFocus: s.after(1, 10) && !s.after(1, 40),
    catAr: s.typed('الأطباق الرئيسية', 1, 44, 24),
    catArFocus: s.after(1, 40) && !s.after(2, 4),
    dishes,
    pressedAnother: s.after(3, 14) && !s.after(3, 18),
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  const down = 0;
  return (
    <>
      <SetupPage progress={(3 + s.prog(4, 16, 16)) / 6} enter={next ? s.prog(4, 22, 12) : 1} scroll={next ? 0 : down}>
        {next ? <MoneyStep /> : <MenuStep st={st} />}
      </SetupPage>
      <Toast show={s.prog(4, 18, 8)}>{s.tx(L.added3)}</Toast>
      <Finger
        moves={[
          [0, 30, 'ob-caption', false],
          [1, 10, 'ob-cat'],
          [1, 40, 'ob-catar'],
          [2, 8, 'ob-dish-0'],
          [2, 40, 'ob-dish-1'],
          [2, 70, 'ob-dish-2'],
          [3, 14, 'ob-another'],
          [4, 14, 'ob-save'],
        ]}
      />
    </>
  );
}
