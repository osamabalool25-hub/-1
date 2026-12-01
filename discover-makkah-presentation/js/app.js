/* عرض «اكتشف مكة» التفاعلي — كل المحتوى مستخرج من النموذج التجريبي الفعلي */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
const SHOT = (n) => `assets/shots/${n}.jpg`;
const browser = (shot, url, extra = '') => `<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">اكتشف مكة · ${url}</span></div><div class="shot" data-shot="${shot}">${extra}<img src="${SHOT(shot)}" alt="واجهة من الموقع التجريبي" loading="lazy"></div></div>`;

/* ───── بيانات مستخرجة من الموقع ───── */
const CATS = [
  ['landmarks', 'المعالم السياحية', 7], ['historic', 'المواقع التاريخية', 6], ['restaurants', 'المطاعم', 5],
  ['cafes', 'المقاهي', 5], ['markets', 'الأسواق', 5], ['events', 'الفعاليات', 4],
];

// مواقع المربعات المحددة في كل لقطة (نسبة مئوية: يسار، أعلى، عرض، ارتفاع) — مقاسة آليًا من الموقع
const RECTS = {"home":[[50,36.97,41.67,5.74],[56.37,1.54,23.83,4.48],[44.68,50.9,46.99,4.44]],"home-categories":[[8.33,14.5,83.33,53.11],[8.33,82.4,83.33,17.6]],"discover":[null,[8.33,33.23,83.33,5.11],[8.33,44.54,83.33,55.46]],"category":[[0,10.67,100,23.54],[8.33,29.01,83.33,5.2],[8.33,47.51,83.33,52.49]],"place":[[6.94,7.56,86.11,48],[0,55.56,100,10.94],[6.94,61.78,86.11,4.6]],"place-2":[[8.33,19.78,22.22,43.75],[32.22,0,59.44,100]],"map":[[0,7.56,74.31,92.44],[75.76,17.49,22.85,10.1],[75.76,54.23,22.85,45.77]],"plan":[[8.33,25.48,83.33,3.78],[33.61,31.7,58.06,68.3],[8.33,31.7,23.61,49.27]],"trip":[[8.33,14.18,83.33,8.79],[8.33,53.7,83.33,46.3]],"trip-2":[[8.33,0,83.33,90.17]],"map-trip":[[0,7.56,74.31,92.44],[75.76,17.49,22.85,18.26]],"favorites":[[8.33,25.48,83.33,46.67]],"account":[[8.33,10.67,83.33,17.42],[8.33,30.08,83.33,5.81]],"account-trips":[[8.33,38.11,83.33,34.1]]};

