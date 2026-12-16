const CACHE = 'psychology-library-v33-adhd-437';
const BASE = new URL('./', self.location.href);
const ASSETS = [
  "./materials/adhd/adhd-start.md",
  "./materials/adhd/adhd-shame.md",
  "./materials/adhd/adhd-treatment-notes.md",
  "./materials/lectures/2026-12-12/index.html",
  "./materials/lectures/2026-12-12/notes.md",
  "./study/notes/2026-12-05-rivni-psykholohichnoi-dopomohy.md",
  "./study/notes/2026-12-04-psykhodiahnostyka-motyvatsii.md",
  "./materials/lectures/2026-12-05-09/dec09-rtm.md",
  "./materials/lectures/2026-12-05-09/sources.md",
  "./materials/lectures/2026-12-05-09/dec05-derealization.md",
  "./materials/lectures/2026-12-05-09/dec09-act.md",
  "./materials/lectures/2026-12-05-09/dec09-dbr.md",
  "./materials/lectures/2026-12-05-09/dec09-stb.md",

  "./materials/lectures/2026-12-03/notes.md",
  "./materials/lectures/2026-12-03/README.md",
  "./materials/lectures/2026-12-03/integration-report.md",
  "./materials/lectures/2026-12-03/integration.json",
  "./materials/lectures/2026-12-03/cards/Внутрішня та зовнішня мотивація.md",
  "./materials/lectures/2026-12-03/cards/Вправа з умовним бюджетом цінностей.md",
  "./materials/lectures/2026-12-03/cards/Сортування цінностей.md",
  "./materials/lectures/2026-12-03/cards/Самооцінка після відмови.md",
  "./materials/lectures/2026-12-03/cards/Підтримка самооцінки дитини.md",
  "./materials/lectures/2026-12-03/cards/Асоціативні вправи без діагностичних претензій.md",
  "./study/cards/Самодисципліна.md",
  "./materials/lectures/2026-12-02/cards/Готовність до навчання.md",
  "./study/cards/Цінності як опора у невизначеності.md",
  "./study/cards/Штучний інтелект і жива психологічна допомога.md",
  "./study/cards/Навантаження потребує завершення і відновлення.md",
  "./study/cards/Піраміда потреб людини.md",
  "./study/cards/Вибір методики.md",

  "./materials/lectures/2026-12-02/notes.md",
  "./materials/lectures/2026-12-02/supplements.md",
  "./materials/lectures/2026-12-02/cards/Емоційна грамотність.md",
  "./materials/lectures/2026-12-02/cards/Вітальність.md",
  "./materials/lectures/2026-12-02/cards/Афіліація.md",
  "./materials/lectures/2026-12-02/cards/Вправа Позитивне слово.md",
  "./materials/lectures/2026-12-02/cards/Співведення тренінгу.md",
  "./materials/lectures/2026-12-02/cards/Підтримувальна спільнота.md",
  "./materials/lectures/2026-12-02/cards/Мікропаузи та баланс праці й відпочинку.md",
  "./materials/lectures/2026-12-02/cards/Готовність до навчання.md",
  "./client-requests.js?v=20261203-issue5", "./editorial.js?v=20261203-issue5", "./materials/lectures/2026-10-24/additions/Інформована згода — експериментальні психологічні техніки.md", "./materials/lectures/2026-10-24/additions/Експериментальна психологія — соціальна категоризація.md", "./materials/lectures/2026-10-24/additions/Криза втрати — способи осмислення.md", "./materials/lectures/2026-10-24/additions/Соціальна психологія — рекомендована література.md", "./materials/lectures/2026-10-24/additions/Тімоті Лірі — психодіагностика і психоделічні дослідження.md", "./materials/lectures/2026-11-25--28/notes.md", "./study/notes/04 — Саморегуляція, символічні опори та робота з думками.md", "./study/notes/05 — Рольова практика роботи з думками і рефлексія.md", "./study/notes/08 — Організація курсу та вступ до SCID-5-PD.md", "./study/notes/09 — Клінічні гіпотези, інтелектуальна лабільність і магістерська робота.md", "./study/methods/balance_emotional_worlds/index.html", "./study/methods/balance_emotional_worlds/key.json", "./study/methods/balance_emotional_worlds/scoring.js", "./study/methods/balance_emotional_worlds/interactive.js", "./study/methods/balance_emotional_worlds/README.md", "./study/notes/2026-11-19-thinking.md", "./study/notes/2026-11-21-rehabilitation.md", "./study/notes/2026-11-21-military-support.md", "./study/notes/2026-11-21-vector.md", "./study/notes/2026-11-grief.md", "./study/cards/Мислення.md", "./study/cards/Операції мислення.md", "./study/cards/Інтелектуальна лабільність.md", "./study/cards/Нейропсихологічна діагностика.md", "./study/cards/Психосоціальна підтримка.md", "./study/cards/Я-концепція.md", "./study/cards/Самоефективність.md", "./study/cards/Самодисципліна.md", "./materials/techniques/Метод швейцарського сиру.md", "./study/cards/Скорбота.md", "./study/cards/Модель подвійного процесу горювання.md", "./materials/techniques/Внутрішній провідник.md", "./materials/techniques/Скринька пам’яті.md", "./materials/techniques/Біографія стосунків.md", "./study/cards/Вижити — пережити — жити.md", "./study/cards/Контейнерування.md", "./materials/techniques/Психологічна стабілізація.md", "./materials/techniques/Лист про несказане.md", "./materials/techniques/Малювання спадщини.md", "./materials/techniques/Гумор та емоційна дистанція.md", "./study/cards/Психологічна реабілітація.md", "./study/cards/Перша психологічна допомога.md", "./study/cards/Локус контролю.md", "./study/cards/Горе.md", "./study/cards/Втрата.md", "./study/cards/Триваючі зв’язки.md", "./study/cards/Розлад тривалого горя.md", "./study/november-2026.md", "./materials/techniques/november-2026.md", "./study/_work/november-integration/legal-check.md","./study/notes/2026-11-18 — Саморегуляція та адаптація ветеранів у робочому середовищі.md","./study/notes/2026-11-18 — Професійна стійкість, межі відповідальності та комунікація.md","./materials/lectures/2026-11-21/cards/rehabilitation-and-support.md","./materials/lectures/2026-11-21/cards/needs-and-plan.md","./materials/lectures/2026-11-21/cards/peer-support-prosthetics.md","./materials/lectures/2026-11-21/cards/legal-map.md","./materials/lectures/2026-11-21/psychological-rehabilitation.md","./materials/lectures/2026-11-21/legal-verification.md","./materials/lectures/2026-11-07/lecture-notes.md","./materials/lectures/2026-11-07/comparison-lec-pcl-ies.md","./materials/lectures/2026-11-07/manifest.json","./materials/lectures/2026-11-06/lecture-20261106-1.md","./materials/lectures/2026-11-06/lecture-20261106-2.md","./materials/lectures/2026-11-06/lecture-20261106-3.md","./materials/lectures/2026-11-06/lecture-20261106-4.md","./materials/lectures/2026-11-06/lecture-20261106-5.md","./materials/lectures/2026-11-06/notes.md","./materials/lectures/2026-11-06/manifest.json","./materials/lectures/2026-11-05/lecture-20261105-8.md","./materials/lectures/2026-11-05/lecture-20261105-9.md","./materials/lectures/2026-11-05/lecture-20261105-10.md","./materials/lectures/2026-11-05/lecture-20261105-11.md",'./client-requests-382.js',"./materials/lectures/2026-11-05/README.md","./materials/lectures/2026-11-05/lecture-20261105-1.md","./materials/lectures/2026-11-05/lecture-20261105-2.md","./materials/lectures/2026-11-05/lecture-20261105-3.md","./materials/lectures/2026-11-05/lecture-20261105-4.md","./materials/lectures/2026-11-05/lecture-20261105-5.md","./materials/lectures/2026-11-05/lecture-20261105-6.md","./materials/lectures/2026-11-05/lecture-20261105-7.md","./materials/lectures/2026-11-05/manifest.json","./materials/lectures/2026-11-05/notes.md","./materials/lectures/2026-10-31/README.md","./materials/lectures/2026-10-31/lecture-20261031-1.md","./materials/lectures/2026-10-31/lecture-20261031-2.md","./materials/lectures/2026-10-31/lecture-20261031-3.md","./materials/lectures/2026-10-31/lecture-20261031-4.md","./materials/lectures/2026-10-31/lecture-20261031-5.md","./materials/lectures/2026-10-31/lecture-20261031-6.md","./materials/lectures/2026-10-31/manifest.json","./materials/lectures/2026-10-31/notes-114435.md","./materials/lectures/2026-10-31/notes-123009.md","./materials/lectures/2026-11-04/01-resilience.md","./materials/lectures/2026-11-04/02-research-personality.md","./materials/lectures/2026-11-04/03-english-history.md","./materials/lectures/2026-11-04/README.md","./materials/lectures/2026-11-04/lecture-20261104-1.md","./materials/lectures/2026-11-04/lecture-20261104-10.md","./materials/lectures/2026-11-04/lecture-20261104-11.md","./materials/lectures/2026-11-04/lecture-20261104-12.md","./materials/lectures/2026-11-04/lecture-20261104-13.md","./materials/lectures/2026-11-04/lecture-20261104-14.md","./materials/lectures/2026-11-04/lecture-20261104-15.md","./materials/lectures/2026-11-04/lecture-20261104-16.md","./materials/lectures/2026-11-04/lecture-20261104-17.md","./materials/lectures/2026-11-04/lecture-20261104-18.md","./materials/lectures/2026-11-04/lecture-20261104-19.md","./materials/lectures/2026-11-04/lecture-20261104-2.md","./materials/lectures/2026-11-04/lecture-20261104-20.md","./materials/lectures/2026-11-04/lecture-20261104-3.md","./materials/lectures/2026-11-04/lecture-20261104-4.md","./materials/lectures/2026-11-04/lecture-20261104-5.md","./materials/lectures/2026-11-04/lecture-20261104-6.md","./materials/lectures/2026-11-04/lecture-20261104-7.md","./materials/lectures/2026-11-04/lecture-20261104-8.md","./materials/lectures/2026-11-04/lecture-20261104-9.md","./materials/lectures/2026-11-04/manifest.json","./materials/lectures/2026-10-28/README.md","./materials/lectures/2026-10-28/lecture-20261028-1.md","./materials/lectures/2026-10-28/lecture-20261028-10.md","./materials/lectures/2026-10-28/lecture-20261028-11.md","./materials/lectures/2026-10-28/lecture-20261028-12.md","./materials/lectures/2026-10-28/lecture-20261028-2.md","./materials/lectures/2026-10-28/lecture-20261028-3.md","./materials/lectures/2026-10-28/lecture-20261028-4.md","./materials/lectures/2026-10-28/lecture-20261028-5.md","./materials/lectures/2026-10-28/lecture-20261028-6.md","./materials/lectures/2026-10-28/lecture-20261028-7.md","./materials/lectures/2026-10-28/lecture-20261028-8.md","./materials/lectures/2026-10-28/lecture-20261028-9.md","./materials/lectures/2026-10-28/manifest.json","./materials/lectures/2026-10-28/notes-132804.md","./materials/lectures/2026-10-28/notes-133001.md","./materials/lectures/2026-10-28/notes-142810.md",'./', './index.html', './client-requests.js', './search.js', './editorial.js', './icon.svg', './manifest.webmanifest',
  './materials/techniques/Озеро та сміття.md',
  './materials/lectures/2026-10-24/source-notes.md',
  './study/notes/2026-11-28-intellectual-lability-source.md',
  './issue1-sources.js',
  './study/_work/issue-1/source-notes.md',
  './materials/lectures/2026-10-24/supplement-notes.md',
  './materials/lectures/2026-10-24/lecture-20261024-1.md',
  './materials/lectures/2026-10-24/lecture-20261024-2.md',
  './materials/lectures/2026-10-24/lecture-20261024-3.md',
  './materials/lectures/2026-10-24/lecture-20261024-4.md',
  './materials/lectures/2026-10-24/lecture-20261024-5.md',
  './materials/lectures/2026-10-24/lecture-20261024-6.md',
  './materials/lectures/2026-10-24/lecture-20261024-7.md',
  './materials/lectures/2026-10-24/lecture-20261024-8.md',
  './materials/lectures/2026-10-24/lecture-20261024-9.md',
  './materials/lectures/2026-10-24/lecture-20261024-10.md',
  './materials/lectures/2026-10-24/lecture-20261024-11.md',
  './materials/lectures/2026-10-24/lecture-20261024-12.md',
  './materials/lectures/2026-10-24/supplement-20261024-1.md',
  './materials/lectures/2026-10-24/supplement-20261024-2.md',
  './materials/lectures/2026-10-24/supplement-20261024-3.md',
  './materials/lectures/2026-10-24/supplement-20261024-4.md'].map(path => new URL(path, BASE).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('psychology-library-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request);
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(cache.put(event.request, copy));
      }
      return response;
    } catch {
      const saved = await cache.match(event.request);
      if (saved) return saved;
      if (event.request.mode === 'navigate') {
        const page = await cache.match(new URL('./index.html', BASE).href);
        if (page) return page;
      }
      return Response.error();
    }
  })());
});
