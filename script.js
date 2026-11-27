const skills = [
    { t: 'Visualisation', level: 45, d: 'Création de supports clairs pour présenter des informations, des résultats ou une idée.', s: [
        ['Microsoft PowerPoint', 'Je structure des diapositives pour présenter un sujet avec une hiérarchie visuelle et un fil conducteur.'],
        ['Microsoft Excel', 'J’organise des données en tableaux et utilise des graphiques simples pour en faciliter la lecture.'],
        ['Canva', 'Je compose des supports visuels en combinant modèles, texte et éléments graphiques.']
    ] },
    { t: 'Automatisation bureautique', level: 78, d: 'Utilisation des outils bureautiques pour produire des documents et automatiser des tâches répétitives.', s: [
        ['Microsoft Office', 'Word, Excel et PowerPoint pour rédiger, analyser des tableaux et préparer des présentations.'],
        ['WPS Office', 'Suite bureautique utilisée pour créer et modifier des documents, feuilles de calcul et présentations.'],
        ['Macros VBA', 'Automatisation de tâches dans les applications Office à l’aide de macros VBA.']
    ] },
    { t: 'Développement web', level: 83, d: 'Création d’interfaces et de fonctionnalités web, des pages aux traitements côté serveur.', s: [
        ['HTML', 'Structure le contenu d’une page avec des titres, sections, formulaires et liens.'],
        ['CSS', 'Mise en page responsive, styles visuels et états interactifs des composants web.'],
        ['JavaScript', 'Ajout du comportement côté navigateur : événements, navigation et mises à jour de l’interface.'],
        ['PHP', 'Traitement côté serveur pour recevoir des données de formulaires et produire des pages dynamiques.'],
        ['React', 'Construction d’interfaces web à partir de composants réutilisables.'],
        ['Algorithmique II', 'Étude d’algorithmes et décomposition de problèmes en étapes exécutables.'],
        ['Git & GitHub', 'Suivi de l’historique du code avec Git et partage de dépôts avec GitHub.']
    ] },
    { t: 'Cybersécurité', level: 67, d: 'Sensibilisation à l’audit et à la protection de systèmes, avec des outils utilisés uniquement dans un cadre autorisé.', s: [
        ['Firewall', 'Étude du rôle d’un pare-feu et des règles qui contrôlent les communications réseau.'],
        ['Nmap', 'Repérage des hôtes actifs, ports accessibles et services exposés dans un laboratoire autorisé.'],
        ['Metasploit', 'Cadre de laboratoire pour comprendre et valider des vulnérabilités de manière contrôlée.'],
        ['Hashcat', 'Évaluation de la résistance de mots de passe à partir de condensats, en environnement autorisé.'],
        ['Nikto', 'Contrôle de configuration et recherche de problèmes courants sur un serveur web de test.'],
    ] },
    { t: 'Administration systèmes & réseaux', level: 52, d: 'Notions d’infrastructure : systèmes, communication entre machines et environnements virtualisés.', s: [
        ['Administration Linux III', 'Matière de formation consacrée à l’administration de systèmes Linux.'],
        ['Windows Server II', 'Matière de formation consacrée à l’administration de serveurs Windows.'],
        ['LAN / WAN', 'Étude des réseaux locaux et étendus et de leurs usages.'],
        ['Cloud Computing', 'Étude des ressources et services informatiques accessibles à la demande sur le cloud.'],
        ['DevOps', 'Découverte des pratiques qui relient développement, automatisation et livraison logicielle.'],
        ['Cisco Packet Tracer', 'Simulation de topologies réseau et observation des échanges entre équipements.'],
        ['VMware', 'Création et gestion de machines virtuelles pour isoler des environnements de travail.'],
        ['VirtualBox', 'Exécution de systèmes invités dans des machines virtuelles pour les exercices.'],
        ['Docker', 'Notions de conteneurisation pour empaqueter une application et ses dépendances.']
    ] },
    { t: 'API REST & données', level: 51, d: 'Échange de données entre applications, tests de requêtes et stockage relationnel.', s: [
        ['API REST', 'Conception d’échanges HTTP organisés autour de ressources et de réponses structurées.'],
        ['Flask', 'Framework Python léger utilisé pour créer des routes et services web.'],
        ['Postman', 'Envoi de requêtes à une API et inspection des codes de réponse et des données renvoyées.'],
        ['Insomnia', 'Organisation et exécution de requêtes HTTP pour explorer et vérifier une API.'],
        ['SQL II', 'Matière de formation sur l’interrogation et la manipulation de bases de données relationnelles.'],
        ['MySQL', 'Système relationnel utilisé pour stocker et interroger les données du projet Amazon-BY-ESS.'],
        ['PostgreSQL', 'Base relationnelle adaptée au stockage structuré et aux requêtes SQL.'],
        ['SQLite', 'Base de données embarquée utilisée par des applications desktop ou des prototypes.']
    ] },
    { t: 'Design', level: 63, d: 'Conception et prototypage d’écrans avant ou pendant l’implémentation d’une interface.', s: [
        ['Figma', 'Création de maquettes d’interface et exploration de parcours utilisateur.'],
        ['Canva', 'Conception rapide de visuels et supports de communication.']
    ] },
    { t: 'Gestion des risques', level: 63, d: 'Repérage de scénarios de risque et réflexion sur les mesures de prévention et de réduction des impacts.', s: [
        ['ISO 2700x', 'Références et principes de gestion de la sécurité de l’information abordés en formation.'],
        ['EBIOS RM', 'Méthode d’analyse des risques permettant de structurer les scénarios et les mesures de traitement.'],
        ['Bow-Tie', 'Représentation des causes, barrières préventives, conséquences et mesures de protection.']
    ] }
];