const SCREENS_ALL = [
  { id: 'home', t: 'الرئيسية', url: 'الرئيسية', m: 'm-home', d: 'نقطة الدخول: بحث سريع، وأزرار البدء، ومدخل لكل أقسام المنصة.', spots: ['البحث السريع عن أي مكان', 'شريط التنقل الرئيسي', 'أزرار البدء: الاكتشاف وتخطيط الرحلة'] },
  { id: 'home-categories', t: 'تصنيفات الأماكن', url: 'الرئيسية', d: 'ستة تصنيفات بصور حقيقية، ثم الأماكن المميزة.', spots: ['تصنيفات الأماكن الستة وعدد أماكن كل تصنيف', 'الأماكن المميزة مع المفضلة وأضف للرحلة'] },
  { id: 'discover', t: 'اكتشف', url: 'اكتشف', m: 'm-discover', d: 'البحث والتصفية والترتيب في صفحة واحدة، مع عرض شبكة أو قائمة.', spots: [null, 'البحث والترتيب وطريقة العرض', 'بطاقات النتائج: التقييم والمنطقة ومدة الزيارة'] },
  { id: 'category', t: 'صفحة التصنيف', url: 'المعالم السياحية', d: 'كل أماكن التصنيف، مع التنقل بين التصنيفات وعرضها على الخريطة.', spots: ['رأس التصنيف وزر «عرض على الخريطة»', 'التنقل بين التصنيفات', 'أماكن التصنيف'] },
  { id: 'place', t: 'تفاصيل المكان', url: 'المسجد الحرام', m: 'm-place', d: 'صورة المكان، وتقييمه، وحالته الآن، وأزرار المفضلة والرحلة والخريطة.', spots: ['الاسم والتقييم والمنطقة وحالة «مفتوح الآن»', 'المفضلة، أضف للرحلة، عرض على الخريطة', 'أقسام الصفحة: المعلومات، الصور، الموقع، أوقات العمل…'] },
  { id: 'place-2', t: 'معلومات المكان', url: 'المسجد الحرام', d: 'معلومات سريعة، والوصف، ونوع المكان، ومدة الزيارة المقترحة.', spots: ['معلومات سريعة: التصنيف، المنطقة، الدخول، المسافة', 'الوصف والتفاصيل والصور'] },
  { id: 'map', t: 'الخريطة', url: 'الخريطة', d: 'تحديد الموقع، وترتيب الأماكن من الأقرب، والتصفية حسب التصنيف.', note: 'في هذه اللقطة تظهر الخريطة التوضيحية البديلة التي يعرضها الموقع عند تعذّر تحميل الخريطة الحقيقية.', spots: ['الخريطة وموقع المستخدم', 'تحديد الموقع (محاكاة في النموذج)', 'الأماكن مرتبة من الأقرب'] },
  { id: 'plan', t: 'خطط لرحلتك', url: 'خطط لرحلتك', m: 'm-plan', d: 'بيانات الرحلة والاهتمامات، وشرح طريقة بناء الخطة.', spots: ['مراحل التخطيط: البيانات، التوليد، التوزيع، الخطة', 'نموذج بيانات الرحلة', 'كيف نبني خطتك؟'] },
  { id: 'trip', t: 'خطة الرحلة', url: 'رحلتي إلى مكة', d: 'الأماكن موزعة على الأيام والفترات مع الأوقات، قابلة للتعديل والحفظ.', spots: ['تأكيد إنشاء الخطة', 'الأيام والأماكن والأوقات'] },
  { id: 'map-trip', t: 'الرحلة على الخريطة', url: 'الخريطة', d: 'أماكن الرحلة على الخريطة لكل يوم أو لكل الأيام.', note: 'الخريطة هنا هي الخريطة التوضيحية البديلة في النموذج.', spots: ['مسار الرحلة على الخريطة', 'التبديل بين أيام الرحلة'] },
  { id: 'favorites', t: 'المفضلة', url: 'المفضلة', d: 'الأماكن المحفوظة في قائمة واحدة.', spots: ['الأماكن المحفوظة'] },
  { id: 'account', t: 'حسابي', url: 'حسابي', d: 'الملف الشخصي، والمفضلة، ورحلاتي، وتقييماتي، وإعدادات الحساب.', spots: ['الملف الشخصي والإحصاءات', 'تبويبات الحساب'] },
];

const SCREENS = ['home', 'home-categories', 'discover', 'place', 'map', 'plan', 'trip', 'account'].map((id) => SCREENS_ALL.find((x) => x.id === id));

/* ───── التنقل بين المشاهد ───── */
const scenes = $$('.scene');
let cur = -1;
const progress = $('#progress');
progress.innerHTML = scenes.map((s, i) => `<button role="tab" data-go="${i}" aria-label="${i + 1}. ${s.dataset.title}"><span>${i + 1}. ${s.dataset.title}</span></button>`).join('');
$('#menuGrid').innerHTML = scenes.map((s, i) => `<button data-go="${i}"><i>${i + 1}</i>${s.dataset.title}</button>`).join('');
const enter = {};
const leave = {};

function go(i, fromHash) {
  i = Math.max(0, Math.min(scenes.length - 1, i));
  if (i === cur) return;
  const back = i < cur;
  if (cur >= 0) { scenes[cur].classList.remove('active'); leave[scenes[cur].id]?.(); }
  const s = scenes[i];
  s.classList.toggle('from-left', back);
  void s.offsetWidth;
  s.classList.add('active');
  s.scrollTop = 0;
  cur = i;
  document.body.classList.toggle('intro', i === 0);
  $('#sceneTitle').innerHTML = `<b>${i + 1}</b>${s.dataset.title}`;
  $("#counter").textContent = `${i + 1} من ${scenes.length}`;
  $$('#progress button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
  $$('#menuGrid button').forEach((b, k) => b.classList.toggle('on', k === i));
  $('#prev').disabled = i === 0;
  $('#next').disabled = i === scenes.length - 1;
  if (!fromHash) { try { history.replaceState(null, '', '#' + s.id); } catch (e) {} }
  enter[s.id]?.();
}
const next = () => go(cur + 1);
const prev = () => go(cur - 1);
$('#next').onclick = next;
$('#prev').onclick = prev;
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { closeAll(); go(+g.dataset.go); }
});

