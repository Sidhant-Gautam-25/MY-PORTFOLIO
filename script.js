document.addEventListener('DOMContentLoaded', () => {
    
    /* 
      ==============================================
      Page Loader
      ============================================== 
    */
    window.addEventListener('load', () => {
        const loader = document.querySelector('.loader-wrapper');
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 500);
    });

    /* 
      ==============================================
      Starfield Background Animation (Space Theme)
      ============================================== 
    */
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let stars = [];
    const numStars = 200;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Star {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.z = Math.random() * canvas.width; // Depth for parallax effect
            this.radius = Math.random() * 1.5;
            this.baseAlpha = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.z -= 0.5; // Move stars towards the viewer
            if (this.z <= 0) {
                this.z = canvas.width;
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
            }
        }

        draw() {
            let x = (this.x - canvas.width / 2) * (canvas.width / this.z) + canvas.width / 2;
            let y = (this.y - canvas.height / 2) * (canvas.width / this.z) + canvas.height / 2;
            let radius = this.radius * (canvas.width / this.z);
            let alpha = this.baseAlpha * (1 - this.z / canvas.width);

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.fill();
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < numStars; i++) {
            stars.push(new Star());
        }
    }

    function animateStars() {
        ctx.fillStyle = 'rgba(5, 8, 16, 0.2)'; // Trail effect
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            star.update();
            star.draw();
        });
        
        requestAnimationFrame(animateStars);
    }

    initStars();
    animateStars();

    /* 
      ==============================================
      Black Hole Interaction (Absorb Light)
      ============================================== 
    */
    const bhWrapper = document.querySelector('.image-wrapper');
    if (bhWrapper) {
        let particleInterval;
        
        bhWrapper.addEventListener('pointerenter', () => {
            particleInterval = setInterval(() => {
                const particle = document.createElement('div');
                particle.className = 'light-particle';
                
                const rect = bhWrapper.getBoundingClientRect();
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const radius = Math.max(cx, cy) + 20;
                
                const angle = Math.random() * Math.PI * 2;
                const startX = cx + radius * Math.cos(angle);
                const startY = cy + radius * Math.sin(angle);
                
                particle.style.setProperty('--startX', `${startX}px`);
                particle.style.setProperty('--startY', `${startY}px`);
                
                bhWrapper.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 800);
            }, 50);
        });
        
        bhWrapper.addEventListener('pointerleave', () => {
            clearInterval(particleInterval);
        });
    }

    /* 
      ==============================================
      Custom Cursor
      ============================================== 
    */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .skill-card, .repo-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('hovering');
            });
        });
    }

    /* 
      ==============================================
      Navbar Scroll Effect & Mobile Menu
      ============================================== 
    */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const menuBtn = document.querySelector('.menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    let isMenuOpen = false;

    menuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if(isMenuOpen) {
            mobileMenu.classList.add('open');
            menuBtn.innerHTML = '<i class="ph ph-x"></i>';
        } else {
            mobileMenu.classList.remove('open');
            menuBtn.innerHTML = '<i class="ph ph-list"></i>';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            isMenuOpen = false;
            menuBtn.innerHTML = '<i class="ph ph-list"></i>';
        });
    });

    /* 
      ==============================================
      Smooth Scrolling & Active Link Highlight
      ============================================== 
    */
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if(targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* 
      ==============================================
      GitHub API Fetch Logic
      ============================================== 
    */
    const githubReposContainer = document.getElementById('github-repos');
    const githubLoader = document.getElementById('github-loader');
    const GITHUB_USERNAME = 'Sidhant-Gautam-25';

    async function fetchGitHubRepos() {
        try {
            const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch repositories');
            }

            const repos = await response.json();
            
            githubLoader.style.display = 'none'; // Hide loader
            
            if (repos.length === 0) {
                githubReposContainer.innerHTML = '<p class="section-subtitle">No public repositories found yet.</p>';
                return;
            }

            repos.forEach(repo => {
                const repoCard = document.createElement('div');
                repoCard.className = 'repo-card reveal';
                
                // Fallback for null descriptions
                const description = repo.description || 'No description provided for this repository.';
                const language = repo.language || 'Code';

                repoCard.innerHTML = `
                    <div class="repo-header">
                        <i class="ph ph-folder-open repo-icon"></i>
                        <h3 class="repo-title">
                            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a>
                        </h3>
                    </div>
                    <p class="repo-desc">${description}</p>
                    <div class="repo-meta">
                        <span><div class="language-color"></div> ${language}</span>
                        <span><i class="ph ph-star"></i> ${repo.stargazers_count}</span>
                        <span><i class="ph ph-git-fork"></i> ${repo.forks_count}</span>
                    </div>
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                        View Code
                    </a>
                `;
                
                githubReposContainer.appendChild(repoCard);
                // Observe newly added cards for scroll reveal
                revealObserver.observe(repoCard);
            });

        } catch (error) {
            console.error('Error fetching GitHub repos:', error);
            githubLoader.style.display = 'none';
            githubReposContainer.innerHTML = `<p class="section-subtitle" style="color: #ff6b6b;">Failed to load projects. Please visit my <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" style="color: var(--accent-color); text-decoration: underline;">GitHub profile</a>.</p>`;
        }
    }

    fetchGitHubRepos();

    /* 
      ==============================================
      Scroll Reveal Animations
      ============================================== 
    */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Just a basic alert for now since we don't have a backend
            alert("Thank you for your message! I will get back to you soon.");
            contactForm.reset();
        });
    }

});
