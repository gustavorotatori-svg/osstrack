function initApp() {
    checkAuth();
    setupNavigation();
    renderPage();
}

function checkAuth() {
    const saved = localStorage.getItem('osstrack_user');
    if (saved) {
        const email = saved;
        for (const key in MOCK_DATA.users) {
            if (MOCK_DATA.users[key].email === email) {
                APP_STATE.currentUser = MOCK_DATA.users[key];
                APP_STATE.loggedIn = true;
                break;
            }
        }
    }
}

function setupNavigation() {
    document.addEventListener('click', function(e) {
        const link = e.target.closest('[data-nav]');
        if (link) {
            e.preventDefault();
            const page = link.dataset.nav;
            navigateTo(page);
        }
    });
}

function navigateTo(page, data) {
    APP_STATE.currentPage = page;
    APP_STATE.navData = data;
    renderPage();
    window.scrollTo(0, 0);
}

function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function renderPage() {
    const app = document.getElementById('app');
    if (!isLoggedIn()) {
        const page = APP_STATE.currentPage;
        if (page === 'login' || page === 'signup' || page === 'academy-register') {
            if (page === 'login') app.innerHTML = renderLogin();
            else if (page === 'signup') app.innerHTML = renderSignup();
            else if (page === 'academy-register') app.innerHTML = renderAcademyRegister();
            setupFormHandlers();
            return;
        }
        app.innerHTML = renderLanding();
        setupLandingHandlers();
        return;
    }

    const user = getCurrentUser();
    if (user.role === 'owner') {
        app.innerHTML = renderOwnerShell();
        const page = APP_STATE.currentPage;
        const contentEl = document.getElementById('page-content');
        if (contentEl) {
            if (page === 'owner-dashboard' || page === 'home') contentEl.innerHTML = renderOwnerDashboard();
            else if (page === 'owner-students') contentEl.innerHTML = renderOwnerStudents();
            else if (page === 'owner-professors') contentEl.innerHTML = renderOwnerProfessors();
            else if (page === 'owner-reports') contentEl.innerHTML = renderOwnerReports();
            else if (page === 'owner-settings') contentEl.innerHTML = renderOwnerSettings();
            else if (page === 'owner-evolution') contentEl.innerHTML = renderOwnerEvolution();
            else contentEl.innerHTML = renderOwnerDashboard();
            setupOwnerHandlers();
        }
        setupBottomNav();
    } else if (user.role === 'professor') {
        app.innerHTML = renderProfessorShell();
        const page = APP_STATE.currentPage;
        const contentEl = document.getElementById('page-content');
        if (contentEl) {
            if (page === 'professor-dashboard' || page === 'home') contentEl.innerHTML = renderProfessorDashboard();
            else if (page === 'professor-attendance') contentEl.innerHTML = renderProfessorAttendance();
            else if (page === 'professor-students') contentEl.innerHTML = renderProfessorStudents();
            else if (page === 'professor-classes') contentEl.innerHTML = renderProfessorClasses();
            else contentEl.innerHTML = renderProfessorDashboard();
            setupProfessorHandlers();
        }
        setupBottomNav();
    } else if (user.role === 'aluno') {
        app.innerHTML = renderStudentShell();
        const page = APP_STATE.currentPage;
        const contentEl = document.getElementById('page-content');
        if (contentEl) {
            if (page === 'student-dashboard' || page === 'home') contentEl.innerHTML = renderStudentDashboard();
            else if (page === 'student-checkin') contentEl.innerHTML = renderStudentCheckin();
            else if (page === 'student-evolution') contentEl.innerHTML = renderStudentEvolution();
            else if (page === 'student-history') contentEl.innerHTML = renderStudentHistory();
            else if (page === 'student-ranking') contentEl.innerHTML = renderStudentRanking();
            else if (page === 'student-achievements') contentEl.innerHTML = renderStudentAchievements();
            else if (page === 'student-share') contentEl.innerHTML = renderStudentShare();
            else contentEl.innerHTML = renderStudentDashboard();
            setupStudentHandlers();
        }
        setupBottomNav();
    }
}

