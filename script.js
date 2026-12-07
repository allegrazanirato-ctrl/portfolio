/* ============================================
   CONSTRUCTION GRID (Development Only)
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('constructionGrid');
    const gridToggle = document.getElementById('gridToggle');
    const gridSize = 10; // Grid every 10vw/10vh
    
    if (!grid || !gridToggle) return;
    if (window.location.protocol !== 'file:' || new URLSearchParams(window.location.search).get('grid') !== '1') return;

    document.documentElement.classList.add('grid-debug');

    gridToggle.addEventListener('click', function() {
        const isVisible = !grid.hidden;
        grid.hidden = isVisible;
        gridToggle.setAttribute('aria-pressed', String(!isVisible));
        gridToggle.textContent = isVisible ? 'Show grid' : 'Hide grid';
    });

    // Create vertical grid labels (columns - 10vw intervals)
    for (let vw = 0; vw <= 100; vw += gridSize) {
        const label = document.createElement('div');
        label.className = 'grid-label vertical';
        label.textContent = `${vw}vw`;
        label.style.left = `${vw}vw`;
        label.style.top = '0px';
        grid.appendChild(label);
    }
    
    // Create horizontal grid labels (rows - 10vh intervals)
    for (let vh = 0; vh <= 100; vh += gridSize) {
        const label = document.createElement('div');
        label.className = 'grid-label horizontal';
        label.textContent = `${vh}vh`;
        label.style.top = `${vh}vh`;
        label.style.left = '0px';
        grid.appendChild(label);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const groups = document.querySelectorAll('.specialization-group');
    const smallScreen = window.matchMedia('(max-width: 1024px)');
    const sectionIds = {
        'exhibition-projects': 'exhibition-design',
        'art-production-projects': 'art-production',
        'interior-projects': 'interior-design'
    };

    function showSectionFromAddress() {
        const section = window.location.hash.slice(1);
        groups.forEach(function(group) {
            const projects = group.querySelector('.specialization-projects');
            if (sectionIds[projects.id] === section) {
                openGroup(group);
            } else {
                closeGroup(group);
            }
        });
    }

    function updateSectionAddress(section) {
        const url = new URL(window.location.href);
        url.hash = section;
        if (url.href !== window.location.href) {
            window.history.pushState(null, '', url.href);
        }
    }

    function closeGroup(group) {
        const button = group.querySelector('.specialization');
        const projects = group.querySelector('.specialization-projects');
        button.setAttribute('aria-expanded', 'false');
        projects.hidden = true;
        group.classList.remove('is-open');
    }

    function openGroup(group) {
        groups.forEach(closeGroup);
        const button = group.querySelector('.specialization');
        const projects = group.querySelector('.specialization-projects');
        projects.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        group.classList.add('is-open');
    }

    groups.forEach(group => {
        const button = group.querySelector('.specialization');
        const projects = group.querySelector('.specialization-projects');

        button.addEventListener('click', function() {
            const section = sectionIds[projects.id];
            const shouldOpen = projects.hidden || window.location.hash !== `#${section}`;
            if (shouldOpen) {
                openGroup(group);
                updateSectionAddress(section);
            } else {
                closeGroup(group);
                updateSectionAddress('');
            }
        });

        button.addEventListener('pointerenter', function(event) {
            if (event.pointerType === 'mouse') {
                openGroup(group);
            }
        });

        group.addEventListener('pointerleave', function() {
            if (!smallScreen.matches) {
                closeGroup(group);
            }
        });

        group.addEventListener('focusout', function(event) {
            if (!group.contains(event.relatedTarget)) {
                closeGroup(group);
            }
        });

        group.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeGroup(group);
                if (window.location.hash === `#${sectionIds[projects.id]}`) {
                    updateSectionAddress('');
                }
                button.focus();
            }
        });
    });

    document.addEventListener('click', function(event) {
        if (!smallScreen.matches) return;
        if (Array.from(groups).some(group => group.contains(event.target))) return;
        groups.forEach(closeGroup);
        if (Object.values(sectionIds).includes(window.location.hash.slice(1))) {
            updateSectionAddress('');
        }
    });

    showSectionFromAddress();
    window.addEventListener('popstate', showSectionFromAddress);

    if (window.location.protocol === 'file:') {
        document.querySelectorAll('a[href^="projects/"]').forEach(function(link) {
            link.href += 'index.html';
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const bioToggle = document.getElementById('bioToggle');
    const bioPanel = document.getElementById('bioPanel');
    const smallScreen = window.matchMedia('(max-width: 1024px)');

    if (!bioToggle || !bioPanel) return;

    let closeTimer;

    function closeBiography() {
        window.clearTimeout(closeTimer);
        bioPanel.hidden = true;
        bioToggle.setAttribute('aria-expanded', 'false');
        bioToggle.setAttribute('aria-label', 'Open biography');
    }

    function showBiographyFromAddress() {
        if (window.location.hash === '#about') {
            bioPanel.hidden = false;
            bioToggle.setAttribute('aria-expanded', 'true');
            bioToggle.setAttribute('aria-label', 'Close biography');
        } else {
            closeBiography();
        }
    }

    function updateBiographyAddress(open) {
        const url = new URL(window.location.href);
        if (open) {
            url.hash = 'about';
        } else if (url.hash === '#about') {
            url.hash = '';
        }
        if (url.href !== window.location.href) {
            window.history.pushState(null, '', url.href);
        }
    }

    function keepBiographyOpen() {
        window.clearTimeout(closeTimer);
    }

    function scheduleBiographyClose() {
        if (!smallScreen.matches) {
            closeTimer = window.setTimeout(closeBiography, 150);
        }
    }

    bioToggle.addEventListener('click', function() {
        const shouldOpen = bioPanel.hidden;
        bioPanel.hidden = !shouldOpen;
        bioToggle.setAttribute('aria-expanded', String(shouldOpen));
        bioToggle.setAttribute('aria-label', shouldOpen ? 'Close biography' : 'Open biography');
        updateBiographyAddress(shouldOpen);
    });

    [bioToggle, bioPanel].forEach(function(element) {
        element.addEventListener('pointerenter', keepBiographyOpen);
        element.addEventListener('pointerleave', scheduleBiographyClose);
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !bioPanel.hidden) {
            closeBiography();
            updateBiographyAddress(false);
            bioToggle.focus();
        }
    });

    showBiographyFromAddress();
    window.addEventListener('popstate', showBiographyFromAddress);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
