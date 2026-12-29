/* Dough and Doner — shared data layer (menu, storage, Orio streets) */
const SHOP = { name: 'Dough and Doner', phone: '943 388 318', wa: '34607068433', address: 'Aita Lertxundi kalea, 20810 Orio (Gipuzkoa)' };

/* Prices in EUR. Pizzas: {M: mediana, G: grande}. img = file in /img/ */
const MENU = [
  { sec: 'Pizzas', note: 'Masa fresca · Mediana 26 cm / Grande 32 cm', items: [
    { id: 'pz01', n: 'Margarita', d: 'Tomate, mozzarella y albahaca', p: { M: 9, G: 14 }, img: 'pizza_margherita' },
    { id: 'pz02', n: 'Vegetal', d: 'Pimiento, cebolla, champiñón, aceitunas', p: { M: 9.5, G: 14.5 }, img: 'pizza_veggie' },
    { id: 'pz03', n: '4 Quesos', d: 'Mozzarella, queso azul, parmesano, emmental', p: { M: 9.5, G: 14.5 }, img: 'pizza_4quesos' },
    { id: 'pz04', n: 'Pollo BBQ', d: 'Pollo, salsa BBQ, cebolla, mozzarella', p: { M: 9, G: 14 }, img: 'pizza_bbq' },
    { id: 'pz05', n: 'Pepperoni', d: 'Pepperoni, mozzarella, queso', p: { M: 9.5, G: 14.5 }, img: 'pizza_pepperoni' },
    { id: 'pz06', n: 'Jamón y Queso', d: 'Jamón cocido, mozzarella', p: { M: 9.5, G: 14.5 }, img: 'pizza_especial' },
    { id: 'pz07', n: 'Carbonara', d: 'Bacon, nata, champiñón, mozzarella', p: { M: 10, G: 15 }, img: 'pizza_especial' },
    { id: 'pz08', n: 'Atún', d: 'Atún, cebolla, tomate, mozzarella', p: { M: 9.5, G: 14.5 }, img: 'pizza_tuna' },
    { id: 'pz09', n: 'Marinera', d: 'Gambas, atún, mariscos, mozzarella', p: { M: 10.5, G: 15.5 }, img: 'pizza_marinera' },
    { id: 'pz10', n: 'Hawaiana', d: 'Jamón, piña, mozzarella', p: { M: 10, G: 15 }, img: 'pizza_hawaiana' },
    { id: 'pz11', n: 'D & D Especial', d: 'Carne döner, pimiento, cebolla, salsa especial', p: { M: 10.5, G: 15.5 }, img: 'pizza_especial' },
    { id: 'pz12', n: 'Al Kebab', d: 'Carne döner, salsa blanca, lechuga, tomate', p: { M: 9.5, G: 14.5 }, img: 'pizza_especial' },
    { id: 'pz13', n: 'Americana', d: 'Carne picada, bacon, maíz, mozzarella', p: { M: 10.5, G: 15.5 }, img: 'pizza_especial' },
    { id: 'pz14', n: 'Caprichosa', d: 'Jamón, champiñón, aceitunas, pimiento, mozzarella', p: { M: 10, G: 15 }, img: 'pizza_especial' },
    { id: 'pz15', n: 'Estilo Pakistani', d: 'Pollo seekh kebab, cebolla, pimiento, mozzarella, salsa picante', p: { M: 10, G: 15 }, img: 'pizza_especial' },
  ] },
  { sec: 'Pizzas — Extras', note: 'Se añaden a cualquier pizza', items: [
    { id: 'px01', n: 'Borde relleno de queso', d: 'Extra', p: { M: 2.5, G: 3.5 }, img: 'pizza_4quesos' },
    { id: 'px02', n: 'Calzone (sabor al gusto)', d: 'Pizza cerrada, rellena', p: { M: 10, G: 15 }, img: 'calzone' },
  ] },
  { sec: 'Menús Kebab', note: 'Kebab / dürüm / lahmacun + patatas fritas + refresco', items: [
    { id: 'km01', n: 'Menú Simple · 1 persona', d: 'Kebab + patatas + refresco', p: 7.5, img: 'doner' },
    { id: 'km02', n: 'Menú Pareja · 2 personas', d: '2 kebab + 2 patatas + 2 refrescos', p: 14, img: 'doner' },
    { id: 'km03', n: 'Menú Familiar · 3 personas', d: '3 kebab + 3 patatas + 3 refrescos', p: 20, img: 'doner' },
    { id: 'km04', n: 'Menú Amigos · 4 personas', d: '4 kebab + 4 patatas + 4 refrescos', p: 26, img: 'doner' },
    { id: 'km05', n: 'Dürüm Menú · 1 persona', d: 'Dürüm + patatas + refresco', p: 8.5, img: 'durum' },
    { id: 'km06', n: 'Dürüm Menú · 2 personas', d: '2 dürüm + 2 patatas + 2 refrescos', p: 16, img: 'durum' },
    { id: 'km07', n: 'Dürüm Menú · 3 personas', d: '3 dürüm + 3 patatas + 3 refrescos', p: 23, img: 'durum' },
    { id: 'km08', n: 'Dürüm Menú · 4 personas', d: '4 dürüm + 4 patatas + 4 refrescos', p: 30, img: 'durum' },
    { id: 'km09', n: 'Lahmacun Menú · 1 persona', d: 'Lahmacun + patatas + refresco', p: 9.5, img: 'lahmacun' },
    { id: 'km10', n: 'Lahmacun Menú · 2 personas', d: '2 lahmacun + 2 patatas + 2 refrescos', p: 18, img: 'lahmacun' },
    { id: 'km11', n: 'Lahmacun Menú · 3 personas', d: '3 lahmacun + 3 patatas + 3 refrescos', p: 26, img: 'lahmacun' },
    { id: 'km12', n: 'Lahmacun Menú · 4 personas', d: '4 lahmacun + 4 patatas + 4 refrescos', p: 34, img: 'lahmacun' },
    { id: 'km13', n: 'Hamburguesa Menú · 1 persona', d: 'Burger + patatas + refresco', p: 8.5, img: 'burger_beef' },
    { id: 'km14', n: 'Hamburguesa Menú · 2 personas', d: '2 burger + 2 patatas + 2 refrescos', p: 16, img: 'burger_beef' },
    { id: 'km15', n: 'Hamburguesa Menú · 3 personas', d: '3 burger + 3 patatas + 3 refrescos', p: 23, img: 'burger_beef' },
    { id: 'km16', n: 'Hamburguesa Menú · 4 personas', d: '4 burger + 4 patatas + 4 refrescos', p: 30, img: 'burger_beef' },
  ] },
  { sec: 'Kebab (pan)', note: 'Pan, carne, lechuga, tomate, cebolla, salsas', items: [
    { id: 'kbt', n: 'Kebab Ternera', d: 'Carne de ternera', p: 5, img: 'doner' },
    { id: 'kbp', n: 'Kebab Pollo', d: 'Carne de pollo', p: 5, img: 'doner' },
    { id: 'kbx', n: 'Kebab Mixto', d: 'Ternera + pollo', p: 5, img: 'doner' },
    { id: 'kbf', n: 'Kebab Falafel', d: 'Falafel, verduras', p: 5, img: 'falafel' },
    { id: 'kbv', n: 'Kebab Vegetal', d: 'Solo verduras', p: 4, img: 'salad' },
    { id: 'kbq', n: 'Kebab con Queso', d: 'Carne + queso fundido', p: 6, img: 'doner' },
    { id: 'kbc', n: 'Kebab Solo Carne', d: 'Doble de carne', p: 6, img: 'doner' },
    { id: 'kbl', n: 'Kebab a lo Loco', d: 'Con patatas dentro', p: 6, img: 'doner' },
    { id: 'kbcq', n: 'Kebab Solo Carne con Queso', d: 'Doble carne + queso', p: 7, img: 'doner' },
  ] },
  { sec: 'Dürüm (wrap)', note: 'Tortilla fina, carne, verduras, salsas', items: [
    { id: 'drt', n: 'Dürüm Ternera', d: 'Carne de ternera', p: 6, img: 'durum' },
    { id: 'drp', n: 'Dürüm Pollo', d: 'Carne de pollo', p: 6, img: 'durum' },
    { id: 'drx', n: 'Dürüm Mixto', d: 'Ternera + pollo', p: 6, img: 'durum' },
    { id: 'drf', n: 'Dürüm Falafel', d: 'Falafel, verduras', p: 6, img: 'falafel' },
    { id: 'drv', n: 'Dürüm Vegetal', d: 'Solo verduras', p: 5, img: 'salad' },
    { id: 'drq', n: 'Dürüm con Queso', d: 'Carne + queso fundido', p: 7, img: 'durum' },
    { id: 'drc', n: 'Dürüm Solo Carne', d: 'Doble de carne', p: 7, img: 'durum' },
    { id: 'drl', n: 'Dürüm a lo Loco', d: 'Con patatas dentro', p: 7, img: 'durum' },
    { id: 'drcq', n: 'Dürüm Solo Carne con Queso', d: 'Doble carne + queso', p: 8, img: 'durum' },
  ] },
  { sec: 'Lahmacun', note: 'Masa fina, carne picada, verduras, enrollado', items: [
    { id: 'lht', n: 'Lahmacun Ternera', d: 'Carne de ternera', p: 7, img: 'lahmacun' },
    { id: 'lhp', n: 'Lahmacun Pollo', d: 'Carne de pollo', p: 7, img: 'lahmacun' },
    { id: 'lhx', n: 'Lahmacun Mixto', d: 'Ternera + pollo', p: 7, img: 'lahmacun' },
    { id: 'lhf', n: 'Lahmacun Falafel', d: 'Falafel, verduras', p: 7, img: 'lahmacun' },
    { id: 'lhv', n: 'Lahmacun Vegetal', d: 'Solo verduras', p: 6, img: 'lahmacun' },
    { id: 'lhq', n: 'Lahmacun con Queso', d: 'Carne + queso fundido', p: 8, img: 'lahmacun' },
    { id: 'lhc', n: 'Lahmacun Solo Carne', d: 'Doble de carne', p: 8, img: 'lahmacun' },
    { id: 'lhl', n: 'Lahmacun a lo Loco', d: 'Con patatas dentro', p: 8, img: 'lahmacun' },
    { id: 'lhcq', n: 'Lahmacun Solo Carne con Queso', d: 'Doble carne + queso', p: 9, img: 'lahmacun' },
  ] },
  { sec: 'Especiales', note: '', items: [
    { id: 'psk', n: 'Plato Seekh Kebab', d: 'Ensalada, patatas, 2 seekh kebab, salsa', p: 12, img: 'seekh' },
    { id: 'drxl', n: 'Dürüm XL', d: 'Doble carne (+2,00 loco / +2,00 queso)', p: 11, img: 'durum' },
    { id: 'drb', n: 'Dürüm Burrito', d: 'Combo +2,50 (patatas + refresco)', p: 7, img: 'burrito' },
  ] },
  { sec: 'Hamburguesas', note: 'Pan brioche, lechuga, tomate, cebolla, salsas', items: [
    { id: 'bgp', n: 'Hamburguesa de Pollo', d: 'Pollo a la plancha', p: 6, img: 'burger_chicken' },
    { id: 'bgt', n: 'Hamburguesa de Ternera', d: 'Carne de ternera 150 g', p: 6, img: 'burger_beef' },
    { id: 'bgpc', n: 'Hamburguesa de Pollo Crujiente', d: 'Pollo rebozado crujiente', p: 6.5, img: 'burger_crispy' },
    { id: 'bgc', n: 'Combo Burger', d: '+ patatas + refresco', p: 2.5, img: 'fries' },
  ] },
  { sec: 'Menús Especiales', note: 'Con patatas y refresco', items: [
    { id: 'mea', n: 'Menú Alitas', d: 'Alitas + patatas + refresco', p: 7.5, img: 'alitas_menu' },
    { id: 'men', n: 'Menú Nuggets', d: '6 nuggets + patatas + refresco', p: 6.5, img: 'nuggets' },
    { id: 'mpa', n: 'Pollo Asado', d: 'Pollo entero asado', p: 11, img: 'pollo_asado' },
    { id: 'mpam', n: 'Menú de Pollo Asado', d: 'Pollo + patatas + refresco', p: 15.5, img: 'pollo_asado' },
    { id: 'pbm', n: 'El Polollo Box · Mediano', d: 'Tiras de pollo + patatas + refresco', p: 8, img: 'box' },
    { id: 'pbg', n: 'El Polollo Box · Grande', d: 'Más tiras + patatas grandes + refresco', p: 10, img: 'box' },
  ] },
  { sec: 'Ensaladas', note: 'Frescas del día', items: [
    { id: 'env', n: 'Ensalada Verde', d: 'Lechuga, tomate, cebolla, aceitunas', p: 5, img: 'salad' },
    { id: 'enm', n: 'Ensalada Mixta', d: 'Verde + atún, huevo, pollo', p: 7.5, img: 'salad' },
  ] },
  { sec: 'Platos', note: 'Con patatas, ensalada y salsa', items: [
    { id: 'plmix1', n: 'Plato Mixto · pequeño', d: 'Carne döner, patatas, ensalada', p: 8, img: 'plato_mixto' },
    { id: 'plmix2', n: 'Plato Mixto · grande', d: 'Carne döner, patatas, ensalada', p: 10, img: 'plato_mixto' },
    { id: 'plped1', n: 'Pedlata · pequeño', d: 'Falafel, patatas, ensalada', p: 7, img: 'falafel' },
    { id: 'plped2', n: 'Pedlata · grande', d: 'Falafel, patatas, ensalada', p: 9, img: 'falafel' },
    { id: 'plcom', n: 'Plato Combinado', d: 'Kebab + dürüm + patatas', p: 10, img: 'plato_mixto' },
    { id: 'plesp', n: 'Plato Especial', d: 'Mixto + seekh kebab + patatas', p: 12, img: 'plato_mixto' },
    { id: 'plkap', n: 'Plato Döner Kapsalon', d: 'Patatas, carne, queso fundido, lechuga, salsa', p: 10, img: 'kapsalon' },
    { id: 'plmr', n: 'Plato Mixto Raciones', d: 'Selección de raciones', p: 12, img: 'plato_mixto' },
  ] },
  { sec: 'Raciones', note: 'Para compartir', items: [
    { id: 'rcpf1', n: 'Patatas Fritas · pequeña', d: '', p: 3.5, img: 'fries' },
    { id: 'rcpf2', n: 'Patatas Fritas · mediana', d: '', p: 4.5, img: 'fries' },
    { id: 'rcpf3', n: 'Patatas Fritas · grande', d: '', p: 5.5, img: 'fries' },
    { id: 'rcbr1', n: 'Patatas Bravas · pequeña', d: 'Salsa brava', p: 4, img: 'bravas' },
    { id: 'rcbr2', n: 'Patatas Bravas · mediana', d: 'Salsa brava', p: 5, img: 'bravas' },
    { id: 'rcbr3', n: 'Patatas Bravas · grande', d: 'Salsa brava', p: 6, img: 'bravas' },
    { id: 'rcnud', n: 'Nuggets de Pollo (6)', d: '', p: 4, img: 'nuggets' },
    { id: 'rcala', n: 'Alitas de Pollo (6)', d: '', p: 5, img: 'alitas_menu' },
    { id: 'rcpal', n: 'Palomitas de Pollo (10)', d: '', p: 4, img: 'popcorn' },
    { id: 'rccal', n: 'Calamares Fritos (8)', d: '', p: 4.5, img: 'calamari' },
    { id: 'rcsam', n: 'Samosas (3)', d: 'Pollo o vegetal', p: 5, img: 'samosa' },
    { id: 'rcsee', n: 'Seekh Kebab (3)', d: '', p: 6, img: 'seekh' },
    { id: 'rcarc', n: 'Arroz de Cebollas (8)', d: '', p: 4, img: 'rice' },
    { id: 'rctir', n: 'Tiras de Pollo (5)', d: '', p: 5, img: 'box' },
    { id: 'rcmoz', n: 'Palitos de Mozzarella (6)', d: '', p: 4, img: 'mozzarella' },
    { id: 'rcfaf', n: 'Bocaditos de Falafel (6)', d: '', p: 4, img: 'falafel' },
    { id: 'rcari', n: 'Arroz Basmati', d: 'Combo +2,50', p: 3.5, img: 'rice' },
  ] },
];
const ITEM = Object.fromEntries(MENU.flatMap(s => s.items.map(i => [i.id, i])));

