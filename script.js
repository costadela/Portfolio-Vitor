/* =========================================================
   Vitor Costadela — Portfólio
   1. Dados dos projetos   2. Tema e idioma   3. Menu
   4. Luz no nome   5. Detalhes do projeto (abrir, fechar, arrastar)
   ========================================================= */

const root = document.documentElement;
const $ = (id) => document.getElementById(id);

/* ---------- 1. Dados dos projetos ----------
   Para adicionar um projeto: copie um bloco, troque os textos
   e crie o cartão correspondente no index.html (data-open="3"). */
const projects = [
  {
    num: '01',
    img: 'img/projeto-viagem.webp',
    live: 'https://viagem.vitorcostadela.com',
    code: 'https://github.com/costadela/Landing-Page-Viagem',
    stack: ['HTML5', 'CSS3'],
    pt: {
      title: 'Projeto Viagem',
      desc: 'Meu primeiro projeto web, desenvolvido para apresentar informações, imagens e destaques de uma viagem pela Argentina, Uruguai e Chile em uma experiência visual e responsiva.',
      challenge: ['Organizar informações sobre três destinos em uma única página, tornando a navegação simples e a apresentação dos conteúdos visualmente agradável.'],
      did: ['Desenvolvi uma página única com seções dedicadas aos países, galeria de imagens, carrossel horizontal e navegação entre conteúdos. Trabalhei a estrutura com HTML e a apresentação visual com CSS, utilizando Flexbox, Grid e Media Queries.'],
      learned: ['Consolidei meus primeiros conhecimentos de desenvolvimento web, especialmente na estruturação de páginas, organização de layouts, responsividade e construção de interfaces com HTML e CSS.']
    },
    en: {
      title: 'Travel Project',
      desc: 'My first web project, built to present information, images and highlights of a trip through Argentina, Uruguay and Chile in a visual, responsive experience.',
      challenge: ['Organize information about three destinations on a single page, keeping navigation simple and the content visually pleasant.'],
      did: ['I built a single page with dedicated sections for each country, an image gallery, a horizontal carousel and navigation between content. I structured it with HTML and styled it with CSS, using Flexbox, Grid and Media Queries.'],
      learned: ['I consolidated my first web development skills, especially page structure, layout organization, responsiveness and building interfaces with HTML and CSS.']
    }
  },
  {
    num: '02',
    img: 'img/rayana-costa.webp',
    live: 'https://rayanacosta.adv.br',
    code: 'https://github.com/costadela/rayana-costa-advocacia',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Object Storage', 'Sharp'],
    pt: {
      title: 'Rayana Costa Advocacia & Consultoria Jurídica',
      desc: 'Site institucional desenvolvido para apresentar a atuação profissional da advogada, com painel administrativo integrado para gerenciamento de conteúdo, projetos sociais, cursos e contatos recebidos.',
      challenge: ['Criar uma presença digital que permitisse apresentar os serviços e iniciativas profissionais da advogada, oferecendo também autonomia para atualizar conteúdos e acompanhar os contatos recebidos pelo site, sem depender de alterações no código.'],
      did: [
        'Desenvolvi o site institucional e um painel administrativo com gerenciamento de leads, projetos sociais, cursos e informações de contato.',
        'Na segunda versão, reestruturei a aplicação, migrando o banco de dados para PostgreSQL com Prisma e implementando armazenamento externo de imagens. Também desenvolvi o processamento das imagens enviadas pelo painel, com redimensionamento, conversão para WebP e remoção de metadados.'
      ],
      learned: [
        'Aprofundei meus conhecimentos em desenvolvimento Full Stack, integração entre interface e banco de dados, modelagem de informações e gerenciamento de arquivos.',
        'Também trabalhei aspectos importantes de uma aplicação em produção, como migrações de banco de dados, armazenamento externo e organização de conteúdo dinâmico.'
      ]
    },
    en: {
      title: 'Rayana Costa Advocacia & Consultoria Jurídica',
      desc: 'Institutional website built to present the attorney’s professional work, with an integrated admin panel to manage content, social projects, courses and incoming contacts.',
      challenge: ['Create a digital presence to present the attorney’s services and professional initiatives, while giving her the autonomy to update content and follow up on contacts received through the site, without changing any code.'],
      did: [
        'I built the institutional website and an admin panel to manage leads, social projects, courses and contact information.',
        'In the second version, I restructured the application, migrating the database to PostgreSQL with Prisma and adding external image storage. I also built the processing for images uploaded through the panel, with resizing, WebP conversion and metadata removal.'
      ],
      learned: [
        'I deepened my knowledge of Full Stack development, connecting the interface to the database, data modeling and file management.',
        'I also worked on key aspects of a production application, such as database migrations, external storage and organizing dynamic content.'
      ]
    }
  },
  {
    num: '03',
    img: 'img/mcdevs-burger.webp',
    live: 'https://burger.vitorcostadela.com',
    code: 'https://github.com/costadela/McDev-s-Burger',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Resend', 'Cloudflare R2', 'Docker', 'Coolify', 'Traefik', 'Cloudflare'],
    pt: {
      title: 'McDev’s Burger',
      desc: 'Sistema web para hamburgueria, com cardápio dinâmico, autenticação de usuários, gerenciamento administrativo e fluxo de pedidos.',
      challenge: ['Desenvolver uma aplicação Full Stack capaz de integrar as operações de uma hamburgueria, desde a apresentação do cardápio e gerenciamento de produtos até o cadastro de usuários e processamento de pedidos.'],
      did: [
        'Desenvolvi o front-end em React e TypeScript e uma API REST própria com Node.js e Express, integrada a um banco PostgreSQL.',
        'Implementei autenticação de usuários e administradores, recuperação de senha, validação de e-mail com Resend e controle de permissões. Também desenvolvi mecanismos de proteção contra tentativas excessivas de acesso e gerenciamento de produtos integrado ao banco de dados.',
        'A aplicação conta ainda com carrinho de compras, registro de pedidos e painel administrativo para gerenciamento das operações.',
        'Configurei e publiquei a aplicação em uma VPS Linux, utilizando Docker, Coolify, Traefik e Cloudflare. O ambiente inclui banco de dados isolado, backups automatizados e armazenamento externo de imagens.'
      ],
      learned: [
        'Aprofundei meus conhecimentos em desenvolvimento Full Stack, autenticação, segurança de aplicações, modelagem de dados e integração de serviços externos.',
        'Também adquiri experiência prática com infraestrutura de produção, configuração de servidores, deploy, containers, armazenamento de arquivos e estratégias de backup e restauração.'
      ]
    },
    en: {
      title: 'McDev’s Burger',
      desc: 'Web system for a burger restaurant, with a dynamic menu, user authentication, admin management and an ordering flow.',
      challenge: ['Build a Full Stack application that brings together a burger restaurant’s operations, from presenting the menu and managing products to user sign-up and order processing.'],
      did: [
        'I built the front-end with React and TypeScript and my own REST API with Node.js and Express, connected to a PostgreSQL database.',
        'I implemented user and admin authentication, password recovery, email verification with Resend and permission control. I also built protection against excessive login attempts and product management connected to the database.',
        'The application also includes a shopping cart, order records and an admin panel to manage operations.',
        'I configured and deployed the application on a Linux VPS using Docker, Coolify, Traefik and Cloudflare. The environment includes an isolated database, automated backups and external image storage.'
      ],
      learned: [
        'I deepened my knowledge of Full Stack development, authentication, application security, data modeling and integrating external services.',
        'I also gained hands-on experience with production infrastructure, server configuration, deployment, containers, file storage and backup and restore strategies.'
      ]
    }
  }
];

