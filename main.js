(() => {
  const slides = [
    { overline: 'PROYECTO DE INVESTIGACI\u00d3N  /  CHINGAZA', title: 'Arquitectura que dialoga con su entorno.', copy: 'Espacios pensados desde el lugar, la materia y las formas de habitar.' },
    { overline: 'EQUIPAMIENTO LOCAL  /  BOGOTA D.C.', title: 'Dise\u00f1ar para mejorar la experiencia de habitar.', copy: 'Arquitectura, sostenibilidad y bienestar en espacios para la comunidad.' },
    { overline: 'PROYECTO COMERCIAL  /  LA VEGA', title: 'Ideas que conectan funci\u00f3n y experiencia.', copy: 'Dise\u00f1o de espacios que reconocen su contexto y responden a quienes los usan.' }
  ];
  const slideEls = [...document.querySelectorAll('.hero-slide')];
  const dotEls = [...document.querySelectorAll('.hero-dot')];
  const titleEl = document.getElementById('hero-title');
  const overlineEl = document.getElementById('hero-overline');
  const copyEl = document.getElementById('hero-copy');
  const currentEl = document.getElementById('hero-current');
  let currentSlide = 0;
  let slideTimer;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slideEls.forEach((el, i) => el.classList.toggle('is-active', i === currentSlide));
    dotEls.forEach((el, i) => el.classList.toggle('is-active', i === currentSlide));
    titleEl.textContent = slides[currentSlide].title;
    overlineEl.textContent = slides[currentSlide].overline;
    copyEl.textContent = slides[currentSlide].copy;
    currentEl.textContent = String(currentSlide + 1).padStart(2, '0');
  }
  function startSlides() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    slideTimer = window.setInterval(() => showSlide(currentSlide + 1), 6500);
  }
  dotEls.forEach(dot => dot.addEventListener('click', () => {
    window.clearInterval(slideTimer);
    showSlide(Number(dot.dataset.slide));
    startSlides();
  }));
  startSlides();

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  const filterButtons = [...document.querySelectorAll('.filter-button')];
  const cards = [...document.querySelectorAll('.project-card')];
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('is-active', item === button));
    cards.forEach(card => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !visible);
    });
  }));

  const projects = {
    villa: {
      kicker: '01 / VIVIENDA', title: 'Villa In\u00e9s', location: 'La Mesa, Cundinamarca', image: 'assets/img/villa-ines.webp',
      description: 'Remodelaci\u00f3n de una vivienda campestre en la vereda Zapata, La Mesa. La intervenci\u00f3n actualiz\u00f3 cocina, \u00e1reas comunes y dormitorios; incorpor\u00f3 una piscina rodeada de piedra natural, vegetaci\u00f3n aut\u00f3ctona y zonas de descanso, favoreciendo la iluminaci\u00f3n natural, la ventilaci\u00f3n cruzada y la conexi\u00f3n con el paisaje.',
      facts: ['Vivienda', 'Remodelaci\u00f3n', 'La Mesa']
    },
    minimarket: {
      kicker: '02 / COMERCIAL', title: 'Minimarket', location: 'San Juan de La Vega, Cundinamarca', image: 'assets/img/minimarket.webp',
      description: 'Dise\u00f1o de un minimarket concebido como un espacio funci\u00f3nal y acogedor para su contexto rural. La propuesta optimiza la circulaci\u00f3n y la exhibici\u00f3n de productos mediante materiales c\u00e1lidos, iluminaci\u00f3n y vegetaci\u00f3n. La est\u00e9tica campestre se mantiene en di\u00e1logo con el entorno y la vida comunitaria.',
      facts: ['Dise\u00f1o comercial', 'Remodelaci\u00f3n', 'La Vega']
    },
    biodiversidad: {
      kicker: '03 / M\u00c9RITO Y RECONOCIMIENTO', title: 'Recipientes de Biodiversidad', location: 'Ciudad Montes, Puente Aranda, Bogot\u00e1 D.C.', image: 'assets/img/biodiversidad.webp',
      description: 'Iniciativa de dise\u00f1o urbano-ecol\u00f3gico y participativo organizada por las universidades de Los Andes, Javeriana y La Salle. La propuesta busca promover biodiversidad y fortalecer el v\u00ednculo entre las personas y su entorno natural mediante intervenciones colaborativas en el espacio p\u00fablico.',
      facts: ['Ganador Community Challenge', '2024', 'Coautor: Luis Fernando Cantor']
    },
    tejer: {
      kicker: '04 / INVESTIGACI\u00d3N', title: 'Tejer para Regenerar', location: 'Parque Nacional Natural Chingaza, La Calera', image: 'assets/img/tejer-regenerar.webp',
      description: 'Proyecto de investigaci\u00f3n en arquitectura regenerativa que explora la relaci\u00f3n entre arquitectura, paisaje y permanencia en un ecosistema de p\u00e1ramo. La propuesta trabaja con ligereza, modularidad y reversibilidad mediante un sistema constructivo en acero adaptable y desmontable, pensado para reducir el impacto y permitir el retiro de la infraestructura.',
      facts: ['Arquitectura regenerativa', 'Chingaza', 'Coautores: Luis Fernando Cantor y Nicol\u00e1s Luengas Franz']
    },
    ninos: {
      kicker: '05 / EQUIPAMIENTO LOCAL', title: 'Jard\u00edn Infantil Ni\u00f1os de Papel', location: 'Barrio Bel\u00e9n, Bogot\u00e1 D.C.', image: 'assets/img/ninos-de-papel.webp',
      description: 'Proyecto de equipamiento educativo que integra accesibilidad, sostenibilidad y bienestar comunitario. Su dise\u00f1o considera la morfolog\u00eda y las alturas del entorno, y propone un ambiente seguro e inclusivo para el aprendizaje y el desarrollo de los ni\u00f1os.',
      facts: ['Equipamiento educativo', 'Belén', 'Coautor: Camilo Almonacid']
    },
    serendipia: {
      kicker: '06 / PATRIMONIO CULTURAL', title: 'Serendipia Faenza', location: 'Las Nieves, Santa Fe, Bogot\u00e1 D.C.', image: 'assets/img/serendipia-faenza.webp',
      description: 'Propuesta de vivienda universitaria junto al Teatro Faenza. El proyecto busca conectar el legado hist\u00f3rico del sector con nuevas oportunidades de aprendizaje y encuentro, incorporando apartamentos, \u00e1reas de estudio, espacios sociales, jardines, terrazas, coworking y zonas comerciales.',
      facts: ['Vivienda universitaria', 'Integracion patrimonial', 'Taller de patrimonio cultural']
    },
    lienzo: {
      kicker: '07 / DISE\u00d1O URBANO', title: 'Parque El Lienzo de Agua', location: 'Charal\u00e1, Santander', image: 'assets/img/parque-lienzo-agua.webp',
      description: 'Proyecto que hace parte del masterplan Tejiendo Charal\u00e1 y propone integrar espacios verdes y sostenibles en el \u00e1rea urbana. El parque articula naturaleza, agua, recorridos ecol\u00f3gicos y zonas de descanso para promover el encuentro, la recreaci\u00f3n y la conexi\u00f3n de la comunidad con su entorno.',
      facts: ['Masterplan Tejiendo Charal\u00e1', 'Espacio p\u00fablico', 'Coautor: Luis Fernando Cantor']
    },
    eron: {
      kicker: '08 / INFRAESTRUCTURA', title: 'C\u00e1rcel Eron Riohacha', location: 'Riohacha, La Guajira', image: 'assets/img/placeholder-eron.svg',
      description: 'Participaci\u00f3n en el dise\u00f1o del urbanismo y los caminaderos del complejo, desarrollo y ejecuci\u00f3n de soluciones en estructura met\u00e1lica, y coordinaci\u00f3n de estructura y carpinter\u00eda met\u00e1lica en obra. El proyecto tiene un \u00e1rea aproximada de 36.000 m2.',
      facts: ['Urbanismo', 'Estructura met\u00e1lica', 'Aprox. 36.000 m\u00b2']
    },
    campin: {
      kicker: '09 / ESTRUCTURAS', title: 'M\u00f3dulos Multifunci\u00f3nales', location: 'Estadio Nemesio Camacho El Camp\u00edn, Bogot\u00e1 D.C.', image: 'assets/img/placeholder-campin.svg',
      description: 'Desarrollo integral del proyecto desde el dise\u00f1o y la programaci\u00f3n hasta la gesti\u00f3n y ejecuci\u00f3n. Incluye coordinaci\u00f3n de compras, contratistas, proveedores, personal, materiales y actividades de obra, con seguimiento directo de la ejecuci\u00f3n y entrega.',
      facts: ['Dise\u00f1o y ejecuci\u00f3n', 'Coordinaci\u00f3n de obra', 'El Camp\u00edn']
    }
  };

  const modal = document.getElementById('project-modal');
  const modalImage = document.getElementById('modal-image');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalDescription = document.getElementById('modal-description');
  const modalFacts = document.getElementById('modal-facts');
  let previousFocus = null;

  function openProject(id) {
    const project = projects[id];
    if (!project) return;
    previousFocus = document.activeElement;
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalLocation.textContent = project.location;
    modalDescription.textContent = project.description;
    modalFacts.replaceChildren(...project.facts.map(fact => {
      const tag = document.createElement('span');
      tag.textContent = fact;
      return tag;
    }));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    document.querySelector('.modal-close').focus();
  }
  function closeProject() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (previousFocus) previousFocus.focus();
  }
  document.querySelectorAll('[data-project]').forEach(card => card.querySelector('.project-open').addEventListener('click', () => openProject(card.dataset.project)));
  document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProject));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) closeProject();
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.intro-grid,.section-heading,.project-card,.studio-grid,.timeline-item,.map-frame,.contact-grid').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  if (window.L && document.getElementById('project-map')) {
    const map = L.map('project-map', { scrollWheelZoom: false }).setView([4.78, -74.16], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    const locations = [
      { name: 'Villa In\u00e9s', place: 'La Mesa, Cundinamarca', coords: [4.643909, -74.439941] },
      { name: 'Minimarket', place: 'San Juan de La Vega, Cundinamarca', coords: [4.985859, -74.326162] },
      { name: 'Recipientes de Biodiversidad', place: 'Ciudad Montes, Bogot\u00e1 D.C.', coords: [4.602628, -74.115775] },
      { name: 'Tejer para Regenerar', place: 'La Siberia, La Calera', coords: [4.712503, -73.947372] },
      { name: 'Jard\u00edn Infantil Ni\u00f1os de Papel', place: 'Bel\u00e9n, Bogot\u00e1 D.C.', coords: [4.591219, -74.076504] },
      { name: 'Serendipia Faenza', place: 'Las Nieves, Bogot\u00e1 D.C.', coords: [4.607288, -74.069201] },
      { name: 'Parque El Lienzo de Agua', place: 'Charal\u00e1, Santander', coords: [6.285534, -73.147615] }
    ];
    const markerIcon = L.divIcon({ className: 'lucke-marker', html: '<span></span>', iconSize: [18, 18], iconAnchor: [9, 9] });
    const bounds = [];
    locations.forEach(location => {
      const marker = L.marker(location.coords, { icon: markerIcon }).addTo(map);
      marker.bindPopup(`<strong>${location.name}</strong><br>${location.place}`);
      bounds.push(location.coords);
    });
    map.fitBounds(bounds, { padding: [30, 30] });
    setTimeout(() => map.invalidateSize(), 250);
  } else {
    const mapNode = document.getElementById('project-map');
    if (mapNode) mapNode.innerHTML = '<div class="map-fallback">El mapa necesita conexi\u00f3n a internet para cargar. Las ubicaci\u00f3nes estan descritas en las fichas de proyecto.</div>';
  }
})();
