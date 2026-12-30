/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER — Shared Navigation, Footer, PWA & Toast
   Uses relative paths so it works cleanly on GitHub Pages subpaths.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  const cfg = window.YELLOWTECH_CONFIG || {};
  const b = cfg.brand || {
    name: 'YELLOWTECH & ICT CENTER',
    address: 'Ginga Plaza, Sabongari, Jega, Kebbi State',
    phone: '+234 816 045 2233',
    whatsappNumber: '2348160452233',
    ceoPhone: '08032915882',
    ceoPhoneIntl: '+234 803 291 5882',
    email: 'mjglobaltechnology1@gmail.com',
    managerEmail: 'youngyellowjega@gmail.com',
    linkedin: 'https://linkedin.com/in/mjglobaltech',
    ceo: 'Dr. Mudassir Nasir',
    manager: 'Ibrahim Nasir',
    year: new Date().getFullYear()
  };
  const LOGO_IMG = '<img src="assets/images/brand/logo-mark.png" alt="YELLOWTECH &amp; ICT CENTER Logo"/>';

  const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function activeCls(file) {
    return currentFile === file.toLowerCase() ? ' on' : '';
  }

  window.ytToast = function (msg, dur) {
    let el = document.getElementById('yt-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yt-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._ytToastTimer);
    window._ytToastTimer = setTimeout(() => el.classList.remove('show'), dur || 3200);
  };

  window.ytOpenDrawer = function () {
    const d = document.getElementById('ytDrawer');
    const o = document.getElementById('ytOverlay');
    if (d) d.classList.add('open');
    if (o) o.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  window.ytCloseDrawer = function () {
    const d = document.getElementById('ytDrawer');
    const o = document.getElementById('ytOverlay');
    if (d) d.classList.remove('open');
    if (o) o.classList.remove('show');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.ytCloseDrawer();
  });

  function renderNav() {
    const mount = document.getElementById('yt-nav-mount');
    if (!mount) return;
    mount.innerHTML = `
      <header class="yt-nav">
        <div class="yt-nav-left">
          <button class="yt-hamb" type="button" aria-label="Open menu" onclick="ytOpenDrawer()">
            <span></span><span></span><span></span>
          </button>
          <a href="index.html" class="yt-brand">
            <span class="yt-brand-mark">${LOGO_IMG}</span>
            <span class="yt-brand-text">
              <span class="yt-brand-name">YELLOW<em>TECH</em></span>
              <span class="yt-brand-sub">&amp; ICT Center</span>
            </span>
          </a>
        </div>
        <ul class="yt-nav-links">
          <li><a href="index.html" class="${activeCls('index.html')}">Home</a></li>
          <li><a href="about.html" class="${activeCls('about.html')}">About</a></li>
          <li><a href="services.html" class="${activeCls('services.html')}">Services</a></li>
          <li><a href="training.html" class="${activeCls('training.html')}">Training</a></li>
          <li><a href="team.html" class="${activeCls('team.html')}">Team</a></li>
          <li><a href="gallery.html" class="${activeCls('gallery.html')}">Gallery</a></li>
          <li><a href="contact.html" class="${activeCls('contact.html')}">Contact</a></li>
        </ul>
        <div class="yt-nav-right">
          <a href="login.html" class="yt-btn yt-btn-outline-light yt-btn-sm yt-hide-sm">Student Login</a>
          <a href="register.html" class="yt-btn yt-btn-gold yt-btn-sm">Enroll Now</a>
        </div>
      </header>
      <div class="yt-overlay" id="ytOverlay" onclick="ytCloseDrawer()"></div>
      <aside class="yt-drawer" id="ytDrawer" aria-label="Site navigation">
        <div class="yt-drawer-head">
          <a href="index.html" class="yt-brand">
            <span class="yt-brand-mark">${LOGO_IMG}</span>
            <span class="yt-brand-text">
              <span class="yt-brand-name">YELLOW<em>TECH</em></span>
              <span class="yt-brand-sub">Jega, Kebbi State</span>
            </span>
          </a>
          <button class="yt-drawer-close" type="button" aria-label="Close menu" onclick="ytCloseDrawer()">✕</button>
        </div>
        <div class="yt-drawer-body">
          <div class="yt-drawer-lbl">Main</div>
          <a href="index.html" class="yt-drawer-link${activeCls('index.html')}"><span class="yt-drawer-ico">🏠</span>Home</a>
          <a href="about.html" class="yt-drawer-link${activeCls('about.html')}"><span class="yt-drawer-ico">🏢</span>About Center</a>
          <a href="services.html" class="yt-drawer-link${activeCls('services.html')}"><span class="yt-drawer-ico">💼</span>Services</a>
          <a href="digital-services.html" class="yt-drawer-link${activeCls('digital-services.html')}"><span class="yt-drawer-ico">🪪</span>NIN / BVN / CAC Services</a>
          <a href="agent-portal.html" class="yt-drawer-link${activeCls('agent-portal.html')}"><span class="yt-drawer-ico">💰</span>Agent Portal (Wallet)</a>
          <a href="team.html" class="yt-drawer-link${activeCls('team.html')}"><span class="yt-drawer-ico">👥</span>Leadership &amp; Team</a>
          <a href="ceo.html" class="yt-drawer-link${activeCls('ceo.html')}"><span class="yt-drawer-ico">👨‍🏫</span>Manager Profile</a>
          <div class="yt-drawer-lbl">Academy &amp; Community</div>
          <a href="training.html" class="yt-drawer-link${activeCls('training.html')}"><span class="yt-drawer-ico">🎓</span>Training Programs</a>
          <a href="gallery.html" class="yt-drawer-link${activeCls('gallery.html')}"><span class="yt-drawer-ico">🖼️</span>Gallery</a>
          <a href="chatbot.html" class="yt-drawer-link${activeCls('chatbot.html')}"><span class="yt-drawer-ico">🤖</span>Smart Assistant</a>
          <a href="verify.html" class="yt-drawer-link${activeCls('verify.html')}"><span class="yt-drawer-ico">✅</span>Verify Letter / Ref</a>
          <a href="contact.html" class="yt-drawer-link${activeCls('contact.html')}"><span class="yt-drawer-ico">📞</span>Contact Us</a>
          <div class="yt-drawer-lbl">Student &amp; SIWES Portal</div>
          <a href="register.html" class="yt-drawer-link${activeCls('register.html')}"><span class="yt-drawer-ico">📝</span>Training Registration</a>
          <a href="register.html?track=siwes" class="yt-drawer-link"><span class="yt-drawer-ico">🏫</span>SIWES Registration (₦10,000)</a>
          <a href="login.html" class="yt-drawer-link${activeCls('login.html')}"><span class="yt-drawer-ico">🔑</span>Student / SIWES Login</a>
          <a href="student-dashboard.html" class="yt-drawer-link${activeCls('student-dashboard.html')}"><span class="yt-drawer-ico">📊</span>Student Dashboard</a>
          <div class="yt-drawer-lbl">Administration</div>
          <a href="admin.html" class="yt-drawer-link${activeCls('admin.html')}"><span class="yt-drawer-ico">🛡️</span>Admin Panel</a>
        </div>
        <div class="yt-drawer-foot">
          📞 ${b.phone}<br/>
          📍 ${b.address}
        </div>
      </aside>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById('yt-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="yt-footer">
        <div class="yt-footer-grid">
          <div>
            <a href="index.html" class="yt-brand" style="margin-bottom:.9rem;">
              <span class="yt-brand-mark">${LOGO_IMG}</span>
              <span class="yt-brand-text">
                <span class="yt-brand-name">YELLOW<em>TECH</em></span>
                <span class="yt-brand-sub">&amp; ICT Center</span>
              </span>
            </a>
            <p style="font-size:.86rem;line-height:1.7;max-width:340px;">
              Physical ICT training, SIWES industrial attachment, software engineering, cybersecurity, AI education, and digital services in Jega, Kebbi State.
            </p>
            <p style="font-size:.78rem;color:rgba(255,255,255,.58);margin-top:.75rem;line-height:1.65;">
              CEO &amp; Owner (Yellowtech): <strong style="color:#fff;">${b.ceo}</strong> (<a href="tel:+2348032915882" style="color:var(--yt-gold);">${b.ceoPhone || '08032915882'}</a>)<br/>
              Manager &amp; Instructor · <span style="color:var(--yt-gold);">CEO, MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)</span>: <strong style="color:#fff;">${b.manager}</strong>
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="about.html">About Center</a></li>
              <li><a href="services.html">Our Services</a></li>
              <li><a href="digital-services.html">NIN / BVN / CAC Hub</a></li>
              <li><a href="agent-portal.html">Agent Portal (Wallet)</a></li>
              <li><a href="training.html">Training Programs</a></li>
              <li><a href="team.html">Leadership &amp; Team</a></li>
              <li><a href="gallery.html">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4>Student Portal</h4>
            <ul>
              <li><a href="register.html">Enroll / Register</a></li>
              <li><a href="login.html">Student Login</a></li>
              <li><a href="pending.html">Check Approval Status</a></li>
              <li><a href="student-dashboard.html">Student Dashboard</a></li>
              <li><a href="verify.html">Verify Letter / Ref</a></li>
              <li><a href="chatbot.html">Smart Assistant</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>📍 ${b.address}</li>
              <li><a href="tel:${b.phone.replace(/\s+/g, '')}">📞 ${b.phone}</a></li>
              <li><a href="https://wa.me/${b.whatsappNumber}" target="_blank" rel="noopener">💬 WhatsApp Chat</a></li>
              <li><a href="mailto:${b.email}">✉️ ${b.email}</a></li>
              <li><a href="contact.html">Contact Form →</a></li>
            </ul>
          </div>
        </div>
        <div class="yt-footer-bottom">
          <span>© ${b.year} ${b.name} · Jega, Kebbi State, Nigeria</span>
          <span><a href="admin.html">Admin Portal</a> · <a href="${b.linkedin}" target="_blank" rel="noopener">LinkedIn</a></span>
        </div>
      </footer>
    `;
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('on'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach((el) => obs.observe(el));
  }

  function initPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
      });
    }
    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      let banner = document.getElementById('ytInstallBanner');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'ytInstallBanner';
        banner.className = 'yt-install-banner';
        banner.innerHTML = `
          <div style="font-size:1.5rem;">📲</div>
          <div style="flex:1;">
            <div style="font-family:var(--yt-font-d);font-weight:700;font-size:.88rem;">Install Yellowtech ICT</div>
            <div style="font-size:.72rem;color:rgba(255,255,255,.55);">Quick access &amp; offline support</div>
          </div>
          <button type="button" class="yt-btn yt-btn-gold yt-btn-sm" id="ytInstallBtn">Install</button>
          <button type="button" aria-label="Dismiss" style="background:none;border:none;color:rgba(255,255,255,.5);cursor:pointer;font-size:1rem;" id="ytInstallClose">✕</button>
        `;
        document.body.appendChild(banner);
        document.getElementById('ytInstallClose').onclick = () => banner.classList.remove('show');
        document.getElementById('ytInstallBtn').onclick = async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
          banner.classList.remove('show');
        };
      }
      banner.classList.add('show');
    });
  }

  function initWhatsAppFab() {
    if (document.getElementById('ytWaFab')) return;
    if (currentFile === 'admin.html' || currentFile === 'chatbot.html') return;
    const a = document.createElement('a');
    a.id = 'ytWaFab';
    a.className = 'yt-wa-fab';
    a.href = `https://wa.me/${b.whatsappNumber}?text=${encodeURIComponent('Assalamu Alaikum YELLOWTECH & ICT CENTER, I need assistance.')}`;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Chat on WhatsApp');
    a.innerHTML = '💬<span class="yt-wa-txt">WhatsApp Help</span>';
    document.body.appendChild(a);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    renderFooter();
    initReveal();
    initPWA();
    initWhatsAppFab();
  });
})();