/* ---------- 2. Tema e idioma ----------
   O tema e o idioma ficam como atributos no <html> (data-theme, data-lang).
   O CSS faz o resto: troca as cores e esconde os textos do outro idioma. */
const lang = () => root.dataset.lang;

function savePrefs() {
  try {
    localStorage.setItem('vc-prefs', JSON.stringify({ theme: root.dataset.theme, lang: root.dataset.lang }));
  } catch (e) { /* navegação privada: segue sem salvar */ }
}

function updateLabels() {
  const en = lang() === 'en';
  const dark = root.dataset.theme === 'dark';
  root.lang = en ? 'en' : 'pt-BR';
  $('themeBtn').setAttribute('aria-label', dark ? (en ? 'Switch to light theme' : 'Ativar tema claro') : (en ? 'Switch to dark theme' : 'Ativar tema escuro'));
  $('langBtn').setAttribute('aria-label', en ? 'Mudar para português' : 'Switch to English');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#000000' : '#ffffff');
  if (currentProject !== null) fillSheet(currentProject); // atualiza os detalhes abertos
}

$('themeBtn').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePrefs();
  updateLabels();
});

$('langBtn').addEventListener('click', () => {
  root.dataset.lang = lang() === 'en' ? 'pt' : 'en';
  savePrefs();
  updateLabels();
});

