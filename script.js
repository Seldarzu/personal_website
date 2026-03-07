import translations from './translations.js';

let currentLang = 'tr';

function init() {
    createCursorGlow();
    updateContent();
    setupEventListeners();
    setupIntersectionObserver();
    renderProjects();
}

function createCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

function setupEventListeners() {
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'tr' ? 'en' : 'tr';
        updateContent();
        renderProjects();
    });

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // AJAX Form Submission
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        const data = new FormData(form);
        const t = translations[currentLang];

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                status.textContent = t.contact.success;
                status.className = 'form-status success';
                form.reset();
            } else {
                status.textContent = "Oops! There was a problem.";
                status.className = 'form-status error';
            }
        } catch (error) {
            status.textContent = "Oops! There was a problem.";
            status.className = 'form-status error';
        }
    });
}

function updateContent() {
    const t = translations[currentLang];

    // Update nav links
    document.querySelector('a[href="#home"]').textContent = t.nav.about; // Simplified mapping
    document.querySelector('a[href="#education"]').textContent = t.nav.education;
    document.querySelector('a[href="#experience"]').textContent = t.nav.experience;
    document.querySelector('a[href="#projects"]').textContent = t.nav.projects;
    document.querySelector('a[href="#contact"]').textContent = t.nav.contact;

    // Update Hero
    document.querySelector('#home h1').textContent = t.hero.title;
    document.querySelector('#home p').textContent = t.hero.subtitle;
    document.querySelector('.btn-primary').textContent = t.hero.cta;

    // Update About
    document.querySelector('#about .section-title').textContent = t.about.title;
    document.querySelector('#about .content').textContent = t.about.content;

    // Update Education
    document.querySelector('#education .section-title').textContent = t.education.title;
    const eduList = document.querySelector('.edu-list');
    eduList.innerHTML = t.education.items.map(item => `
        <div class="edu-item">
            <span class="date">${item.date}</span>
            <h3>${item.school}</h3>
            <p>${item.degree}</p>
            ${item.gpa ? `<p>${item.gpa}</p>` : ''}
        </div>
    `).join('');

    // Update Experience
    document.querySelector('#experience .section-title').textContent = t.experience.title;
    const expList = document.querySelector('.exp-list');
    expList.innerHTML = t.experience.items.map(item => `
        <div class="exp-item">
            <span class="date">${item.date}</span>
            <h3>${item.company}</h3>
            <p><strong>${item.role}</strong></p>
            <p>${item.description}</p>
        </div>
    `).join('');

    // Update Project Section Title
    document.querySelector('#projects .section-title').textContent = t.projects.title;

    // Update Contact Section
    document.querySelector('#contact .section-title').textContent = t.contact.title;
    document.querySelector('label[for="name"]').textContent = t.contact.name;
    document.querySelector('label[for="email"]').textContent = t.contact.email;
    document.querySelector('label[for="message"]').textContent = t.contact.message;
    document.querySelector('.btn-submit').textContent = t.contact.send;
    document.querySelector('.social-title').textContent = t.contact.social;

    // Update Button
    document.getElementById('lang-toggle').textContent = currentLang === 'tr' ? 'EN' : 'TR';
}

function renderProjects() {
    const t = translations[currentLang];
    const scrollContainer = document.querySelector('.scroll-container');
    const contactSection = document.getElementById('contact');

    // Remove existing project sections if any
    document.querySelectorAll('.project-section').forEach(el => el.remove());

    // Create new project sections
    t.projects.items.forEach((project, index) => {
        const section = document.createElement('section');
        section.className = 'project-section reveal';
        section.id = `project-${index + 1}`;

        section.innerHTML = `
            <div class="project-container">
                <div class="project-media">
                    [${project.title} Media Placeholder]
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    
                    <div class="project-detail-group">
                        <strong>${t.projects.tech}</strong>
                        <div class="project-tech-tags">
                            ${project.technologies.split(',').map(tech => `<span>${tech.trim()}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="project-detail-group">
                        <strong>${t.projects.problem}</strong>
                        <p style="font-size: 0.95rem; color: var(--text-secondary);">${project.problem_solved}</p>
                    </div>
                    
                    <a href="${project.link}" class="btn-primary" style="padding: 0.7rem 1.5rem; font-size: 0.9rem; margin-top: 1rem; display: inline-block;">
                        ${t.projects.github}
                    </a>
                </div>
            </div>
        `;

        // Insert before contact section
        scrollContainer.insertBefore(section, contactSection);
    });

    // Re-setup observer for newly rendered sections
    setupIntersectionObserver();
}

function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', init);
