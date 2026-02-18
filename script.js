/* ═══════════════════════════════════════════════════════════════
   GOOGLE ANTI-GRAVITY TRANSLATOR — MAIN JAVASCRIPT
   Handles navigation, file upload, translation simulation,
   contact form validation, and particle animations.
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── DOM References ──────────────────────────────────────────
  const header      = document.getElementById('header');
  const hamburger   = document.getElementById('hamburger');
  const nav         = document.getElementById('nav');
  const navLinks    = document.querySelectorAll('.nav__link');
  const dropzone    = document.getElementById('dropzone');
  const videoInput  = document.getElementById('video-input');
  const browseBtn   = document.getElementById('browse-btn');
  const preview     = document.getElementById('preview');
  const videoPlayer = document.getElementById('video-player');
  const fileName    = document.getElementById('file-name');
  const removeBtn   = document.getElementById('remove-btn');
  const translateBtn= document.getElementById('translate-btn');
  const loader      = document.getElementById('loader');
  const loaderText  = document.getElementById('loader-text');
  const output      = document.getElementById('output');
  const outputText  = document.getElementById('output-text');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const canvas      = document.getElementById('particles-canvas');

  // ── Current uploaded file ───────────────────────────────────
  let currentFile = null;

  // ══════════════════════════════════════════════════════════════
  // 1. HEADER — scroll effect & mobile toggle
  // ══════════════════════════════════════════════════════════════
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  // ── Active nav highlighting on scroll ───────────────────────
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = { root: null, rootMargin: '-40% 0px -60% 0px', threshold: 0 };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, observerOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

  // ══════════════════════════════════════════════════════════════
  // 2. DRAG & DROP — video upload
  // ══════════════════════════════════════════════════════════════
  const ACCEPTED = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/avi'];

  // Click to browse
  browseBtn.addEventListener('click', (e) => { e.stopPropagation(); videoInput.click(); });
  dropzone.addEventListener('click', () => videoInput.click());

  // File input change
  videoInput.addEventListener('change', (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
  });

  // Drag events
  ['dragenter', 'dragover'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.add('drag-over'); });
  });
  ['dragleave', 'drop'].forEach(evt => {
    dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.remove('drag-over'); });
  });

  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  /**
   * Handle the selected video file:
   * validate type, show preview, enable translate button.
   */
  function handleFile(file) {
    // Validate type
    if (!ACCEPTED.includes(file.type) && !file.name.match(/\.(mp4|mov|avi|webm)$/i)) {
      alert('Please upload a valid video file (MP4, MOV, AVI, or WebM).');
      return;
    }

    currentFile = file;
    const url = URL.createObjectURL(file);

    // Show preview
    videoPlayer.src = url;
    fileName.textContent = file.name;
    dropzone.style.display = 'none';
    preview.style.display = 'block';
    translateBtn.disabled = false;

    // Reset previous output
    output.style.display = 'none';
    outputText.textContent = '';
  }

  // Remove file
  removeBtn.addEventListener('click', () => {
    currentFile = null;
    videoPlayer.src = '';
    videoInput.value = '';
    preview.style.display = 'none';
    dropzone.style.display = 'block';
    translateBtn.disabled = true;
    output.style.display = 'none';
    outputText.textContent = '';
  });

  // ══════════════════════════════════════════════════════════════
  // 3. TRANSLATION SIMULATION
  // ══════════════════════════════════════════════════════════════

  /**
   * Simulated translated paragraphs.
   * In production, replace this with calls to:
   *   - Google Cloud Speech-to-Text (audio → text)
   *   - Google Translate API (source text → English)
   */
  const sampleTranslations = [
    "Good morning, everyone. Thank you for joining today's session on artificial intelligence and its role in modern communication technologies.",
    "Over the past decade, the field of natural language processing has seen remarkable advancements. Machine translation systems have evolved from simple rule-based approaches to sophisticated neural architectures capable of producing near-human-quality translations.",
    "One of the key challenges in multilingual translation is preserving context, tone, and cultural nuances. Our research team has been working extensively on context-aware models that understand not just words, but the intent behind them.",
    "The integration of speech recognition with translation pipelines has opened new possibilities for real-time communication across language barriers. We envision a future where language differences are no longer an obstacle to collaboration.",
    "In this demonstration, we showcase how video content can be processed end-to-end — from audio extraction to speech recognition to translation — providing accessible English transcriptions for global audiences.",
    "Thank you for your attention. We look forward to continuing our mission of making information universally accessible, regardless of the language it was originally created in."
  ];

  translateBtn.addEventListener('click', () => {
    if (!currentFile) return;

    // Hide previous output, show loader
    output.style.display = 'none';
    outputText.textContent = '';
    translateBtn.style.display = 'none';
    loader.style.display = 'flex';

    // Simulate multi-step processing
    const steps = [
      { text: 'Extracting audio from video…', delay: 1500 },
      { text: 'Recognizing speech patterns…', delay: 2000 },
      { text: 'Translating to English…',      delay: 2000 },
      { text: 'Formatting output…',           delay: 1000 }
    ];

    let elapsed = 0;

    steps.forEach((step, i) => {
      setTimeout(() => {
        loaderText.textContent = step.text;
      }, elapsed);
      elapsed += step.delay;
    });

    // After all steps, display the translation
    setTimeout(() => {
      loader.style.display = 'none';
      translateBtn.style.display = 'inline-flex';
      output.style.display = 'block';

      // Type-writer-like paragraph reveal
      sampleTranslations.forEach((para, i) => {
        setTimeout(() => {
          const p = document.createElement('p');
          p.textContent = para;
          p.style.animation = 'fadeSlideUp .5s ease forwards';
          p.style.opacity = '0';
          p.style.marginBottom = '14px';
          outputText.appendChild(p);
          // Scroll to bottom
          outputText.scrollTop = outputText.scrollHeight;
        }, i * 400);
      });
    }, elapsed);
  });

  // ══════════════════════════════════════════════════════════════
  // 4. CONTACT FORM — validation
  // ══════════════════════════════════════════════════════════════
  const nameInput    = document.getElementById('contact-name');
  const emailInput   = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const errorName    = document.getElementById('error-name');
  const errorEmail   = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Reset
    [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('error'));
    [errorName, errorEmail, errorMessage].forEach(el => el.textContent = '');

    // Name
    if (nameInput.value.trim().length < 2) {
      nameInput.classList.add('error');
      errorName.textContent = 'Please enter your full name.';
      valid = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('error');
      errorEmail.textContent = 'Please enter a valid email address.';
      valid = false;
    }

    // Message
    if (messageInput.value.trim().length < 10) {
      messageInput.classList.add('error');
      errorMessage.textContent = 'Message must be at least 10 characters.';
      valid = false;
    }

    if (valid) {
      formSuccess.style.display = 'flex';
      contactForm.reset();
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }
  });

  // Real-time clearing of error state on input
  [nameInput, emailInput, messageInput].forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errSpan = document.getElementById('error-' + el.id.replace('contact-', ''));
      if (errSpan) errSpan.textContent = '';
    });
  });

  // ══════════════════════════════════════════════════════════════
  // 5. PARTICLE CANVAS — floating dots on hero background
  // ══════════════════════════════════════════════════════════════
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

    function resizeCanvas() {
      canvas.width  = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.min(Math.floor(canvas.width * canvas.height / 12000), 80);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 3 + 1.5,
          dx: (Math.random() - 0.5) * 0.4,
          dy: (Math.random() - 0.5) * 0.4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: Math.random() * 0.4 + 0.15
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Move
        p.x += p.dx;
        p.y += p.dy;

        // Wrap around
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
  }

  // ══════════════════════════════════════════════════════════════
  // 6. SCROLL REVEAL — fade-in elements when they enter viewport
  // ══════════════════════════════════════════════════════════════
  const revealElements = document.querySelectorAll(
    '.about__card, .section__title, .section__subtitle, .dropzone, .contact__form'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'revealText .6s ease forwards';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    revealObserver.observe(el);
  });

});
