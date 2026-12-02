// Saffron Table UAT demo data, as seen in the live waiter app (2026-12-02). Prices in OMR.
export const DISHES = [
  { id: 'machboos', name: 'Saffron Chicken Machboos', price: 4.5, cat: 'mains', photo: 'machboos', options: true },
  { id: 'shuwa', name: 'Slow-Cooked Lamb Shuwa', price: 6.9, cat: 'mains', photo: 'shuwa' },
  { id: 'mishkak', name: 'Chargrilled Mishkak Platter', price: 4.8, cat: 'mains', photo: null },
  { id: 'hammour', name: 'Hammour in Spinach Cream', price: 7.9, cat: 'mains', photo: 'hammour' },
  { id: 'prawns', name: 'Grilled Tiger Prawns', price: 6.8, cat: 'mains', photo: 'prawns' },
  { id: 'taouk', name: 'Shish Taouk Plate', price: 4.2, cat: 'mains', photo: 'taouk' },
  { id: 'hummus', name: 'Roasted Garlic Hummus', price: 1.8, cat: 'small', photo: 'hummus' },
  { id: 'karak', name: 'Saffron Karak', price: 0.7, cat: 'drinks', photo: 'karak' },
  { id: 'milkcake', name: 'Saffron Milk Cake', price: 2.4, cat: 'desserts', photo: 'milkcake' },
  { id: 'latte', name: 'Spanish Latte', price: 1.6, cat: 'drinks', photo: 'latte' },
];
export const dish = (id) => DISHES.find((d) => d.id === id);

export const CATEGORIES = [
  { en: 'Signature Mains', ar: 'Signature Mains' },
  { en: 'Small Plates', ar: 'Small Plates' },
  { en: 'Desserts', ar: 'Desserts' },
  { en: 'Beverages', ar: 'Beverages' },
];

export const MENU_LIST = [
  { cat: 'Signature Mains', items: [['Saffron Chicken Machboos', 4.5], ['Slow-Cooked Lamb Shuwa', 6.9], ['Chargrilled Mishkak Platter', 4.8], ['Hammour in Spinach Cream', 7.9], ['Grilled Tiger Prawns', 6.8], ['Shish Taouk Plate', 4.2], ['Smoked Beef Ribs', 7.5], ['Lamb Madfoon', 7.2], ['Spicy Chicken Masala', 4.6]] },
  { cat: 'Small Plates', items: [['Roasted Garlic Hummus', 1.8], ['Saffron Garden Bowl', 2.6], ['Lamb Sambousek', 2.2]] },
  { cat: 'Desserts', items: [['Saffron Milk Cake', 2.4], ['Warm Chocolate Brownie', 2.3], ['Strawberry Panna Cotta', 2.2]] },
];

/** Tables T-1…T-8 as on the live floor (T-1 and T-2 seated). */
export const TABLES = [
  { n: 'T-1', total: 14.07, min: 42, pax: 4 },
  { n: 'T-2', total: 8.4, min: 18, pax: 2 },
  { n: 'T-3' }, { n: 'T-4' }, { n: 'T-5' }, { n: 'T-6' }, { n: 'T-7' }, { n: 'T-8' },
];

/** T-1's open bill (live demo order). */
export const T1_ORDER = {
  no: '#261108-7BCCDB', kot: 'KOT-TA-0001', when: '8 Nov, 02:15 am', total: 14.07, sub: 13.4, tax: 0.67,
  lines: ['Slow-Cooked Lamb Shuwa', 'Roasted Garlic Hummus', 'Saffron Karak', 'Saffron Milk Cake', 'Spanish Latte'],
};

export const r3 = (v) => Math.round(v * 1000) / 1000;