/* Street names of Orio (OpenStreetMap, Dec 2026) + shop street */
const DEFAULT_STREETS = ["Abaromendi kalea", "Abeslari kalea", "Aita Lertxundi kalea", "Aita Orkolaga pasealekua", "Almirante Oa kalea", "Anibarko-portua auzoa", "Antilla kalea", "Antxiola kalea", "Arantzazuko Andra Mari kalea", "Aritzaga kalea", "Arrantzale kalea", "Balearen kalea", "Barreiatua", "Baxoalde kalea", "Benta aldea", "Bikamiyota kalea", "Botaleku aldea", "Erribera kalea", "Estropalari kalea", "Eusko Gudarien kalea", "Hondartza bidea", "Ibai-ondo ibilbidea", "Iturbide kalea", "Ixarra kalea", "Kaia kalea", "Kale Nagusia", "Kantauriko autobidea", "Laurgain barreiatua", "Munto kalea", "Orioko A-8 autobidearen zubia", "Orioko ibaiaren pasealekua", "Orioko zubia", "Ortzaika auzoa", "Palota kalea", "Paseo marítimo", "Pelotari kalea", "Pilliku plaza", "San Martin auzoa", "San Nikolas kalea", "Santio Erreka auzoa", "Urdaire kalea"];

/* ---------- storage ---------- */
const DD = {
  get(k, f) { try { const v = localStorage.getItem('dd_' + k); return v == null ? f : JSON.parse(v); } catch (e) { return f; } },
  set(k, v) { localStorage.setItem('dd_' + k, JSON.stringify(v)); },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); },
  today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
  now() { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); },
  fmt(n) { return n.toFixed(2).replace('.', ',') + ' €'; },
  streets() { const s = DD.get('streets', null); return Array.isArray(s) ? s : DEFAULT_STREETS.slice(); },
  saveStreets(a) { DD.set('streets', a); },
  orders() { return DD.get('orders', []); },
  saveOrders(a) { DD.set('orders', a); },
  sales() { return DD.get('sales', []); },
  saveSales(a) { DD.set('sales', a); },
  orderTotal(o) { return o.items.reduce((s, i) => s + i.price * i.qty, 0); },
  exportAll() {
    const blob = new Blob([JSON.stringify({ exported: new Date().toISOString(), orders: DD.orders(), sales: DD.sales(), streets: DD.streets() }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'doughndoner-backup-' + DD.today() + '.json'; a.click();
  },
  toast(msg) { const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); },
};
function priceText(it) { return typeof it.p === 'number' ? DD.fmt(it.p) : 'M ' + DD.fmt(it.p.M) + ' · G ' + DD.fmt(it.p.G); }
function itemLabel(it, size) { return size ? it.n + ' (' + size + ')' : it.n; }
function itemPrice(it, size) { return typeof it.p === 'number' ? it.p : (size === 'G' ? it.p.G : it.p.M); }
/* accent-insensitive search: norm('Dürüm').includes(norm('durum')) */
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