/* ملء الشاشة */
function toggleFull() {
  try {
    if (!document.fullscreenElement) (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)?.call(document.documentElement)?.catch?.(() => {});
    else document.exitFullscreen?.();
  } catch (e) {}
}
$('#btnFull').onclick = toggleFull;
$('#btnFull2').onclick = toggleFull;

/* النوافذ */
const menu = $('#menu'), modal = $('#modal'), card = $('#modalCard');
const openMenu = () => { menu.hidden = false; $('#menuGrid button.on')?.focus(); };
$('#btnMenu').onclick = openMenu;
function openModal(html, solo) {
  card.className = 'modal__card' + (solo ? ' solo' : '');
  card.innerHTML = `<button class="modal__close" data-close aria-label="إغلاق">${ic('x')}</button>` + html;
  modal.hidden = false;
  card.querySelector('[data-close]').focus();
}
function closeAll() { menu.hidden = true; modal.hidden = true; }
[menu, modal].forEach((m) => m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) closeAll(); }));
const lightbox = (shot) => openModal(`<div class="lightbox"><img src="${SHOT(shot)}" alt="لقطة من الموقع التجريبي"></div>`, true);
document.addEventListener('click', (e) => {
  const s = e.target.closest('.shot[data-shot]');
  if (s && !s.closest('#viewer') && !s.closest('.lightbox')) lightbox(s.dataset.shot);
});

/* لوحة المفاتيح */
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const open = !menu.hidden || !modal.hidden;
  if (e.key === 'Escape') { closeAll(); return; }
  if (open) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const k = e.key;
  if (k === 'ArrowLeft' || k === 'PageDown' || k === ' ' || k === 'Enter' && e.target === document.body) { e.preventDefault(); next(); }
  else if (k === 'ArrowRight' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prev(); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(scenes.length - 1);
  else if (k === 'f' || k === 'F' || k === 'ف') toggleFull();
  else if (k === 'm' || k === 'M' || k === 'ة') openMenu();
  else if (/^[1-9]$/.test(k)) go(+k - 1);
  else if (k === '0') go(9);
});

/* السحب باللمس */
let tx = null, ty = null;
$('#stage').addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
$('#stage').addEventListener('touchend', (e) => {
  if (tx == null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest('.tabs,.road')) dx > 0 ? next() : prev();
  tx = null;
});

/* ───── المشهد ٢: التصنيفات ───── */
$('#cats').innerHTML = CATS.map(([id, n, c]) => `<div class="cat"><img src="assets/img/cat-${id}.jpg" alt="${n}"><b>${n}</b><small>${c} أماكن</small></div>`).join('');

/* ───── المشهد ٣: التشتت ───── */
const ISSUES = [
  ['star', 'صعوبة التعرف على أبرز الوجهات'],
  ['eye', 'صعوبة معرفة بعض الأماكن والفعاليات'],
  ['pin', 'صعوبة الوصول إلى بعض الأماكن والفعاليات'],
  ['layers', 'تشتت المعلومات بين منصات متعددة'],
  ['clock', 'معلومات قديمة أو غير واضحة'],
];
// مصادر رمزية (دون معلومات حقيقية): [يسار%، أعلى%، دوران، رقم التحدي، نوع المصدر، الملاحظة]
const SOURCES = [
  [3, 5, -4, 0, 'محرك بحث', 'نتائج كثيرة ومتكررة'],
  [36, 1, -2, 1, 'حساب تواصل', 'صورة دون اسم أو تفاصيل'],
  [70, 4, 3, 3, 'مجموعة محادثة', 'إجابات متفرقة'],
  [73, 39, -3, 2, 'إعلان فعالية', 'الموقع غير واضح'],
  [2, 41, 4, 3, 'تطبيق خرائط', 'تختلف عن مصدر آخر'],
  [5, 74, 2, 4, 'منشور قديم', 'تاريخ التحديث غير معروف'],
  [68, 73, -2, 4, 'موقع آخر', 'معلومة غير واضحة'],
].map((x) => [...x.slice(0, 5), `<em class="sk"></em><em class="sk sk--s"></em><span class="src__warn">${ic('alert')} ${x[5]}</span>`]);
const srcCard = (s, i) => `<div class="src" data-i="${s[3]}" style="left:${s[0]}%;top:${s[1]}%;--r:${s[2]}deg"><div class="src__bar"><i></i>${s[4]}</div><div class="src__body">${s[5]}</div></div>`;
const chaos = $('#chaos');
chaos.insertAdjacentHTML('beforeend', SOURCES.map(srcCard).join(''));
$('#issues').innerHTML = ISSUES.map(([i, t], k) => `<li><button data-issue="${k}"><span class="ic">${ic(i)}</span><b>${t}</b></button></li>`).join('');
function drawLinks() {
  const box = chaos.getBoundingClientRect();
  if (!box.width) return;
  const p = $('.person', chaos).getBoundingClientRect();
  const px = p.left + p.width / 2 - box.left, py = p.top + p.height / 2 - box.top;
  $('#chaosLinks').innerHTML = $$('.src', chaos).map((s) => {
    const r = s.getBoundingClientRect();
    return `<line x1="${px}" y1="${py}" x2="${r.left + r.width / 2 - box.left}" y2="${r.top + r.height / 2 - box.top}"/>`;
  }).join('');
}
$('#issues').addEventListener('click', (e) => {
  const b = e.target.closest('[data-issue]');
  if (!b) return;
  const on = !b.classList.contains('on');
  $$('#issues button').forEach((x) => x.classList.remove('on'));
  $$('.src', chaos).forEach((x) => x.classList.remove('hl'));
  if (on) { b.classList.add('on'); $$(`.src[data-i="${b.dataset.issue}"]`, chaos).forEach((x) => x.classList.add('hl')); }
});
enter.s3 = () => requestAnimationFrame(drawLinks);

