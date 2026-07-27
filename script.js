//تفعيل الدارك مود
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle-button');

    // نجيب الوضع المحفوظ لو موجود، ولو مفيش نشوف اعدادات الجهاز
    let savedTheme = localStorage.getItem('theme');
    if (!savedTheme) {
        savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    setTheme(savedTheme);

    function setTheme(mode) {
        if (mode === 'dark') {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            const darkNow = html.classList.contains('dark');
            const newMode = darkNow ? 'light' : 'dark';
            setTheme(newMode);
            localStorage.setItem('theme', newMode);
        });
    }

    // —————–– قائمة الاعدادات (السايدبار) —————––
    const settingsBtn = document.getElementById('settings-toggle');
    const sidebar = document.getElementById('settings-sidebar');
    const closeBtn = document.getElementById('close-settings');

    if (settingsBtn && sidebar) {
        settingsBtn.addEventListener('click', function () {
            sidebar.classList.toggle('translate-x-full');
        });
    }

    if (closeBtn && sidebar) {
        closeBtn.addEventListener('click', function () {
            sidebar.classList.add('translate-x-full');
        });
    }

    // اقفل السايدبار لو دوس بره
    document.addEventListener('click', function (e) {
        if (!sidebar) return;
        const isOpen = !sidebar.classList.contains('translate-x-full');
        const clickedInside = sidebar.contains(e.target) || (settingsBtn && settingsBtn.contains(e.target));
        if (isOpen && !clickedInside) {
            sidebar.classList.add('translate-x-full');
        }
    });

    // —————–– تغيير الخط —————––
    const fontButtons = document.querySelectorAll('.font-option');

    function setFont(fontName) {
        document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
        document.body.classList.add('font-' + fontName);

        fontButtons.forEach(function (btn) {
            if (btn.dataset.font === fontName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    fontButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const font = btn.dataset.font;
            setFont(font);
            localStorage.setItem('font', font);
        });
    });

    // —————–– تغيير الالوان —————––
    const colorsGrid = document.getElementById('theme-colors-grid');

    // كل لون هنا هو نفس الالوان بتاعة الموقع (primary / secondary / accent)
    const colors = [
        { id: 'indigo', primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
        { id: 'blue', primary: '#3b82f6', secondary: '#0ea5e9', accent: '#06b6d4' },
        { id: 'green', primary: '#10b981', secondary: '#22c55e', accent: '#84cc16' },
        { id: 'pink', primary: '#ec4899', secondary: '#f43f5e', accent: '#f472b6' },
        { id: 'orange', primary: '#f97316', secondary: '#f59e0b', accent: '#eab308' },
        { id: 'red', primary: '#ef4444', secondary: '#dc2626', accent: '#f87171' },
        { id: 'violet', primary: '#4f46e5', secondary: '#7c3aed', accent: '#a78bfa' },
        { id: 'teal', primary: '#14b8a6', secondary: '#06b6d4', accent: '#22d3ee' }
    ];

    function setColor(color) {
        document.documentElement.style.setProperty('--color-primary', color.primary);
        document.documentElement.style.setProperty('--color-secondary', color.secondary);
        document.documentElement.style.setProperty('--color-accent', color.accent);

        // نعلم على اللون اللي متختار حاليا
        if (colorsGrid) {
            const allSwatches = colorsGrid.children;
            for (let i = 0; i < allSwatches.length; i++) {
                const swatch = allSwatches[i];
                if (swatch.dataset.colorId === color.id) {
                    swatch.classList.add('ring-2', 'ring-primary', 'ring-offset-2');
                } else {
                    swatch.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
                }
            }
        }
    }

    function buildColorsGrid() {
        if (!colorsGrid) return;
        colorsGrid.innerHTML = '';

        colors.forEach(function (color) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'w-12 h-12 rounded-full bg-gradient-to-br ${color.bgClass} border border-slate-300 dark:border-slate-600 hover:scale-110 transition-transform duration-300';
            dot.style.backgroundColor = color.primary;
            dot.dataset.colorId = color.id;
            dot.title = color.id;

            dot.addEventListener('click', function () {
                setColor(color);
                localStorage.setItem('themeColor', color.id);
            });

            colorsGrid.appendChild(dot);
        });
    }

    // —————–– زرار اعادة الضبط —————––
    const resetBtn = document.getElementById('reset-settings');

    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            localStorage.removeItem('theme');
            localStorage.removeItem('font');
            localStorage.removeItem('themeColor');

            setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            setFont('tajawal');
            setColor(colors[0]);
        });
    }

    // نبني الالوان ونحمل اللي كان متحفوظ قبل كده
    buildColorsGrid();

    const savedFont = localStorage.getItem('font') || 'tajawal';
    setFont(savedFont);

    const savedColorId = localStorage.getItem('themeColor');
    const savedColor = colors.find(function (c) { return c.id === savedColorId; }) || colors[0];
    setColor(savedColor);

    // —————–– النافبار —————––
    const nav = document.getElementById('header');

    if (nav) {
        const navContainer = nav.querySelector('.container');
        const navLinks = nav.querySelector('.nav-links');

        if (navContainer && navLinks) {
            const links = navLinks.querySelectorAll('a[role="menuitem"]');

            // مفيش زرار موبايل في الهتمل الاصلي، فعملته هنا بالجافاسكريبت
            const menuBtn = document.createElement('button');
            menuBtn.type = 'button';
            menuBtn.className = 'mobile-menu-btn text-slate-700 dark:text-white';
            menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
            navContainer.appendChild(menuBtn);

            menuBtn.addEventListener('click', function () {
                navLinks.classList.toggle('active');

                if (navLinks.classList.contains('active')) {
                    menuBtn.innerHTML = '<i class="fa-solid fa-xmark text-xl"></i>';
                } else {
                    menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
                }
            });

            // اقفل المنيو لما تدوس على اي لينك
            links.forEach(function (link) {
                link.addEventListener('click', function () {
                    navLinks.classList.remove('active');
                    menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
                });
            });

            // تفعيل اللينك الحالي حسب مكانك في الصفحة
            const sections = [];
            links.forEach(function (link) {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const target = document.querySelector(href);
                    if (target) sections.push(target);
                }
            });

            function highlightActiveLink() {
                let current = sections[0] ? sections[0].id : '';
                const scrollY = window.scrollY + 120;

                sections.forEach(function (section) {
                    if (section.offsetTop <= scrollY) {
                        current = section.id;
                    }
                });

                links.forEach(function (link) {
                    if (link.getAttribute('href') === '#' + current) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }

            window.addEventListener('scroll', highlightActiveLink);
            highlightActiveLink();
        }
    }

    // —————–– زرار الرجوع لفوق —————––
    const topBtn = document.getElementById('scroll-to-top');

    if (topBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                topBtn.classList.remove('opacity-0', 'invisible');
            } else {
                topBtn.classList.add('opacity-0', 'invisible');
            }
        });

        topBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    };