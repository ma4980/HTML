/* --------------------------------------------------
   AURA Specialty Coffee - Premium Interactive Logic
-------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    initSPARouter();
    initMobileNav();
    initHeaderScroll();
    initProductCarousel();
    initMenuFilter();
    initBlogModals();
    initContactForm();
    initScrollAnimations();
    initHeroFallback();
});

/* --------------------------------------------------
   1. Single Page Application (SPA) Router
-------------------------------------------------- */
function initSPARouter() {
    const navItems = document.querySelectorAll('.nav-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const sections = document.querySelectorAll('.page-section');

    window.navigateToPage = function(pageId) {
        // Hide all sections
        sections.forEach(sec => {
            sec.classList.remove('active');
        });

        // Show targets
        const targetSection = document.getElementById(pageId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'instant' });
        }

        // Update nav items
        updateActiveNavState(pageId);
        
        // Close mobile menu if open
        closeMobileMenu();

        // Re-trigger scroll animations for the new active section
        setTimeout(triggerVisibleAnimations, 50);
    };

    function updateActiveNavState(pageId) {
        navItems.forEach(item => {
            if (item.getAttribute('data-page') === pageId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        mobileNavItems.forEach(item => {
            if (item.getAttribute('data-page') === pageId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Intercept standard navigation link clicks
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && !link.classList.contains('nav-link-logo')) {
                e.preventDefault();
                const pageId = href.substring(1);
                navigateToPage(pageId);
                // Update hash in URL quietly
                history.pushState(null, null, href);
            }
        });
    });

    // Check hash on page load
    const hash = window.location.hash;
    if (hash) {
        const pageId = hash.substring(1);
        const targetSection = document.getElementById(pageId);
        if (targetSection) {
            navigateToPage(pageId);
        }
    }
}

/* --------------------------------------------------
   2. Mobile Drawer Navigation
-------------------------------------------------- */
const drawer = document.querySelector('.mobile-nav-drawer');
const overlay = document.querySelector('.mobile-nav-overlay');

function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const closeBtn = document.querySelector('.drawer-close');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', openMobileMenu);
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMobileMenu);
    }
    if (overlay) {
        overlay.addEventListener('click', closeMobileMenu);
    }
}

function openMobileMenu() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
}