/* ───── المشهد ٤: التحول إلى الحل ───── */
const morph = $('#morph');
morph.insertAdjacentHTML('afterbegin', SOURCES.map((s) => srcCard(s)).join(''));
$$('.src', morph).forEach((el, k) => {
  const s = SOURCES[k];
  el.style.setProperty('--tx', `${(50 - s[0] - 8) * 4}%`);
  el.style.setProperty('--ty', `${(50 - s[1] - 8) * 3}%`);
});
let morphT;
function runMorph() {
  clearTimeout(morphT);
  const sc = $('#s4');
  morph.classList.remove('solved'); sc.classList.remove('solved-on');
  void morph.offsetWidth;
  morphT = setTimeout(() => { morph.classList.add('solved'); sc.classList.add('solved-on'); }, 900);
}
enter.s4 = runMorph;
$('#replay').onclick = runMorph;

/* ───── المشهد ٥: كيف يعمل ───── */
const HOW = [
  ['search', 'كلمة بحث أو تصنيف', 'sliders', 'تصفية النتائج وترتيبها', 'grid', 'قائمة أماكن مرتبة'],
  ['info', 'اختيار مكان', 'layers', 'جمع معلومات المكان', 'eye', 'صفحة تفاصيل واحدة'],
  ['pin', 'تحديد الموقع', 'compass', 'حساب المسافات', 'map', 'الأقرب إليك على الخريطة'],
  ['users', 'بيانات الرحلة والاهتمامات', 'route', 'اختيار الأماكن وتوزيعها على الأيام والفترات', 'calendar', 'خطة رحلة قابلة للتعديل'],
];
const cell = (i, t) => `<div class="flow__cell"><span class="ic">${ic(i)}</span><b>${t}</b></div>`;
$('#flow').insertAdjacentHTML('beforeend', HOW.map((h) => `<button class="flow__row">${cell(h[0], h[1])}<span class="flow__arrow">${ic('next')}</span>${cell(h[2], h[3])}<span class="flow__arrow">${ic('next')}</span>${cell(h[4], h[5])}</button>`).join(''));
$('#flow').addEventListener('click', (e) => { const r = e.target.closest('.flow__row'); if (!r) return; const on = !r.classList.contains('on'); $$('.flow__row').forEach((x) => x.classList.remove('on')); $('#flow').classList.toggle('focus', on); if (on) r.classList.add('on'); });