/* ---------- 3. Menu ---------- */
const nav = $('nav');
const menuBtn = $('menuBtn');
const mobileMenu = $('mobileMenu');

// Vidro fosco e linha no menu quando a página sai do topo
new IntersectionObserver(([entry]) => {
  nav.classList.toggle('scrolled', !entry.isIntersecting);
}).observe($('topSentinel'));

function setMenu(open) {
  nav.classList.toggle('open', open);
  mobileMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? (lang() === 'en' ? 'Close menu' : 'Fechar menu') : (lang() === 'en' ? 'Open menu' : 'Abrir menu'));
  document.body.classList.toggle('locked', open);
}
menuBtn.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ---------- 4. Luz no nome ----------
   Lê a posição do mouse e move o centro do círculo (--mx, --my).
   requestAnimationFrame limita a uma atualização por quadro. */
const nameLit = $('nameLit');
const hint = $('hoverHint');
let frame = 0;

$('inicio').addEventListener('pointermove', (e) => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const r = nameLit.getBoundingClientRect();
    const scale = r.width / (nameLit.offsetWidth || r.width) || 1;
    nameLit.style.setProperty('--mx', (e.clientX - r.left) / scale + 'px');
    nameLit.style.setProperty('--my', (e.clientY - r.top) / scale + 'px');
    hint.classList.add('gone');
  });
});

/* ---------- 5. Detalhes do projeto ---------- */
const sheet = $('sheet');
const scrim = $('scrim');
let currentProject = null;
let closeTimer = 0;
let lastFocus = null;

// Monta parágrafos com textContent (nunca innerHTML com dados)
function paragraphs(el, list) {
  el.replaceChildren(...list.map((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
  }));
}

function fillSheet(i) {
  const p = projects[i];
  const t = p[lang()] || p.pt;
  $('sNum').textContent = p.num;
  $('sheetTitle').textContent = t.title;
  $('sDesc').textContent = t.desc;
  $('sImg').src = p.img;
  $('sImg').alt = t.title;
  paragraphs($('sChallenge'), t.challenge);
  paragraphs($('sDid'), t.did);
  paragraphs($('sLearned'), t.learned);
  $('sStack').replaceChildren(...p.stack.map((s) => {
    const chip = document.createElement('span');
    chip.textContent = s;
    return chip;
  }));
  $('sLive').href = p.live;
  $('sCode').hidden = !p.code;
  if (p.code) $('sCode').href = p.code;
}

function openSheet(i) {
  clearTimeout(closeTimer);
  currentProject = i;
  lastFocus = document.activeElement;
  fillSheet(i);
  sheet.querySelector('.sheet-scroll').scrollTop = 0;
  sheet.style.translate = '0 0px';
  scrim.hidden = sheet.hidden = false;
  scrim.className = 'scrim in';
  sheet.className = 'sheet in';
  document.body.classList.add('locked');
  $('closeBtn').focus({ preventScroll: true });
}

function closeSheet() {
  if (currentProject === null) return;
  scrim.className = 'scrim out';
  sheet.className = 'sheet out';
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    scrim.hidden = sheet.hidden = true;
    document.body.classList.remove('locked');
    currentProject = null;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }, 300);
}

document.querySelectorAll('[data-open]').forEach((btn) => {
  btn.addEventListener('click', () => openSheet(Number(btn.dataset.open)));
});
$('closeBtn').addEventListener('click', closeSheet);
scrim.addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && currentProject !== null) closeSheet();
});

/* Arrastar para baixo para fechar.
   A folha acompanha o dedo 1:1. Ao soltar, calcula para onde ela "iria"
   com a velocidade do gesto: se passar de 160px, fecha; senão, volta. */
let drag = null;
let justDragged = false;

$('sheetBar').addEventListener('pointerdown', (e) => {
  if (e.target.closest('.close-btn')) return;
  $('sheetBar').setPointerCapture(e.pointerId);
  drag = { startY: e.clientY, dy: 0, moved: false, hist: [{ y: e.clientY, t: performance.now() }] };
  sheet.classList.add('dragging');
});

$('sheetBar').addEventListener('pointermove', (e) => {
  if (!drag) return;
  const raw = e.clientY - drag.startY;
  if (Math.abs(raw) > 6) drag.moved = true;
  // Para cima, resiste como um elástico; para baixo, segue o dedo
  drag.dy = raw >= 0 ? raw : -(Math.abs(raw) * 40) / (40 + Math.abs(raw));
  drag.hist.push({ y: e.clientY, t: performance.now() });
  if (drag.hist.length > 5) drag.hist.shift();
  sheet.style.translate = `0 ${drag.dy}px`;
});

