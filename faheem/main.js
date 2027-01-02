(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fa = '<img src="assets/faheem-icon.png" alt="">', dish = (i) => `<img src="assets/dish-${i}.webp" alt="" loading="lazy">`;
  const ph = (x, c = '') => `<div class="ph ${c}"><div class="in">${x}</div></div>`, tb = (x) => `<div class="tb"><div class="in">${x}</div></div>`;
  const head = (n = 'بيت دجلة', m = 'ب') => `<div class="sc-h"><span class="mk">${m}</span><span><b>${n}</b><small>طاولة 4</small></span></div>`;
  const D = { tashreeb: ['تشريب لحم', 'خبز مشرّب بمرق اللحم', '12,000'], dolma: ['دولمة', 'ورق عنب وخضار محشية', '10,000'], kubba: ['كبة حلب', 'كبة تمن مقلية', '6,000'], laban: ['لبن أربيل', 'بارد', '1,500'], chai: ['چاي مهيّل', 'استكان', '1,000'] };
  const li = (k) => `<li>${dish(k)}<span><b>${D[k][0]}</b><small>${D[k][1]}</small><em>${D[k][2]} د.ع</em></span></li>`;
  const menu = (ks, c, n, m, chips) => ph(`${head(n, m)}<div class="chips">${chips.map((x, i) => `<span class="${i ? '' : 'on'}">${x}</span>`).join('')}</div><ul class="mn">${ks.map(li).join('')}</ul><span class="fab">${fa}</span>`, c);
  const lines = '<ul class="ln"><li>تشريب لحم<b>12,000</b></li><li>لبن أربيل<b>1,500</b></li><li class="tt">المجموع<b>13,500 د.ع</b></li></ul>';
  const ord = (t, n, i, p, c) => `<div class="or"><h5>${t}<i>طلب ${n}</i></h5><p>${i}</p><span class="pl ${c}">${p}</span></div>`;
  const pad = (x) => `<div style="padding:14px;display:grid;gap:11px">${x}</div>`, bar = (t, s) => `<div class="bar">${fa}${t}<span>${s}</span></div>`;
  const bars = (v, h) => { const m = Math.max(...v); return `<div><div class="brs">${v.map((x) => `<i class="${x === m ? 'mx' : ''}" style="--v:${Math.round(x / m * 96)}"></i>`).join('')}</div><div class="hrs">${h.map((x) => `<span>${x}</span>`).join('')}</div></div>`; };
  const H = [12, 1, 2, 7, 8, 9, 10, 11];
  const SC = {
    menu: () => menu(['tashreeb', 'dolma', 'kubba', 'laban'], '', 'بيت دجلة', 'ب', ['الكل', 'أطباق', 'مشروبات']),
    chat: () => ph(`<div class="sc-h br">${fa}<span><b>فهيم</b><small>محادثة مكتوبة</small></span></div><ol class="ct"><li>هلا بيك! شتحب تاكل اليوم؟</li><li class="me">عندي 15 ألف، أريد شي مشبع ومو حار</li><li>أنصحك بتشريب اللحم، ويّاه لبن أربيل. المجموع 13,500.</li><li class="dish">${dish('tashreeb')}<span><b>تشريب لحم</b>12,000 د.ع</span></li><li class="me">إي، ضيفهم</li></ol>`),
    cart: () => ph(`${head()}${lines}<span class="bt">أرسل الطلب</span><p class="nt">وصل للمطعم. بانتظار موافقتهم.</p>`),
    cashier: () => tb(bar('طلبات جديدة', 'الكاشير') + pad(ord('طاولة 4', 27, 'تشريب لحم، لبن أربيل<br>13,500 د.ع', 'قبول الطلب', 'g') + ord('طاولة 7', 26, 'دولمة، چاي عدد 2', 'بالمطبخ', 'm') + ord('طاولة 2', 25, 'كبة حلب', 'وصل', ''))),
    kitchen: () => tb(bar('المطبخ', '3 طلبات') + pad(ord('طاولة 4', 27, 'تشريب لحم، لبن أربيل', 'يتجهز', 'y') + ord('طاولة 7', 26, 'دولمة، چاي عدد 2', 'يتجهز', 'y') + ord('طاولة 2', 25, 'كبة حلب', 'جاهز', 'm'))),
    bill: () => ph(`<div class="sc-h"><span><b>فاتورة طاولة 4</b><small>بيت دجلة</small></span></div>${lines}<span class="bt gh">اطلب الحساب</span><p class="nt ok">انسجل الدفع نقداً. بالعافية!</p>`),
    status: () => ph(`${head()}<ul class="st"><li class="dn">انرسل الطلب</li><li class="dn">المطعم وافق</li><li class="nw">يتجهز</li><li>جاهز</li><li>وصل لطاولتك</li></ul><p style="margin:8px 18px 2px;font-weight:600">تحتاج شي؟</p><div class="sv"><span class="on">مي</span><span>مناديل</span><span>أدوات الأكل</span><span>الويتر</span></div><p class="nt ok">وصل طلبك لفريق الصالة.</p>`),
    madmin: () => tb(bar('إدارة المنيو', 'مسودة') + pad(`<ul class="mn" style="padding:0">${['tashreeb', 'dolma', 'kubba'].map(li).join('')}</ul><div class="or"><h5>قبل النشر</h5><p style="margin:4px 0 10px">تغيّر سعر الدولمة من 9,000 إلى 10,000</p><span class="pl g">راجع التعديلات</span></div>`)),
    staff: () => tb(bar('الموظفون', 'فرع المنصور') + pad([['الكاشير', 'يقبل الطلبات ويستلم الحساب'], ['المطبخ', 'يشوف الطلبات ويغيّر حالتها'], ['الصالة', 'تستلم طلبات الطاولات'], ['مدير الفرع', 'يشوف تقارير فرعه بس']].map(([a, b]) => `<div class="or"><h5>${a}</h5><p style="margin:3px 0 0">${b}</p></div>`).join(''))),
    owner: () => tb(bar('لوحة المطعم', 'اليوم') + pad(`<div class="kp"><div>المبيعات<b>500,000</b></div><div>الطلبات<b>42</b></div><div>معدل الفاتورة<b>11,900</b></div></div>${bars([30, 48, 40, 70, 96, 62, 45, 26], H)}<div class="or"><h5>الأكثر طلباً</h5><p style="margin:4px 0 0">تشريب لحم 14، دولمة 11، كبة حلب 9</p></div>`))
  };
  const put = (el, h) => { el.innerHTML = h; el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); };
  const pic = (im, n) => { const s = `assets/tour-${n}.webp`; if (im.getAttribute('src') !== s) { im.src = s; im.classList.remove('fade'); void im.offsetWidth; im.classList.add('fade'); } };
  const tabs = (bs, on) => { const sel = (i, f) => { bs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (f) bs[i].focus({ preventScroll: true }); const p = bs[i].closest('.jl,.tabs'); const t = bs[i].closest('li') || bs[i]; if (p.scrollWidth > p.clientWidth) { const a = t.getBoundingClientRect(), b = p.getBoundingClientRect(); p.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: calm ? 'auto' : 'smooth' }); } on(bs[i], i); }; bs.forEach((b, i) => { b.addEventListener('click', () => sel(i)); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowLeft: 1, ArrowUp: -1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); sel((i + d + bs.length) % bs.length, true); } }); }); return sel; };
  tabs($$('#jr [role=tab]'), (b) => { put($('#jdev'), SC[b.dataset.s]()); pic($('#jimg'), b.dataset.i); })(0);
  const RT = {
    cashier: ['cashier', 'cashier', 'الكاشير', 'كل طلب يوصل مرتّب، وهو يقرر.', ['رقم الطاولة والأصناف والملاحظات بمكان واحد.', 'يقبل الطلب قبل ما يروح للمطبخ.', 'يشوف الفاتورة ويسجل الدفع.', 'يستلم طلبات الخدمة من الطاولات.']],
    kitchen: ['kitchen', 'kitchen', 'المطبخ', 'شاشة وحدة بدل الوصولات والصياح.', ['الطلبات المقبولة بس، بالترتيب.', 'ملاحظات الزبون تبيّن ويّا الصنف.', 'يتجهز، جاهز، انقدّم. والزبون يشوفها.']],
    menu: ['madmin', 'phone', 'إدارة المنيو', 'تغيّر سعر أو صنف بدون ما تطبع منيو جديد.', ['نقرأ منيوك من صورة أو PDF.', 'تراجع قبل النشر، وترجع لنسخة سابقة.', 'أحجام وإضافات بأسعارها.', 'رموز الطاولات تنطبع من اللوحة.']],
    staff: ['staff', 'hall', 'الموظفون', 'كل واحد يشوف اللي يخص شغله.', ['حساب لكل موظف.', 'صلاحيات حسب الدور والفرع.', 'طلبات الطاولات توصل للمسؤول عنها.']],
    owner: ['owner', 'owner', 'التقارير', 'تعرف شنو صار اليوم قبل ما تسأل أحد.', ['مبيعات اليوم والشهر ومعدل الفاتورة.', 'الأكثر طلباً وأوقات الذروة.', 'ملخص يومي يوصلك على واتساب.'], 1]
  };
  tabs($$('.tabs [role=tab]'), (b) => { const r = RT[b.dataset.r]; $('#rt').innerHTML = `${r[5] ? '<em class="st2">مراحل قادمة</em>' : ''}<h3>${r[3]}</h3><ul class="ck">${r[4].map((x) => `<li>${x}</li>`).join('')}</ul>`; put($('#rdev'), SC[r[0]]()); pic($('#rimg'), r[1]); })(0);
  $('#svc').innerHTML = SC.status();
  const press = (bs, on) => bs.forEach((b) => b.addEventListener('click', () => { bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); on(b); }));
  const TH = { a: () => SC.menu(), b: () => menu(['kubba', 'dolma', 'laban', 'tashreeb'], 't-b', 'جمر', 'ج', ['المشاوي', 'برگر', 'مقبلات']), c: () => menu(['chai', 'laban', 'kubba', 'dolma'], 't-c', 'ليالي', 'ل', ['مشروبات', 'حلويات', 'خفيف']) };
  $('#thv').innerHTML = TH.a(); press($$('.th button'), (b) => put($('#thv'), TH[b.dataset.th]()));
  const QA = [
    ['عندي 15 ألف، شنو آكل؟', ['بميزانيتك: تشريب لحم بـ12,000 ولبن أربيل بـ1,500. المجموع 13,500.', '@tashreeb', 'أضيفهم للسلة؟']],
    ['سفرة لأربعة أشخاص', ['أقترح: تشريبين، دولمة، كبة حلب، وأربعة لبن. المجموع 46,000 د.ع.', '@dolma', 'وإذا تريد أخف، نشيل تشريب ونزيد دولمة.']],
    ['شنو الفرق بين الدولمة والكبة؟', ['الدولمة خضار وورق عنب محشي تمن، طعمها حامض. الكبة تمن مقلي ومقرمش وحشوتها لحم.', '@kubba']],
    ['shnu aku mo 7ar?', ['كل هذني مو حارات: تشريب لحم، دولمة، وكبة حلب. تحب شي خفيف لو مشبع؟']],
    ['خلصت الدولمة، شنو البديل؟', ['أقرب شي إلها الكبة حلب: تمن ولحم، بس مقلية. بـ6,000 د.ع.', '@kubba']]];
  let run = 0; const chat = $('#chat'); const say = (h, c = '') => { const l = document.createElement('li'); l.className = c; l.innerHTML = h; l.dir = 'auto'; chat.append(l); const tall = () => [...chat.children].reduce((n, c) => n + c.offsetHeight + 9, 28); while (tall() > chat.clientHeight && chat.children.length > 2) chat.firstElementChild.remove(); return l; };
  const wait = (n) => new Promise((r) => setTimeout(r, calm ? 0 : n));
  const ask = async (i) => { const me = ++run; const [q, a] = QA[i]; chat.innerHTML = ''; say(q, 'me'); for (const x of a) { const t = say('<i></i><i></i><i></i>', 'typing'); await wait(750); t.remove(); if (me !== run) return; if (x[0] === '@') { const k = x.slice(1); say(`${dish(k)}<span><b>${D[k][0]}</b>${D[k][2]} د.ع</span>`, 'dish'); } else say(x); } };
  press($$('#qs button'), (b) => ask(+b.dataset.q));
  const BR = [[500, 42, 11.9, [30, 48, 40, 70, 96, 62, 45, 26]], [402, 35, 11.5, [44, 62, 38, 40, 66, 74, 52, 20]], [297, 27, 11.0, [18, 30, 26, 52, 60, 40, 44, 30]]];
  const br = (i) => { const [s, o, a, v] = BR[i]; $('#bd').innerHTML = `<div class="kp"><div>مبيعات اليوم<b>${s},000</b></div><div>الطلبات<b>${o}</b></div><div>معدل الفاتورة<b>${a.toFixed(1).replace('.', ',')}00</b></div></div>${bars(v, H)}${i === 2 ? '<p class="nt" style="margin:0">اشتراك الفرع ينتهي بعد 6 أيام.</p>' : ''}`; };
  br(0); press($$('.bl button'), (b) => br(+b.dataset.b));
  const fg = $$('.fg'); press($$('.seg button'), (b) => fg.forEach((d) => { d.hidden = b.dataset.f !== 'all' && !d.dataset.a.split(' ').includes(b.dataset.f); }));
  const oa = $('#openall'); oa.addEventListener('click', () => { const o = oa.dataset.o !== '1'; oa.dataset.o = o ? '1' : ''; oa.textContent = o ? 'سدّ الكل' : 'افتح الكل'; fg.forEach((d) => { d.open = o; }); });
  const nav = $('#nav'), bg = $('#burger'); const shut = (o) => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); top(); }; bg.addEventListener('click', () => shut(!nav.classList.contains('open'))); nav.addEventListener('click', (e) => e.target.closest('a') && shut(false)); addEventListener('keydown', (e) => e.key === 'Escape' && shut(false));
  const ct = $('#contact'); function top() { $('.top').classList.toggle('on', scrollY > 30 || nav.classList.contains('open')); $('#mcta').classList.toggle('on', scrollY > innerHeight * .8 && ct.getBoundingClientRect().top > innerHeight * .8); } addEventListener('scroll', top, { passive: true }); top();
  const local = /^(localhost|\[::1\]|)$|^127\.|claude|github\.io/.test(location.hostname) || location.protocol === 'file:';
  if (local) $('#fnote').hidden = false;
  $('#leadForm').addEventListener('submit', (e) => { if (local) { e.preventDefault(); $('#fmsg').textContent = 'هاي معاينة، فما انرسل شي. الإرسال يشتغل بعد نشر الموقع.'; } });
  if (!calm && 'IntersectionObserver' in window) { const els = $$('.head,.side,.txt,.vis,.lt4 article,.sv7 div,.sf div,.stp li'); const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); els.forEach((e) => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('rvl'); io.observe(e); } }); }
  if (location.protocol === 'file:') { const n = document.createElement('p'); n.textContent = 'حتى تشتغل الجولة، افتح الموقع من ملف OPEN-WEBSITE، مو من هذا الملف مباشرة.'; n.style.cssText = 'position:fixed;inset:auto 0 0;z-index:90;margin:0;padding:16px;background:#ffd27a;color:#1c2a20;text-align:center;font-weight:600'; document.body.append(n); }
  const cs = $('#faheem'); if (calm) ask(0); else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { ask(0); o.disconnect(); } }, { threshold: .3 }).observe(cs);
})();

{ const a = document.getElementById('mail'), e = window.FAHEEM_EMAIL; if (a && e) { a.textContent = e; a.href = 'mailto:' + e; a.hidden = false; } }