/* ───── المشهد ٦: الهيكل ───── */
const SECTIONS = [
  { id: 'home', i: 'home', n: 'الرئيسية', s: 'نقطة الدخول والوصول السريع', f: 'تعرّف المستخدم بالمنصة وتوجهه إلى ما يحتاجه.', o: ['بحث سريع عن أي مكان', 'تصنيفات الأماكن الستة', 'الأماكن المميزة', 'مدخل لمخطط الرحلة والخريطة'], l: ['discover', 'place', 'map', 'plan', 'account'], shot: 'home', url: 'الرئيسية' },
  { id: 'discover', i: 'compass', n: 'اكتشف والتصنيفات', s: 'البحث والتصفية والترتيب', f: 'تعرض كل الأماكن وتساعد على الوصول إلى المناسب منها بسرعة.', o: ['المعالم، المواقع التاريخية، المطاعم، المقاهي، الأسواق، الفعاليات', 'تصفية: التصنيف، المنطقة، نوع المكان، الاهتمامات، نوع التجربة', 'ترتيب: الأنسب، الأعلى تقييمًا، الأكثر زيارة، الأقرب، الاسم، الأقصر زيارة'], l: ['home', 'place', 'map'], shot: 'discover', url: 'اكتشف' },
  { id: 'place', i: 'info', n: 'تفاصيل المكان', s: 'كل ما يلزم قبل الزيارة', f: 'تجمع معلومات المكان في صفحة واحدة واضحة.', o: ['المعلومات والصور والموقع', 'أوقات العمل وحالة «مفتوح الآن»', 'التقييم والخدمات', 'الاتجاهات (محاكاة)', 'أماكن مقترحة قريبة'], l: ['discover', 'map', 'plan', 'account'], shot: 'place', url: 'المسجد الحرام' },
  { id: 'map', i: 'map', n: 'الخريطة', s: 'الأماكن حسب موقعك', f: 'تعرض الأماكن على الخريطة وتساعد على معرفة الأقرب.', o: ['تحديد الموقع (محاكاة) أو اختياره على الخريطة', 'الأقرب لموقعي', 'التصفية حسب التصنيف', 'عرض الرحلة على الخريطة'], l: ['place', 'plan', 'discover'], shot: 'map', url: 'الخريطة' },
  { id: 'plan', i: 'route', n: 'خطط لرحلتك', s: 'من البيانات إلى خطة يومية', f: 'تبني برنامج زيارة موزعًا على الأيام وفترات اليوم.', o: ['بيانات الرحلة: الأفراد، الأيام، الساعات، بداية اليوم، التاريخ، الاهتمامات', 'توليد الخطة وتوزيع الأماكن', 'ترتيب ونقل بين الأيام وإضافة واستبدال وحذف', 'حفظ الرحلة'], l: ['place', 'map', 'account'], shot: 'trip', url: 'رحلتي إلى مكة' },
  { id: 'account', i: 'user', n: 'حسابي', s: 'كل ما يخص المستخدم', f: 'تحفظ ما يختاره المستخدم ويعود إليه لاحقًا.', o: ['الملف الشخصي', 'المفضلة', 'رحلاتي', 'تقييماتي', 'إعدادات الحساب'], l: ['plan', 'place', 'home'], shot: 'account', url: 'حسابي' },
];
const node = (s) => `<button class="node" data-sec="${s.id}"><span class="ic">${ic(s.i)}</span><span><b>${s.n}</b><small>${s.s}</small></span></button>`;
$('#colA').innerHTML = SECTIONS.slice(0, 3).map(node).join('');
$('#colB').innerHTML = SECTIONS.slice(3).map(node).join('');
function drawWires(active) {
  const tree = $('#tree'), box = tree.getBoundingClientRect();
  if (!box.width || getComputedStyle($('#wires')).display === 'none') return;
  const h = $('.hub', tree).getBoundingClientRect();
  const hx = h.left + h.width / 2 - box.left, hy = h.top + h.height / 2 - box.top;
  $('#wires').innerHTML = $$('.node', tree).map((n) => {
    const r = n.getBoundingClientRect();
    const right = r.left > h.left;
    const x = (right ? r.left : r.right) - box.left, y = r.top + r.height / 2 - box.top;
    const sx = hx + (right ? h.width / 2 : -h.width / 2) * .92;
    const mx = (sx + x) / 2;
    return `<path class="${n.dataset.sec === active ? 'on' : ''}" d="M${sx} ${hy} C${mx} ${hy} ${mx} ${y} ${x} ${y}"/>`;
  }).join('');
}
function openSection(id) {
  const s = SECTIONS.find((x) => x.id === id);
  $$('.node').forEach((n) => n.classList.toggle('on', n.dataset.sec === id));
  drawWires(id);
  openModal(`<div class="modal__text"><h3><span class="verb__ic" style="width:44px;height:44px;font-size:1.1rem">${ic(s.i)}</span>${s.n}</h3><div><h4>وظيفته</h4><p>${s.f}</p></div><div><h4>ما الذي يقدمه للمستخدم؟</h4><ul>${s.o.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h4>يرتبط بـ</h4><div class="links">${s.l.map((x) => `<button data-sec="${x}">${SECTIONS.find((y) => y.id === x).n}</button>`).join('')}</div></div></div><div class="modal__media">${browser(s.shot, s.url)}</div>`);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-sec]'); if (b) openSection(b.dataset.sec); });