function closeMobileMenu() {
    if (drawer && overlay) {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* --------------------------------------------------
   3. Header Scroll Effect
-------------------------------------------------- */
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* --------------------------------------------------
   4. Hot Sellers Product Carousel
-------------------------------------------------- */
function initProductCarousel() {
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!track || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    
    function getVisibleCardsCount() {
        const width = window.innerWidth;
        if (width <= 768) return 1;
        if (width <= 1024) return 2;
        return 3;
    }

    function updateCarousel() {
        const cards = document.querySelectorAll('.product-card');
        if (cards.length === 0) return;
        
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 30; // Defined in CSS gap
        const visibleCount = getVisibleCardsCount();
        const maxIndex = cards.length - visibleCount;

        // Constraint index
        if (currentIndex < 0) currentIndex = 0;
        if (currentIndex > maxIndex) currentIndex = maxIndex;

        // Shift Track
        const translateX = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${translateX}px)`;

        // Toggle buttons visibility
        prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        nextBtn.style.opacity = currentIndex === maxIndex ? '0.3' : '1';
        nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
    }

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        updateCarousel();
    });

    window.addEventListener('resize', () => {
        currentIndex = 0;
        updateCarousel();
    });

    // Initialize state
    setTimeout(updateCarousel, 150);
}

/* --------------------------------------------------
   5. Menu Category Filter
-------------------------------------------------- */
function initMenuFilter() {
    const tabBtns = document.querySelectorAll('.menu-tab-btn');
    const menuItems = document.querySelectorAll('.menu-item-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active state for tab buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Toggle show class for items with simple delay for smooth fade
            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (category === filter) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.classList.add('show');
                    }, 50);
                } else {
                    item.classList.remove('show');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* --------------------------------------------------
   6. Blog Article Overlays / Modal
-------------------------------------------------- */
const articlesData = {
    'post-1': {
        title: '極致手沖：V60 沖煮參數與黃金水比完全解析',
        meta: '作者：烘豆大師 Jun Wei Liu | 分類：沖煮指南 | 發佈時間：2026.06.15',
        img: 'assets/blog.jpg',
        fallbackImg: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
        content: `
            <p>一杯風味迷人、口感乾淨的手沖單品咖啡，是許多人早晨的靈魂喚醒儀式。今天，AURA 烘豆大師 Jun Wei Liu 將帶領大家一步步拆解精品咖啡的黃金沖煮心法。</p>
            <p><strong>第一步：粉水比的抉擇 (Golden Ratio)</strong><br>
            對於一般手沖，我們推薦使用經典的 <b>1:15</b> 黃金比例。意即 15 克的咖啡粉，搭配 225 克的熱水。如果您偏好風味更濃郁飽滿，可以調成 1:14；若追求更透亮精緻的酸質， 1:16 也是極佳的嘗試。</p>
            <p><strong>第二步：水溫的藝術 (Temperature)</strong><br>
            水溫是影響咖啡萃取率的關鍵。淺焙咖啡豆（如耶加雪菲、瑰夏）建議使用較高的水溫 <b>91°C – 93°C</b>，能有效激發高雅的花果香氣與清脆酸甜；中焙或深焙咖啡豆，則建議降至 <b>86°C – 88°C</b>，能避免過度萃取產生令人不適的焦苦感。</p>
            <p><strong>第三步：三段注水手法 (Three-Pour Method)</strong><br>
            AURA 經典三段沖煮法步驟：<br>
            1. <b>悶蒸 (Bloom)</b>：注入 30 克熱水，均勻潤濕咖啡粉，靜置 35-40 秒。此時新鮮烘焙豆會釋放二氧化碳，像舒芙蕾般鼓起。<br>
            2. <b>第一階段萃取</b>：從中心向外繞圈平穩注水至 130 克。此階段水溫最高，帶出大量花果香與輕盈酸質。<br>
            3. <b>第二階段萃取</b>：待水面緩慢下降，再次注水至 225 克。此階段能帶出豐富的甜感與厚實餘韻。</p>
            <p>最後，記得將咖啡液均勻搖晃混合，靜置 1-2 分鐘，待溫度降至 60°C 左右時，最能品嚐到多層次的精緻風味。祝您沖煮愉快！</p>
        `
    },
    'post-2': {
        title: '探尋尋豆之旅：衣索比亞的「紅櫻桃計畫」與小農關懷',
        meta: '作者：創辦人 Jun Wei Liu | 分類：產地故事 | 發佈時間：2026.06.01',
        img: 'assets/story.jpg',
        fallbackImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
        content: `
            <p>「尋找世界上最純粹乾淨的風味，是 AURA 創立的初衷。」今年春季，我們拜訪了精品咖啡的發源地——衣索比亞。</p>
            <p><strong>什麼是紅櫻桃計畫？(Operation Cherry Red)</strong><br>
            這是一個由荷蘭綠色生豆商與衣索比亞當地產區發起的品質革新運動。傳統採收中，農民往往不論成熟度一併採下咖啡果實。而「紅櫻桃計畫」要求農民<b>100% 手工採收完全成熟、呈現鮮紅色的咖啡櫻桃果實</b>。全熟果實含有最高的糖分與有機酸，這是孕育極致花果甜香的基石。</p>
            <p><strong>小農合作與公平貿易價值</strong><br>
            品質的提升伴隨著回饋。參與此計畫的小農能獲得高於市價 30% 以上的保證收購價格。AURA 親自走訪 Gedeo 產區，發現這痕跡不僅改善了小農家庭的生活水準，更資助了當地小學的建設與乾淨水源系統的架設。</p>
            <p><strong>品嚐土地的低語</strong><br>
            當您品嚐 AURA 本季的主打豆「耶加雪菲 歌迪貝」時，請閉上眼睛感受那清澈的茉莉花香與檸檬清甜。這不僅僅是氣候與土壤（Terroir）的恩賜，更是產地無數小農對土地的敬重，與追求卓越工藝的手工結晶。</p>
        `
    }
};


function initBlogModals() {
    const modal = document.getElementById('blog-modal');
    const modalBody = document.querySelector('.modal-body');
    const closeBtn = document.querySelector('.modal-close');
    const readBtns = document.querySelectorAll('.read-more-btn');

    if (!modal || !modalBody || !closeBtn) return;

    readBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const postId = btn.getAttribute('data-post');
            const data = articlesData[postId];

            if (data) {
                // Inject article HTML contents
                modalBody.innerHTML = `
                    <h2>${data.title}</h2>
                    <div class="article-meta">${data.meta}</div>
                    <img src="${data.img}" alt="${data.title}">
                    <div class="article-content">${data.content}</div>
                `;

                // Display Modal
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

/* --------------------------------------------------
   7. Contact Form Handler & Client-side Validation
-------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('feedback-form');
    const successOverlay = document.querySelector('.form-success-overlay');
    const closeSuccessBtn = document.querySelector('.btn-close-success');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform Validation
        const isNameValid = validateField(document.getElementById('form-name'));
        const isEmailValid = validateEmailField(document.getElementById('form-email'));
        const isMsgValid = validateField(document.getElementById('form-message'));

        if (isNameValid && isEmailValid && isMsgValid) {
            // Show Success Overlay
            if (successOverlay) {
                successOverlay.style.display = 'flex';
            }
        }
    });

    if (closeSuccessBtn && successOverlay) {
        closeSuccessBtn.addEventListener('click', () => {
            successOverlay.style.display = 'none';
            form.reset();
            // Reset floating labels state
            form.querySelectorAll('.input-group').forEach(grp => {
                grp.classList.remove('error');
            });
        });
    }

    // Interactive Real-time Validation Triggers
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.type === 'email') {
                validateEmailField(input);
            } else {
                validateField(input);
            }
        });

        input.addEventListener('input', () => {
            const parent = input.parentElement;
            if (parent.classList.contains('error')) {
                if (input.type === 'email') {
                    if (validateEmail(input.value)) parent.classList.remove('error');
                } else {
                    if (input.value.trim() !== '') parent.classList.remove('error');
                }
            }
        });
    });

    function validateField(input) {
        const parent = input.parentElement;
        if (input.value.trim() === '') {
            parent.classList.add('error');
            return false;
        } else {
            parent.classList.remove('error');
            return true;
        }
    }

    function validateEmailField(input) {
        const parent = input.parentElement;
        if (!validateEmail(input.value)) {
            parent.classList.add('error');
            return false;
        } else {
            parent.classList.remove('error');
            return true;
        }
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
}

/* --------------------------------------------------
   8. Scroll-triggered Entry Animations
-------------------------------------------------- */
function initScrollAnimations() {
    // Scroll triggers using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Register all elements on DOM load
    window.registerScrollObservers = function() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    };

    window.triggerVisibleAnimations = function() {
        const activeSection = document.querySelector('.page-section.active');
        if (!activeSection) return;
        const visibleElements = activeSection.querySelectorAll('.animate-on-scroll');
        visibleElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            // If the element is within viewport threshold, animate it immediately
            if (rect.top < window.innerHeight * 0.95) {
                el.classList.add('visible');
            }
        });
    };

    // Initialize triggers
    registerScrollObservers();
    setTimeout(triggerVisibleAnimations, 250);
}

/* --------------------------------------------------
   9. Hero Background Fallback Handler
-------------------------------------------------- */
function initHeroFallback() {
    const heroBg = document.getElementById('hero-bg-el');
    if (heroBg) {
        const img = new Image();
        img.src = 'assets/hero.jpg';
        img.onerror = () => {
            heroBg.style.backgroundImage = "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop')";
        };
        img.onload = () => {
            heroBg.style.backgroundImage = "url('assets/hero.jpg')";
        };
    }
}
