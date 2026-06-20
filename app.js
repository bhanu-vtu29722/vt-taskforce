document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initThemeToggle();
    initActiveNavObserver();
    initBlogFetch();
    initContactForm();
});

function initHeaderScroll() {
    const header = document.getElementById('site-header');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const navList = mainNav.querySelector('.nav-list');
    if (navList && !mainNav.querySelector('.mobile-cta')) {
        const ctaLi = document.createElement('li');
        ctaLi.className = 'nav-item mobile-cta-item';
        ctaLi.innerHTML = `<a href="#contact" class="btn btn-primary mobile-cta">Get Started Free</a>`;
        navList.appendChild(ctaLi);
        ctaLi.querySelector('a').addEventListener('click', closeMenu);
    }

    function toggleMenu() {
        if (mainNav.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    function openMenu() {
        mainNav.classList.add('open');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', toggleMenu);
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
            closeMenu();
        }
    });
}

function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    const getSavedTheme = () => {
        const localTheme = localStorage.getItem('theme');
        if (localTheme) return localTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const setTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    setTheme(getSavedTheme());

    themeToggleBtn.addEventListener('click', () => {
        const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

function initActiveNavObserver() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = Array.from(navLinks)
        .map(link => {
            const hash = link.getAttribute('href');
            if (hash === '#') return document.getElementById('home');
            return document.querySelector(hash);
        })
        .filter(section => section !== null);

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const targetHref = id === 'home' ? '#' : `#${id}`;
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === targetHref) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));
}

async function initBlogFetch() {
    const loader = document.getElementById('blog-loader');
    const errorAlert = document.getElementById('blog-error');
    const errorMessage = document.getElementById('blog-error-message');
    const retryBtn = document.getElementById('blog-retry-btn');
    const grid = document.getElementById('blog-grid');

    const API_URL = 'https://jsonplaceholder.typicode.com/posts';
    const categories = ['Productivity', 'Collaboration', 'Engineering', 'Marketing', 'Automation', 'Tutorial'];
    const readTimes = ['4 min read', '6 min read', '3 min read', '8 min read', '5 min read', '7 min read'];

    const englishPosts = [
        {
            title: "10 Ways to Boost Your Team's Daily Productivity",
            body: "Discover the ultimate strategies to streamline workflows, eliminate distractions, and optimize team performance using modern task management tools."
        },
        {
            title: "How to Build a Seamless Remote Work Culture",
            body: "Remote work is here to stay. Learn how to foster collaboration, trust, and clear communication channels across global distributed teams."
        },
        {
            title: "Understanding Project Bottlenecks with Analytics",
            body: "Data-driven decisions are key to successful delivery. Learn how to leverage visual dashboards to pinpoint bottlenecks before they delay your launch."
        },
        {
            title: "The Importance of Secure Cloud File Sharing",
            body: "Keeping your company files secure doesn't mean sacrificing speed. Explore best practices for cloud document management and permission controls."
        },
        {
            title: "Mastering Notification Fatigue in the Digital Age",
            body: "With endless chats and pings, focus is harder than ever. Discover how to configure notifications to stay updated without losing your deep focus."
        },
        {
            title: "Automating Repetitive Workflows: A Beginner's Guide",
            body: "Stop wasting hours on manual tasks. Learn how to configure simple automated triggers to update tickets and notify stakeholders instantly."
        }
    ];

    async function fetchPosts() {
        loader.classList.remove('hidden');
        errorAlert.classList.add('hidden');
        grid.classList.add('hidden');
        grid.innerHTML = '';

        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const posts = await response.json();
            renderPosts(posts.slice(0, 6));
            loader.classList.add('hidden');
            grid.classList.remove('hidden');
        } catch (error) {
            console.error(error);
            errorMessage.textContent = 'Unable to load blog articles at this time. Please check your internet connection and try again.';
            loader.classList.add('hidden');
            errorAlert.classList.remove('hidden');
        }
    }

    function renderPosts(posts) {
        posts.forEach((post, index) => {
            const card = document.createElement('article');
            card.className = 'blog-card';
            
            const category = categories[index % categories.length];
            const readTime = readTimes[index % readTimes.length];
            
            const customPost = englishPosts[index % englishPosts.length];
            const titleText = customPost ? customPost.title : post.title;
            const bodyText = customPost ? customPost.body : post.body;
            
            const displayTitle = titleText.length > 50 ? titleText.slice(0, 47) + '...' : titleText;
            const displayBody = bodyText.length > 130 ? bodyText.slice(0, 127) + '...' : bodyText;

            card.innerHTML = `
                <div class="blog-card-meta">
                    <span>${category}</span> &bull; <span>${readTime}</span>
                </div>
                <h3 class="blog-card-title">${displayTitle}</h3>
                <p class="blog-card-body">${displayBody}</p>
                <a href="#blog" class="blog-card-link" aria-label="Read full article: ${titleText}">
                    Read Article 
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            `;
            grid.appendChild(card);
        });
    }

    retryBtn.addEventListener('click', fetchPosts);
    fetchPosts();
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const fieldsContainer = form.querySelector('.form-fields');
    const successContainer = document.getElementById('form-success');
    const resetBtn = document.getElementById('form-reset-btn');
    const submitBtn = document.getElementById('form-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    const inputs = {
        name: document.getElementById('form-name'),
        email: document.getElementById('form-email'),
        message: document.getElementById('form-message')
    };

    const errors = {
        name: document.getElementById('error-name'),
        email: document.getElementById('error-email'),
        message: document.getElementById('error-message')
    };

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const showError = (fieldKey, message) => {
        inputs[fieldKey].parentElement.classList.add('invalid');
        errors[fieldKey].textContent = message;
        inputs[fieldKey].setAttribute('aria-invalid', 'true');
    };

    const clearError = (fieldKey) => {
        inputs[fieldKey].parentElement.classList.remove('invalid');
        errors[fieldKey].textContent = '';
        inputs[fieldKey].setAttribute('aria-invalid', 'false');
    };

    const validateField = (fieldKey) => {
        const value = inputs[fieldKey].value.trim();
        if (!value) {
            showError(fieldKey, `${capitalize(fieldKey)} is required.`);
            return false;
        }
        if (fieldKey === 'email' && !emailRegex.test(value)) {
            showError(fieldKey, 'Please enter a valid email address.');
            return false;
        }
        clearError(fieldKey);
        return true;
    };

    function capitalize(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('blur', () => validateField(key));
        inputs[key].addEventListener('input', () => {
            if (inputs[key].parentElement.classList.contains('invalid')) {
                validateField(key);
            }
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let isFormValid = true;
        Object.keys(inputs).forEach(key => {
            if (!validateField(key)) isFormValid = false;
        });

        if (!isFormValid) {
            const firstInvalid = Object.values(inputs).find(input => 
                input.parentElement.classList.contains('invalid')
            );
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        btnSpinner.classList.remove('hidden');

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            fieldsContainer.classList.add('hidden');
            successContainer.classList.remove('hidden');
            form.reset();
            Object.keys(inputs).forEach(key => clearError(key));
        } catch (error) {
            console.error(error);
        } finally {
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            btnSpinner.classList.add('hidden');
        }
    });

    resetBtn.addEventListener('click', () => {
        successContainer.classList.add('hidden');
        fieldsContainer.classList.remove('hidden');
        inputs.name.focus();
    });
}