enter.s6 = () => requestAnimationFrame(() => drawWires());

/* ───── المشهد ٧: الواجهات ───── */
let gi = 0, phone = false;
$('#tabs').innerHTML = SCREENS.map((s, k) => `<button role="tab" data-scr="${k}"><i>${k + 1}</i>${s.t}</button>`).join('');
function showScreen(k) {
  gi = (k + SCREENS.length) % SCREENS.length;
  const s = SCREENS[gi];
  if (!s.m) phone = false;
  $('#vPhone').disabled = !s.m;
  $('#vPhone').title = s.m ? '' : 'لا توجد لقطة جوال لهذه الواجهة';
  $('#vPhone').classList.toggle('on', phone); $('#vDesk').classList.toggle('on', !phone);
  $$('#tabs button').forEach((b, j) => { b.classList.toggle('on', j === gi); b.setAttribute('aria-selected', j === gi); });
  { const t = $('#tabs'), b = $('#tabs button.on'); if (b && t.scrollWidth > t.clientWidth) t.scrollLeft += (b.getBoundingClientRect().left - t.getBoundingClientRect().left) - (t.clientWidth - b.offsetWidth) / 2; }
  const rects = RECTS[s.id] || [];
  const spots = s.spots.map((t, j) => (t && rects[j] ? { t, r: rects[j] } : null)).filter(Boolean);
  const v = $('#viewer');
  if (phone) {
    v.innerHTML = `<div class="phone"><div class="phone__screen"><img src="${SHOT(s.m)}" alt="${s.t} على الجوال"></div></div>`;
  } else {
    v.innerHTML = browser(s.id, s.url, spots.map((p, j) => `<div class="hot" data-h="${j}" style="left:${p.r[0]}%;top:${p.r[1]}%;width:${p.r[2]}%;height:${p.r[3]}%"><b>${j + 1}</b></div>`).join(''));
  }
  v.classList.remove('fade-swap'); void v.offsetWidth; v.classList.add('fade-swap');
  $('#caption').innerHTML = `<h3>${s.t}</h3><p>${s.d}</p>${phone ? '<p class="note">' + ic('phone') + 'نسخة الجوال من الواجهة نفسها.</p>' : `<ul class="legend">${spots.map((p, j) => `<li><button data-zoom="${j}"><b>${j + 1}</b><span>${p.t}</span><em>${ic('zoom')}</em></button></li>`).join('')}</ul>`}${s.note && !phone ? `<p class="note">${ic('info')}${s.note}</p>` : ''}`;
  $('#caption').dataset.spots = JSON.stringify(spots.map((p) => p.r));
}
function zoomTo(j) {
  const shot = $('#viewer .shot'); if (!shot) return;
  const img = $('img', shot);
  const spots = JSON.parse($('#caption').dataset.spots || '[]');
  const btn = $(`[data-zoom="${j}"]`);
  const already = btn?.classList.contains('on');
  $$('.legend button').forEach((b) => b.classList.remove('on'));
  $$('.hot', shot).forEach((h) => h.classList.remove('on'));
  if (already || j == null || !spots[j]) { img.style.transform = ''; shot.classList.remove('zoomed'); return; }
  const [x, y, w, h] = spots[j];
  const s = Math.max(1.5, Math.min(2.4, 80 / h, 160 / w));
  const cx = x + w / 2, cy = y + h / 2;
  img.style.transform = `translate(${(50 - cx) * s}%, ${(50 - cy) * s}%) scale(${s})`;
  shot.classList.add('zoomed');
  btn?.classList.add('on');
  $(`.hot[data-h="${j}"]`, shot)?.classList.add('on');
}
$('#caption').addEventListener('click', (e) => { const b = e.target.closest('[data-zoom]'); if (b) zoomTo(+b.dataset.zoom); });
$('#caption').addEventListener('mouseover', (e) => { const b = e.target.closest('[data-zoom]'); $$('#viewer .hot').forEach((h) => h.classList.toggle('on', !!b && h.dataset.h === b.dataset.zoom && !$('#viewer .shot.zoomed'))); });
$('#caption').addEventListener('mouseleave', () => { if (!$('#viewer .shot.zoomed')) $$('#viewer .hot').forEach((h) => h.classList.remove('on')); });
$('#viewer').addEventListener('click', (e) => {
  const shot = e.target.closest('.shot'); if (!shot) return;
  const img = $('img', shot);
  if (shot.classList.contains('zoomed')) { zoomTo(null); return; }
  const r = shot.getBoundingClientRect();
  const cx = ((e.clientX - r.left) / r.width) * 100, cy = ((e.clientY - r.top) / r.height) * 100;
  img.style.transform = `translate(${(50 - cx) * 2}%, ${(50 - cy) * 2}%) scale(2)`;
  shot.classList.add('zoomed');
});
$('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-scr]'); if (b) showScreen(+b.dataset.scr); });
$('#gPrev').onclick = () => showScreen(gi - 1);
$('#gNext').onclick = () => showScreen(gi + 1);
$('#vDesk').onclick = () => { phone = false; showScreen(gi); };
$('#vPhone').onclick = () => { phone = true; showScreen(gi); };
showScreen(0);

