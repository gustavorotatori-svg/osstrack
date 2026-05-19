function renderLanding() {
    return `
    <nav class="navbar">
        <a href="#" class="navbar-logo" data-nav="home">
            <div class="logo-icon">🥋</div>
            OssTrack
        </a>
        <div class="navbar-links" id="navbar-links">
            <a href="#features">Recursos</a>
            <a href="#how">Como Funciona</a>
            <a href="#plans">Planos</a>
            <a href="#depoimentos">Depoimentos</a>
        </div>
        <div class="navbar-actions">
            <button class="btn btn-secondary btn-sm" data-nav="login">Entrar</button>
            <button class="btn btn-primary btn-sm" data-nav="signup">Começar Grátis</button>
            <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
                <span></span><span></span><span></span>
            </button>
        </div>
    </nav>
    <div class="mobile-menu-overlay" id="mobile-menu-overlay">
        <div class="mobile-menu-content">
            <a href="#features" class="mobile-link">Recursos</a>
            <a href="#how" class="mobile-link">Como Funciona</a>
            <a href="#plans" class="mobile-link">Planos</a>
            <a href="#depoimentos" class="mobile-link">Depoimentos</a>
            <hr style="border-color:var(--dark-border);margin:16px 0;">
            <button class="btn btn-primary btn-block" data-nav="signup">Começar Grátis</button>
            <button class="btn btn-secondary btn-block" data-nav="login" style="margin-top:8px;">Entrar</button>
        </div>
    </div>

    <section class="hero">
        <div class="hero-bg"></div>
        <div class="hero-content animate-fade-in">
            <div class="hero-badge">🥋 Transformando academias de Jiu-Jitsu</div>
            <h1>Sua jornada no <span class="highlight">tatame</span> começa aqui.</h1>
            <p>Transforme frequência, disciplina e evolução no Jiu-Jitsu em metas claras e compartilháveis. Aumente retenção e engajamento dos seus alunos.</p>
            <div class="hero-actions">
                <button class="btn btn-primary btn-lg" data-nav="signup">Começar Grátis</button>
                <button class="btn btn-secondary btn-lg" data-nav="login">Fazer Login</button>
            </div>
            <div class="hero-stats">
                <div class="hero-stat">
                    <div class="hero-stat-value">500+</div>
                    <div class="hero-stat-label">Academias</div>
                </div>
                <div class="hero-stat">
                    <div class="hero-stat-value">15k+</div>
                    <div class="hero-stat-label">Alunos Ativos</div>
                </div>
                <div class="hero-stat">
                    <div class="hero-stat-value">98%</div>
                    <div class="hero-stat-label">Satisfação</div>
                </div>
            </div>
        </div>
    </section>

    <section class="section" id="features">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">Recursos</div>
                <h2 class="section-title">Tudo que sua academia precisa</h2>
                <p class="section-desc">Uma plataforma completa para gestão de evolução, frequência e engajamento dos seus alunos.</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">📍</div>
                    <h3>Check-in Inteligente</h3>
                    <p>Check-in com geolocalização. Aluno só faz check-in dentro da academia. Anti-fraude integrado.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📈</div>
                    <h3>Evolução Visual</h3>
                    <p>Acompanhamento automático de graus e faixas. Barras de progresso motivacionais em tempo real.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🏆</div>
                    <h3>Gamificação</h3>
                    <p>Streaks, medalhas, ranking interno e conquistas desbloqueáveis para manter alunos engajados.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📊</div>
                    <h3>Relatórios Poderosos</h3>
                    <p>Métricas de retenção, frequência, crescimento e evolução. Decisões baseadas em dados.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📱</div>
                    <h3>Compartilhamento Social</h3>
                    <p>Artes automáticas para Instagram. Alunos compartilham conquistas e promovem sua academia.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">👨‍🏫</div>
                    <h3>Gestão de Professores</h3>
                    <p>Cada professor gerencia suas turmas e confirma presenças. Controle total para o dono.</p>
                </div>
            </div>
        </div>
    </section>

    <section class="section" id="how" style="background:var(--dark);">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">Como Funciona</div>
                <h2 class="section-title">Simples como um golpe básico</h2>
                <p class="section-desc">Em poucos passos sua academia está funcionando com o OssTrack.</p>
            </div>
            <div class="steps">
                <div class="step">
                    <div class="step-number">1</div>
                    <h4>Cadastre sua Academia</h4>
                    <p>Informe os dados, defina o raio de check-in e pronto.</p>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <h4>Adicione Professores</h4>
                    <p>Vinculando professores às turmas e horários.</p>
                </div>
                <div class="step">
                    <div class="step-number">3</div>
                    <h4>Alunos fazem Check-in</h4>
                    <p>Com geolocalização, dentro do perímetro da academia.</p>
                </div>
                <div class="step">
                    <div class="step-number">4</div>
                    <h4>Acompanhe a Evolução</h4>
                    <p>Graus, faixas, streaks e conquistas automáticas.</p>
                </div>
            </div>
        </div>
    </section>

    <section class="section" id="depoimentos">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">Depoimentos</div>
                <h2 class="section-title">O que dizem os mestres</h2>
                <p class="section-desc">Academias que transformaram sua gestão com OssTrack.</p>
            </div>
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="testimonial-stars">★★★★★</div>
                    <p class="testimonial-text">"O OssTrack revolucionou nossa academia. A retenção de alunos aumentou 40% em apenas 3 meses. Os alunos amam ver o progresso visual."</p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">CM</div>
                        <div>
                            <div class="testimonial-name">Carlos Mota</div>
                            <div class="testimonial-role">Mestre - Gracie Barra Recife</div>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-stars">★★★★★</div>
                    <p class="testimonial-text">"O compartilhamento social gerou um marketing orgânico incrível. Os alunos postam as conquistas e atraem novos membros naturalmente."</p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">AS</div>
                        <div>
                            <div class="testimonial-name">André Santos</div>
                            <div class="testimonial-role">Professor - Alliance SP</div>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-stars">★★★★★</div>
                    <p class="testimonial-text">"A gamificação salvou nosso engajamento pós-pandemia. Os alunos competem pra ver quem tem o maior streak. Genial!"</p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">PL</div>
                        <div>
                            <div class="testimonial-name">Paulo Lima</div>
                            <div class="testimonial-role">CEO - Nova União JJ</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="section" id="plans" style="background:var(--dark);">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">Planos</div>
                <h2 class="section-title">Invista na evolução</h2>
                <p class="section-desc">Planos para academias de todos os tamanhos. Cancele quando quiser.</p>
            </div>
            <div class="plans-grid">
                <div class="plan-card">
                    <div class="plan-name">Básico</div>
                    <div class="plan-desc">Para academias começando</div>
                    <div class="plan-price">R$97 <span>/mês</span></div>
                    <div class="plan-period">Até 50 alunos</div>
                    <ul class="plan-features">
                        <li>Check-in geolocalizado</li>
                        <li>Dashboard do aluno</li>
                        <li>Controle de presença</li>
                        <li>Sistema de evolução</li>
                    </ul>
                    <button class="btn btn-secondary btn-block" data-nav="signup">Começar</button>
                </div>
                <div class="plan-card featured">
                    <div class="plan-name">Profissional</div>
                    <div class="plan-desc">Mais popular</div>
                    <div class="plan-price">R$197 <span>/mês</span></div>
                    <div class="plan-period">Até 150 alunos</div>
                    <ul class="plan-features">
                        <li>Tudo do Básico</li>
                        <li>Gamificação completa</li>
                        <li>Relatórios avançados</li>
                        <li>Compartilhamento social</li>
                        <li>Múltiplos professores</li>
                    </ul>
                    <button class="btn btn-primary btn-block" data-nav="signup">Começar</button>
                </div>
                <div class="plan-card">
                    <div class="plan-name">Premium</div>
                    <div class="plan-desc">Para redes de academias</div>
                    <div class="plan-price">R$397 <span>/mês</span></div>
                    <div class="plan-period">Alunos ilimitados</div>
                    <ul class="plan-features">
                        <li>Tudo do Profissional</li>
                        <li>Multi-unidades</li>
                        <li>API personalizada</li>
                        <li>Suporte prioritário</li>
                        <li>Onboarding dedicado</li>
                    </ul>
                    <button class="btn btn-secondary btn-block" data-nav="signup">Começar</button>
                </div>
            </div>
        </div>
    </section>

    <section class="section" style="text-align:center;">
        <div class="container">
            <h2 class="section-title" style="margin-bottom:16px;">Pronto para transformar sua academia?</h2>
            <p style="color:var(--white-muted);margin-bottom:28px;font-size:18px;">Milhares de academias já confiam no OssTrack.</p>
            <button class="btn btn-primary btn-lg" data-nav="signup">Teste Grátis por 14 Dias</button>
        </div>
    </section>

    <footer class="footer">
        <div class="footer-logo">🥋 OssTrack</div>
        <div class="footer-links">
            <a href="#">Recursos</a>
            <a href="#">Planos</a>
            <a href="#">Blog</a>
            <a href="#">Suporte</a>
            <a href="#">Termos</a>
            <a href="#">Privacidade</a>
        </div>
        <div class="footer-bottom">
            <p>© 2026 OssTrack. "Toda presença conta."</p>
            <p style="margin-top:4px;">🇧🇷 Feito com dedicação para o Jiu-Jitsu brasileiro.</p>
        </div>
    </footer>
    `;
}