const projects = [
    { n: 'Pressa — ERP pour pressing', u: 'https://github.com/Alan-ESM/Pressa', d: 'ERP conçu pour centraliser les commandes d’un pressing, suivre leur production, gérer les stocks et piloter les finances en temps réel. Le projet met l’accent sur un accès sécurisé et une gestion utilisable à distance.', t: ['ERP', 'Commandes', 'Production', 'Stocks', 'Finances'], note: 'Projet logiciel — consulter le dépôt pour le détail des fonctions et de la sécurité.' },
    { n: 'Amazon-BY-ESS — plateforme VOD', u: 'https://github.com/Alan-ESM/Amazon-BY-ESS', d: 'Clone pédagogique de service de streaming mêlant catalogue de films, séries, animés, K-dramas et contenus africains, profils, authentification, abonnements et interface d’administration. Le projet combine un site rendu côté serveur et une API REST.', t: ['Java 17', 'Spring Boot', 'Thymeleaf', 'MySQL', 'API REST'], note: 'Prototype pédagogique — stack indiquée d’après la description du projet.', featured: true },
    { n: 'Jarvis', u: 'https://github.com/Alan-ESM/Jarvis', d: 'Application desktop Windows d’assistance IA, avec une architecture modulaire, des fonctions vocales et une interface dédiée.', t: ['IA multi-modèles', 'Commande vocale'], note: 'Projet personnel — consulter le dépôt pour les fonctions disponibles et leur état.' },
    { n: 'API-RESET', u: 'https://github.com/Alan-ESM/API-RESET', d: 'Dépôt d’exercices d’API autour de la gestion d’étudiants et de la détection de faux billets.', b: [['ETD', 'Gestion des étudiants'], ['FB', 'Détection de faux billets']], t: ['API REST', 'Flask', 'Postman'], note: 'Les deux sujets sont accessibles dans leurs branches respectives.' },
    { n: 'Gravity', u: 'https://github.com/Alan-ESM/Gravity', d: 'Jeu endless runner 3D où le joueur change la gravité pour se déplacer dans un univers cyberpunk.', t: ['Unity', 'C#', 'Shaders'], note: 'Projet personnel — consulter le dépôt pour voir les éléments réalisés.' },
    { n: 'Système de réservation', u: 'https://github.com/Alan-ESM/System-de-Reservation', d: 'Site de réservation d’événement avec formulaire, génération de PDF et QR code, et galerie de photos.', t: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Vercel'], note: 'Site suspendu après la fin de l’événement.' },
    { n: 'GestStock', u: 'https://github.com/Alan-ESM/Gest-Stock', d: 'Application console en C pour gérer un inventaire : produits, quantités, opérations et factures.', t: ['C', 'Console'], note: 'Projet académique — vérifier le dépôt pour les détails d’implémentation.' },
    { n: 'Aurea', u: 'https://github.com/Alan-ESM/Aurea', d: 'Éditeur de documents Windows en C# et WPF avec stockage SQLite et fonctions d’édition.', t: ['C#', 'WPF', 'SQLite', 'Gemini'], note: 'Projet en évolution ; sécurité et tests restent à approfondir.' }
];

const skillsGrid = document.getElementById('skillsGrid');
const panel = document.getElementById('skillPanel');
skillsGrid.innerHTML = skills.map(({ t, level, d, s }, c) =>
    `<article class="skill-card hud"><button class="skill-head" data-c="${c}" aria-pressed="false"><i class="fas fa-layer-group" aria-hidden="true"></i><span class="skill-title">${t}</span></button><div class="skill-meter-row"><span class="skill-level-label">Niveau estimé</span><span class="skill-level-value">${level}%</span></div><div class="skill-meter" role="progressbar" aria-label="Niveau estimé : ${t}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}"><span class="skill-fill level-${level}"></span></div></article>`
).join('');

const show = (c, j) => {
    const cat = skills[c];
    const tool = j === undefined ? null : cat.s[j];
    skillsGrid.querySelectorAll('.skill-head[aria-pressed="true"]').forEach(el => el.setAttribute('aria-pressed', 'false'));
    panel.querySelectorAll('.chip[aria-pressed="true"]').forEach(el => el.setAttribute('aria-pressed', 'false'));
    skillsGrid.querySelectorAll('.skill-card.is-active').forEach(el => el.classList.remove('is-active'));
    const categoryButton = skillsGrid.querySelector(`.skill-head[data-c="${c}"]`);
    categoryButton?.setAttribute('aria-pressed', 'true');
    categoryButton?.closest('.skill-card')?.classList.add('is-active');
    panel.innerHTML = `<div class="panel-head"><div><h3>${tool ? tool[0] : cat.t}</h3><span>${cat.t} · niveau estimé ${cat.level}%</span></div></div><p>${tool ? tool[1] : cat.d}</p><div class="skill-detail-list" aria-label="Compétences de ${cat.t}">${cat.s.map(([name], index) => `<button class="chip" data-c="${c}" data-s="${index}" aria-pressed="${index === j}">${name}</button>`).join('')}</div>`;
};

skillsGrid.addEventListener('click', ({ target }) => {
    const button = target.closest('button[data-c]');
    if (button) show(Number(button.dataset.c));
});
panel.addEventListener('click', ({ target }) => {
    const button = target.closest('button[data-c]');
    if (button) show(Number(button.dataset.c), Number(button.dataset.s));
});
document.querySelectorAll('.hero-skill-links a[data-skill]').forEach(link => link.addEventListener('click', () => show(Number(link.dataset.skill))));
show(2);

const profileCard = document.querySelector('.profile-container');
profileCard.addEventListener('pointermove', event => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = profileCard.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    profileCard.style.transform = `perspective(750px) rotateZ(-2deg) rotateX(${-y * 9}deg) rotateY(${x * 10}deg)`;
});
profileCard.addEventListener('pointerleave', () => { profileCard.style.transform = ''; });