/* ───── المشهد ٨: رحلة المستخدم ───── */
const JOURNEY = [
  { t: 'يفتح الرئيسية', shot: 'home', url: 'الرئيسية', v: 'بحث سريع وتصنيفات الأماكن.', n: 'يختار تصنيفًا أو يبحث.' },
  { t: 'يتصفح الأماكن', shot: 'category', url: 'المعالم السياحية', v: 'أماكن التصنيف مع التقييم والمنطقة.', n: 'يفتح مكانًا.' },
  { t: 'يطّلع على التفاصيل', shot: 'place', url: 'المسجد الحرام', v: 'المعلومات والموقع وأوقات العمل والخدمات.', n: 'يحفظه في المفضلة أو يضيفه للرحلة.' },
  { t: 'ينشئ خطة رحلته', shot: 'trip', url: 'رحلتي إلى مكة', v: 'الأماكن موزعة على الأيام والفترات.', n: 'يعدّلها ثم يحفظها.' },
  { t: 'يتابعها على الخريطة', shot: 'map-trip', url: 'الخريطة', v: 'أماكن كل يوم على الخريطة.', n: 'تبقى محفوظة في «حسابي ← رحلاتي».' },
];
const road = $('#road');
let ji = 0, jTimer = null, pts = [];
function drawRoad() {
  const W = road.clientWidth, H = road.clientHeight;
  if (!W) return;
  const pad = Math.min(70, W * .07), n = JOURNEY.length;
  pts = JOURNEY.map((_, k) => [W - pad - k * (W - 2 * pad) / (n - 1), H * .55 + (k % 2 ? 1 : -1) * H * .2]);
  const path = (upto) => pts.slice(0, upto + 1).map((p, k) => k ? `C${(pts[k - 1][0] + p[0]) / 2} ${pts[k - 1][1]} ${(pts[k - 1][0] + p[0]) / 2} ${p[1]} ${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`).join(' ');
  road.innerHTML = `<svg aria-hidden="true"><path d="${path(n - 1)}" fill="none" stroke="#E9DFD1" stroke-width="10" stroke-linecap="round"/><path d="${path(n - 1)}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8"/><path id="roadOn" d="${path(ji)}" fill="none" stroke="#C97423" stroke-width="6" stroke-linecap="round"/></svg>` +
    JOURNEY.map((j, k) => `<button class="stop" data-j="${k}" style="left:${pts[k][0]}px;top:${pts[k][1]}px"><i>${k + 1}</i><span>${j.t}</span></button>`).join('') +
    `<svg class="pin" viewBox="0 0 34 44" style="left:${pts[ji][0]}px;top:${pts[ji][1]}px"><path d="M17 43s15-14 15-26A15 15 0 0 0 2 17c0 12 15 26 15 26z" fill="#2A1D16"/><circle cx="17" cy="17" r="6" fill="#E89925"/></svg>`;
  road._path = path;
  markStops();
}
function markStops() { $$('.stop', road).forEach((b, k) => { b.classList.toggle('on', k === ji); b.classList.toggle('past', k < ji); }); }
function jStep(k) {
  ji = Math.max(0, Math.min(JOURNEY.length - 1, k));
  const pin = $('.pin', road);
  if (pin && pts[ji]) { pin.style.left = pts[ji][0] + 'px'; pin.style.top = pts[ji][1] + 'px'; }
  const on = $('#roadOn'); if (on && road._path) on.setAttribute('d', road._path(ji));
  markStops();
  const j = JOURNEY[ji];
  const c = $('#jCard');
  c.innerHTML = `<div class="detail__text"><span class="chip" style="align-self:flex-start">الخطوة ${ji + 1} من ${JOURNEY.length}</span><h3>${j.t}</h3><dl class="kv"><div><dt>ما يظهر له</dt><dd>${j.v}</dd></div><div><dt>الخطوة التالية</dt><dd>${j.n}</dd></div></dl><div class="row-tools"><button class="btn btn--outline btn--sm" data-j="${ji - 1}" ${ji === 0 ? 'disabled' : ''}>${ic('prev')} السابقة</button><button class="btn btn--primary btn--sm" data-j="${ji + 1}" ${ji === JOURNEY.length - 1 ? 'disabled' : ''}>الخطوة التالية ${ic('next')}</button></div></div><div>${browser(j.shot, j.url)}</div>`;
  c.classList.remove('fade-swap'); void c.offsetWidth; c.classList.add('fade-swap');
}
function stopPlay() { clearInterval(jTimer); jTimer = null; $('#jPlay').innerHTML = `${ic('play')} تشغيل الرحلة`; }
$('#jPlay').onclick = () => {
  if (jTimer) { stopPlay(); return; }
  if (ji === JOURNEY.length - 1) jStep(0);
  $('#jPlay').innerHTML = `${ic('pause')} إيقاف`;
  jTimer = setInterval(() => { if (ji >= JOURNEY.length - 1) stopPlay(); else jStep(ji + 1); }, 3600);
};
$('#s8').addEventListener('click', (e) => { const b = e.target.closest('[data-j]'); if (b && !b.disabled) { stopPlay(); jStep(+b.dataset.j); } });
enter.s8 = () => requestAnimationFrame(drawRoad);
leave.s8 = stopPlay;
jStep(0);

