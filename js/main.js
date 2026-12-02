/* AE Joias & Acessórios | JavaScript puro. Respeita "reduzir movimento". Cada bloco roda isolado. */
(() => {
  'use strict';

  const WHATSAPP = '244975632169';
  const FAV_KEY = 'ae-favoritas';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqFine = window.matchMedia('(pointer: fine)');
  const reduced = () => mqReduce.matches;
  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const safe = (nome, fn) => { try { fn(); } catch (e) { console.error(`[AE] Falha em "${nome}":`, e); } };

  /* ---------- Peças (preços: preencha "preco" quando tiver os valores) ---------- */
  const PECAS = [
    { id: 'pulseira-prata-coracao', tons: ['prata'], tipo: 'Pulseira', material: 'Prata 925', titulo: 'Pulseira em prata 925 com fecho de coração', preco: 'Preço sob consulta', nota: 'Disponível na nossa loja',
      img: 'img/img-1.jpeg', alt: 'Pulseira de prata com fecho em forma de coração e motivo de árvore',
      specs: ['Prata 925', 'Fecho em coração', 'Pedras brilhantes'],
      descricao: 'Pulseira de corrente em prata 925, com fecho em forma de coração e um motivo de árvore delicado, com pequenas pedras. Uma peça para usar sempre e para presentear.',
      itens: ['Prata 925', 'Fecho em coração com árvore da vida', 'Pequenas pedras brilhantes', 'Disponível na nossa loja'] },
    { id: 'colar-cristais', tons: ['prata'], tipo: 'Colar', material: 'Acabamento prateado', titulo: 'Colar de cristais redondos', preco: 'Preço sob consulta', nota: 'Peça de destaque',
      img: 'img/img-2.jpeg', alt: 'Colar prateado com cristais redondos e fecho com dobradiça',
      specs: ['Cristais redondos', 'Acabamento prateado', 'Alto brilho'],
      descricao: 'Colar com cristais redondos de alto brilho em acabamento prateado, para ocasiões especiais e para valorizar qualquer look.',
      itens: ['Cristais redondos de alto brilho', 'Acabamento prateado', 'Fecho seguro', 'Combina com brincos e anel'] },
    { id: 'conjunto-una-angelic', tons: ['prata', 'dourado'], tipo: 'Conjunto', material: 'Cristais Swarovski', titulo: 'Conjunto Una Angelic', preco: 'Preço sob consulta', nota: 'O presente perfeito para o Natal',
      img: 'img/img-3.jpeg', alt: 'Conjunto de colar e anel com cristais, apresentado com caixas originais',
      specs: ['Cristais Swarovski', '3 versões', 'Caixa original'],
      descricao: 'Joias com cristais Swarovski de alto brilho e base metálica resistente com revestimento de alta qualidade. Um presente pensado para encantar.',
      itens: ['Disponível em prateado (ródio), dourado e rosé', 'Cristais de alto brilho', 'Base metálica resistente com revestimento de alta qualidade', 'Acompanha caixa original e certificação'] },
    { id: 'colar-pingente-duplo', tons: ['dourado'], tipo: 'Colar', material: 'Aço inoxidável', titulo: 'Colar com pingente rosa ou transparente', preco: 'Preço sob consulta', nota: 'Duas cores de pedra',
      img: 'img/img-4.jpeg', alt: 'Dois colares dourados com pingente de pedra rosa e de pedra transparente',
      specs: ['Aço inoxidável', 'Banho de ouro 18K', 'À prova de água'],
      descricao: 'Colares em aço inoxidável banhados a ouro de 18K, hipoalergénicos e à prova de água. Disponíveis com pedra rosa ou transparente.',
      itens: ['Aço inoxidável', 'Banho de ouro 18K', 'Hipoalergénico', 'À prova de água', 'Pedra rosa ou transparente'] },
    { id: 'colar-pingente-rosa', tons: ['dourado'], tipo: 'Colar', material: 'Aço inoxidável', titulo: 'Colar dourado com pedra rosa', preco: 'Preço sob consulta', nota: 'Delicado e feminino',
      img: 'img/img-5.jpeg', alt: 'Colar dourado com pingente de pedra rosa em caixa de apresentação',
      specs: ['Aço inoxidável', 'Banho de ouro 18K', 'Pedra rosa'],
      descricao: 'Colar dourado delicado, com pingente de pedra rosa e detalhes em pavé. Aço inoxidável banhado a ouro de 18K, hipoalergénico e à prova de água.',
      itens: ['Aço inoxidável', 'Banho de ouro 18K', 'Hipoalergénico e à prova de água', 'Pingente com pedra rosa'] },
    { id: 'argolas-douradas', tons: ['dourado'], tipo: 'Brincos', material: 'Acabamento dourado', titulo: 'Argolas douradas com três pedras', preco: 'Preço sob consulta', nota: 'Para usar todos os dias',
      img: 'img/img-6.jpeg', alt: 'Par de argolas douradas pequenas com três pedras cada',
      specs: ['Acabamento dourado', 'Três pedras', 'Estilo huggie'],
      descricao: 'Argolas pequenas e discretas, com três pedras cravadas em cada uma, no tom dourado. Elegantes para o dia a dia.',
      itens: ['Par de argolas', 'Três pedras brilhantes em cada argola', 'Acabamento dourado', 'Fecho seguro'] }
  ];

  const DUO = [
    { kicker: 'Prata', title: 'Brilho claro para quem prefere o clássico', text: 'A prata traz uma elegância discreta e combina com quase tudo. É a escolha de quem gosta de peças limpas e atemporais.', list: ['Prata 925 e acabamento prateado', 'Pedras que apanham a luz', 'Combina com roupas de qualquer cor'], cta: 'Ver as peças em prata', jump: 'prata' },
    { kicker: 'Dourado', title: 'Calor suave para quem gosta de destaque', text: 'O dourado aquece a pele e dá presença sem exageros. Perfeito para peças finas, que se usam todos os dias.', list: ['Banho de ouro 18K em aço inoxidável', 'Peças hipoalergénicas e à prova de água', 'Detalhes rosados e delicados'], cta: 'Ver as peças douradas', jump: 'dourado' },
    { kicker: 'Os dois juntos', title: 'Misture sem medo', text: 'Prata e dourado podem viver na mesma composição. Comece por uma peça de cada e deixe o conjunto contar a sua história.', list: ['Conjuntos em prateado, dourado e rosé', 'Peças pensadas para combinar', 'Ajuda no WhatsApp para escolher'], cta: 'Ver toda a coleção', jump: 'todas' }
  ];

  const FURO = [
    { title: 'Conversa', text: 'Explicamos o procedimento com calma, tiramos dúvidas e conhecemos o conforto da pessoa, seja um adulto, uma criança ou um bebé.' },
    { title: 'Escolha da joia', text: 'Escolhemos a joia inicial em aço cirúrgico, esterilizada e adequada para um início seguro e confortável.' },
    { title: 'Procedimento', text: 'O furo é feito com carinho e cuidado, num ambiente tranquilo, com todos os materiais esterilizados.' },
    { title: 'Cuidados depois', text: 'Orientamos como limpar e cuidar do furo nos dias seguintes, e ficamos disponíveis pelo WhatsApp para qualquer dúvida.' }
  ];

  const SUGESTOES = {
    Prata: { title: 'Prata discreta e elegante', text: 'Sugerimos peças em prata e cristais, como a pulseira em prata 925 com fecho de coração ou o colar de cristais redondos.', jump: 'prata' },
    Dourado: { title: 'Dourado delicado e quente', text: 'Sugerimos os colares com pingente em banho de ouro 18K ou as argolas douradas com três pedras.', jump: 'dourado' },
    'Os dois': { title: 'Prata e dourado juntos', text: 'Sugerimos o Conjunto Una Angelic, que existe em prateado, dourado e rosé, com cristais de alto brilho e caixa original.', jump: 'todas' }
  };

  /* ---------- Rolagem, avisos, utilidades ---------- */
  const scrollFns = [];
  let queued = false;
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scrollFns.forEach((f) => f()); });
  }, { passive: true });

  const toast = (() => {
    const el = $('[data-toast]'); let t;
    return (msg) => { if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(t); t = setTimeout(() => el.classList.remove('is-visible'), 3000); };
  })();

  function splitEl(el) {
    if (el.dataset.split === 'ok') return;
    const texto = el.textContent.trim();
    el.setAttribute('aria-label', texto);
    el.textContent = '';
    let idx = 0;
    texto.split(/(\s+)/).forEach((parte) => {
      if (/^\s+$/.test(parte)) { el.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span');
      w.className = 'word'; w.setAttribute('aria-hidden', 'true');
      Array.from(parte).forEach((l) => {
        const s = document.createElement('span');
        s.className = 'ch'; s.style.setProperty('--i', String(idx++)); s.textContent = l;
        w.appendChild(s);
      });
      el.appendChild(w);
    });
    el.dataset.split = 'ok';
  }
  const play = (el) => { el.classList.remove('is-play'); void el.offsetWidth; el.classList.add('is-play'); };

  /* ---------- Cabeçalho e menu ---------- */
  function initHeader() {
    const header = $('#siteHeader'), btn = $('.menu-toggle'), nav = $('#primary-nav');
    let lastY = window.scrollY;
    const setMenu = (open) => {
      header.classList.toggle('menu-open', open);
      header.classList.remove('is-hidden');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
    scrollFns.push(() => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 20);
      if (!header.classList.contains('menu-open')) {
        if (y > lastY + 8 && y > 320) header.classList.add('is-hidden');
        else if (y < lastY - 8) header.classList.remove('is-hidden');
      }
      lastY = y;
    });
  }

  function initScrollUI() {
    const bar = $('[data-progress]'), cta = $('.mobile-cta'), order = $('#encomendar');
    let inOrder = false;
    scrollFns.push(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${(max > 0 ? window.scrollY / max : 0).toFixed(4)})`;
      cta.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.7 && !inOrder);
    });
    new IntersectionObserver(([en]) => { inOrder = en.isIntersecting; scrollFns.forEach((f) => f()); }, { threshold: 0.2 }).observe(order);
  }

  /* ---------- Hero: 3 destaques ---------- */
  function initHero() {
    const hero = $('.hero'), stage = $('[data-slides]');
    const slides = $$('.hero-slide', stage), tabs = $$('.hero-tab'), tabNav = $('.hero-tabs');
    const cur = $('[data-current]'), total = $('[data-total]');
    let index = 0;
    total.textContent = pad(slides.length);
    if (!reduced()) slides.forEach((s) => splitEl($('h1', s)));

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => {
        const on = n === index;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        if (!on) $('h1', s).classList.remove('is-play');
      });
      tabs.forEach((t, n) => { t.classList.toggle('is-active', n === index); t.setAttribute('aria-pressed', String(n === index)); });
      cur.textContent = pad(index + 1);
      if (!reduced()) play($('h1', slides[index]));
    }

    tabNav.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) go(Number(b.dataset.go)); });
    tabNav.addEventListener('animationend', (e) => { if (e.animationName === 'fillBar') go(index + 1); });
    $('[data-prev]').addEventListener('click', () => go(index - 1));
    $('[data-next]').addEventListener('click', () => go(index + 1));
    hero.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(index + 1); if (e.key === 'ArrowLeft') go(index - 1); });

    let sx = null;
    stage.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    stage.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    });
    const pause = (on) => hero.classList.toggle('is-paused', on);
    hero.addEventListener('pointerenter', () => { if (mqFine.matches) pause(true); });
    hero.addEventListener('pointerleave', () => pause(false));
    hero.addEventListener('focusin', () => pause(true));
    hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) pause(false); });
    go(0);
  }

  function initMarquee() {
    const track = $('[data-marquee]');
    if (!track || reduced()) return;
    track.append(...Array.from(track.children, (n) => n.cloneNode(true)));
    const anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 40000, iterations: Infinity });
    let lastY = window.scrollY, timer;
    scrollFns.push(() => {
      const dy = Math.abs(window.scrollY - lastY); lastY = window.scrollY;
      if (dy > 2) { anim.playbackRate = Math.min(3, 1 + dy / 30); clearTimeout(timer); timer = setTimeout(() => { anim.playbackRate = 1; }, 220); }
    });
  }

  /* ---------- Revelação: cards e letras ---------- */
  function initReveal() {
    $$('[data-stagger]').forEach((c) => Array.from(c.children).forEach((el, i) => el.style.setProperty('--i', String(i))));
    const h2s = $$('h2[data-split]');
    if (!reduced()) h2s.forEach(splitEl);
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduced()) {
      items.forEach((i) => i.classList.add('is-visible'));
      h2s.forEach((h) => h.classList.add('is-play'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        if (en.target.matches('h2[data-split]')) play(en.target); else en.target.classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((i) => io.observe(i));
    h2s.forEach((h) => io.observe(h));
    window.AE_REVEAL = io;
  }

  /* ---------- Coleção: filtros, favoritas, cards e detalhes ---------- */
  const state = { filtro: 'todas', busca: '', ordem: 'destaque' };
  let favs = new Set();
  try { favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); } catch (e) { favs = new Set(); }
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (e) { /* sem armazenamento */ } };
  const pecaPorId = (id) => PECAS.find((p) => p.id === id);
  const rotuloTom = (p) => (p.tons.length > 1 ? 'Prata e dourado' : p.tons[0] === 'prata' ? 'Prata' : 'Dourado');

  function visivel(p) {
    if (state.filtro === 'prata' || state.filtro === 'dourado') { if (!p.tons.includes(state.filtro)) return false; }
    if (state.filtro === 'favoritas' && !favs.has(p.id)) return false;
    if (state.busca) {
      const texto = norm(`${p.titulo} ${p.tipo} ${p.material} ${p.specs.join(' ')}`);
      if (!norm(state.busca).split(/\s+/).every((t) => texto.includes(t))) return false;
    }
    return true;
  }

  function cardHTML(p) {
    const on = favs.has(p.id);
    return `
      <article class="jcard reveal" data-card="${esc(p.id)}">
        <div class="jcard-media">
          <img src="${esc(p.img)}" alt="${esc(p.alt)}" width="800" height="800" loading="lazy">
          <span class="jcard-badge">${esc(rotuloTom(p))}</span>
          <button class="jcard-fav${on ? ' is-on' : ''}" type="button" data-fav="${esc(p.id)}" aria-pressed="${on}" aria-label="Guardar ${esc(p.titulo)} nas favoritas">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>
          </button>
        </div>
        <div class="jcard-body">
          <p class="jcard-tipo">${esc(p.tipo)} · ${esc(p.material)}</p>
          <h3>${esc(p.titulo)}</h3>
          <ul class="jspecs">${p.specs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <div class="jcard-foot">
            <p class="jcard-price"><span>${esc(p.preco)}</span><small>${esc(p.nota)}</small></p>
            <button class="btn small" type="button" data-open="${esc(p.id)}">Ver detalhes</button>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const grid = $('[data-grid]');
    let lista = PECAS.filter(visivel);
    if (state.ordem === 'nome') lista = [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt'));
    grid.innerHTML = lista.map(cardHTML).join('');
    Array.from(grid.children).forEach((el, i) => el.style.setProperty('--i', String(i)));
    $$('.reveal', grid).forEach((el) => { if (window.AE_REVEAL) window.AE_REVEAL.observe(el); else el.classList.add('is-visible'); });
    const n = lista.length;
    $('[data-count]').textContent = `${n} ${n === 1 ? 'peça encontrada' : 'peças encontradas'}`;
    $('[data-empty]').hidden = n > 0;
    $('[data-fav-count]').textContent = String(favs.size);
  }

  function syncChips() {
    $$('[data-filter]').forEach((b) => { const on = b.dataset.filter === state.filtro; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
  }

  function setFiltro(f, rolar) {
    state.filtro = f; state.busca = ''; $('[data-search]').value = '';
    syncChips(); renderGrid();
    if (rolar) $('#colecao').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  }

  function abrirModal(id, gatilho) {
    const p = pecaPorId(id), dlg = $('[data-modal]');
    if (!p || !dlg) return;
    const msg = `Olá! Tenho interesse na peça "${p.titulo}". Pode enviar mais informações e disponibilidade?`;
    $('[data-modal-body]').innerHTML = `
      <div class="modal-media"><img src="${esc(p.img)}" alt="${esc(p.alt)}" width="800" height="800"></div>
      <div class="modal-info">
        <p class="eyebrow">${esc(p.tipo)} · ${esc(rotuloTom(p))}</p>
        <h3 id="modal-titulo">${esc(p.titulo)}</h3>
        <p class="modal-price">${esc(p.preco)}<small>${esc(p.nota)}</small></p>
        <p>${esc(p.descricao)}</p>
        <h4>O que inclui</h4>
        <ul class="checks">${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <div class="modal-actions">
          <a class="btn" href="${waLink(msg)}" target="_blank" rel="noopener">Tenho interesse</a>
          <button class="link-btn" type="button" data-modal-pick="${esc(p.tipo)}">Adicionar ao pedido</button>
        </div>
      </div>`;
    dlg._gatilho = gatilho || null;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function initCatalogo() {
    $$('[data-filter]').forEach((b) => b.addEventListener('click', () => { state.filtro = b.dataset.filter; syncChips(); renderGrid(); }));
    let t;
    $('[data-search]').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { state.busca = e.target.value; renderGrid(); }, 180); });
    $('[data-sort]').addEventListener('change', (e) => { state.ordem = e.target.value; renderGrid(); });
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => { state.ordem = 'destaque'; $('[data-sort]').value = 'destaque'; setFiltro('todas', false); }));

    $('[data-grid]').addEventListener('click', (e) => {
      const fav = e.target.closest('[data-fav]');
      if (fav) {
        const id = fav.dataset.fav;
        if (favs.has(id)) favs.delete(id); else favs.add(id);
        saveFavs();
        if (state.filtro === 'favoritas') renderGrid();
        else { fav.classList.toggle('is-on', favs.has(id)); fav.setAttribute('aria-pressed', String(favs.has(id))); $('[data-fav-count]').textContent = String(favs.size); }
        toast(favs.has(id) ? 'Peça guardada nas favoritas' : 'Peça removida das favoritas');
        return;
      }
      const abrir = e.target.closest('[data-open]');
      if (abrir) abrirModal(abrir.dataset.open, abrir);
    });

    const dlg = $('[data-modal]');
    $('[data-modal-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
      const pick = e.target.closest('[data-modal-pick]');
      if (pick) { dlg.close(); setProduto(pick.dataset.modalPick); $('#encomendar').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }
    });
    dlg.addEventListener('close', () => { if (dlg._gatilho && dlg._gatilho.focus) dlg._gatilho.focus(); });

    document.addEventListener('click', (e) => {
      const j = e.target.closest('[data-jump]');
      if (j) { e.preventDefault(); setFiltro(j.dataset.jump, true); }
    });
    renderGrid();
  }

  /* ---------- Prata e dourado: abas que avançam sozinhas ---------- */
  function initDuo() {
    const sec = $('.duo'), tabs = $$('[data-duo]'), panel = $('[data-duo-panel]');
    let index = 0;
    function show(i) {
      index = (i + DUO.length) % DUO.length;
      const d = DUO[index];
      $('[data-duo-kicker]', panel).textContent = d.kicker;
      $('[data-duo-title]', panel).textContent = d.title;
      $('[data-duo-text]', panel).textContent = d.text;
      const cta = $('[data-duo-cta]', panel);
      cta.textContent = d.cta; cta.dataset.jump = d.jump;
      $('[data-duo-list]', panel).replaceChildren(...d.list.map((t) => { const li = document.createElement('li'); li.textContent = t; return li; }));
      tabs.forEach((b, n) => { b.classList.toggle('is-active', n === index); b.setAttribute('aria-pressed', String(n === index)); });
      panel.classList.remove('is-changing'); void panel.offsetWidth; panel.classList.add('is-changing');
    }
    tabs.forEach((b, n) => b.addEventListener('click', () => show(n)));
    $('[data-duo-tabs]').addEventListener('animationend', (e) => { if (e.animationName === 'fillBar') show(index + 1); });
    ['pointerenter', 'focusin'].forEach((ev) => sec.addEventListener(ev, () => sec.classList.add('is-paused')));
    ['pointerleave', 'focusout'].forEach((ev) => sec.addEventListener(ev, () => sec.classList.remove('is-paused')));
    show(0);
  }

  function initMateriais() {
    $$('[data-mtoggle]').forEach((b) => b.addEventListener('click', () => {
      const d = b.parentElement.querySelector('[data-mdetail]');
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open)); b.textContent = open ? 'Cuidados' : 'Fechar'; d.hidden = open;
    }));
  }

  function initFuro() {
    const list = $('[data-steps-list]'), detail = $('[data-step-detail]');
    const btns = $$('[data-step]', list);
    function show(i) {
      btns.forEach((b, n) => { b.setAttribute('aria-pressed', String(n === i)); b.closest('.pstep').classList.toggle('is-active', n === i); });
      $('[data-step-title]', detail).textContent = FURO[i].title;
      $('[data-step-text]', detail).textContent = FURO[i].text;
      detail.classList.remove('is-changing'); void detail.offsetWidth; detail.classList.add('is-changing');
    }
    list.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) show(Number(b.dataset.step)); });
    show(0);
  }

  /* ---------- Presente ideal ---------- */
  function initFinder() {
    const form = $('[data-finder]'), box = $('[data-f-result]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const who = $('[data-f-who]').value, style = $('[data-f-style]').value, occ = $('[data-f-occ]').value;
      const s = SUGESTOES[style];
      const extra = who === 'Para uma criança ou bebé' ? ' Para os mais pequenos, pergunte também pelo furo humanizado, com joias esterilizadas em aço cirúrgico.' : '';
      $('[data-f-title]', box).textContent = s.title;
      $('[data-f-text]', box).textContent = `${who}, ${occ.toLowerCase()}. ${s.text}${extra}`;
      const msg = `Olá! Procuro um presente. É ${who.toLowerCase()}, para ${occ.toLowerCase()}, no estilo ${style.toLowerCase()}. Podem sugerir peças?`;
      const actions = $('[data-f-actions]', box);
      actions.innerHTML = `<a class="btn" href="${waLink(msg)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a><button class="btn-ghost" type="button" data-jump="${esc(s.jump)}">Ver as peças</button>`;
      box.classList.remove('is-changing'); void box.offsetWidth; box.classList.add('is-changing');
      toast('Sugestão pronta');
    });
  }

  /* ---------- Pedido ---------- */
  let setProduto = () => {};
  function initPedido() {
    const form = $('[data-order]');
    const prod = $('[data-o-product]'), sty = $('[data-o-style]'), qty = $('[data-o-qty]'), zone = $('[data-o-zone]');
    const note = $('[data-o-note]'), nome = $('[data-o-name]'), tel = $('[data-o-phone]'), consent = $('[data-o-consent]');
    const cerr = $('[data-consent-error]'), out = $('[data-o-result]');

    const sum = () => {
      $('[data-s-product]').textContent = prod.value || 'Ainda não escolhido';
      $('[data-s-style]').textContent = sty.value || 'A combinar';
      $('[data-s-qty]').textContent = qty.value || '1';
      $('[data-s-zone]').textContent = zone.value.trim() || 'Não informada';
    };
    setProduto = (v) => { if (!v) return; prod.value = Array.from(prod.options).some((o) => o.value === v) ? v : 'Outro'; sum(); };
    const setErr = (el, msg) => { const w = el.closest('.field'); if (!w) return; w.classList.toggle('has-error', Boolean(msg)); const s = w.querySelector('.error'); if (s) s.textContent = msg || ''; };

    [prod, sty].forEach((el) => el.addEventListener('change', sum));
    [qty, zone].forEach((el) => el.addEventListener('input', sum));
    [prod, qty, nome, tel].forEach((el) => { el.addEventListener('input', () => setErr(el, '')); el.addEventListener('change', () => setErr(el, '')); });
    consent.addEventListener('change', () => { cerr.textContent = ''; });
    tel.addEventListener('input', () => { const d = tel.value.replace(/\D/g, '').slice(0, 9); tel.value = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join(' '); });
    document.addEventListener('click', (e) => { const p = e.target.closest('[data-pick]'); if (p) setProduto(p.dataset.pick); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = Number(qty.value), digits = tel.value.replace(/\D/g, ''), n = nome.value.trim();
      const errs = {};
      if (!prod.value) errs.p = 'Escolha uma opção.';
      if (!Number.isInteger(q) || q < 1) errs.q = 'Informe uma quantidade de pelo menos 1.';
      if (n.length < 5 || n.split(/\s+/).length < 2) errs.n = 'Informe o seu nome completo.';
      if (digits.length !== 9 || digits[0] !== '9') errs.t = 'Use um número de 9 dígitos, começando por 9.';
      setErr(prod, errs.p || ''); setErr(qty, errs.q || ''); setErr(nome, errs.n || ''); setErr(tel, errs.t || '');
      const ok = consent.checked;
      cerr.textContent = ok ? '' : 'Confirme a autorização para continuar.';
      const first = [[errs.p, prod], [errs.q, qty], [errs.n, nome], [errs.t, tel]].find(([m]) => m);
      if (first || !ok) { out.replaceChildren(); (first ? first[1] : consent).focus(); return; }

      const msg = [
        'Olá! Quero fazer uma encomenda na AE Joias & Acessórios.',
        `Interesse: ${prod.value}`, `Tom: ${sty.value || 'a combinar'}`, `Quantidade: ${q}`,
        `Zona de entrega: ${zone.value.trim() || 'a combinar'}`, `Observações: ${note.value.trim() || 'nenhuma'}`,
        `Nome: ${n}`, `WhatsApp: ${tel.value}`
      ].join('\n');
      const a = document.createElement('a');
      a.href = waLink(msg); a.target = '_blank'; a.rel = 'noopener'; a.className = 'btn small'; a.textContent = 'Abrir o WhatsApp e enviar';
      const info = document.createElement('span');
      info.textContent = 'Pedido pronto. Toque no botão para enviar a mensagem.';
      out.replaceChildren(info, a);
      toast('Pedido pronto para enviar');
    });
    sum();
  }

  /* ---------- Perguntas ---------- */
  function initFaq() {
    const form = $('[data-faq-search]'), input = $('[data-faq-input]'), out = $('[data-faq-answer]');
    const items = $$('[data-faq] details');
    const STOP = new Set(['de', 'da', 'do', 'em', 'um', 'uma', 'que', 'com', 'para', 'os', 'as', 'no', 'na', 'eu', 'me', 'se', 'e', 'o', 'a', 'sao', 'meu', 'minha', 'posso', 'voces', 'fazem']);
    const tokens = (s) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 2 && !STOP.has(w));
    const toks = items.map((d) => tokens(`${d.dataset.kw || ''} ${$('summary', d).textContent}`));
    const say = (m, miss) => { out.textContent = m; out.classList.toggle('is-miss', miss); };
    const clear = () => items.forEach((d) => d.classList.remove('is-highlight'));
    form.addEventListener('submit', (e) => {
      e.preventDefault(); clear();
      const q = tokens(input.value);
      if (!q.length) { say('Escreva uma palavra ou uma pergunta curta.', true); return; }
      let best = -1, score = 0;
      toks.forEach((t, i) => {
        const s = q.filter((w) => t.some((x) => x === w || (w.length >= 4 && x.startsWith(w)) || (x.length >= 4 && w.startsWith(x)))).length;
        if (s > score) { score = s; best = i; }
      });
      if (best < 0) { say('Não encontrámos essa resposta. Pergunte pelo WhatsApp e respondemos.', true); return; }
      items.forEach((d, i) => { d.open = i === best; });
      items[best].classList.add('is-highlight');
      say(`Resposta encontrada: “${$('summary', items[best]).textContent}”`, false);
      items[best].scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
    });
    input.addEventListener('input', () => { if (!input.value.trim()) { clear(); say('', false); } });
    items.forEach((d) => d.addEventListener('toggle', () => { if (d.open) items.forEach((o) => { if (o !== d) o.open = false; }); }));
  }

  function initSectionNav() {
    const links = $$('.primary-nav > a:not(.nav-cta)');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      const a = map.get(en.target.id);
      if (!a || !en.isIntersecting) return;
      links.forEach((l) => l.classList.remove('is-active')); a.classList.add('is-active');
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Efeitos de ponteiro (só com rato) ---------- */
  function initPointer() {
    if (!mqFine.matches || reduced()) return;
    document.body.classList.add('cursor-on');
    const cur = $('[data-cursor]'); let x = 0, y = 0, raf = false;
    window.addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) { raf = true; requestAnimationFrame(() => { cur.style.transform = `translate(${x}px, ${y}px)`; raf = false; }); }
      cur.classList.toggle('is-hover', Boolean(e.target.closest('a, button, .jcard, .chip, .duo-tab')));
    }, { passive: true });
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.translate = `${((e.clientX - (r.left + r.width / 2)) * 0.2).toFixed(1)}px ${((e.clientY - (r.top + r.height / 2)) * 0.26).toFixed(1)}px`; });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; });
    });
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2)}deg`); el.style.setProperty('--rx', `${(-((e.clientY - r.top) / r.height - 0.5) * 6).toFixed(2)}deg`); });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- Arranque ---------- */
  [
    ['cabeçalho', initHeader], ['rolagem', initScrollUI], ['hero', initHero], ['faixa', initMarquee],
    ['revelação', initReveal], ['pedido', initPedido], ['coleção', initCatalogo], ['prata e dourado', initDuo],
    ['materiais', initMateriais], ['furo', initFuro], ['presente', initFinder], ['perguntas', initFaq],
    ['menu ativo', initSectionNav], ['ponteiro', initPointer],
    ['ano', () => { const y = $('[data-year]'); if (y) y.textContent = String(new Date().getFullYear()); }]
  ].forEach(([n, f]) => safe(n, f));
  scrollFns.forEach((f) => f());
})();