const projectsGrid = document.getElementById('projectsGrid');
let projectIndex = 0;
const renderProject = () => {
    const project = projects[projectIndex];
    projectsGrid.innerHTML = `<article class="project-card${project.featured ? ' featured' : ''}" aria-label="Projet ${projectIndex + 1} sur ${projects.length}"><div class="project-index"><span>PROJET ${String(projectIndex + 1).padStart(2, '0')}</span>${project.featured ? '<span class="featured-mark"><i class="fas fa-star" aria-hidden="true"></i> Projet récent</span>' : ''}</div><h3>${project.n}</h3><p>${project.d}</p>${project.note ? `<p class="project-note">${project.note}</p>` : ''}${project.b ? `<div class="branches">${project.b.map(([branch, title]) => `<a class="branch" href="${project.u}/tree/${encodeURIComponent(branch)}" target="_blank" rel="noopener noreferrer"><b>${branch}</b><span>${title}</span></a>`).join('')}</div>` : ''}<div class="tags">${project.t.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>${project.u ? `<a class="project-link" href="${project.u}" target="_blank" rel="noopener noreferrer">Voir le dépôt <span class="sr-only">${project.n}</span></a>` : '<span class="project-link project-link-muted">Prototype pédagogique</span>'}</article>`;
    document.getElementById('projectCount').textContent = `${String(projectIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
    const progress = document.getElementById('projectProgress');
    progress.max = projects.length;
    progress.value = projectIndex + 1;
};
const moveProject = direction => {
    projectIndex = (projectIndex + direction + projects.length) % projects.length;
    renderProject();
};
renderProject();
document.getElementById('projectPrev').addEventListener('click', () => moveProject(-1));
document.getElementById('projectNext').addEventListener('click', () => moveProject(1));
projectsGrid.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') moveProject(1);
    if (event.key === 'ArrowLeft') moveProject(-1);
});
let touchStartX = 0;
projectsGrid.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
projectsGrid.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 55) moveProject(delta < 0 ? 1 : -1);
}, { passive: true });

const navbar = document.getElementById('navbar');
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('primaryMenu');
const setMenu = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    toggle.firstElementChild.className = open ? 'fas fa-xmark' : 'fas fa-bars';
};

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 80), { passive: true });

const reveal = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    reveal.unobserve(target);
}), { threshold: 0.1 });

const sections = document.querySelectorAll('section[id]');
sections.forEach(section => { section.classList.add('fade-in'); reveal.observe(section); });

const links = [...document.querySelectorAll('.nav-links a')];
const spy = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === '#' + target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(section => spy.observe(section));

const themeToggle = document.getElementById('themeToggle');
const applyTheme = theme => {
    document.body.dataset.theme = theme;
    const dark = theme === 'dark';
    themeToggle.innerHTML = `<i class="fas fa-${dark ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
    themeToggle.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
};
let savedTheme = null;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
applyTheme(savedTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));