function renderLogin() {
    return `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;">
        <div style="width:100%;max-width:400px;">
            <div style="text-align:center;margin-bottom:32px;">
                <div style="font-size:48px;margin-bottom:8px;">🥋</div>
                <h1 style="font-size:24px;font-weight:800;">OssTrack</h1>
                <p style="color:var(--white-muted);font-size:14px;">Faça login para continuar</p>
            </div>
            <form id="login-form">
                <div class="card" style="border-color:var(--dark-border);">
                    <div class="form-group">
                        <label class="form-label">E-mail</label>
                        <input type="email" id="login-email" placeholder="seu@email.com" value="rafael@email.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Senha</label>
                        <input type="password" id="login-password" placeholder="Sua senha" value="123456" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block btn-lg" style="margin-top:8px;">Entrar</button>
                    <p style="text-align:center;margin-top:16px;font-size:13px;color:var(--white-muted);">
                        Ainda não tem conta? <a href="#" data-nav="signup" style="color:var(--gold);font-weight:600;">Cadastre-se</a>
                    </p>
                    <p style="text-align:center;margin-top:8px;font-size:11px;color:var(--gray);">
                        Contas demo: rafael@email.com / carlos@gbrecife.com / leandro@gbrecife.com<br>
                        Senha: 123456
                    </p>
                </div>
            </form>
        </div>
    </div>
    `;
}

function renderSignup() {
    return `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;">
        <div style="width:100%;max-width:400px;">
            <div style="text-align:center;margin-bottom:32px;">
                <div style="font-size:48px;margin-bottom:8px;">🥋</div>
                <h1 style="font-size:24px;font-weight:800;">Criar Conta</h1>
                <p style="color:var(--white-muted);font-size:14px;">Comece gratuitamente por 14 dias</p>
            </div>
            <form id="signup-form">
                <div class="card" style="border-color:var(--dark-border);">
                    <div class="form-group">
                        <label class="form-label">Nome completo</label>
                        <input type="text" placeholder="Seu nome" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">E-mail</label>
                        <input type="email" placeholder="seu@email.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Telefone</label>
                        <input type="tel" placeholder="(81) 99999-8888" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Senha</label>
                        <input type="password" placeholder="Mínimo 6 caracteres" required>
                    </div>
                    <div style="display:flex;gap:12px;">
                        <div class="form-group" style="flex:1;">
                            <label class="form-label">Tipo de conta</label>
                            <select required>
                                <option value="dono">Dono de Academia</option>
                                <option value="professor">Professor</option>
                                <option value="aluno">Aluno</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block btn-lg">Criar Conta Grátis</button>
                    <p style="text-align:center;margin-top:16px;font-size:13px;color:var(--white-muted);">
                        Já tem conta? <a href="#" data-nav="login" style="color:var(--gold);font-weight:600;">Entrar</a>
                    </p>
                </div>
            </form>
        </div>
    </div>
    `;
}

function renderAcademyRegister() {
    return `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;">
        <div style="width:100%;max-width:480px;">
            <div style="text-align:center;margin-bottom:32px;">
                <div style="font-size:48px;margin-bottom:8px;">🥋</div>
                <h1 style="font-size:24px;font-weight:800;">Cadastrar Academia</h1>
                <p style="color:var(--white-muted);font-size:14px;">Configure sua academia no OssTrack</p>
            </div>
            <form id="academy-form">
                <div class="card" style="border-color:var(--dark-border);">
                    <div class="form-group">
                        <label class="form-label">Nome da Academia</label>
                        <input type="text" placeholder="Ex: Gracie Barra Recife" value="Gracie Barra Recife" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Endereço</label>
                        <input type="text" placeholder="Rua, número, bairro" value="Rua da Academia, 123" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Cidade / Estado</label>
                        <input type="text" placeholder="Recife/PE" value="Recife/PE" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Raio permitido para check-in (metros)</label>
                        <input type="number" placeholder="200" value="200" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Responsável</label>
                        <input type="text" placeholder="Nome do dono" value="Carlos Silva" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Telefone</label>
                        <input type="tel" placeholder="(81) 99999-8888" value="(81) 99999-8888" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block btn-lg">Cadastrar Academia</button>
                </div>
            </form>
        </div>
    </div>
    `;
}

