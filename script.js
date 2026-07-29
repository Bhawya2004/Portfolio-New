/* ============================================
   BHAWYA GULATI — PORTFOLIO SCRIPT
   ============================================ */

// ====== NEURAL NETWORK BACKGROUND ======
(function initNeuralBackground() {
  const canvas = document.getElementById('neural-bg');
  const ctx = canvas.getContext('2d');
  let width, height;
  let nodes = [];
  let mouse = { x: -1000, y: -1000 };
  const NODE_COUNT_DESKTOP = 80;
  const NODE_COUNT_MOBILE = 35;
  const CONNECTION_DISTANCE = 180;
  const MOUSE_RADIUS = 200;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function getNodeCount() {
    return window.innerWidth < 768 ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP;
  }

  function createNodes() {
    nodes = [];
    const count = getNodeCount();
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        baseRadius: Math.random() * 2 + 1,
        color: `hsla(${260 + Math.random() * 40}, 80%, 65%, ${0.3 + Math.random() * 0.4})`,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }
  }

  function drawNodes(time) {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DISTANCE) {
          const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw and update nodes
    nodes.forEach((node) => {
      // Mouse interaction
      const mdx = node.x - mouse.x;
      const mdy = node.y - mouse.y;
      const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mDist < MOUSE_RADIUS) {
        const force = (MOUSE_RADIUS - mDist) / MOUSE_RADIUS;
        node.vx += (mdx / mDist) * force * 0.02;
        node.vy += (mdy / mDist) * force * 0.02;
      }

      // Pulse effect
      node.pulsePhase += 0.02;
      node.radius = node.baseRadius + Math.sin(node.pulsePhase) * 0.5;

      // Update position
      node.x += node.vx;
      node.y += node.vy;

      // Damping
      node.vx *= 0.99;
      node.vy *= 0.99;

      // Boundaries
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));

      // Draw node
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();

      // Glow effect
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4);
      gradient.addColorStop(0, `rgba(124, 58, 237, 0.15)`);
      gradient.addColorStop(1, `rgba(124, 58, 237, 0)`);
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    });

    requestAnimationFrame(drawNodes);
  }

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();
  createNodes();
  requestAnimationFrame(drawNodes);
})();


// ====== NAVBAR ======
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const allLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close on link click
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // Active section highlight
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
})();


// ====== SCROLL ANIMATIONS ======
(function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();


// ====== COUNTER ANIMATION ======
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
})();