function endDrag() {
  if (!drag) return;
  const a = drag.hist[0];
  const b = drag.hist[drag.hist.length - 1];
  const velocity = (b.y - a.y) / Math.max(1, b.t - a.t); // px por ms
  const projected = drag.dy + velocity * 99;
  justDragged = drag.moved;
  sheet.classList.remove('dragging');
  if (drag.moved && projected > 160) closeSheet();
  else sheet.style.translate = '0 0px';
  drag = null;
}
$('sheetBar').addEventListener('pointerup', endDrag);
$('sheetBar').addEventListener('pointercancel', endDrag);

// Toque no tracinho também fecha (se não foi um arraste)
$('grabber').addEventListener('click', () => {
  if (justDragged) { justDragged = false; return; }
  closeSheet();
});

/* ---------- Projetos em acordeão ----------
   Só um item aberto por vez. Abrir um item gira o chevron (CSS),
   troca a imagem da prévia com fade e atualiza o endereço na barra. */
const accBtns = [...document.querySelectorAll('.acc-btn')];
const shots = document.querySelectorAll('.shot');
const previewUrl = $('previewUrl');

function openProject(i) {
  accBtns.forEach((btn, j) => {
    const on = j === i;
    btn.setAttribute('aria-expanded', String(on));
    btn.closest('.acc-item').classList.toggle('open', on);
    shots[j].classList.toggle('on', on);
    if (on) shots[j].removeAttribute('aria-hidden');
    else shots[j].setAttribute('aria-hidden', 'true');
  });
  previewUrl.textContent = new URL(projects[i].live).hostname;
}

// Celular e tablet: uma cópia da janela de prévia dentro de cada item,
// com a imagem e o endereço daquele projeto, entre o título e a descrição
const browserFrame = document.querySelector('.preview .browser');
accBtns.forEach((btn, i) => {
  const copy = browserFrame.cloneNode(true);
  copy.classList.add('acc-shot');
  copy.querySelector('#previewUrl').removeAttribute('id');
  copy.querySelector('.browser-url').textContent = new URL(projects[i].live).hostname;
  copy.querySelectorAll('.shot').forEach((img, j) => {
    if (j === i) { img.classList.add('on'); img.removeAttribute('aria-hidden'); }
    else img.remove();
  });
  const inner = btn.closest('.acc-item').querySelector('.acc-inner');
  inner.prepend(copy);
});

// Celular e tablet: se o item aberto fica fora da tela, rola até o topo dele.
// A conta já desconta a altura do item de cima que está fechando.
const stacked = matchMedia('(max-width: 1023px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function bringIntoView(i, closing) {
  if (!stacked.matches) return;
  const item = accBtns[i].closest('.acc-item');
  let top = item.getBoundingClientRect().top;
  if (closing !== null && closing < i) {
    top -= accBtns[closing].closest('.acc-item').querySelector('.acc-panel').offsetHeight;
  }
  const navH = nav.offsetHeight;
  if (top >= navH && top <= innerHeight * 0.6) return;
  scrollTo({ top: scrollY + top - navH - 12, behavior: calm.matches ? 'auto' : 'smooth' });
}

accBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    const closing = accBtns.findIndex((b) => b.getAttribute('aria-expanded') === 'true');
    if (closing === i) return;
    openProject(i);
    bringIntoView(i, closing === -1 ? null : closing);
  });
  // Setas, Home e End passam de um cabeçalho para outro
  btn.addEventListener('keydown', (e) => {
    const last = accBtns.length - 1;
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    accBtns[next].focus();
  });
});
openProject(0);

/* ---------- Montagem das seções ----------
   Cada peça fica escondida até entrar na tela; ao entrar, ganha .in e a
   transição do CSS a traz para o lugar. Anima uma vez só, como no site da Apple. */
document.documentElement.classList.add('js');
const pieces = document.querySelectorAll(
  '.section-title, .contact-title, .quote-2, .about-text p, .skills-col, .showcase, ' +
  '.contact-label, .contact-text, .contact-question, .contact-buttons'
);
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    revealer.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -12% 0px' });
pieces.forEach((el) => {
  el.classList.add('reveal');
  revealer.observe(el);
});

/* Ano do rodapé sempre atualizado */
$('year').textContent = new Date().getFullYear();
updateLabels();
