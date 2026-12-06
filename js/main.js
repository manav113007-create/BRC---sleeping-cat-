/* Builders Challenge: page behavior (moved out of index.html) */
(function () {
  // Swap this single URL when your live Loophouse portal link is ready:
  var LOOPHOUSE_REGISTRATION_URL = 'https://loophouse.example.com/builders-challenge/register';

  var TRACKS = [
    { id: 'zkp', cat: 'crypto', title: 'Zero-knowledge proofs', desc: 'Prove things without revealing them.', focusAreas: ['zk-SNARKs / zk-STARKs', 'Private credential verification', 'Anonymous voting & auth'] },
    { id: 'security', cat: 'crypto', title: 'Smart contract security', desc: 'Find, prevent, and fix vulnerabilities.', focusAreas: ['Static & dynamic analyzers', 'Reentrancy & access-control guards', 'Formal verification tooling'] },
    { id: 'defi', cat: 'apps', title: 'DeFi', desc: 'Open finance that anyone can use.', focusAreas: ['Micro-lending & savings', 'Transparent liquidity pools', 'On-chain risk scoring'] },
    { id: 'identity', cat: 'crypto', title: 'Digital identity', desc: 'Self-owned credentials and login.', focusAreas: ['Decentralized identifiers (DID)', 'Verifiable student credentials', 'Passwordless wallet auth'] },
    { id: 'supply', cat: 'apps', title: 'Supply chain', desc: 'Track goods with tamper-proof records.', focusAreas: ['Provenance attestations', 'Cold-chain audit logs', 'Counterfeit verification'] },
    { id: 'health', cat: 'apps', title: 'Healthcare data', desc: 'Share records while protecting privacy.', focusAreas: ['Consent-gated patient records', 'Encrypted diagnostics sharing', 'Audit trails for clinics'] },
    { id: 'voting', cat: 'apps', title: 'Voting and governance', desc: 'Transparent, verifiable decisions.', focusAreas: ['Campus & DAO governance', 'Quadratic voting interfaces', 'Tamper-evident tallying'] },
    { id: 'crosschain', cat: 'crypto', title: 'Cross-chain tools', desc: 'Connect separate blockchains safely.', focusAreas: ['Message verification bridges', 'Unified state queries', 'Multi-chain key management'] },
    { id: 'ownership', cat: 'apps', title: 'Digital ownership', desc: 'NFTs, licenses, and creator rights.', focusAreas: ['Programmable IP licensing', 'Royalty distribution', 'Verifiable digital collectibles'] },
    { id: 'pqc', cat: 'crypto', title: 'Post-quantum crypto', desc: 'Prepare for the next era of security.', focusAreas: ['Lattice-based signatures', 'Quantum-safe key exchange', 'Hybrid migration wrappers'] },
    { id: 'tooling', cat: 'crypto', title: 'Developer tooling', desc: 'Make building on-chain easier.', focusAreas: ['Local testnets & debuggers', 'Gas & ABI visualizers', 'SDKs & starter templates'] },
    { id: 'social', cat: 'apps', title: 'Social good', desc: 'Blockchain for education, aid, and climate.', focusAreas: ['Transparent grant tracking', 'Verified carbon credits', 'Open scholarship distribution'] }
  ];

  var STARS = [
    { left: '6%', top: '12%', size: 4, color: '#ffd24a', duration: '2.2s', delay: '0s', kind: 'pixel' },
    { left: '11%', top: '24%', size: 3, color: '#cfe9ff', duration: '3.1s', delay: '0.7s', kind: 'pixel' },
    { left: '16%', top: '10%', size: 3, color: '#3fd0ff', duration: '2.6s', delay: '1.2s', kind: 'pixel' },
    { left: '21%', top: '34%', size: 4, color: '#ffd24a', duration: '3.4s', delay: '0.4s', kind: 'cross' },
    { left: '28%', top: '14%', size: 3, color: '#cfe9ff', duration: '2.4s', delay: '1.6s', kind: 'pixel' },
    { left: '35%', top: '8%', size: 4, color: '#3fd0ff', duration: '3.8s', delay: '0.9s', kind: 'pixel' },
    { left: '42%', top: '15%', size: 3, color: '#ffd24a', duration: '2.1s', delay: '1.9s', kind: 'pixel' },
    { left: '49%', top: '9%', size: 3, color: '#cfe9ff', duration: '2.9s', delay: '0.3s', kind: 'pixel' },
    { left: '57%', top: '13%', size: 4, color: '#3fd0ff', duration: '3.2s', delay: '1.1s', kind: 'pixel' },
    { left: '64%', top: '8%', size: 3, color: '#ffd24a', duration: '2.5s', delay: '0.6s', kind: 'cross' },
    { left: '71%', top: '17%', size: 3, color: '#cfe9ff', duration: '3.6s', delay: '1.4s', kind: 'pixel' },
    { left: '77%', top: '29%', size: 4, color: '#3fd0ff', duration: '2.3s', delay: '0.2s', kind: 'pixel' },
    { left: '83%', top: '11%', size: 4, color: '#ffd24a', duration: '2.8s', delay: '1.7s', kind: 'pixel' },
    { left: '89%', top: '21%', size: 3, color: '#cfe9ff', duration: '3.3s', delay: '0.8s', kind: 'pixel' },
    { left: '94%', top: '14%', size: 4, color: '#3fd0ff', duration: '2.7s', delay: '1.3s', kind: 'pixel' },
    { left: '8%', top: '42%', size: 3, color: '#ffd24a', duration: '3.0s', delay: '1.5s', kind: 'pixel' },
    { left: '19%', top: '52%', size: 3, color: '#3fd0ff', duration: '2.4s', delay: '0.5s', kind: 'pixel' },
    { left: '81%', top: '44%', size: 3, color: '#ffd24a', duration: '3.5s', delay: '1.0s', kind: 'pixel' },
    { left: '91%', top: '38%', size: 3, color: '#cfe9ff', duration: '2.2s', delay: '1.8s', kind: 'pixel' }
  ];

  var RESOURCES = {
    rulebook: {
      title: 'Rulebook',
      subtitle: 'Official guidelines for Builders Challenge participants',
      items: [
        { heading: 'Individual Participation Only', detail: 'Open to all students competing solo. Each participant registers individually on Loophouse and submits their own project.' },
        { heading: 'Original Work & Open Source', detail: 'All core code, smart contracts, or circuits must be written independently during the build window. Open-source libraries are allowed with attribution.' },
        { heading: 'Judging Rubric', detail: 'Projects are evaluated on Cryptographic/Technical Rigor, Real-World Impact, Security Design, and Live Demo Clarity.' }
      ]
    },
    starter: {
      title: 'Starter guides',
      subtitle: 'Recommended foundations for solo Web3 & cryptography builders',
      items: [
        { heading: 'Zero-Knowledge & Privacy Primer', detail: 'Explore Circom, Noir, and commitment schemes to prove eligibility or state transitions without leaking raw inputs.' },
        { heading: 'Smart Contract Security Checklist', detail: 'Use checks-effects-interactions patterns, role-based access control, and automated test suites before demoing.' },
        { heading: 'Frontend & Wallet Integration', detail: 'Keep user flows fast and legible: clear transaction previews, deterministic error handling, and verifiable receipts.' }
      ]
    },
    community: {
      title: 'Community',
      subtitle: 'Connect with RBU × Blockchain organizers and fellow solo builders',
      items: [
        { heading: 'Builder Lobby & Announcements', detail: 'Join the RBU × Blockchain Discord to get track announcements, Loophouse updates, and kickoff reminders.' },
        { heading: 'Mentor Office Hours', detail: 'Weekly architecture clinics during the build phase to review threat models, proof circuits, and demo scripts.' },
        { heading: 'Demo Day Prep', detail: 'Practice your 4-minute live solo walkthrough with mentors prior to presenting to the final judging panel.' }
      ]
    }
  };

  // Render Hero Starfield
  var starfield = document.getElementById('heroStarfield');
  STARS.forEach(function (s) {
    var el = document.createElement('span');
    el.className = 'pixel-star-blink absolute ' + (s.kind === 'cross' ? 'font-label leading-none select-none' : 'block');
    el.style.left = s.left;
    el.style.top = s.top;
    el.style.animationDuration = s.duration;
    el.style.animationDelay = s.delay;
    if (s.kind === 'cross') {
      el.textContent = '+';
      el.style.color = s.color;
      el.style.fontSize = (s.size * 3) + 'px';
    } else {
      el.style.width = s.size + 'px';
      el.style.height = s.size + 'px';
      el.style.backgroundColor = s.color;
      el.style.boxShadow = '0 0 6px ' + s.color;
    }
    starfield.appendChild(el);
  });

  // Render Track Grid
  var trackGrid = document.getElementById('trackGrid');
  var filterBtns = document.querySelectorAll('.track-filter');
  function renderTracks(filter) {
    trackGrid.innerHTML = '';
    var list = filter === 'all' ? TRACKS : TRACKS.filter(function (t) { return t.cat === filter; });
    list.forEach(function (t, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'text-left h-full bg-surface-container border-[3px] border-outline-subtle p-gutter-lg shadow-[5px_5px_0_#070b2a] flex flex-col justify-between gap-gutter-md transition-colors duration-100 hover:border-primary cursor-pointer group';
      var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
      btn.innerHTML =
        '<div class="flex flex-col gap-gutter-xs w-full">' +
          '<div class="flex items-center justify-between gap-gutter-sm">' +
            '<span class="font-label text-label-sm text-primary tabular-nums">TRACK ' + num + '</span>' +
            '<span class="font-label text-label-md text-primary" aria-hidden="true">↗</span>' +
          '</div>' +
          '<h3 class="font-title text-title-md text-on-secondary"></h3>' +
          '<p class="font-body text-body-md text-on-surface-muted"></p>' +
        '</div>' +
        '<span class="font-label text-label-sm text-on-surface-subtle group-hover:text-primary">Register via Loophouse →</span>';
      btn.querySelector('h3').textContent = t.title;
      btn.querySelector('p').textContent = t.desc;
      btn.addEventListener('click', function () { openPortal(t.title); });
      trackGrid.appendChild(btn);
    });
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.className = active
          ? 'track-filter px-3 py-1.5 font-label text-label-md border-2 border-primary bg-primary text-on-primary whitespace-nowrap shrink-0 cursor-pointer'
          : 'track-filter px-3 py-1.5 font-label text-label-md border-2 border-outline-subtle bg-surface-container text-on-surface hover:border-primary whitespace-nowrap shrink-0 cursor-pointer';
      });
      renderTracks(f);
    });
  });
  renderTracks('all');

  // Screen Switching: Home vs Loophouse Portal
  var homeView = document.getElementById('homeView');
  var portalView = document.getElementById('portalView');
  var headerPortalBtn = document.getElementById('headerPortalBtn');
  var headerPortalBtnLabel = document.getElementById('headerPortalBtnLabel');
  var portalTrackSelect = document.getElementById('portalTrackSelect');
  var portalTrackDesc = document.getElementById('portalTrackDesc');
  var portalTrackFocus = document.getElementById('portalTrackFocus');
  var portalRedirectUrlCode = document.getElementById('portalRedirectUrlCode');
  var portalRedirectLink = document.getElementById('portalRedirectLink');

  TRACKS.forEach(function (t, i) {
    var opt = document.createElement('option');
    opt.value = t.title;
    opt.textContent = (i + 1 < 10 ? '0' : '') + (i + 1) + '. ' + t.title + ' (' + (t.cat === 'crypto' ? 'Crypto & Security' : 'Apps & Impact') + ')';
    portalTrackSelect.appendChild(opt);
  });

  function updatePortalTrack(title) {
    var found = TRACKS.find(function (t) { return t.title === title; }) || TRACKS[0];
    portalTrackSelect.value = found.title;
    portalTrackDesc.textContent = found.desc;
    portalTrackFocus.innerHTML = '<span class="text-primary">Focus areas:</span> ' + found.focusAreas.join(' · ');
    var sep = LOOPHOUSE_REGISTRATION_URL.indexOf('?') !== -1 ? '&' : '?';
    var url = LOOPHOUSE_REGISTRATION_URL + sep + 'track=' + encodeURIComponent(found.title);
    portalRedirectUrlCode.textContent = url;
    portalRedirectLink.href = url;
  }

  function openPortal(trackTitle) {
    updatePortalTrack(trackTitle || TRACKS[0].title);
    homeView.classList.add('hidden');
    portalView.classList.remove('hidden');
    headerPortalBtnLabel.textContent = 'Loophouse Portal';
    headerPortalBtn.classList.remove('bg-primary', 'text-on-primary');
    headerPortalBtn.classList.add('bg-gold', 'text-on-gold');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openHomeSection(sectionId) {
    portalView.classList.add('hidden');
    homeView.classList.remove('hidden');
    headerPortalBtnLabel.textContent = 'Register now ↗';
    headerPortalBtn.classList.remove('bg-gold', 'text-on-gold');
    headerPortalBtn.classList.add('bg-primary', 'text-on-primary');
    if (!sectionId || sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      var target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  portalTrackSelect.addEventListener('change', function (e) {
    updatePortalTrack(e.target.value);
  });

  document.querySelectorAll('[data-open-portal]').forEach(function (el) {
    el.addEventListener('click', function () { openPortal(); });
  });
  headerPortalBtn.addEventListener('click', function () { openPortal(); });
  document.getElementById('backHomeBtn').addEventListener('click', function () { openHomeSection('home'); });

  // Navigation Links & Mobile Drawer
  var mobileDrawer = document.getElementById('mobileMenuDrawer');
  var mobileToggle = document.getElementById('mobileMenuToggle');
  var mobileIcon = document.getElementById('mobileMenuIcon');
  mobileToggle.addEventListener('click', function () {
    var isHidden = mobileDrawer.classList.contains('hidden');
    mobileDrawer.classList.toggle('hidden', !isHidden);
    mobileToggle.setAttribute('aria-expanded', String(isHidden));
    mobileIcon.textContent = isHidden ? 'close' : 'menu';
  });

  document.querySelectorAll('[data-nav], [data-nav-section]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var sec = link.getAttribute('data-nav') || link.getAttribute('data-nav-section');
      mobileDrawer.classList.add('hidden');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileIcon.textContent = 'menu';
      openHomeSection(sec);
    });
  });

  // Copy Buttons
  var copyEmailBtn = document.getElementById('copyEmailBtn');
  copyEmailBtn.addEventListener('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('25lahotims@rbunagpur.in');
      copyEmailBtn.textContent = 'Email copied!';
      setTimeout(function () { copyEmailBtn.textContent = 'Copy email'; }, 2000);
    }
  });

  var copyLinkBtn = document.getElementById('portalCopyLinkBtn');
  copyLinkBtn.addEventListener('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(portalRedirectUrlCode.textContent);
      copyLinkBtn.textContent = 'Link copied!';
      setTimeout(function () { copyLinkBtn.textContent = 'Copy Loophouse link'; }, 2000);
    }
  });

  // Resource Modal
  var resourceModal = document.getElementById('resourceModal');
  var resourceModalTitle = document.getElementById('resourceModalTitle');
  var resourceModalSubtitle = document.getElementById('resourceModalSubtitle');
  var resourceModalItems = document.getElementById('resourceModalItems');

  function closeModal() {
    resourceModal.classList.add('hidden');
  }

  document.querySelectorAll('[data-resource]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-resource');
      var data = RESOURCES[key];
      if (!data) return;
      resourceModalTitle.textContent = data.title;
      resourceModalSubtitle.textContent = data.subtitle;
      resourceModalItems.innerHTML = '';
      data.items.forEach(function (item) {
        var card = document.createElement('div');
        card.className = 'bg-surface-container-low border-2 border-outline-subtle p-gutter-md';
        card.innerHTML = '<h3 class="font-title text-title-md text-primary mb-1"></h3><p class="font-body text-body-md text-on-surface-muted"></p>';
        card.querySelector('h3').textContent = item.heading;
        card.querySelector('p').textContent = item.detail;
        resourceModalItems.appendChild(card);
      });
      resourceModal.classList.remove('hidden');
    });
  });

  document.getElementById('resourceModalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('resourceModalCancelBtn').addEventListener('click', closeModal);
  document.getElementById('resourceModalPortalBtn').addEventListener('click', function () {
    closeModal();
    openPortal();
  });
  resourceModal.addEventListener('click', function (e) {
    if (e.target === resourceModal) closeModal();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();
