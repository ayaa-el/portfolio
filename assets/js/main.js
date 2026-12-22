/**
 * PORTFOLIO - AYA ELMOTTAKY
 * Script principal : Interactions, Thèmes, Filtres et Modales
 */

if (!window.__AYA_PORTFOLIO_LOADED__) {
  window.__AYA_PORTFOLIO_LOADED__ = true;

  // Données détaillées des projets pour la modale
  const projectsData = {
    aquasmart: {
      title: "AquaSmart — Gestion Intelligente de l'Eau",
      subtitle: "Système de monitoring, détection d'anomalies et optimisation des ressources hydriques",
      category: "IoT & Systèmes Intelligents",
      tags: ["Python", "IoT", "React", "Base de Données", "Dashboard"],
      overview: "AquaSmart est une solution technologique innovante conçue pour répondre aux défis cruciaux de la gestion et de la préservation de l'eau. Le système permet la supervision en temps réel des flux hydriques, la détection précoce des fuites et anomalies, et propose un tableau de bord analytique d'aide à la décision.",
      features: [
        "Collecte et ingestion continue des métriques de consommation (débit, pression, niveaux)",
        "Détection automatisée des anomalies et surconsommations avec notifications instantanées",
        "Tableau de bord interactif avec visualisations graphiques temporelles et indicateurs clés",
        "Rapports automatisés d'économie de ressources et historique d'utilisation"
      ],
      techStack: [
        { name: "Back-End & Logique", detail: "Python pour le traitement des données et algorithmes de détection" },
        { name: "Front-End", detail: "React, JavaScript ES6+, HTML5/CSS3 pour une interface fluide" },
        { name: "Données", detail: "Base de données relationnelle pour l'historisation des flux" },
        { name: "Environnement", detail: "Visual Studio Code, Git" }
      ],
      impact: "Amélioration concrète de l'efficacité hydrique, prévention proactive des pertes et sensibilisation à la gestion éco-responsable des ressources."
    },
    naval: {
      title: "Système de Gestion de Maintenance Navale",
      subtitle: "Solution logicielle GMAO pour la maintenance préventive et curative de flottes maritimes",
      category: "Logiciel & Data",
      tags: ["Java", "PHP", "SQL", "Architecture Logicielle", "GMAO"],
      overview: "Conception et implémentation d'une plateforme d'assistance à la maintenance navale. Cette application permet d'optimiser la disponibilité opérationnelle des navires en centralisant l'historique des interventions, la gestion des équipements critiques et le suivi rigoureux des pièces de rechange.",
      features: [
        "Gestion centralisée du parc d'équipements et composants maritimes avec fiches techniques",
        "Planification des cycles de maintenance préventive selon les heures de fonctionnement",
        "Gestion des bons de travail pour les opérations curatives et affectation aux techniciens",
        "Suivi de l'inventaire des pièces critiques et alertes de réapprovisionnement",
        "Génération de rapports d'inspection et indicateurs de performance (MTBF, MTTR)"
      ],
      techStack: [
        { name: "Langages Applicatifs", detail: "Java / PHP avec structure orientée objet et pattern MVC" },
        { name: "Bases de Données", detail: "SQL avec schémas relationnels optimisés, contraintes d'intégrité et requêtes complexes" },
        { name: "Conception", detail: "Modélisation UML (diagrammes de classes, cas d'utilisation, séquences)" },
        { name: "Outils", detail: "VS Code, Git & GitHub" }
      ],
      impact: "Digitalisation complète des fiches de maintenance papier, réduction drastique des temps d'indisponibilité des navires et meilleure sécurité technique en mer."
    },
    pharmacie: {
      title: "Application de Gestion de Pharmacie",
      subtitle: "Système d'information sécurisé pour la gestion officinale, stocks et ventes",
      category: "Web & Full Stack",
      tags: ["Java / Python", "SQL", "Gestion de Stocks", "UI/UX", "Sécurité"],
      overview: "Application complète de gestion officinale conçue pour fluidifier les opérations courantes d'une pharmacie. Le système gère le cycle de vie complet des médicaments, de la réception fournisseur jusqu'à la délivrance aux patients, tout en garantissant un contrôle précis des péremptions.",
      features: [
        "Gestion des stocks en temps réel avec suivi des lots et alertes automatiques de péremption",
        "Point de vente rapide et intuitif avec calcul automatique, remises et édition de reçus",
        "Module d'enregistrement des ordonnances et gestion des profils patients récurrents",
        "Gestion des commandes fournisseurs et rapprochement des livraisons",
        "Statistiques financières et tableaux des ventes journalières, mensuelles et annuelles"
      ],
      techStack: [
        { name: "Développement", detail: "Java / Python pour la logique métier et les règles de validation" },
        { name: "Données & Persistance", detail: "SQL / SGBD relationnel pour la cohérence transactionnelle" },
        { name: "Interface", detail: "Interface utilisateur moderne, responsive et intuitive pour le personnel" },
        { name: "Conception", detail: "Modèle conceptuel des données (MCD/MLD) normalisé" }
      ],
      impact: "Élimination des erreurs de stock, zéro perte liée aux péremptions non surveillées et gain de temps notable lors du service aux patients."
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialisation des icônes Lucide
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // 2. Gestion du Thème Sombre / Clair
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const html = document.documentElement;

    function initTheme() {
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
      updateThemeIcons();
    }

    function toggleTheme() {
      html.classList.toggle('dark');
      const isDark = html.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcons();
    }

    function updateThemeIcons() {
      const isDark = html.classList.contains('dark');
      const sunIcons = document.querySelectorAll('.theme-icon-sun');
      const moonIcons = document.querySelectorAll('.theme-icon-moon');
      
      sunIcons.forEach(icon => {
        icon.style.display = isDark ? 'block' : 'none';
      });
      moonIcons.forEach(icon => {
        icon.style.display = isDark ? 'none' : 'block';
      });
    }

    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);
    initTheme();

    // 3. Menu Mobile Hamburger
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });

      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
        });
      });
    }

    // 4. Filtrage des Projets
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active', 'bg-indigo-600', 'text-white');
          b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
        });
        btn.classList.add('active', 'bg-indigo-600', 'text-white');
        btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 250);
          }
        });
      });
    });

    // 5. Gestion de la Modale de Projet
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalContent = document.getElementById('modal-body-content');

    window.openProjectModal = function(projectId) {
      const data = projectsData[projectId];
      if (!data || !projectModal || !modalContent) return;

      modalContent.innerHTML = `
        <div class="mb-4">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 mb-2">
            ${data.category}
          </span>
          <h3 class="text-2xl font-bold text-slate-900 dark:text-white">${data.title}</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm mt-1">${data.subtitle}</p>
        </div>

        <div class="flex flex-wrap gap-2 my-4">
          ${data.tags.map(t => `<span class="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">${t}</span>`).join('')}
        </div>

        <div class="space-y-5 text-sm text-slate-600 dark:text-slate-300">
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-indigo-500"></span> Présentation du Projet
            </h4>
            <p class="leading-relaxed">${data.overview}</p>
          </div>

          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-cyan-500"></span> Fonctionnalités Clés
            </h4>
            <ul class="space-y-1.5 pl-4 list-disc">
              ${data.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Architecture & Technologies
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${data.techStack.map(ts => `
                <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
                  <span class="font-semibold text-slate-900 dark:text-white block text-xs">${ts.name}</span>
                  <span class="text-xs text-slate-500 dark:text-slate-400">${ts.detail}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40">
            <h4 class="font-bold text-indigo-900 dark:text-indigo-200 text-xs uppercase tracking-wider mb-1">Impact & Valeur Ajoutée</h4>
            <p class="text-xs text-indigo-800 dark:text-indigo-300">${data.impact}</p>
          </div>
        </div>
      `;

      projectModal.classList.remove('hidden');
      projectModal.classList.add('flex');
      document.body.style.overflow = 'hidden';

      if (window.lucide) window.lucide.createIcons();
    };

    function closeModal() {
      if (!projectModal) return;
      projectModal.classList.add('hidden');
      projectModal.classList.remove('flex');
      document.body.style.overflow = 'auto';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (projectModal) {
      projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
        closeModal();
      }
    });

    // 6. Gestion du Formulaire de Contact avec Toast Notification
    const contactForm = document.getElementById('contact-form');
    const toastNotification = document.getElementById('toast-notification');
    const toastMessage = document.getElementById('toast-message');

    function showToast(message) {
      if (!toastNotification || !toastMessage) return;
      toastMessage.textContent = message;
      toastNotification.classList.remove('hidden', 'translate-y-10', 'opacity-0');
      toastNotification.classList.add('translate-y-0', 'opacity-100');

      setTimeout(() => {
        toastNotification.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => {
          toastNotification.classList.add('hidden');
        }, 300);
      }, 4500);
    }

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span class="inline-block animate-spin mr-2">⟳</span> Envoi en cours...
        `;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          contactForm.reset();
          showToast("✨ Merci pour votre message ! Aya vous répondra dans les plus brefs délais.");
        }, 1000);
      });
    }

    // 7. Bouton Retour en Haut (Back to Top)
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn?.classList.remove('opacity-0', 'pointer-events-none');
        backToTopBtn?.classList.add('opacity-100', 'pointer-events-auto');
      } else {
        backToTopBtn?.classList.add('opacity-0', 'pointer-events-none');
        backToTopBtn?.classList.remove('opacity-100', 'pointer-events-auto');
      }
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // 8. Scroll Spy pour liens de navigation actifs
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      const scrollPosition = window.pageYOffset + 200;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
        }
      });
    });
  });
}