function renderStudentShell() {
    const user = getCurrentUser();
    return `
    <div class="app-shell">
        <header class="app-header">
            <div class="app-header-left">
                <span style="font-size:22px;">🥋</span>
                <span class="app-header-title">OssTrack</span>
            </div>
            <div class="app-header-actions">
                <button class="btn-ghost" style="padding:6px;" data-action="logout" title="Sair">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </button>
            </div>
        </header>
        <div class="app-content" id="page-content"></div>
        <nav class="app-bottom-nav">
            <button class="nav-item" data-nav="student-dashboard">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                <span>Início</span>
            </button>
            <button class="nav-item" data-nav="student-checkin">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <span>Check-in</span>
            </button>
            <button class="nav-item" data-nav="student-evolution">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
                <span>Evolução</span>
            </button>
            <button class="nav-item" data-nav="student-achievements">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>
                <span>Conquistas</span>
            </button>
            <button class="nav-item" data-nav="student-ranking">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 6 9 6 9z"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 18 9 18 9z"/><path d="M4 22h16"/><path d="M10 22V8h4v14"/></svg>
                <span>Ranking</span>
            </button>
        </nav>
    </div>
    `;
}

function renderStudentDashboard() {
    const student = MOCK_DATA.students[0];
    const beltInfo = MOCK_DATA.getClassesUntilNextDegree(student);
    const nextBeltInfo = MOCK_DATA.getClassesUntilNextBelt(student);
    const trend = MOCK_DATA.getMonthlyTrend(student);
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const hoje = new Date();
    const primeiroDia = new Date(hoje.getFullYear(), hoje.getMonth(), 1).getDay();

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;padding-bottom:16px;">
            <div class="avatar avatar-lg" style="margin:0 auto 12px;">${student.name.charAt(0).toUpperCase()}</div>
            <h2 style="font-size:20px;font-weight:800;">${student.name}</h2>
            <span class="belt-badge ${MOCK_DATA.getBeltColor(student.belt)}" style="margin-top:4px;">
                ${MOCK_DATA.getBeltEmoji(student.belt)} ${student.belt} · ${student.degree + 1}º Grau
            </span>
            <p style="color:var(--white-muted);font-size:12px;margin-top:8px;">Membro desde ${student.startDate}</p>
        </div>

        <div style="display:flex;gap:12px;margin-bottom:16px;">
            <div class="stat-card" style="flex:1;">
                <div class="stat-value gold">${student.totalClasses}</div>
                <div class="stat-label">Total de Aulas</div>
            </div>
            <div class="stat-card" style="flex:1;">
                <div class="stat-value ${trend.direction === 'up' ? 'green' : trend.direction === 'down' ? 'red' : 'gold'}">${trend.value}</div>
                <div class="stat-label">Este Mês</div>
            </div>
            <div class="stat-card" style="flex:1;">
                <div class="stat-value gold"><span style="font-size:14px;">🔥</span> ${student.streak}</div>
                <div class="stat-label">Sequência</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">Próximo Grau</div>
                <span style="font-size:13px;color:var(--gold);font-weight:600;">${beltInfo.remaining} aulas restam</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width:${beltInfo.progress}%"></div>
            </div>
            <div class="progress-label">
                <span>${beltInfo.needed - beltInfo.remaining} de ${beltInfo.needed} aulas</span>
                <span>${Math.round(beltInfo.progress)}%</span>
            </div>
        </div>

        ${nextBeltInfo ? `
        <div class="card">
            <div class="card-header">
                <div class="card-title">Próxima Faixa</div>
                <span style="font-size:13px;color:var(--white-muted);font-weight:600;">${nextBeltInfo.remaining} aulas</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill red" style="width:${nextBeltInfo.progress}%"></div>
            </div>
            <div class="progress-label">
                <span>${nextBeltInfo.needed - nextBeltInfo.remaining} de ${nextBeltInfo.needed} aulas</span>
                <span>${Math.round(nextBeltInfo.progress)}%</span>
            </div>
        </div>
        ` : ''}

        <div class="card">
            <div class="card-header">
                <div class="card-title">📅 Treinos Recentes</div>
                <span style="font-size:12px;color:var(--white-muted);">Maio 2026</span>
            </div>
            <div class="calendar-grid">
                ${days.map(d => `<div class="calendar-day-header">${d}</div>`).join('')}
                ${Array.from({length: primeiroDia}, () => '<div class="calendar-day empty"></div>').join('')}
                ${Array.from({length: 31}, (_, i) => {
                    const day = i + 1;
                    const isToday = day === hoje.getDate();
                    const hasClass = MOCK_DATA.attendance.some(a => {
                        const d = new Date(a.date);
                        return d.getDate() === day && d.getMonth() === hoje.getMonth();
                    });
                    return `<div class="calendar-day ${isToday ? 'today' : ''} ${hasClass ? 'has-class' : ''}">${day}</div>`;
                }).join('')}
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">🏆 Conquistas Recentes</div>
                <button class="btn-ghost btn-sm" data-nav="student-achievements">Ver todas</button>
            </div>
            <div class="medal-grid">
                ${MOCK_DATA.achievements.filter(a => a.unlocked).slice(0, 4).map(a => `
                    <div class="medal-item unlocked">
                        <div class="medal-icon">${a.icon}</div>
                        <div class="medal-label">${a.name}</div>
                    </div>
                `).join('')}
                ${MOCK_DATA.achievements.filter(a => a.unlocked).length === 0 ? '<p style="color:var(--white-muted);font-size:13px;">Nenhuma conquista ainda. Treine mais!</p>' : ''}
            </div>
        </div>
    </div>
    `;
}

function renderStudentCheckin() {
    const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const hasPendingCheckin = MOCK_DATA.attendance.some(a => a.studentId === 's1' && a.date === '2026-05-14' && a.status === 'pending');
    const hasConfirmedCheckin = MOCK_DATA.attendance.some(a => a.studentId === 's1' && a.date === '2026-05-14' && a.status === 'confirmed');

    let btnState = 'checkin';
    let btnHtml = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>Fazer Check-in';
    if (hasPendingCheckin) {
        btnState = 'pending';
        btnHtml = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Check-in Feito<br><span style="font-size:10px;font-weight:400;">Aguardando confirmação</span>';
    } else if (hasConfirmedCheckin) {
        btnState = 'done';
        btnHtml = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Check-in Confirmado';
    }

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <p style="color:var(--white-muted);font-size:13px;margin-bottom:8px;">${today}</p>
            <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">
                <span style="color:var(--success);font-size:12px;">📍</span>
                <span style="font-size:13px;color:var(--white-muted);">Gracie Barra Recife</span>
            </div>
            <div class="checkin-btn-wrap">
                <button class="checkin-btn ${btnState === 'done' ? 'done' : btnState === 'pending' ? 'pending' : ''}" id="checkin-btn" data-status="${btnState}">
                    ${btnHtml}
                </button>
            </div>
            <p style="color:var(--white-muted);font-size:12px;">📍 Seu check-in só funciona dentro do raio da academia</p>
            <div style="margin-top:16px;padding:12px;background:rgba(16,185,129,0.1);border-radius:var(--radius-sm);border:1px solid rgba(16,185,129,0.2);">
                <p style="font-size:13px;color:var(--success);">✓ Anti-fraude ativo · Localização válida</p>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📋 Meus Últimos Check-ins</div>
            </div>
            ${MOCK_DATA.attendance.filter(a => a.studentId === 's1').slice(0, 5).map(a => `
                <div class="student-item">
                    <div class="student-info">
                        <div class="student-name">${a.class}</div>
                        <div class="student-detail">${a.date} às ${a.time}</div>
                    </div>
                    <span class="student-status status-${a.status === 'confirmed' ? 'present' : a.status === 'pending' ? 'pending' : 'absent'}">
                        ${a.status === 'confirmed' ? '✓ Presente' : a.status === 'pending' ? '⏳ Pendente' : '✗ Ausente'}
                    </span>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderStudentEvolution() {
    const student = MOCK_DATA.students[0];
    const beltSystem = MOCK_DATA.beltSystem.adulto;
    const currentBeltIndex = beltSystem.findIndex(b => b.belt === student.belt);

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div class="card-title" style="margin-bottom:4px;">Sua Jornada</div>
            <p style="color:var(--white-muted);font-size:13px;">"Da faixa branca à preta."</p>
        </div>

        <div class="card">
            <div class="card-title" style="margin-bottom:16px;">🥋 Progressão de Faixas</div>
            <div class="timeline">
                ${beltSystem.map((b, i) => {
                    const isCurrent = i === currentBeltIndex;
                    const isPast = i < currentBeltIndex;
                    const totalClassesNeeded = b.classesForNextBelt || 999;
                    const progress = isCurrent ? Math.min(100, (student.totalClasses / totalClassesNeeded) * 100) : isPast ? 100 : 0;
                    return `
                        <div class="timeline-item ${isCurrent ? 'current' : ''} ${isPast ? 'active' : ''}">
                            <div class="timeline-title">
                                ${MOCK_DATA.getBeltEmoji(b.belt)} ${b.belt}
                                ${isCurrent ? '<span style="color:var(--gold);font-size:12px;">· Você está aqui</span>' : ''}
                                ${isPast ? '<span style="color:var(--success);font-size:12px;">✓</span>' : ''}
                            </div>
                            <div class="timeline-desc">${b.degrees} graus · ${b.classesPerDegree} aulas/grau</div>
                            ${isCurrent ? `
                                <div class="progress-bar" style="margin-top:8px;">
                                    <div class="progress-fill" style="width:${progress}%"></div>
                                </div>
                                <div class="progress-label">
                                    <span>${student.totalClasses} de ${totalClassesNeeded} aulas</span>
                                    <span>${Math.round(progress)}%</span>
                                </div>
                            ` : ''}
                            ${isPast && b.classesForNextBelt ? `<div class="timeline-date">${b.classesForNextBelt} aulas necessárias</div>` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📊 Detalhes da Faixa Atual</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div class="stat-card">
                    <div class="stat-value gold">${student.degree + 1}</div>
                    <div class="stat-label">Grau Atual</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value gold">${student.totalClasses}</div>
                    <div class="stat-label">Total de Aulas</div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📅 Histórico de Graduação</div>
            </div>
            <div class="timeline">
                <div class="timeline-item active">
                    <div class="timeline-title">🟦 Faixa Azul · 2º Grau</div>
                    <div class="timeline-date">Maio 2026</div>
                </div>
                <div class="timeline-item active">
                    <div class="timeline-title">🟦 Faixa Azul · 1º Grau</div>
                    <div class="timeline-date">Janeiro 2025</div>
                </div>
                <div class="timeline-item active">
                    <div class="timeline-title">⬜ Faixa Branca · 4º Grau</div>
                    <div class="timeline-date">Outubro 2024</div>
                </div>
                <div class="timeline-item active">
                    <div class="timeline-title">⬜ Faixa Branca · Início</div>
                    <div class="timeline-date">Janeiro 2024</div>
                </div>
            </div>
        </div>
    </div>
    `;
}

function renderStudentHistory() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">📋 Histórico de Presença</div>
            </div>
            <div class="tabs">
                <button class="tab active">Todos</button>
                <button class="tab">Este Mês</button>
                <button class="tab">Último Mês</button>
            </div>
            ${MOCK_DATA.attendance.filter(a => a.studentId === 's1').map(a => `
                <div class="student-item">
                    <div class="student-info">
                        <div class="student-name">${a.class}</div>
                        <div class="student-detail">${a.date} às ${a.time}</div>
                    </div>
                    <span class="student-status status-${a.status === 'confirmed' ? 'present' : 'pending'}">
                        ${a.status === 'confirmed' ? '✓ Presente' : '⏳ Pendente'}
                    </span>
                </div>
            `).join('')}
            ${MOCK_DATA.attendance.filter(a => a.studentId === 's1').length === 0 ? '<div class="empty-state"><p>Nenhum registro encontrado.</p></div>' : ''}
        </div>
    </div>
    `;
}

function renderStudentRanking() {
    const sorted = [...MOCK_DATA.students].sort((a, b) => b.totalClasses - a.totalClasses);

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div style="font-size:32px;margin-bottom:8px;">🏆</div>
            <div class="card-title">Ranking da Academia</div>
            <p style="color:var(--white-muted);font-size:13px;">Veja sua posição no ranking de treinos</p>
        </div>

        <div class="card" style="padding:12px 20px;">
            <div class="rank-list">
                ${sorted.map((s, i) => `
                    <div class="rank-item" style="${s.id === 's1' ? 'background:rgba(201,168,76,0.08);border-radius:8px;padding:12px 8px;' : ''}">
                        <div class="rank-info">
                            <div class="rank-name">${s.id === 's1' ? '👉 ' : ''}${s.name}</div>
                            <div class="rank-score">${s.belt} ${'★'.repeat(s.degree + 1)}</div>
                        </div>
                        <div class="rank-points">${s.totalClasses}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="card" style="text-align:center;">
            <p style="color:var(--white-muted);font-size:13px;">🔥 Você está na ${sorted.findIndex(s => s.id === 's1') + 1}ª posição</p>
            ${sorted[0].id !== 's1' ? `<p style="color:var(--gold);font-size:13px;margin-top:4px;">Faltam ${sorted[0].totalClasses - sorted.find(s => s.id === 's1').totalClasses} aulas para alcançar o 1º lugar!</p>` : '<p style="color:var(--gold);font-size:13px;margin-top:4px;">🎉 Você é o líder do ranking!</p>'}
        </div>
    </div>
    `;
}

function renderStudentAchievements() {
    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div style="font-size:32px;margin-bottom:8px;">🎖️</div>
            <div class="card-title">Conquistas</div>
            <p style="color:var(--white-muted);font-size:13px;">Desbloqueie todas treinando</p>
        </div>

        <div class="card">
            <div class="card-title" style="margin-bottom:12px;">🏅 Desbloqueadas</div>
            <div class="medal-grid">
                ${MOCK_DATA.achievements.filter(a => a.unlocked).map(a => `
                    <div class="medal-item unlocked">
                        <div class="medal-icon">${a.icon}</div>
                        <div class="medal-label">${a.name}</div>
                    </div>
                `).join('')}
                ${MOCK_DATA.achievements.filter(a => a.unlocked).length === 0 ? '<p style="color:var(--white-muted);font-size:13px;">Nenhuma conquista ainda.</p>' : ''}
            </div>
        </div>

        <div class="card">
            <div class="card-title" style="margin-bottom:12px;">🔒 A Desbloquear</div>
            <div class="medal-grid">
                ${MOCK_DATA.achievements.filter(a => !a.unlocked).map(a => `
                    <div class="medal-item">
                        <div class="medal-icon" style="opacity:0.4;">${a.icon}</div>
                        <div class="medal-label">${a.name}</div>
                    </div>
                `).join('')}
                ${MOCK_DATA.achievements.filter(a => !a.unlocked).length === 0 ? '<p style="color:var(--white-muted);font-size:13px;">Todas desbloqueadas! 🎉</p>' : ''}
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">🔥 Sequência de Treinos</div>
                <span style="color:var(--gold);font-weight:700;">${MOCK_DATA.students[0].streak} dias</span>
            </div>
            <p style="color:var(--white-muted);font-size:13px;margin-bottom:12px;">Mantenha a consistência para ganhar medalhas!</p>
            <div style="display:flex;gap:12px;justify-content:center;">
                ${MOCK_DATA.medals.map(m => `
                    <div style="text-align:center;">
                        <div style="font-size:28px;${!m.unlocked ? 'filter:grayscale(1);opacity:0.4;' : ''}">${m.icon}</div>
                        <div style="font-size:11px;color:var(--white-muted);">${m.name}<br>${m.minStreak} dias</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <button class="btn btn-primary btn-block" data-nav="student-share">
            📱 Compartilhar Conquistas
        </button>
    </div>
    `;
}

function renderStudentShare() {
    const student = MOCK_DATA.students[0];
    const unlocked = MOCK_DATA.achievements.filter(a => a.unlocked);

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div class="card-title">📱 Compartilhar</div>
            <p style="color:var(--white-muted);font-size:13px;">Gere artes incríveis para compartilhar suas conquistas</p>
        </div>

        <div class="card" style="padding:0;overflow:hidden;">
            <div class="share-card" style="width:100%;">
                <div class="share-header">
                    <div class="share-brand">OSSTRACK</div>
                    <div class="share-avatar">${student.name.charAt(0).toUpperCase()}</div>
                    <div class="share-name">${student.name}</div>
                    <div class="share-belt">${student.belt} ${'★'.repeat(student.degree + 1)}</div>
                </div>
                <div class="share-body">
                    <div class="share-achievement">Conquista Desbloqueada</div>
                    <div class="share-big-text">${student.totalClasses} AULAS</div>
                    <p style="font-size:13px;color:var(--white-muted);">"Toda presença conta."</p>
                </div>
                <div class="share-footer">
                    <span class="share-footer-brand">🥋 OssTrack</span>
                    <span class="share-footer-text">Gracie Barra Recife</span>
                </div>
            </div>
        </div>

        <div style="display:flex;gap:12px;margin-bottom:16px;">
            <button class="btn btn-primary" style="flex:1;" data-share="instagram" data-achievement="Conquista Desbloqueada!" class="share-btn">
                📸 Instagram
            </button>
            <button class="btn btn-secondary" style="flex:1;" data-share="whatsapp" data-achievement="Conquista Desbloqueada!" class="share-btn">
                💬 WhatsApp
            </button>
        </div>
        <button class="btn btn-secondary btn-block share-btn" data-share="linkedin" data-achievement="Conquista Desbloqueada!">
            💼 LinkedIn
        </button>

        <div class="card" style="margin-top:16px;">
            <div class="card-title" style="margin-bottom:12px;">🏆 Conquistas para Compartilhar</div>
            ${unlocked.map(a => `
                <div class="student-item" style="cursor:pointer;">
                    <div style="font-size:24px;">${a.icon}</div>
                    <div class="student-info">
                        <div class="student-name">${a.name}</div>
                        <div class="student-detail">${a.date}</div>
                    </div>
                    <button class="btn btn-sm btn-primary share-btn" data-share="conquista" data-achievement="${a.name}">Compartilhar</button>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderProfessorShell() {
    return `
    <div class="app-shell">
        <header class="app-header">
            <div class="app-header-left">
                <span style="font-size:22px;">🥋</span>
                <span class="app-header-title">OssTrack · Professor</span>
            </div>
            <div class="app-header-actions">
                <button class="btn-ghost" style="padding:6px;" data-action="logout" title="Sair">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </button>
            </div>
        </header>
        <div class="app-content" id="page-content"></div>
        <nav class="app-bottom-nav">
            <button class="nav-item" data-nav="professor-dashboard">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                <span>Início</span>
            </button>
            <button class="nav-item" data-nav="professor-attendance">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <span>Presenças</span>
            </button>
            <button class="nav-item" data-nav="professor-students">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <span>Alunos</span>
            </button>
            <button class="nav-item" data-nav="professor-classes">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                <span>Turmas</span>
            </button>
        </nav>
    </div>
    `;
}

function renderProfessorDashboard() {
    const totalStudents = MOCK_DATA.students.length;
    const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const todayAttendances = MOCK_DATA.attendance.filter(a => a.date === '2026-05-14');
    const confirmed = todayAttendances.filter(a => a.status === 'confirmed').length;
    const pending = todayAttendances.filter(a => a.status === 'pending').length;

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div class="avatar" style="margin:0 auto 12px;">LS</div>
            <h2 style="font-size:20px;font-weight:800;">Prof. Leandro Souza</h2>
            <span class="belt-badge belt-black">⬛ Preta · 3º Grau</span>
            <p style="color:var(--white-muted);font-size:13px;margin-top:8px;">${today}</p>
        </div>

        <div style="display:flex;gap:12px;margin-bottom:16px;">
            <div class="stat-card" style="flex:1;">
                <div class="stat-value gold">${totalStudents}</div>
                <div class="stat-label">Alunos</div>
            </div>
            <div class="stat-card" style="flex:1;">
                <div class="stat-value green">${confirmed}</div>
                <div class="stat-label">Presentes Hoje</div>
            </div>
            <div class="stat-card" style="flex:1;">
                <div class="stat-value" style="color:var(--warning)">${pending}</div>
                <div class="stat-label">Pendentes</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📋 Presenças de Hoje (${todayAttendances.length})</div>
                <button class="btn btn-sm btn-primary" id="confirm-all-btn">Confirmar Todos</button>
            </div>
            ${todayAttendances.map(a => {
                const student = MOCK_DATA.students.find(s => s.id === a.studentId);
                if (!student) return '';
                return `
                    <div class="student-item">
                        <div class="avatar avatar-sm">${student.name.charAt(0).toUpperCase()}</div>
                        <div class="student-info">
                            <div class="student-name">${student.name}</div>
                            <div class="student-detail">${student.belt} · ${a.class} · ${a.time}</div>
                        </div>
                        ${a.status === 'confirmed'
                            ? '<span class="student-status status-present">✓ Presente</span>'
                            : `<div style="display:flex;gap:4px;">
                                <button class="btn btn-sm btn-primary btn-confirm-attendance">✓</button>
                                <button class="btn btn-sm btn-red btn-reject-attendance">✗</button>
                              </div>`
                        }
                    </div>
                `;
            }).join('')}
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📅 Próximas Aulas</div>
            </div>
            ${MOCK_DATA.classes.map(c => `
                <div class="student-item">
                    <div class="student-info">
                        <div class="student-name">${c.name}</div>
                        <div class="student-detail">${c.time} · ${c.days.join(', ')} · ${c.maxStudents} vagas</div>
                    </div>
                    <span style="font-size:12px;color:var(--white-muted);">${MOCK_DATA.students.filter(s => s.professorId === c.professorId).length}/${c.maxStudents}</span>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderProfessorAttendance() {
    const todayAttendances = MOCK_DATA.attendance.filter(a => a.date === '2026-05-14');

    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">📋 Gerenciar Presenças</div>
                <span style="font-size:13px;color:var(--white-muted);">14 Maio 2026</span>
            </div>
            <div class="tabs">
                <button class="tab active">Todos</button>
                <button class="tab">Pendentes (${todayAttendances.filter(a => a.status === 'pending').length})</button>
                <button class="tab">Presentes (${todayAttendances.filter(a => a.status === 'confirmed').length})</button>
            </div>
            <button class="btn btn-primary btn-sm" id="confirm-all-btn" style="margin-bottom:12px;">✓ Confirmar Todos Pendentes</button>
            ${todayAttendances.length === 0 ? '<div class="empty-state"><p>Nenhum check-in hoje.</p></div>' : ''}
            ${todayAttendances.map(a => {
                const student = MOCK_DATA.students.find(s => s.id === a.studentId);
                if (!student) return '';
                return `
                    <div class="student-item">
                        <div class="avatar avatar-sm">${student.name.charAt(0).toUpperCase()}</div>
                        <div class="student-info">
                            <div class="student-name">${student.name}</div>
                            <div class="student-detail">${student.belt} · ${a.class} · ${a.time}</div>
                        </div>
                        ${a.status === 'confirmed'
                            ? '<span class="student-status status-present">✓ Presente</span>'
                            : `<div style="display:flex;gap:4px;">
                                <button class="btn btn-sm btn-primary btn-confirm-attendance">✓</button>
                                <button class="btn btn-sm btn-red btn-reject-attendance">✗</button>
                              </div>`
                        }
                    </div>
                `;
            }).join('')}
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">➕ Adicionar Observação</div>
            </div>
            <div class="form-group">
                <select style="margin-bottom:8px;">
                    <option>Selecione o aluno</option>
                    ${MOCK_DATA.students.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                </select>
                <textarea rows="2" placeholder="Observação sobre o aluno..." style="resize:none;"></textarea>
            </div>
            <button class="btn btn-primary btn-block btn-sm">Salvar Observação</button>
        </div>
    </div>
    `;
}

function renderProfessorStudents() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">👥 Meus Alunos</div>
                <span style="font-size:13px;color:var(--white-muted);">${MOCK_DATA.students.length} alunos</span>
            </div>
            <div style="margin-bottom:12px;">
                <input type="text" placeholder="Buscar aluno..." style="background:var(--black);">
            </div>
            ${MOCK_DATA.students.sort((a, b) => b.totalClasses - a.totalClasses).map(s => `
                <div class="student-item">
                    <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                    <div class="student-info">
                        <div class="student-name">${s.name}</div>
                        <div class="student-detail">${s.belt} ${'★'.repeat(s.degree + 1)} · ${s.totalClasses} aulas · 🔥${s.streak}</div>
                    </div>
                    <span class="belt-badge ${MOCK_DATA.getBeltColor(s.belt)}">${s.belt}</span>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderProfessorClasses() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">📅 Minhas Turmas</div>
            </div>
            ${MOCK_DATA.classes.map(c => {
                const students = MOCK_DATA.students.filter(s => s.professorId === c.professorId);
                return `
                    <div class="card" style="background:var(--black);margin-bottom:12px;">
                        <div class="card-header">
                            <div class="card-title" style="font-size:15px;">${c.name}</div>
                            <span style="font-size:12px;color:var(--white-muted);">${students.length}/${c.maxStudents}</span>
                        </div>
                        <p style="font-size:13px;color:var(--white-muted);">🕐 ${c.time} · ${c.days.join(', ')}</p>
                        <p style="font-size:13px;color:var(--white-muted);margin-top:4px;">👥 ${students.length} alunos matriculados</p>
                        <div style="margin-top:8px;display:flex;gap:4px;flex-wrap:wrap;">
                            ${students.slice(0, 5).map(s => `<span class="belt-badge ${MOCK_DATA.getBeltColor(s.belt)}" style="font-size:10px;">${s.name.split(' ')[0]}</span>`).join('')}
                            ${students.length > 5 ? `<span style="font-size:12px;color:var(--white-muted);">+${students.length - 5}</span>` : ''}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    </div>
    `;
}

function renderOwnerShell() {
    return `
    <div class="app-shell">
        <header class="app-header">
            <div class="app-header-left">
                <span style="font-size:22px;">🥋</span>
                <span class="app-header-title">OssTrack · Dono</span>
            </div>
            <div class="app-header-actions">
                <button class="btn-ghost" style="padding:6px;" data-action="logout" title="Sair">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </button>
            </div>
        </header>
        <div class="app-content" id="page-content"></div>
        <nav class="app-bottom-nav">
            <button class="nav-item" data-nav="owner-dashboard">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                <span>Dashboard</span>
            </button>
            <button class="nav-item" data-nav="owner-students">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <span>Alunos</span>
            </button>
            <button class="nav-item" data-nav="owner-reports">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
                <span>Relatórios</span>
            </button>
            <button class="nav-item" data-nav="owner-evolution">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>
                <span>Graduações</span>
            </button>
            <button class="nav-item" data-nav="owner-settings">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                <span>Config</span>
            </button>
        </nav>
    </div>
    `;
}

function renderOwnerDashboard() {
    const totalAlunos = MOCK_DATA.students.length;
    const totalAulas = MOCK_DATA.students.reduce((s, a) => s + a.totalClasses, 0);
    const totalPresencasHoje = MOCK_DATA.attendance.filter(a => a.date === '2026-05-14' && a.status === 'confirmed').length;
    const mediaFrequencia = Math.round(MOCK_DATA.students.reduce((s, a) => s + (a.monthlyFrequency[a.monthlyFrequency.length - 1] || 0), 0) / totalAlunos);
    const proximosGraduacao = MOCK_DATA.students
        .map(s => ({ ...s, progress: MOCK_DATA.getClassesUntilNextDegree(s) }))
        .filter(s => s.progress.progress >= 70)
        .sort((a, b) => b.progress.progress - a.progress.progress)
        .slice(0, 3);

    return `
    <div class="animate-fade-in">
        <div class="card" style="text-align:center;">
            <div style="font-size:32px;margin-bottom:4px;">🥋</div>
            <h2 style="font-size:20px;font-weight:800;">Gracie Barra Recife</h2>
            <p style="color:var(--white-muted);font-size:13px;">👑 Carlos Silva · Dono</p>
        </div>

        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-value gold">${totalAlunos}</div>
                <div class="stat-label">Alunos Ativos</div>
            </div>
            <div class="stat-card">
                <div class="stat-value green">${mediaFrequencia}</div>
                <div class="stat-label">Frequência Média</div>
            </div>
            <div class="stat-card">
                <div class="stat-value gold">${totalAulas}</div>
                <div class="stat-label">Total de Aulas</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${totalPresencasHoje}</div>
                <div class="stat-label">Hoje</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📊 Frequência Mensal</div>
            </div>
            <div style="display:flex;align-items:end;gap:6px;height:120px;padding-top:20px;">
                ${['Jan', 'Fev', 'Mar', 'Abr'].map((m, i) => {
                    const total = MOCK_DATA.students.reduce((s, a) => s + (a.monthlyFrequency[i] || 0), 0);
                    const maxTotal = 200;
                    const height = Math.max(20, (total / maxTotal) * 100);
                    return `
                        <div style="flex:1;display:flex;flex-direction:column;align-items:center;">
                            <span style="font-size:10px;color:var(--white-muted);margin-bottom:4px;">${total}</span>
                            <div style="width:100%;background:linear-gradient(180deg,var(--gold),var(--gold-dark));border-radius:4px 4px 0 0;height:${height}px;transition:height 0.5s;"></div>
                            <span style="font-size:10px;color:var(--gray);margin-top:4px;">${m}</span>
                        </div>
                    `;
                }).join('')}
                <div style="flex:1;display:flex;flex-direction:column;align-items:center;">
                    <span style="font-size:10px;color:var(--gold);margin-bottom:4px;">${mediaFrequencia * totalAlunos}</span>
                    <div style="width:100%;background:linear-gradient(180deg,var(--gold),var(--gold-dark));border-radius:4px 4px 0 0;height:${Math.max(20, (mediaFrequencia * totalAlunos / 200) * 100)}px;"></div>
                    <span style="font-size:10px;color:var(--gold);margin-top:4px;">Maio</span>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">🎯 Próximos a Graduar</div>
            </div>
            ${proximosGraduacao.length === 0 ? '<p style="color:var(--white-muted);font-size:13px;">Nenhum aluno próximo da graduação.</p>' : ''}
            ${proximosGraduacao.map(s => `
                <div class="student-item">
                    <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                    <div class="student-info">
                        <div class="student-name">${s.name}</div>
                        <div class="student-detail">${s.belt} ${'★'.repeat(s.degree + 1)} · ${s.progress.remaining} aulas para próximo grau</div>
                    </div>
                    <span style="color:var(--gold);font-weight:700;">${Math.round(s.progress.progress)}%</span>
                </div>
            `).join('')}
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">🔥 Ranking de Streaks</div>
            </div>
            ${[...MOCK_DATA.students].sort((a, b) => b.streak - a.streak).slice(0, 5).map(s => `
                <div class="student-item">
                    <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                    <div class="student-info">
                        <div class="student-name">${s.name}</div>
                        <div class="student-detail">${s.belt}</div>
                    </div>
                    <span style="color:var(--gold);font-weight:700;">🔥 ${s.streak} dias</span>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderOwnerStudents() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">👥 Todos os Alunos</div>
                <span style="font-size:13px;color:var(--white-muted);">${MOCK_DATA.students.length} alunos</span>
            </div>
            <div style="margin-bottom:12px;">
                <input type="text" placeholder="Buscar aluno..." style="background:var(--black);">
            </div>
            <div class="tabs">
                <button class="tab active">Todos</button>
                <button class="tab">Adulto</button>
                <button class="tab">Infantil</button>
            </div>
            ${MOCK_DATA.students.map(s => `
                <div class="student-item">
                    <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                    <div class="student-info">
                        <div class="student-name">${s.name}</div>
                        <div class="student-detail">${s.belt} ${'★'.repeat(s.degree + 1)} · ${s.totalClasses} aulas · 🔥${s.streak}</div>
                    </div>
                    <span class="belt-badge ${MOCK_DATA.getBeltColor(s.belt)}">${s.belt}</span>
                </div>
            `).join('')}
        </div>
    </div>
    `;
}

function renderOwnerProfessors() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">👨‍🏫 Professores</div>
                <span style="font-size:13px;color:var(--white-muted);">2 professores</span>
            </div>
            <div class="student-item">
                <div class="avatar avatar-sm">CS</div>
                <div class="student-info">
                    <div class="student-name">Carlos Silva</div>
                    <div class="student-detail">👑 Dono · Faixa Preta 3º Grau</div>
                </div>
            </div>
            <div class="student-item">
                <div class="avatar avatar-sm">LS</div>
                <div class="student-info">
                    <div class="student-name">Leandro Souza</div>
                    <div class="student-detail">Professor · Faixa Preta 3º Grau · 3 turmas</div>
                </div>
                <span style="font-size:12px;color:var(--success);">Ativo</span>
            </div>
        </div>
    </div>
    `;
}

function renderOwnerReports() {
    const rTotalAlunos = MOCK_DATA.students.length;
    const rTotalAulas = MOCK_DATA.students.reduce((s, a) => s + a.totalClasses, 0);
    const rPresencasHoje = MOCK_DATA.attendance.filter(a => a.date === '2026-05-14' && a.status === 'confirmed').length;
    const rMediaFreq = Math.round(MOCK_DATA.students.reduce((s, a) => s + (a.monthlyFrequency[a.monthlyFrequency.length - 1] || 0), 0) / rTotalAlunos);
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">📊 Relatórios</div>
            </div>
            <div class="tabs">
                <button class="tab active">Frequência</button>
                <button class="tab">Evolução</button>
                <button class="tab">Retenção</button>
                <button class="tab">Engajamento</button>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📈 Frequência por Mês</div>
            </div>
            <div style="display:flex;align-items:end;gap:6px;height:100px;">
                ${['Jan', 'Fev', 'Mar', 'Abr', 'Maio'].map((m, i) => {
                    const total = i < 4 ? MOCK_DATA.students.reduce((s, a) => s + (a.monthlyFrequency[i] || 0), 0) : rMediaFreq * rTotalAlunos;
                    const altura = Math.max(20, (total / 200) * 100);
                    return `
                        <div style="flex:1;display:flex;flex-direction:column;align-items:center;">
                            <span style="font-size:10px;color:var(--white-muted);margin-bottom:4px;">${total}</span>
                            <div style="width:100%;background:linear-gradient(180deg,var(--gold),var(--gold-dark));border-radius:4px 4px 0 0;height:${altura}px;"></div>
                            <span style="font-size:10px;color:var(--gray);margin-top:4px;">${m}</span>
                        </div>
                    `;
                }).join('')}
            </div>
            <p style="color:var(--white-muted);font-size:12px;text-align:center;margin-top:12px;">Média mensal: ${rMediaFreq} aulas/aluno</p>
        </div>

        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-value gold">${Math.round((rPresencasHoje / MOCK_DATA.students.length) * 100)}%</div>
                <div class="stat-label">Presença Hoje</div>
            </div>
            <div class="stat-card">
                <div class="stat-value green">92%</div>
                <div class="stat-label">Retenção (6 meses)</div>
            </div>
            <div class="stat-card">
                <div class="stat-value gold">${rTotalAulas}</div>
                <div class="stat-label">Total de Aulas</div>
            </div>
            <div class="stat-card">
                <div class="stat-value" style="color:var(--info);">${Math.round((rPresencasHoje / MOCK_DATA.students.length) * 100)}%</div>
                <div class="stat-label">Engajamento</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">🎯 Alunos Próximos da Graduação</div>
            </div>
            ${MOCK_DATA.students.filter(s => {
                const prog = MOCK_DATA.getClassesUntilNextDegree(s);
                return prog.progress >= 60;
            }).map(s => {
                const prog = MOCK_DATA.getClassesUntilNextDegree(s);
                return `
                    <div class="student-item">
                        <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                        <div class="student-info">
                            <div class="student-name">${s.name}</div>
                            <div class="student-detail">${s.belt} · ${prog.remaining} aulas restantes</div>
                        </div>
                        <span style="color:var(--gold);font-weight:700;">${Math.round(prog.progress)}%</span>
                    </div>
                `;
            }).join('')}
        </div>
    </div>
    `;
}

function renderOwnerEvolution() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">⚙️ Regras de Graduação</div>
            </div>
            <div class="tabs">
                <button class="tab active">Adulto</button>
                <button class="tab">Infantil</button>
            </div>
            ${MOCK_DATA.beltSystem.adulto.map((b, i) => `
                <div class="card" style="background:var(--black);margin-bottom:8px;">
                    <div class="card-header">
                        <div class="card-title" style="font-size:15px;">${MOCK_DATA.getBeltEmoji(b.belt)} ${b.belt}</div>
                    </div>
                    <p style="font-size:13px;color:var(--white-muted);">${b.degrees} graus · ${b.classesPerDegree} aulas por grau</p>
                    ${b.classesForNextBelt ? `<p style="font-size:13px;color:var(--white-muted);">${b.classesForNextBelt} aulas para próxima faixa</p>` : '<p style="font-size:13px;color:var(--gold);">Faixa máxima</p>'}
                </div>
            `).join('')}
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📋 Próximas Graduações</div>
            </div>
            ${MOCK_DATA.students.filter(s => {
                const p = MOCK_DATA.getClassesUntilNextDegree(s);
                return p.progress >= 80;
            }).map(s => {
                const p = MOCK_DATA.getClassesUntilNextDegree(s);
                return `
                    <div class="student-item">
                        <div class="avatar avatar-sm">${s.name.charAt(0).toUpperCase()}</div>
                        <div class="student-info">
                            <div class="student-name">${s.name}</div>
                            <div class="student-detail">${s.belt} · ${p.remaining} aulas para o próximo grau</div>
                        </div>
                        <button class="btn btn-sm btn-primary">Graduar</button>
                    </div>
                `;
            }).join('')}
        </div>
    </div>
    `;
}

function renderOwnerSettings() {
    return `
    <div class="animate-fade-in">
        <div class="card">
            <div class="card-header">
                <div class="card-title">⚙️ Configurações</div>
            </div>
            <div class="form-group">
                <label class="form-label">Nome da Academia</label>
                <input type="text" value="Gracie Barra Recife">
            </div>
            <div class="form-group">
                <label class="form-label">Raio de Check-in (metros)</label>
                <input type="number" value="200">
            </div>
            <div class="form-group">
                <label class="form-label">Horário de Funcionamento</label>
                <div style="display:flex;gap:8px;">
                    <input type="time" value="06:00" style="flex:1;">
                    <input type="time" value="22:00" style="flex:1;">
                </div>
            </div>
            <button class="btn btn-primary btn-block">Salvar Configurações</button>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">📱 Compartilhar App</div>
            </div>
            <p style="color:var(--white-muted);font-size:13px;margin-bottom:12px;">Compartilhe o link do OssTrack com seus alunos:</p>
            <div style="display:flex;gap:8px;">
                <input type="text" value="osstrack.app/graciebarra-recife" readonly style="flex:1;background:var(--black);">
                <button class="btn btn-primary btn-sm">Copiar</button>
            </div>
        </div>
    </div>
    `;
}
