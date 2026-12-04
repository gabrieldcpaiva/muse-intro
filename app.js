/* ==========================================================================
   A Gentle Walkthrough of Meta Muse — Interactive App Logic
   Zero external dependencies, keyboard accessible, offline-ready.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.MUSE_DATA;
  const STORAGE_KEY = 'muse-gentle-guide-state-v1';

  const state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        currentChapter: Number.isInteger(saved.currentChapter) ? saved.currentChapter : 0,
        visited: Array.isArray(saved.visited) ? saved.visited : [0],
        savedUseCases: Array.isArray(saved.savedUseCases) ? saved.savedUseCases : []
      };
    } catch {
      return { currentChapter: 0, visited: [0], savedUseCases: [] };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  // DOM References
  const chapterSections = Array.from(document.querySelectorAll('.chapter'));
  const chapterListEl = document.getElementById('chapter-list');
  const progressLabel = document.getElementById('progress-label');
  const progressPercent = document.getElementById('progress-percent');
  const progressFill = document.getElementById('progress-fill');
  const progressBar = document.getElementById('progress-bar');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const footerStep = document.getElementById('footer-step');
  const chapterNav = document.getElementById('chapter-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const navClose = document.getElementById('nav-close');
  const mainContent = document.getElementById('main-content');

  /* ------------------------------------------------------------------------
     1. Chapter Navigation & Progress
     ------------------------------------------------------------------------ */
  function renderChapterNav() {
    chapterListEl.innerHTML = '';
    DATA.chapters.forEach((ch, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-nav-btn';
      if (state.visited.includes(idx) && idx !== state.currentChapter) {
        btn.classList.add('visited');
      }
      if (idx === state.currentChapter) {
        btn.setAttribute('aria-current', 'step');
      }
      btn.innerHTML = `<span class="chapter-dot">${ch.num}</span><span>${ch.short}</span>`;
      btn.addEventListener('click', () => {
        goToChapter(idx, true);
        closeMobileMenu();
      });
      li.appendChild(btn);
      chapterListEl.appendChild(li);
    });
  }

  function goToChapter(index, scrollTop) {
    const clamped = Math.max(0, Math.min(DATA.chapters.length - 1, index));
    state.currentChapter = clamped;
    if (!state.visited.includes(clamped)) {
      state.visited.push(clamped);
    }
    saveState();

    chapterSections.forEach((sec, i) => {
      sec.classList.toggle('active', i === clamped);
    });

    const total = DATA.chapters.length;
    const pct = Math.round(((clamped + 1) / total) * 100);
    progressLabel.textContent = `Chapter ${clamped + 1} of ${total}`;
    progressPercent.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute('aria-valuenow', String(pct));
    footerStep.textContent = `Chapter ${clamped + 1} of ${total} · ${DATA.chapters[clamped].short}`;

    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === total - 1;
    nextBtn.textContent = clamped === total - 1 ? 'You’re All Set! ✨' : 'Next Chapter →';

    renderChapterNav();

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      mainContent.focus({ preventScroll: true });
    }
  }

  prevBtn.addEventListener('click', () => goToChapter(state.currentChapter - 1, true));
  nextBtn.addEventListener('click', () => goToChapter(state.currentChapter + 1, true));

  // Mobile Drawer Controls
  function openMobileMenu() {
    chapterNav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }
  function closeMobileMenu() {
    chapterNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = chapterNav.classList.contains('open');
    if (isOpen) closeMobileMenu();
    else openMobileMenu();
  });
  navClose.addEventListener('click', closeMobileMenu);

  /* ------------------------------------------------------------------------
     2. Chapter 1: Chatbot vs. Muse Toggle
     ------------------------------------------------------------------------ */
  const compareBtns = document.querySelectorAll('[data-compare]');
  const compareOutput = document.getElementById('compare-output');
  const compareCopy = {
    chatbot: '<strong>A regular chatbot</strong> writes out a nice list of recipe ideas and tips—and then stops. You still have to make the grocery list, check everyone’s dietary notes, and send the invites yourself.',
    muse: '<strong>Meta Muse</strong> can turn a saved recipe reel into a grocery list, remember a friend’s dietary preference you mentioned earlier, draft the invites, and pause for your approval before sending or buying anything.'
  };

  compareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-compare');
      compareBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      compareOutput.innerHTML = compareCopy[mode];
    });
  });

  /* ------------------------------------------------------------------------
     3. Chapter 2: Sentinel Approval Simulator
     ------------------------------------------------------------------------ */
  const simTabsEl = document.getElementById('sim-tabs');
  const simTitleEl = document.getElementById('sim-title');
  const simDetailEl = document.getElementById('sim-detail');
  const simFeedbackEl = document.getElementById('sim-feedback');
  const simChoiceBtns = document.querySelectorAll('.sim-choice');
  let activeScenarioIdx = 0;

  function renderSimulator() {
    simTabsEl.innerHTML = '';
    DATA.approvalScenarios.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = 'sim-tab' + (idx === activeScenarioIdx ? ' active' : '');
      btn.setAttribute('aria-selected', String(idx === activeScenarioIdx));
      btn.textContent = `Scenario ${idx + 1}`;
      btn.addEventListener('click', () => {
        activeScenarioIdx = idx;
        renderSimulator();
      });
      simTabsEl.appendChild(btn);
    });

    const sc = DATA.approvalScenarios[activeScenarioIdx];
    simTitleEl.textContent = sc.title;
    simDetailEl.textContent = sc.detail;
    simFeedbackEl.textContent = 'Pick an option above to see what’s safest for a beginner.';
  }

  simChoiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-choice');
      const sc = DATA.approvalScenarios[activeScenarioIdx];
      simFeedbackEl.textContent = sc.feedback[choice];
    });
  });

  /* ------------------------------------------------------------------------
     4. Chapter 3: "Try Saying It" Chat Sandbox
     ------------------------------------------------------------------------ */
  const chatChipsEl = document.getElementById('chat-chips');
  const chatWindowEl = document.getElementById('chat-window');
  let activeChatIdx = 0;

  function renderChatSandbox() {
    chatChipsEl.innerHTML = '';
    DATA.chatExamples.forEach((ex, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = 'chip-btn' + (idx === activeChatIdx ? ' active' : '');
      btn.setAttribute('aria-selected', String(idx === activeChatIdx));
      btn.textContent = ex.label;
      btn.addEventListener('click', () => {
        activeChatIdx = idx;
        renderChatSandbox();
      });
      chatChipsEl.appendChild(btn);
    });

    const ex = DATA.chatExamples[activeChatIdx];
    chatWindowEl.innerHTML = '';
    ex.userLines.forEach((line) => {
      const div = document.createElement('div');
      div.className = 'bubble bubble-user';
      div.textContent = line;
      chatWindowEl.appendChild(div);
    });
    const reply = document.createElement('div');
    reply.className = 'bubble bubble-muse';
    reply.innerHTML = `<strong>Muse:</strong> ${ex.museReply}`;
    chatWindowEl.appendChild(reply);
  }

  /* ------------------------------------------------------------------------
     5. Chapter 4: 5-Step Mental Model Stepper
     ------------------------------------------------------------------------ */
  const stepperBarEl = document.getElementById('stepper-bar');
  const stepperDetailEl = document.getElementById('stepper-detail');
  let activeStepIdx = 0;

  function renderStepper() {
    stepperBarEl.innerHTML = '';
    DATA.mentalModelSteps.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = 'stepper-btn' + (idx === activeStepIdx ? ' active' : '');
      btn.setAttribute('aria-selected', String(idx === activeStepIdx));
      btn.innerHTML = `<span class="stepper-emoji" aria-hidden="true">${item.emoji}</span>${item.step}. ${item.label}`;
      btn.addEventListener('click', () => {
        activeStepIdx = idx;
        renderStepper();
      });
      stepperBarEl.appendChild(btn);
    });

    const item = DATA.mentalModelSteps[activeStepIdx];
    stepperDetailEl.innerHTML = `
      <h3>Step ${item.step}: ${item.label}</h3>
      <p>${item.summary}</p>
      <p><strong>Example:</strong> ${item.example}</p>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Chapter 5: 20 Progressive Use Cases Ladder
     ------------------------------------------------------------------------ */
  const useCaseListEl = document.getElementById('use-case-list');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const savedCounterEl = document.getElementById('saved-counter');
  let activeLevel = 'all';

  const levelNames = {
    1: 'Level 1 · Tiny Helper',
    2: 'Level 2 · Everyday Errand',
    3: 'Level 3 · Personal Project',
    4: 'Level 4 · Ongoing Goal'
  };

  function updateSavedCounter() {
    savedCounterEl.textContent = `Saved to try: ${state.savedUseCases.length} / ${DATA.useCases.length}`;
  }

  function renderUseCases() {
    useCaseListEl.innerHTML = '';
    const filtered = activeLevel === 'all'
      ? DATA.useCases
      : DATA.useCases.filter((u) => String(u.level) === activeLevel);

    filtered.forEach((uc) => {
      const card = document.createElement('article');
      card.className = 'uc-card';

      const isSaved = state.savedUseCases.includes(uc.id);
      const badgeHtml = uc.illustrative
        ? '<span class="badge-illustrative" title="Combines confirmed Muse features into an everyday scenario">Illustrative</span>'
        : '';

      card.innerHTML = `
        <button type="button" class="uc-summary" aria-expanded="false">
          <div>
            <div class="uc-meta">
              <span class="level-tag level-${uc.level}">#${uc.id} · ${levelNames[uc.level]}</span>
              ${badgeHtml}
            </div>
            <span class="uc-title">${uc.title}</span>
            <span class="uc-why">${uc.why}</span>
          </div>
          <span class="uc-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="uc-body">
          <div class="uc-row">
            <strong>What you might say:</strong>
            <div class="uc-quote">${uc.say}</div>
          </div>
          <div class="uc-row">
            <strong>What Muse typically does:</strong> ${uc.does}
          </div>
          <div class="uc-row">
            <strong>What you’re asked to approve:</strong> ${uc.approve}
          </div>
          <div class="uc-row">
            <strong>Try this next:</strong> ${uc.next}
          </div>
          <div class="uc-footer">
            <span class="small-note">Sources: ${uc.sources.join(', ')}</span>
            <button type="button" class="btn-soft small-btn save-uc-btn" aria-pressed="${isSaved}">
              ${isSaved ? '✓ Saved to try' : '+ Save to my try list'}
            </button>
          </div>
        </div>
      `;

      const summaryBtn = card.querySelector('.uc-summary');
      summaryBtn.addEventListener('click', () => {
        const open = card.classList.toggle('open');
        summaryBtn.setAttribute('aria-expanded', String(open));
      });

      const saveBtn = card.querySelector('.save-uc-btn');
      saveBtn.addEventListener('click', () => {
        const idx = state.savedUseCases.indexOf(uc.id);
        if (idx === -1) state.savedUseCases.push(uc.id);
        else state.savedUseCases.splice(idx, 1);
        saveState();
        const nowSaved = state.savedUseCases.includes(uc.id);
        saveBtn.setAttribute('aria-pressed', String(nowSaved));
        saveBtn.textContent = nowSaved ? '✓ Saved to try' : '+ Save to my try list';
        updateSavedCounter();
      });

      useCaseListEl.appendChild(card);
    });
    updateSavedCounter();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLevel = btn.getAttribute('data-level');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderUseCases();
    });
  });

  /* ------------------------------------------------------------------------
     7. Provenance Expandables & Full Source Map
     ------------------------------------------------------------------------ */
  function renderProvenanceSlots() {
    document.querySelectorAll('.provenance-slot').forEach((slot) => {
      const ids = (slot.getAttribute('data-sources') || '').split(',').filter(Boolean);
      const details = document.createElement('details');
      details.className = 'provenance';
      const itemsHtml = ids.map((id) => {
        const s = DATA.sources[id];
        if (!s) return '';
        return `<li><strong>${s.id}</strong> — <a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a> (${s.publisher}, ${s.date})</li>`;
      }).join('');

      details.innerHTML = `
        <summary>🔎 Where these facts come from (${ids.length} dated sources)</summary>
        <ul class="provenance-list">${itemsHtml}</ul>
      `;
      slot.appendChild(details);
    });
  }

  function renderSourceList(container) {
    container.innerHTML = Object.values(DATA.sources).map((s) => `
      <div class="source-item">
        <span class="source-id">${s.id}</span>
        <a href="${s.url}" target="_blank" rel="noopener noreferrer"><strong>${s.title}</strong></a><br>
        <span class="small-note">${s.publisher} · ${s.type} · ${s.date}</span>
      </div>
    `).join('');
  }

  // Sources Modal
  const sourcesModal = document.getElementById('sources-modal');
  const openSourcesBtn = document.getElementById('open-sources-btn');
  const closeSourcesBtn = document.getElementById('close-sources-modal');

  function openSourcesModal() {
    sourcesModal.hidden = false;
    closeSourcesBtn.focus();
  }
  function closeSourcesModal() {
    sourcesModal.hidden = true;
    openSourcesBtn.focus();
  }

  openSourcesBtn.addEventListener('click', openSourcesModal);
  closeSourcesBtn.addEventListener('click', closeSourcesModal);
  sourcesModal.addEventListener('click', (e) => {
    if (e.target === sourcesModal) closeSourcesModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sourcesModal.hidden) closeSourcesModal();
  });

  /* ------------------------------------------------------------------------
     8. Offline Service Worker Registration
     ------------------------------------------------------------------------ */
  const offlineStatus = document.getElementById('offline-status');
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js')
      .then(() => {
        offlineStatus.textContent = '✓ Offline-ready after load';
      })
      .catch(() => {
        offlineStatus.textContent = 'Online reading mode';
      });
  }

  // Initialize everything
  renderProvenanceSlots();
  renderSourceList(document.getElementById('source-map-list'));
  renderSourceList(document.getElementById('modal-source-list'));
  renderSimulator();
  renderChatSandbox();
  renderStepper();
  renderUseCases();
  goToChapter(state.currentChapter, false);
})();
