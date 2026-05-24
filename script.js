document.addEventListener('DOMContentLoaded', function() {
    // Inicializa ícones Lucide
    lucide.createIcons();
    
    // Gera elementos dinâmicos
    generateGridPattern();
    generateAboutGrid();
    generateProjects();
    generateTechStack();
    generateCommunities();
    generateContributionGraph();
    generateRepos();
    
    // Configura ano atual no footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Smooth scroll para links internos
    setupSmoothScroll();
    
    // Anima elementos no scroll
    setupScrollAnimations();
});

// GRID PATTERN GENERATOR

function generateGridPattern() {
    const gridPattern = document.getElementById('gridPattern');
    if (!gridPattern) return;
    
    for (let i = 0; i < 144; i++) {
        const div = document.createElement('div');
        gridPattern.appendChild(div);
    }
}

function generateAboutGrid() {
    const aboutGrid = document.getElementById('aboutGrid');
    if (!aboutGrid) return;
    
    for (let i = 0; i < 64; i++) {
        const div = document.createElement('div');
        aboutGrid.appendChild(div);
    }
}

// PROJECTS DATA & GENERATOR

const projectsData = [
    {
        id: 'climb',
        title: 'Climb.exe - IBM',
        description: 'Jogo digital 16-bit em parceria com a IBM para ensino de IA a jovens por meio de desafios técnicos e éticos.',
        image: 'images/climb-exe.png',
        tech: ['JavaScript', 'Phaser.js', 'Tiled'],
        github: 'https://github.com/vanessacarli/climb-exe',
        demo: null,
        gradient: 'linear-gradient(135deg, #8b5cf6 0%, #b37feb 100%)',
        glowColor: 'rgba(139, 92, 246, 0.4)',
        borderColor: 'rgba(139, 92, 246, 0.2)'
    },
    {
        id: 'banking',
        title: 'Banking System API',
        description: 'API RESTful completa para sistema bancário com autenticação, transações e gestão de contas.',
        image:'images/cubos_academy.png',
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'JWT'],
        github: 'https://github.com/vanessacarli/banking-api',
        demo: null,
        gradient: 'linear-gradient(135deg, #00d4ff 0%, #0ea5e9 100%)',
        glowColor: 'rgba(0, 212, 255, 0.4)',
        borderColor: 'rgba(0, 212, 255, 0.2)'
    }
];

function generateProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;
    
    projectsData.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in-up';
        projectCard.style.animationDelay = `${index * 0.15}s`;
        
        projectCard.innerHTML = `
            <div class="project-image">
                ${project.image ? 
                    `<img src="${project.image}" alt="${project.title}">` :
                    `<div class="project-placeholder" style="background: ${project.gradient}">
                        <i data-lucide="code-2"></i>
                    </div>`
                }
            </div>
            
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            
            <div class="project-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            
            <div class="project-actions">
                ${project.github ? 
                    `<a href="${project.github}" target="_blank" class="project-link">
                        <i data-lucide="github"></i>
                        Código
                    </a>` : ''
                }
                ${project.demo ? 
                    `<a href="${project.demo}" target="_blank" class="project-link">
                        <i data-lucide="external-link"></i>
                        Demo
                    </a>` : ''
                }
            </div>
        `;
        
        // Hover effect
        projectCard.addEventListener('mouseenter', function() {
            this.style.borderColor = project.borderColor.replace('0.2', '0.6');
            this.style.boxShadow = `0 0 40px ${project.glowColor}`;
            
            const title = this.querySelector('.project-title');
            title.style.background = project.gradient;
            title.style.webkitBackgroundClip = 'text';
            title.style.webkitTextFillColor = 'transparent';
        });
        
        projectCard.addEventListener('mouseleave', function() {
            this.style.borderColor = project.borderColor;
            this.style.boxShadow = 'none';
            
            const title = this.querySelector('.project-title');
            title.style.background = 'none';
            title.style.webkitTextFillColor = 'var(--foreground)';
        });
        
        projectsGrid.appendChild(projectCard);
    });
    
    // Reinicializa ícones
    lucide.createIcons();
}

// TECH STACK DATA & GENERATOR