// ====== CONTACT FORM ======
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<span>Sent! ✓</span>';
    btn.style.background = 'linear-gradient(135deg, #059669 0%, #34d399 100%)';

    setTimeout(() => {
      btn.innerHTML = originalContent;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();


// ====== CHATBOT ======
(function initChatbot() {
  const toggle = document.getElementById('chatbot-toggle');
  const window_ = document.getElementById('chatbot-window');
  const close = document.getElementById('chatbot-close');
  const input = document.getElementById('chatbot-input');
  const send = document.getElementById('chatbot-send');
  const messages = document.getElementById('chatbot-messages');

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    window_.classList.toggle('open');
  });

  close.addEventListener('click', () => {
    window_.classList.remove('open');
  });

  const responses = {
    skills: "Bhawya is skilled in <strong>C++</strong> and <strong>Python</strong>. Web Technologies: <strong>HTML, CSS</strong>. Libraries: <strong>NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn</strong>. Frameworks: <strong>FastAPI, Streamlit, Django, Flask</strong>. Tools: <strong>Git, GitHub, Postman, Linux, Docker</strong>.",
    projects: "Bhawya has built several impressive projects:<br><br>" +
              "1. <strong>Semantic Similarity Detection</strong> — Context-aware sentence matching using Sentence Transformers & VADER. " +
              "[<a href='https://github.com/Bhawya2004/Semantic-Similarity-using-NLP' target='_blank'>GitHub</a> | <a href='https://semantic-similarity-using-nlp-bhawya.streamlit.app/' target='_blank'>Live Demo</a>]<br>" +
              "2. <strong>Expense Tracker</strong> — Secure full-stack budget manager with React, Django & Google OAuth2 PKCE. " +
              "[<a href='https://github.com/Bhawya2004/Expense-Tracker' target='_blank'>GitHub</a> | <a href='https://expense-tracker-ten-tau-46.vercel.app/' target='_blank'>Live Demo</a>]<br>" +
              "3. <strong>Student Dropout Predictor</strong> — 93% accuracy model built with LightGBM, FastAPI & Docker. " +
              "[<a href='https://github.com/Bhawya2004/Student-attendance-System' target='_blank'>GitHub</a>]",
    education: "Bhawya is pursuing a <strong>Bachelor of Technology in Computer Science & Engineering</strong> at " +
               "<strong>Lovely Professional University</strong> (Since Aug 2023) with a CGPA of <strong>7.73</strong>.<br>" +
               "Previously, he completed his Intermediate schooling at <strong>St Clare's Senior Secondary School</strong> (Class XII, 67%) and Matriculation (Class X, 85%).",
    experience: "Bhawya's achievements include:<br><br>" +
                "• <strong>LeetCode Problem Solver</strong>: Solved 190+ problems with a 50+ day streak. " +
                "[<a href='https://leetcode.com/u/bhawyagulati33/' target='_blank'>LeetCode Profile</a>]<br>" +
                "• <strong>LPU University Hackathon</strong>: Collaborated in a team on rapid prototyping. " +
                "[<a href='https://drive.google.com/file/d/19RuSkeF20j6LNPB2YguuxRbcTTweTcbr/view?usp=sharing' target='_blank'>Certificate</a>]<br>" +
                "• <strong>Advitya at IIT Ropar</strong>: Fabricated an RC car control system. " +
                "[<a href='https://drive.google.com/file/d/1y-6Zrn3rMAXu14c_eAQMP37fLfUDFqDC/view?usp=share_link' target='_blank'>Certificate</a>]",
    contact: "You can reach Bhawya via:<br>" +
             "• <strong>Email</strong>: <a href='mailto:bhawyagulati33@gmail.com'>bhawyagulati33@gmail.com</a><br>" +
             "• <strong>LinkedIn</strong>: <a href='https://www.linkedin.com/in/bhawya-gulati/' target='_blank'>linkedin.com/in/bhawya-gulati/</a><br>" +
             "• <strong>GitHub</strong>: <a href='https://github.com/Bhawya2004' target='_blank'>github.com/Bhawya2004</a><br>" +
             "• <strong>Mobile</strong>: <a href='tel:+917037443867'>+91-7037443867</a>",
    certifications: "Bhawya holds these key certifications:<br><br>" +
                    "• <strong>ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM</strong> (Infosys) " +
                    "[<a href='https://drive.google.com/file/d/1mpQLPwBQpTuY6yOzJCS3W7pI2bmQkWQU/view?usp=sharing' target='_blank'>Certificate</a>]<br>" +
                    "• <strong>Build Generative AI Apps and Solutions with No-Code Tools</strong> (Infosys) " +
                    "[<a href='https://drive.google.com/file/d/1P2thQs7VKiRVVIx2QFKOkBRmiNHz0ENK/view?usp=sharing' target='_blank'>Certificate</a>]<br>" +
                    "• <strong>A Guide to Machine Learning with Data Science</strong> (Cipher School) " +
                    "[<a href='https://www.cipherschools.com/certificate/preview?id=689ad19894c24c5a4c609d83' target='_blank'>Certificate</a>]",
    hello: "Hello! 👋 Welcome to Bhawya's portfolio. I am his AI assistant. I can tell you about his skills, projects, education, achievements, certifications, or contact info. What would you like to know?",
    hi: "Hey there! 😊 I'm Bhawya's AI assistant. Ask me about his skills, projects, education, or anything else!",
    default: "I can help you learn about Bhawya's skills, projects, education, achievements, certifications, or contact information. Try asking about any of these topics!"
  };

  function getResponse(text) {
    const lower = text.toLowerCase();
    
    // Guardrails check - enforce portfolio-relevant queries only
    const isGreeting = lower.includes('hello') || lower.includes('hey') || lower.includes('hi') || lower.includes('hola') || lower.includes('who are you') || lower.includes('assistant') || lower.includes('greet') || lower.includes('about bhawya');
    const isSkills = lower.includes('skill') || lower.includes('tech') || lower.includes('tool') || lower.includes('language') || lower.includes('python') || lower.includes('c++') || lower.includes('html') || lower.includes('css') || lower.includes('fastapi') || lower.includes('streamlit') || lower.includes('django') || lower.includes('flask') || lower.includes('docker') || lower.includes('git') || lower.includes('postman');
    const isProjects = lower.includes('project') || lower.includes('work') || lower.includes('build') || lower.includes('built') || lower.includes('similarity') || lower.includes('semantic') || lower.includes('expense') || lower.includes('budget') || lower.includes('tracker') || lower.includes('dropout') || lower.includes('predict');
    const isEducation = lower.includes('edu') || lower.includes('college') || lower.includes('university') || lower.includes('school') || lower.includes('degree') || lower.includes('lpu') || lower.includes('lovely') || lower.includes('st clare') || lower.includes('cgpa') || lower.includes('percentage') || lower.includes('grade') || lower.includes('marks') || lower.includes('matriculation') || lower.includes('intermediate') || lower.includes('10th') || lower.includes('12th');
    const isExperience = lower.includes('experience') || lower.includes('achieve') || lower.includes('leetcode') || lower.includes('hackathon') || lower.includes('rc car') || lower.includes('advitya') || lower.includes('iit') || lower.includes('streak') || lower.includes('problem') || lower.includes('rank') || lower.includes('coding');
    const isContact = lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('mobile') || lower.includes('reach') || lower.includes('connect') || lower.includes('linkedin') || lower.includes('github') || lower.includes('address') || lower.includes('cv') || lower.includes('resume') || lower.includes('profile');
    const isCertifications = lower.includes('cert') || lower.includes('course') || lower.includes('infosys') || lower.includes('cipher');

    if (!isGreeting && !isSkills && !isProjects && !isEducation && !isExperience && !isContact && !isCertifications) {
      return "I am Bhawya's portfolio assistant. I am programmed to only answer questions regarding Bhawya's professional background, skills, education, projects, achievements, and other credentials on his CV. Please ask me about these topics!";
    }

    if (isGreeting) return responses.hello;
    if (isSkills) return responses.skills;
    if (isProjects) return responses.projects;
    if (isEducation) return responses.education;
    if (isExperience) return responses.experience;
    if (isContact) return responses.contact;
    if (isCertifications) return responses.certifications;
    return responses.default;
  }

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `chat-message ${type}`;
    msg.innerHTML = `<span>${text}</span>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  // Create quick replies container and buttons
  const chipsContainer = document.createElement('div');
  chipsContainer.className = 'chatbot-chips';
  window_.insertBefore(chipsContainer, input.parentNode);

  const chipOptions = ['Skills', 'Projects', 'Education', 'Certifications', 'Contact'];

  function renderQuickReplies() {
    chipsContainer.innerHTML = '';
    chipOptions.forEach(option => {
      const chip = document.createElement('div');
      chip.className = 'chat-chip';
      chip.textContent = option;
      chip.addEventListener('click', () => {
        input.value = `Tell me about your ${option.toLowerCase()}`;
        handleSend();
      });
      chipsContainer.appendChild(chip);
    });
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    // Hide quick replies when user sends message
    chipsContainer.style.display = 'none';

    // Simulate typing delay
    setTimeout(() => {
      addMessage(getResponse(text), 'bot');
      chipsContainer.style.display = 'flex';
      renderQuickReplies();
    }, 600);
  }

  send.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // Initial load
  renderQuickReplies();
})();


// ====== SMOOTH SCROLL FOR ANCHORS ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ====== TYPING EFFECT FOR HERO GREETING ======
(function initTypingEffect() {
  const greeting = document.querySelector('.hero-greeting');
  if (!greeting) return;

  const originalText = greeting.textContent;
  greeting.textContent = '';
  greeting.style.opacity = '1';
  greeting.classList.add('visible');

  let i = 0;
  function type() {
    if (i < originalText.length) {
      greeting.textContent += originalText.charAt(i);
      i++;
      setTimeout(type, 80);
    }
  }

  // Start after page load
  setTimeout(type, 800);
})();


// ====== PARALLAX ON HERO IMAGE ======
(function initParallax() {
  const heroImage = document.querySelector('.hero-image-wrapper');
  if (!heroImage || window.innerWidth < 768) return;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    heroImage.style.transform = `translate(${x}px, ${y}px)`;
  });
})();


// ====== RESUME PREVIEW MODAL ======
(function initResumeModal() {
  const downloadBtn = document.getElementById('download-resume');
  const modal = document.getElementById('resume-modal');
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const iframe = modal ? modal.querySelector('iframe') : null;

  if (!downloadBtn || !modal) return;

  function openModal(e) {
    if (e) e.preventDefault();
    if (iframe) {
      iframe.src = "assets/Bhawya_Gulati_CV.pdf#toolbar=0";
    }
    modal.style.display = 'flex';
    setTimeout(() => {
      modal.classList.add('open');
    }, 10);
    document.body.style.overflow = 'hidden'; // Block background scroll
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Restore scroll
    setTimeout(() => {
      modal.style.display = 'none';
      if (iframe) {
        iframe.src = "";
      }
    }, 300);
  }

  downloadBtn.addEventListener('click', openModal);
  if (overlay) overlay.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();