/* ───── المشهد ٩: المزايا ───── */
const FEATURES = [
  ['search', 'بحث وتصفية وترتيب', 'حسب التصنيف والمنطقة والاهتمام.', 'discover'],
  ['layers', 'ستة تصنيفات', 'معالم، مواقع تاريخية، مطاعم، مقاهٍ، أسواق، فعاليات.', 'home-categories'],
  ['info', 'تفاصيل كل مكان', 'الموقع، أوقات العمل، الخدمات، التقييم، الاتجاهات.', 'place'],
  ['map', 'خريطة تفاعلية', 'الأماكن الأقرب إليك، حسب التصنيف.', 'map'],
  ['route', 'مخطط رحلة', 'خطة موزعة على الأيام، قابلة للتعديل والحفظ.', 'trip'],
  ['globe', 'المفضلة ولغتان', 'حفظ الأماكن، والعربية والإنجليزية.', 'favorites'],
];
$('#features').innerHTML = FEATURES.map(([i, t, d, shot]) => `<button class="flip" aria-label="${t}"><div class="flip__in"><div class="flip__face flip__front"><span class="ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p><em>${ic('eye')} اضغط للمشاهدة</em></div><div class="flip__face flip__back"><img src="${SHOT(shot)}" alt="" loading="lazy"><span>${t}</span></div></div></button>`).join('');
$('#features').addEventListener('click', (e) => { const f = e.target.closest('.flip'); if (f) f.classList.toggle('on'); });
leave.s9 = () => $$('.flip.on').forEach((f) => f.classList.remove('on'));

/* ───── المشهد ١٠: القيمة ───── */
const VALUES = [['compass', 'تسهيل الاكتشاف'], ['star', 'إبراز أبرز الخيارات'], ['info', 'وصول أسهل إلى المعلومات'], ['sparkles', 'اكتشاف أماكن جديدة'], ['layers', 'معلومات أقل تشتتًا']];
$('#ring').insertAdjacentHTML('beforeend', VALUES.map(([i, t], k) => {
  const a = (-90 + k * 360 / VALUES.length) * Math.PI / 180;
  return `<div class="vpt" style="left:${50 + 38 * Math.cos(a)}%;top:${50 + 38 * Math.sin(a)}%"><span class="ic">${ic(i)}</span>${t}</div>`;
}).join(''));

/* ───── إعادة الرسم عند تغيير المقاس ───── */
const ro = new ResizeObserver(() => { if (scenes[cur]?.id === 's3') drawLinks(); if (scenes[cur]?.id === 's6') drawWires($('.node.on')?.dataset.sec); if (scenes[cur]?.id === 's8') drawRoad(); });
ro.observe(document.body);

/* البداية */
const fromHash = () => { const m = /^#s(\d+)$/.exec(location.hash); return m ? +m[1] - 1 : 0; };
window.addEventListener('hashchange', () => go(fromHash(), true));
go(fromHash(), true);
}