const techStackData = [
    { name: 'JavaScript', icon: 'images/js.png', color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.4)' },
    { name: 'Python', icon: 'images/python.png', color: '#ff0080', glow: 'rgba(255, 0, 128, 0.4)' },
    { name: 'Node.js', icon: 'images/node.png', color: '#00d4ff', glow: 'rgba(0, 212, 255, 0.4)' },
    { name: 'Git', icon: 'images/git.png', color: '#00d4ff', glow: 'rgba(0, 212, 255, 0.4)' },
    { name: 'PostgreSQL', icon: 'images/postgres.png', color: '#ff0080', glow: 'rgba(255, 0, 128, 0.4)' },
    { name: 'Express.js', icon: '⚙️', color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.4)' }
];

function generateTechStack() {
    const techGrid = document.getElementById('techGrid');
    if (!techGrid) return;
    
    techStackData.forEach((tech, index) => {
        const techItem = document.createElement('div');
        techItem.className = 'tech-item fade-in-up';
        techItem.style.animationDelay = `${index * 0.1}s`;
        
        const isImagePath = tech.icon.includes('/');
        const iconContent = isImagePath
            ? `<img src="${tech.icon}" alt="${tech.name}" style="width: 32px; height: 32px;">`
            : tech.icon;

        techItem.innerHTML = `
            <div class="tech-icon" style="background: ${tech.color}20; border: 1px solid ${tech.color}30; font-size: 28px; line-height: 1;">
                ${iconContent}
            </div>
            <div class="tech-name">${tech.name}</div>
        `;
        
        // Hover effect
        techItem.addEventListener('mouseenter', function() {
            this.style.borderColor = tech.color;
            this.style.boxShadow = `0 0 40px ${tech.glow}`;
        });
        
        techItem.addEventListener('mouseleave', function() {
            this.style.borderColor = 'rgba(139, 92, 246, 0.2)';
            this.style.boxShadow = 'none';
        });
        
        techGrid.appendChild(techItem);
    });
}

// COMMUNITIES DATA & GENERATOR

const communitiesData = [
    {
        name: 'Inteli Junior',
        role: 'Membro da Área de Projetos',
        description: 'Empresa júnior focada em soluções tecnológicas e inovação para empresas.',
        color: '#8b5cf6',
        glow: 'rgba(139, 92, 246, 0.4)',
        icon: 'images/logo_ij.png'
    },
    {
        name: 'Inteli Blockchain',
        role: 'Desenvolvedor',
        description: 'Grupo de estudos e projetos focados em tecnologias blockchain e Web3.',
        color: '#00d4ff',
        glow: 'rgba(0, 212, 255, 0.4)',
        icon: 'images/blockas2.png'
    },
    {
        name: 'Quantum',
        role: 'Membro ativo',
        description: 'Grupo de estudos focado em Computação Quântica e suas aplicações.',
        color: '#b37feb',
        glow: 'rgba(179, 127, 235, 0.4)',
        icon: 'images/quantum.png'
    },
    {
        name: 'Mais Meninas na Tecnologia',
        role: 'Mentora',
        description: 'Comunidade que incentiva a participação feminina em tecnologia e inovação.',
        color: '#ff0080',
        glow: 'rgba(255, 0, 128, 0.4)',
        icon: '💜'
    }
];

function generateCommunities() {
    const communitiesGrid = document.getElementById('communitiesGrid');
    if (!communitiesGrid) return;
    
    communitiesData.forEach((community, index) => {
        const communityCard = document.createElement('div');
        communityCard.className = 'community-card fade-in-up';
        communityCard.style.animationDelay = `${index * 0.15}s`;

        const isImagePath = community.icon.includes('/');
        const iconContent = isImagePath
            ? `<img src="${community.icon}" alt="${community.name}" style="width: 32px; height: 32px;">`
            : community.icon;
        
        communityCard.innerHTML = `
            <div class="community-header">
                <div class="community-icon" style="background: ${community.color}20; border: 1px solid ${community.color}40; box-shadow: 0 0 20px ${community.glow};">
                    ${iconContent}
                </div>
                <div class="community-info">
                    <h3>${community.name}</h3>
                    <p class="community-role" style="color: ${community.color};">${community.role}</p>
                </div>
            </div>
            <p class="community-description">${community.description}</p>
            <div class="community-sparkle">
                <i data-lucide="sparkles" style="color: ${community.color};"></i>
            </div>
        `;
        
        // Hover effect
        communityCard.addEventListener('mouseenter', function() {
            this.style.borderColor = community.color;
            this.style.boxShadow = `0 0 40px ${community.glow}`;
        });
        
        communityCard.addEventListener('mouseleave', function() {
            this.style.borderColor = 'rgba(139, 92, 246, 0.2)';
            this.style.boxShadow = 'none';
        });
        
        communitiesGrid.appendChild(communityCard);
    });
    
    // Reinicializa ícones
    lucide.createIcons();
}