function setupFormHandlers() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const result = login(email, password);
            if (result.success) {
                localStorage.setItem('osstrack_user', email);
                showToast('Login realizado com sucesso!');
                APP_STATE.currentPage = 'home';
                renderPage();
            } else {
                showToast(result.error, 'error');
            }
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Conta criada com sucesso! Faça login.', 'success');
            setTimeout(() => navigateTo('login'), 1500);
        });
    }

    const academyForm = document.getElementById('academy-form');
    if (academyForm) {
        academyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Academia cadastrada com sucesso!', 'success');
            setTimeout(() => {
                login('carlos@gbrecife.com', '123456');
                localStorage.setItem('osstrack_user', 'carlos@gbrecife.com');
                navigateTo('home');
            }, 1500);
        });
    }
}

function setupLandingHandlers() {
    document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', function(e) {
            const nav = this.dataset.nav;
            if (nav === 'login' || nav === 'signup') {
                navigateTo(nav);
            }
        });
    });

    document.querySelectorAll('.navbar-links a[href^="#"], .mobile-link[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('href').slice(1);
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    if (mobileBtn && mobileOverlay) {
        mobileBtn.addEventListener('click', () => {
            mobileOverlay.classList.toggle('active');
        });
        mobileOverlay.addEventListener('click', (e) => {
            if (e.target === mobileOverlay) {
                mobileOverlay.classList.remove('active');
            }
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileOverlay.classList.remove('active');
            });
        });
    }
}

function setupBottomNav() {
    const currentPage = APP_STATE.currentPage;
    document.querySelectorAll('.nav-item').forEach(item => {
        const nav = item.dataset.nav;
        if (nav && currentPage.startsWith(nav)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function setupOwnerHandlers() {
    document.querySelectorAll('[data-action="logout"]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('osstrack_user');
            logout();
            navigateTo('home');
        });
    });
}

function setupProfessorHandlers() {
    document.querySelectorAll('[data-action="logout"]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('osstrack_user');
            logout();
            navigateTo('home');
        });
    });

    document.querySelectorAll('.btn-confirm-attendance').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = '✓ Confirmado';
            this.className = 'btn btn-sm btn-primary';
            this.disabled = true;
            showToast('Presença confirmada!', 'success');
        });
    });

    document.querySelectorAll('.btn-reject-attendance').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = this.closest('.student-item');
            if (item) item.style.opacity = '0.4';
            this.textContent = 'Ausente';
            this.className = 'btn btn-sm btn-red';
            this.disabled = true;
            showToast('Presença rejeitada', 'warning');
        });
    });

    document.querySelector('#confirm-all-btn')?.addEventListener('click', function() {
        document.querySelectorAll('.btn-confirm-attendance:not(:disabled)').forEach(btn => {
            btn.textContent = '✓ Confirmado';
            btn.className = 'btn btn-sm btn-primary';
            btn.disabled = true;
        });
        showToast('Todas as presenças confirmadas!', 'success');
    });
}

function setupStudentHandlers() {
    document.querySelectorAll('[data-action="logout"]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('osstrack_user');
            logout();
            navigateTo('home');
        });
    });

    const checkinBtn = document.getElementById('checkin-btn');
    if (checkinBtn) {
        checkinBtn.addEventListener('click', function() {
            const status = this.dataset.status;
            if (status === 'checkin') {
                this.dataset.status = 'pending';
                this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Check-in Feito<br><span style="font-size:10px;font-weight:400;">Aguardando confirmação</span>';
                this.className = 'checkin-btn pending';
                showToast('Check-in realizado! Professor irá confirmar.', 'success');
            }
        });
    }

    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.share;
            const student = MOCK_DATA.students[0];
            const dataUrl = MOCK_DATA.generateShareImage(student, this.dataset.achievement || '');
            const link = document.createElement('a');
            link.download = `osstrack-${type || 'conquista'}.png`;
            link.href = dataUrl;
            link.click();
            showToast('Arte gerada! Compartilhe nas redes 🎉', 'success');
        });
    });
}
