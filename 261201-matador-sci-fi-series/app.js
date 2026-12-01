(() => {
  'use strict';

  const BOOKS = [
    {
      pubOrder: 1,
      chronoOrder: 3,
      title: 'The Man Who Never Missed',
      year: '1985',
      era: 'trilogy',
      eraLabel: 'Original Trilogy',
      rating: 4.25,
      pages: '195 pages (original)',
      cover: 'assets/covers/01-the-man-who-never-missed.jpg',
      width: 264,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20878.The_Man_Who_Never_Missed',
      teaser: "Khadaji's transformation from Confederation soldier to revolutionary.",
      summary:
        'After a profound spiritual revelation about the morality of killing, former Confederation soldier Emile Khadaji sets out to undermine an interstellar authoritarian regime—without becoming the kind of man he once was.',
      details:
        'Originally pitched to Ace Books as part of a single 100,000-word novel before Perry’s editor urged him to expand it into a trilogy, this crisp 195-page debut shines in its exploration of psychological warfare, reputation, mythmaking, and how one disciplined individual can inspire sweeping change.'
    },
    {
      pubOrder: 2,
      chronoOrder: 4,
      title: 'Matadora',
      year: '1986',
      era: 'trilogy',
      eraLabel: 'Original Trilogy',
      rating: 4.19,
      pages: 'Original Trilogy, Book 2',
      cover: 'assets/covers/02-matadora.jpg',
      width: 295,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/379010.Matadora',
      teaser: 'A highly skilled female martial artist joins the revolutionary movement.',
      summary:
        'As Khadaji’s quiet resistance begins to take root across the galaxy, a formidable martial artist steps into the movement, expanding the philosophical and tactical scope of the rebellion.',
      details:
        'Deepening the blend of Eastern philosophy, character discipline, and covert resistance, Matadora broadens the ensemble while keeping the focus squarely on personal mastery and unconventional strategy.'
    },
    {
      pubOrder: 3,
      chronoOrder: 5,
      title: 'The Machiavelli Interface',
      year: '1986',
      era: 'trilogy',
      eraLabel: 'Original Trilogy',
      rating: 4.18,
      pages: 'Original Trilogy, Book 3',
      cover: 'assets/covers/03-the-machiavelli-interface.jpg',
      width: 295,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20874.The_Machiavelli_Interface',
      teaser: 'The culmination of the original revolutionary trilogy.',
      summary:
        'Years of patience, political intrigue, and carefully laid groundwork converge as the Matadors bring their long campaign against the Galactic Confederation to a decisive turning point.',
      details:
        'Completing the original three-book arc launched in 1985, The Machiavelli Interface delivers the payoff to Perry’s signature mix of political maneuvering, human resolve, and anti-war ethics.'
    },
    {
      pubOrder: 4,
      chronoOrder: 6,
      title: 'The Omega Cage',
      year: '1988',
      era: 'expansion',
      eraLabel: '1988–1992 Expansion',
      rating: 3.80,
      pages: 'Co-written with Michael Reaves',
      cover: 'assets/covers/04-the-omega-cage.jpg',
      width: 287,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20876.The_Omega_Cage',
      teaser: 'A prison escape adventure, co-written with Michael Reaves.',
      summary:
        'Expanding the Matador universe beyond the core trilogy, this high-stakes prison break adventure pits ingenuity, survival instincts, and martial skill against an inescapable Confederation penitentiary.',
      details:
        'Co-authored with longtime collaborator and television writer Michael Reaves (who also worked with Perry on Batman: The Animated Series), The Omega Cage offers a tense standalone-style caper inside the Matador future.'
    },
    {
      pubOrder: 5,
      chronoOrder: 2,
      title: 'The 97th Step',
      year: '1989',
      era: 'expansion',
      eraLabel: '1988–1992 Expansion',
      rating: 4.25,
      pages: 'Prequel • Sumito Origins',
      cover: 'assets/covers/05-the-97th-step.jpg',
      width: 297,
      height: 469,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20879.The_97th_Step',
      teaser: "The backstory of Pen, Khadaji's martial arts mentor.",
      summary:
        'A beloved prequel following Pen, a member of the mysterious Siblings of the Shroud who eventually becomes Emile Khadaji’s teacher and spiritual guide.',
      details:
        'Delving deeply into martial arts training, inner discipline, and the philosophy behind Sumito—the 97 Steps—this novel is widely remembered alongside The Man Who Never Missed as one of the series’ finest hours.'
    },
    {
      pubOrder: 6,
      chronoOrder: 7,
      title: 'The Albino Knife',
      year: '1991',
      era: 'expansion',
      eraLabel: '1988–1992 Expansion',
      rating: 4.05,
      pages: 'Next-Generation Arc',
      cover: 'assets/covers/06-the-albino-knife.jpg',
      width: 303,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/549992.The_Albino_Knife',
      teaser: 'The next generation confronts unfinished business from the revolution.',
      summary:
        'Revolutions cast long shadows. Years after the original upheaval, a new generation steps forward to face lingering reckonings and test whether the Matadors’ ideals endure.',
      details:
        'By shifting the lens to the generation shaped by the revolution, Perry explores legacy, consequence, and how philosophy evolves when passed from mentors to successors.'
    },
    {
      pubOrder: 7,
      chronoOrder: 8,
      title: 'Black Steel',
      year: '1992',
      era: 'expansion',
      eraLabel: '1988–1992 Expansion',
      rating: 4.14,
      pages: '1992 Expansion',
      cover: 'assets/covers/07-black-steel.jpg',
      width: 279,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/406746.Black_Steel',
      teaser: 'Martial arts, personal relationships, and honor.',
      summary:
        'An intimate, character-driven chapter weaving together martial arts mastery, complex personal bonds, and the quiet demands of personal honor.',
      details:
        'Showcasing Perry’s knack for balancing kinetic martial action with deeply human stakes, Black Steel remains one of the most warmly regarded entries of the 1990s run.'
    },
    {
      pubOrder: 8,
      chronoOrder: 9,
      title: 'Brother Death',
      year: '1992',
      era: 'expansion',
      eraLabel: '1988–1992 Expansion',
      rating: 4.03,
      pages: '1992 Expansion',
      cover: 'assets/covers/08-brother-death.jpg',
      width: 296,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20875.Brother_Death',
      teaser: "An adventure centered on Bork, the Matadors' strongman.",
      summary:
        'Putting the spotlight on Bork—the towering, unforgettable strongman of the Matadors—this adventure sends him into perilous territory where strength alone is never enough.',
      details:
        'Published in 1992, Brother Death served as the closing chapter of the original eight-book run before Perry’s 14-year hiatus from the Matador universe.'
    },
    {
      pubOrder: 9,
      chronoOrder: 1,
      title: 'The Musashi Flex',
      year: '2006',
      era: 'modern',
      eraLabel: 'Modern Return',
      rating: 4.26,
      pages: 'Distant Prequel (2005/2006)',
      cover: 'assets/covers/09-the-musashi-flex.jpg',
      width: 286,
      height: 475,
      goodreadsUrl: 'https://www.goodreads.com/book/show/20877.The_Musashi_Flex',
      teaser: 'A distant prequel exploring the origins of the martial arts tradition.',
      summary:
        'Returning to the universe 14 years after Brother Death, Perry travels far back before Khadaji’s era to follow three people drawn into an extreme martial arts competition.',
      details:
        'Drawing directly from the real-world Silat tradition taught by Stevan Plinck, The Musashi Flex is a dream read for fans of The 97th Step. (Some bibliographies list 2005; the Berkley print edition is dated 2006.)'
    },
    {
      pubOrder: 10,
      chronoOrder: 10,
      title: 'Churl: The Final Matador Novel',
      year: '2023',
      era: 'modern',
      eraLabel: 'Modern Return • Finale',
      rating: 4.41,
      pages: '269 pages • Jan 15, 2023',
      cover: 'assets/covers/10-churl.jpg',
      width: 320,
      height: 480,
      goodreadsUrl: 'https://www.goodreads.com/book/show/79097758-churl',
      teaser: 'The Matadors and their families reunite against a threat from their past.',
      summary:
        'Set 20 years after the revolution and published nearly 38 years after The Man Who Never Missed, the surviving Matadors and their children must reunite when an old enemy resurfaces.',
      details:
        'Released on January 15, 2023 as the tenth and final novel in the saga, Churl currently holds the highest Goodreads rating in the series (4.41/5)—a rewarding send-off four decades in the making.'
    }
  ];

  const ORDER_NOTES = {
    publication:
      '<strong>Publication Order (Recommended):</strong> Start with <em>The Man Who Never Missed</em> (1985) and experience the saga as readers discovered it—letting prequels like <em>The 97th Step</em> and <em>The Musashi Flex</em> deepen the mythology.',
    chronological:
      '<strong>In-Universe Chronology:</strong> Traces the universe from its ancient martial roots in <em>The Musashi Flex</em> and <em>The 97th Step</em> through Khadaji’s revolution and the 2023 finale <em>Churl</em>. Best for a reread!',
    rating:
      '<strong>Highest Rated (Goodreads):</strong> Ranked by reader scores out of 5—led by the 2023 finale <em>Churl</em> (4.41), <em>The Musashi Flex</em> (4.26), and the original classics (4.25).'
  };

  let activeFilter = 'all';
  let activeSort = 'publication';

  const booksGrid = document.getElementById('books-grid');
  const orderNote = document.getElementById('reading-order-note');
  const sortSelect = document.getElementById('book-sort');
  const filterButtons = document.querySelectorAll('.chip[data-filter]');
  const ratingsChart = document.getElementById('ratings-chart');

  // Modal elements
  const modal = document.getElementById('book-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalCover = document.getElementById('modal-cover');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalSummary = document.getElementById('modal-summary');
  const modalDetails = document.getElementById('modal-details');
  const modalGoodreads = document.getElementById('modal-goodreads');

  function getFilteredAndSortedBooks() {
    const filtered =
      activeFilter === 'all'
        ? [...BOOKS]
        : BOOKS.filter((book) => book.era === activeFilter);

    filtered.sort((a, b) => {
      if (activeSort === 'chronological') return a.chronoOrder - b.chronoOrder;
      if (activeSort === 'rating') return b.rating - a.rating || a.pubOrder - b.pubOrder;
      return a.pubOrder - b.pubOrder;
    });

    return filtered;
  }

  function renderBooks() {
    if (!booksGrid) return;
    const list = getFilteredAndSortedBooks();

    booksGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    for (const book of list) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'book-card';
      card.setAttribute('aria-label', `Open spoiler-free dossier for ${book.title} (${book.year})`);
      card.addEventListener('click', () => openBookModal(book.pubOrder));

      const orderBadge =
        activeSort === 'chronological'
          ? `Chrono #${book.chronoOrder}`
          : `Book #${book.pubOrder}`;

      card.innerHTML = `
        <div class="book-cover-box">
          <img
            src="${book.cover}"
            alt="Book cover for ${book.title}"
            width="${book.width}"
            height="${book.height}"
            loading="lazy"
          >
          <span class="book-num-badge">${orderBadge}</span>
          <span class="book-rating-badge">${book.rating.toFixed(2)} &#9733;</span>
        </div>
        <div class="book-card-body">
          <span class="book-year">${book.year} &bull; ${book.eraLabel}</span>
          <h3 class="book-title">${book.title}</h3>
          <p class="book-teaser">${book.teaser}</p>
          <span class="book-card-cta">Spoiler-Free Dossier &rarr;</span>
        </div>
      `;

      fragment.appendChild(card);
    }

    booksGrid.appendChild(fragment);
  }

  function renderRatingsChart() {
    if (!ratingsChart) return;
    const ranked = [...BOOKS].sort((a, b) => b.rating - a.rating || a.pubOrder - b.pubOrder);

    ratingsChart.innerHTML = '';
    const fragment = document.createDocumentFragment();

    for (const book of ranked) {
      const row = document.createElement('div');
      row.className = 'rating-row';
      row.setAttribute('role', 'listitem');

      const pct = Math.max(0, Math.min(100, (book.rating / 5) * 100));

      row.innerHTML = `
        <button type="button" class="rating-book-btn" data-open-book="${book.pubOrder}">
          ${book.title}<span class="rating-year-tag">(${book.year})</span>
        </button>
        <div class="rating-bar-track" aria-hidden="true">
          <div class="rating-bar-fill" style="width: ${pct.toFixed(1)}%"></div>
        </div>
        <span class="rating-score">${book.rating.toFixed(2)}</span>
      `;

      fragment.appendChild(row);
    }

    ratingsChart.appendChild(fragment);
  }

  function openBookModal(pubOrder) {
    const book = BOOKS.find((b) => b.pubOrder === Number(pubOrder));
    if (!book || !modal) return;

    modalEyebrow.textContent = `BOOK #${book.pubOrder} OF 10 • ${book.eraLabel.toUpperCase()} • SPOILER-FREE`;
    modalCover.src = book.cover;
    modalCover.alt = `Cover of ${book.title} by Steve Perry`;
    modalTitle.textContent = book.title;

    modalMeta.innerHTML = `
      <span class="meta-pill">Published ${book.year}</span>
      <span class="meta-pill">Chrono #${book.chronoOrder}</span>
      <span class="meta-pill">${book.rating.toFixed(2)} / 5 Goodreads</span>
      <span class="meta-pill">${book.pages}</span>
    `;

    modalSummary.textContent = book.summary;
    modalDetails.textContent = book.details;
    modalGoodreads.href = book.goodreadsUrl;

    modal.showModal();
  }

  // Event listeners for filters & sorting
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      renderBooks();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      activeSort = sortSelect.value;
      if (orderNote && ORDER_NOTES[activeSort]) {
        orderNote.innerHTML = ORDER_NOTES[activeSort];
      }
      renderBooks();
    });
  }

  // Delegated click handler for hero covers, spotlight buttons, and ratings rows
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-book]');
    if (trigger) {
      openBookModal(trigger.dataset.openBook);
    }
  });

  // Native <dialog> close cleanup & closedby="any" fallback for browsers without closedBy
  if (modal) {
    modal.addEventListener('close', () => {
      modal.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      modal.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, modal);
      });
      modal.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, modal)) {
          modal.close();
        }
      });
    }
  }

  // Scroll Progress Indicator JS fallback (only when native CSS scroll-timeline is unsupported)
  const progressBar = document.getElementById('scroll-progress');
  if (
    progressBar &&
    !CSS.supports('animation-timeline', 'scroll()') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  // Subtle Ambient Starfield Canvas (respects prefers-reduced-motion)
  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(130, Math.floor((width * height) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.14 + 0.03
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 202, 255, ${s.alpha})`;
        ctx.fill();

        if (!prefersReducedMotion) {
          s.y -= s.speed;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    resize();
    draw();
    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) draw();
    });
  }

  // Two-state color-scheme toggle (syncs <meta name="color-scheme"> and localStorage)
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (!toggleBtn || !metaScheme) return;

    const STORAGE_KEY = 'color-scheme';
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const getStoredScheme = () => {
      try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === 'light' || value === 'dark' ? value : null;
      } catch {
        return null;
      }
    };

    const applyScheme = (scheme) => {
      metaScheme.content = scheme ?? 'light dark';
    };

    toggleBtn.addEventListener('click', () => {
      const systemScheme = mediaQuery.matches ? 'dark' : 'light';
      const currentMeta = metaScheme.content === 'light' || metaScheme.content === 'dark' ? metaScheme.content : null;
      const renderedScheme = currentMeta ?? getStoredScheme() ?? systemScheme;
      const targetScheme = renderedScheme === 'dark' ? 'light' : 'dark';

      if (targetScheme !== systemScheme) {
        try {
          localStorage.setItem(STORAGE_KEY, targetScheme);
        } catch {}
        applyScheme(targetScheme);
      } else {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        applyScheme(null);
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        applyScheme(next);
      }
    });
  }

  initThemeToggle();
  renderBooks();
  renderRatingsChart();
  initStarfield();
})();