// GITHUB CONTRIBUTION GRAPH

function generateContributionGraph() {
    const graph = document.getElementById('contributionGraph');
    if (!graph) return;
    
    const levels = ['#1a1a2e', 'rgba(139, 92, 246, 0.2)', 'rgba(139, 92, 246, 0.4)', 'rgba(139, 92, 246, 0.6)', 'rgba(139, 92, 246, 0.8)'];
    
    for (let i = 0; i < 84; i++) {
        const box = document.createElement('div');
        box.className = 'contribution-box';
        
        const level = Math.floor(Math.random() * 5);
        box.style.backgroundColor = levels[level];
        box.style.border = '1px solid rgba(139, 92, 246, 0.1)';
        box.title = `${level * 2} contribuições`;
        
        graph.appendChild(box);
    }
}

// GITHUB REPOS DATA & GENERATOR

const reposData = [
    {
        name: 'climb-exe',
        description: 'Sistema de gamificação para escalada esportiva',
        language: 'JavaScript',
        languageColor: '#f1e05a',
        stars: 12,
        forks: 3,
        url: 'https://github.com/van-carli/projeto-climb-exe'
    },
    {
        name: 'banking-api',
        description: 'API RESTful para sistema bancário',
        language: 'Python',
        languageColor: '#3572A5',
        stars: 18,
        forks: 5,
        url: 'https://github.com/van-carli/cubos-M5-sistema-pdv-backend'
    }
];

function generateRepos() {
    const reposGrid = document.getElementById('reposGrid');
    if (!reposGrid) return;
    
    reposData.forEach((repo) => {
        const repoCard = document.createElement('a');
        repoCard.href = repo.url;
        repoCard.target = '_blank';
        repoCard.rel = 'noopener noreferrer';
        repoCard.className = 'repo-card';
        
        repoCard.innerHTML = `
            <div class="repo-header">
                <h4 class="repo-name">${repo.name}</h4>
                <i data-lucide="external-link" class="repo-link-icon"></i>
            </div>
            <p class="repo-description">${repo.description}</p>
            <div class="repo-meta">
                <div class="repo-language">
                    <div class="language-dot" style="background-color: ${repo.languageColor};"></div>
                    <span>${repo.language}</span>
                </div>
                <div class="repo-stats">
                    <div class="repo-stat">
                        <i data-lucide="star"></i>
                        <span>${repo.stars}</span>
                    </div>
                    <div class="repo-stat">
                        <i data-lucide="git-fork"></i>
                        <span>${repo.forks}</span>
                    </div>
                </div>
            </div>
        `;
        
        reposGrid.appendChild(repoCard);
    });
    
    // Reinicializa ícones
    lucide.createIcons();
}


// SMOOTH SCROLL


function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


// SCROLL ANIMATIONS


function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observa seções
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}


// UTILITY FUNCTIONS


// Função para adicionar novos projetos dinamicamente
function addProject(project) {
    projectsData.push(project);
    generateProjects();
}

// Função para adicionar novas tecnologias
function addTech(tech) {
    techStackData.push(tech);
    generateTechStack();
}

// Função para adicionar novas comunidades
function addCommunity(community) {
    communitiesData.push(community);
    generateCommunities();
}

// Log de inicialização
console.log('%c🚀 Portfólio Vanessa Carli', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
console.log('%c✨ Desenvolvido com HTML, CSS e JavaScript', 'color: #00d4ff; font-size: 14px;');