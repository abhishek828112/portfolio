/* ==========================================================================
   Abhishek K K - BCA 1st-Year Student Portfolio
   Vanilla JavaScript (Beginner-Friendly & Well-Commented)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year automatically in the footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. RESPONSIVE HAMBURGER NAVIGATION
     ------------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     2. ACTIVE NAVIGATION HIGHLIGHTING & 7. BACK-TO-TOP BUTTON ON SCROLL
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Highlight current active section in navbar
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Show/hide Back-to-Top button
    if (scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll);

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     3. SCROLL-BASED REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     5. TYPING ANIMATION IN HERO SECTION
     ------------------------------------------------------------------------ */
  const typingElement = document.getElementById('typing-text');
  const phrases = [
    'Aspiring Software Developer',
    'Learning C, Python & Web Dev',
    'Problem Solver & Tech Enthusiast',
    'Jain University Undergraduate'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  if (typingElement) {
    typeEffect();
  }

  /* ------------------------------------------------------------------------
     6. DARK / LIGHT MODE TOGGLE
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle');

  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.body.classList.add('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });

  /* ------------------------------------------------------------------------
     HERO RESUME BUTTON ACTION
     ------------------------------------------------------------------------ */
  const resumeBtn = document.getElementById('download-resume-btn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      alert(
        'Resume Placeholder: Save your PDF resume as "Abhishek_KK_Resume.pdf" in your project folder and link it using <a href="Abhishek_KK_Resume.pdf" download> in index.html.'
      );
    });
  }

  /* ------------------------------------------------------------------------
     EDITABLE TECHNICAL SKILLS SECTION (Add / Remove Skills)
     ------------------------------------------------------------------------ */
  const defaultSkills = {
    languages: {
      title: 'Programming Languages',
      items: [
        { name: 'C', level: 'Beginner', percent: 65 },
        { name: 'Python', level: 'Beginner', percent: 60 },
        { name: 'Java', level: 'Currently Learning', percent: 40 },
        { name: 'JavaScript', level: 'Beginner', percent: 55 }
      ]
    },
    web: {
      title: 'Web Development',
      items: [
        { name: 'HTML', level: 'Developing', percent: 75 },
        { name: 'CSS', level: 'Developing', percent: 70 },
        { name: 'JavaScript', level: 'Beginner', percent: 55 }
      ]
    },
    cs: {
      title: 'Computer Science Fundamentals',
      items: [
        { name: 'Data Structures and Algorithms', level: 'Currently Learning', percent: 45 },
        { name: 'Object-Oriented Programming', level: 'Beginner', percent: 50 },
        { name: 'Database Management Systems', level: 'Beginner', percent: 55 },
        { name: 'Computer Networks', level: 'Beginner', percent: 45 },
        { name: 'Operating Systems', level: 'Beginner', percent: 50 }
      ]
    },
    tools: {
      title: 'Tools and Platforms',
      items: [
        { name: 'Git and GitHub', level: 'Beginner', percent: 60 },
        { name: 'VS Code', level: 'Developing', percent: 75 },
        { name: 'MySQL', level: 'Beginner', percent: 55 },
        { name: 'Linux basics', level: 'Beginner', percent: 45 }
      ]
    }
  };

  let skillsData = JSON.parse(localStorage.getItem('bca-skills-data')) || JSON.parse(JSON.stringify(defaultSkills));
  let isEditMode = false;

  const skillsGrid = document.getElementById('skills-grid');
  const toggleEditBtn = document.getElementById('toggle-edit-skills');
  const resetSkillsBtn = document.getElementById('reset-skills-btn');
  const addSkillForm = document.getElementById('add-skill-form');

  function saveSkills() {
    localStorage.setItem('bca-skills-data', JSON.stringify(skillsData));
  }

  function renderSkills() {
    skillsGrid.innerHTML = '';

    Object.keys(skillsData).forEach((catKey) => {
      const category = skillsData[catKey];
      const card = document.createElement('div');
      card.className = 'card skill-category-card';

      let listHTML = `<ul class="skill-list">`;
      if (category.items.length === 0) {
        listHTML += `<li class="skill-item"><small>No skills listed in this category yet.</small></li>`;
      } else {
        category.items.forEach((skill, idx) => {
          const removeBtnHTML = isEditMode
            ? `<button type="button" class="remove-skill-btn" data-cat="${catKey}" data-index="${idx}" title="Remove skill">&times;</button>`
            : '';

          listHTML += `
            <li class="skill-item">
              <div class="skill-item-top">
                <span>${skill.name}</span>
                <div>
                  <span class="skill-level-tag">${skill.level}</span>
                  ${removeBtnHTML}
                </div>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" style="width: ${skill.percent}%;"></div>
              </div>
            </li>
          `;
        });
      }
      listHTML += `</ul>`;

      card.innerHTML = `<h3>${category.title}</h3>${listHTML}`;
      skillsGrid.appendChild(card);
    });

    if (isEditMode) {
      document.querySelectorAll('.remove-skill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-cat');
          const index = Number(btn.getAttribute('data-index'));
          skillsData[cat].items.splice(index, 1);
          saveSkills();
          renderSkills();
        });
      });
    }
  }

  toggleEditBtn.addEventListener('click', () => {
    isEditMode = !isEditMode;
    toggleEditBtn.textContent = isEditMode ? 'Done Editing' : 'Edit Skills';
    addSkillForm.classList.toggle('hidden', !isEditMode);
    resetSkillsBtn.classList.toggle('hidden', !isEditMode);
    renderSkills();
  });

  addSkillForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('new-skill-name');
    const catSelect = document.getElementById('new-skill-category');
    const levelSelect = document.getElementById('new-skill-level');

    const skillName = nameInput.value.trim();
    if (!skillName) return;

    const percentMap = {
      'Currently Learning': 45,
      'Beginner': 60,
      'Developing': 75
    };

    skillsData[catSelect.value].items.push({
      name: skillName,
      level: levelSelect.value,
      percent: percentMap[levelSelect.value] || 55
    });

    saveSkills();
    renderSkills();
    nameInput.value = '';
  });

  resetSkillsBtn.addEventListener('click', () => {
    skillsData = JSON.parse(JSON.stringify(defaultSkills));
    saveSkills();
    renderSkills();
  });

  renderSkills();

  /* ------------------------------------------------------------------------
     ACHIEVEMENTS CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const achievementCards = document.querySelectorAll('.achievement-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-category');

      achievementCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. INTERACTIVE PROJECT LIVE DEMO BUTTONS
     ------------------------------------------------------------------------ */
  const demoButtons = document.querySelectorAll('.demo-alert-btn');
  demoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectName = btn.getAttribute('data-project');
      alert(
        `"${projectName}" Demo Placeholder: Host this project on GitHub Pages or link its local folder here when ready!`
      );
    });
  });

  /* ------------------------------------------------------------------------
     9. CERTIFICATE / PROOF PREVIEW MODAL INTERACTION
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('proof-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const closeModalBtn = document.getElementById('close-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalIssuer = document.getElementById('modal-issuer');
  const modalDate = document.getElementById('modal-date');

  document.querySelectorAll('.view-proof-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.getAttribute('data-title');
      modalIssuer.textContent = `Issued by: ${btn.getAttribute('data-issuer')}`;
      modalDate.textContent = `Date: ${btn.getAttribute('data-date')}`;
      modal.hidden = false;
    });
  });

  function closeModal() {
    modal.hidden = true;
  }

  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION (No Fake Server Submission)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));
    formFeedback.textContent = '';
    formFeedback.className = 'form-feedback';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;

    if (name.length < 2) {
      document.getElementById('name-error').textContent = 'Please enter your name (at least 2 characters).';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (subject.length < 3) {
      document.getElementById('subject-error').textContent = 'Please enter a brief subject.';
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById('message-error').textContent = 'Please enter a message of at least 10 characters.';
      isValid = false;
    }

    if (isValid) {
      formFeedback.classList.add('success');
      formFeedback.innerHTML = `
        <strong>Validation Passed!</strong> Since this is a static frontend website without a backend server, no email was sent automatically. You can send your message directly to <strong>abhishek.kk@example.com</strong>.
      `;
      contactForm.reset();
    }
  });
});