const pages = [{ id: 'accueil', name: 'Accueil' }, ...[...sections].map(section => ({ id: section.id, name: section.querySelector('.section-name')?.textContent.trim() || section.id }))];
const pageRail = document.createElement('nav');
pageRail.className = 'page-rail';
pageRail.setAttribute('aria-label', 'Navigation entre les pages');
pageRail.innerHTML = pages.map((page, index) => `<a href="#${page.id}" aria-label="Aller à la page ${index + 1} : ${page.name}" title="${page.name}"${index === 0 ? ' class="current" aria-current="page"' : ''}><span></span></a>`).join('');
document.body.append(pageRail);
const pageDots = [...pageRail.querySelectorAll('a')];
const pageObserver = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    const index = pages.findIndex(page => page.id === target.id);
    pageDots.forEach((dot, dotIndex) => {
        dot.classList.toggle('current', dotIndex === index);
        if (dotIndex === index) dot.setAttribute('aria-current', 'page');
        else dot.removeAttribute('aria-current');
    });
}), { threshold: 0.55 });
pageObserver.observe(document.getElementById('accueil'));
sections.forEach(section => pageObserver.observe(section));

const canvas = document.getElementById('ambientField');
const context = canvas.getContext('2d');
const pointer = { x: -1000, y: -1000 };
let particles = [];
const resizeField = () => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const amount = Math.min(75, Math.max(32, Math.floor(innerWidth / 19)));
    particles = Array.from({ length: amount }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .36, vy: (Math.random() - .5) * .36, r: Math.random() * 1.7 + .7 }));
};
const drawField = () => {
    context.clearRect(0, 0, innerWidth, innerHeight);
    const dark = document.body.dataset.theme === 'dark';
    const ink = dark ? '116, 218, 189' : '19, 128, 111';
    particles.forEach((particle, index) => {
        const dx = pointer.x - particle.x;
        const dy = pointer.y - particle.y;
        const distance = Math.hypot(dx, dy);
        if (distance > .1 && distance < 150) { particle.vx -= dx / distance * .006; particle.vy -= dy / distance * .006; }
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= .996;
        particle.vy *= .996;
        if (particle.x < -10) particle.x = innerWidth + 10;
        if (particle.x > innerWidth + 10) particle.x = -10;
        if (particle.y < -10) particle.y = innerHeight + 10;
        if (particle.y > innerHeight + 10) particle.y = -10;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(${ink}, ${distance < 170 ? .78 : .3})`;
        context.fill();
        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex++) {
            const other = particles[otherIndex];
            const link = Math.hypot(particle.x - other.x, particle.y - other.y);
            if (link < 105) {
                context.beginPath();
                context.moveTo(particle.x, particle.y);
                context.lineTo(other.x, other.y);
                context.strokeStyle = `rgba(${ink}, ${(1 - link / 105) * .16})`;
                context.lineWidth = .7;
                context.stroke();
            }
        }
    });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(drawField);
};
addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, { passive: true });
addEventListener('resize', resizeField, { passive: true });
resizeField();
drawField();
