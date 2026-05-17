const MOCK_DATA = {
    academy: {
        id: '1',
        name: 'Gracie Barra Recife',
        logo: 'GB',
        address: 'Rua da Academia, 123 - Recife/PE',
        lat: -8.0476,
        lng: -34.8770,
        radius: 200,
        owner: 'Carlos Silva',
        phone: '(81) 99999-8888',
        hours: [
            { day: 'Seg', open: '06:00', close: '22:00' },
            { day: 'Ter', open: '06:00', close: '22:00' },
            { day: 'Qua', open: '06:00', close: '22:00' },
            { day: 'Qui', open: '06:00', close: '22:00' },
            { day: 'Sex', open: '06:00', close: '22:00' },
            { day: 'Sáb', open: '08:00', close: '18:00' },
            { day: 'Dom', open: '09:00', close: '12:00' },
        ]
    },

    users: {
        'owner': {
            id: 'u1',
            name: 'Carlos Silva',
            email: 'carlos@gbrecife.com',
            password: '123456',
            role: 'owner',
            phone: '(81) 99999-8888',
            avatar: null,
            academyId: '1',
        },
        'professor': {
            id: 'u2',
            name: 'Leandro Souza',
            email: 'leandro@gbrecife.com',
            password: '123456',
            role: 'professor',
            phone: '(81) 98888-7777',
            belt: 'Preta',
            degree: 3,
            avatar: null,
            academyId: '1',
        },
        'aluno': {
            id: 'u3',
            name: 'Rafael Oliveira',
            email: 'rafael@email.com',
            password: '123456',
            role: 'aluno',
            phone: '(81) 97777-6666',
            belt: 'Azul',
            degree: 2,
            avatar: null,
            academyId: '1',
            startDate: '2024-01-15',
            professorId: 'u2',
            category: 'adulto',
        }
    },

    students: [
        { id: 's1', name: 'Rafael Oliveira', belt: 'Azul', degree: 2, avatar: null, email: 'rafael@email.com', phone: '(81) 97777-6666', startDate: '2024-01-15', category: 'adulto', professorId: 'u2', totalClasses: 87, monthlyFrequency: [20, 18, 22, 19], streak: 5 },
        { id: 's2', name: 'Pedro Santos', belt: 'Branca', degree: 1, avatar: null, email: 'pedro@email.com', phone: '(81) 96666-5555', startDate: '2024-06-01', category: 'adulto', professorId: 'u2', totalClasses: 34, monthlyFrequency: [14, 12, 8, 0], streak: 3 },
        { id: 's3', name: 'Lucas Costa', belt: 'Roxa', degree: 1, avatar: null, email: 'lucas@email.com', phone: '(81) 95555-4444', startDate: '2023-03-10', category: 'adulto', professorId: 'u2', totalClasses: 156, monthlyFrequency: [22, 20, 24, 21], streak: 8 },
        { id: 's4', name: 'João Almeida', belt: 'Branca', degree: 3, avatar: null, email: 'joao@email.com', phone: '(81) 94444-3333', startDate: '2024-09-01', category: 'adulto', professorId: 'u2', totalClasses: 18, monthlyFrequency: [8, 6, 4, 0], streak: 2 },
        { id: 's5', name: 'Maria Fernandes', belt: 'Azul', degree: 1, avatar: null, email: 'maria@email.com', phone: '(81) 93333-2222', startDate: '2024-04-20', category: 'adulto', professorId: 'u2', totalClasses: 62, monthlyFrequency: [16, 14, 18, 14], streak: 4 },
        { id: 's6', name: 'Thiago Pereira', belt: 'Preta', degree: 1, avatar: null, email: 'thiago@email.com', phone: '(81) 92222-1111', startDate: '2022-01-05', category: 'adulto', professorId: 'u2', totalClasses: 280, monthlyFrequency: [24, 22, 26, 23], streak: 12 },
        { id: 's7', name: 'Ana Beatriz', belt: 'Branca', degree: 0, avatar: null, email: 'ana@email.com', phone: '(81) 91111-0000', startDate: '2025-01-10', category: 'infantil', professorId: 'u2', totalClasses: 8, monthlyFrequency: [4, 4, 0, 0], streak: 1 },
        { id: 's8', name: 'Felipe Rocha', belt: 'Marrom', degree: 2, avatar: null, email: 'felipe@email.com', phone: '(81) 90000-9999', startDate: '2023-06-15', category: 'adulto', professorId: 'u2', totalClasses: 198, monthlyFrequency: [20, 18, 22, 19], streak: 6 },
    ],

    beltSystem: {
        adulto: [
            { belt: 'Branca', degrees: 4, classesPerDegree: 20, classesForNextBelt: 100 },
            { belt: 'Azul', degrees: 4, classesPerDegree: 25, classesForNextBelt: 200 },
            { belt: 'Roxa', degrees: 4, classesPerDegree: 30, classesForNextBelt: 300 },
            { belt: 'Marrom', degrees: 4, classesPerDegree: 35, classesForNextBelt: 400 },
            { belt: 'Preta', degrees: 6, classesPerDegree: 40, classesForNextBelt: null },
        ],
        infantil: [
            { belt: 'Branca', degrees: 4, classesPerDegree: 10, classesForNextBelt: 50 },
            { belt: 'Cinza', degrees: 4, classesPerDegree: 12, classesForNextBelt: 60 },
            { belt: 'Amarela', degrees: 4, classesPerDegree: 15, classesForNextBelt: 75 },
            { belt: 'Laranja', degrees: 4, classesPerDegree: 18, classesForNextBelt: 90 },
            { belt: 'Verde', degrees: 4, classesPerDegree: 20, classesForNextBelt: 100 },
        ],
    },

    attendance: [
        { id: 'a1', studentId: 's1', date: '2026-05-14', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a2', studentId: 's2', date: '2026-05-14', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a3', studentId: 's3', date: '2026-05-14', status: 'confirmed', time: '19:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a4', studentId: 's5', date: '2026-05-14', status: 'pending', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a5', studentId: 's8', date: '2026-05-14', status: 'pending', time: '19:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a6', studentId: 's6', date: '2026-05-14', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a7', studentId: 's1', date: '2026-05-13', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a8', studentId: 's3', date: '2026-05-13', status: 'confirmed', time: '19:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a9', studentId: 's6', date: '2026-05-13', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
        { id: 'a10', studentId: 's1', date: '2026-05-12', status: 'confirmed', time: '18:30', class: 'Jiu-Jitsu Adulto', professorId: 'u2', notes: '' },
    ],

    classes: [
        { id: 'c1', name: 'Jiu-Jitsu Adulto', time: '18:30', days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], professorId: 'u2', maxStudents: 30 },
        { id: 'c2', name: 'Jiu-Jitsu Infantil', time: '17:30', days: ['Seg', 'Qua', 'Sex'], professorId: 'u2', maxStudents: 20 },
        { id: 'c3', name: 'Jiu-Jitsu Avançado', time: '19:30', days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], professorId: 'u2', maxStudents: 20 },
    ],

    achievements: [
        { id: 'ach1', name: 'Primeiro Check-in', icon: '🎯', description: 'Primeiro treino registrado', unlocked: true, date: '2024-01-15' },
        { id: 'ach2', name: 'Dedicação', icon: '🔥', description: '5 dias consecutivos de treino', unlocked: true, date: '2024-02-10' },
        { id: 'ach3', name: 'Guerreiro', icon: '⚔️', description: '50 aulas completadas', unlocked: true, date: '2024-06-20' },
        { id: 'ach4', name: 'Iniciante', icon: '🥋', description: 'Primeiro grau conquistado', unlocked: true, date: '2024-04-05' },
        { id: 'ach5', name: 'Sequência de Ferro', icon: '💪', description: '10 dias consecutivos de treino', unlocked: false },
        { id: 'ach6', name: 'Centenário', icon: '💯', description: '100 aulas completadas', unlocked: false },
        { id: 'ach7', name: 'Maratona', icon: '🏃', description: 'Treinar 20 dias em um mês', unlocked: true, date: '2025-03-30' },
        { id: 'ach8', name: 'Lendário', icon: '🏆', description: '200 aulas completadas', unlocked: false },
    ],

    medals: [
        { name: 'Ouro', icon: '🥇', minStreak: 10, unlocked: false },
        { name: 'Prata', icon: '🥈', minStreak: 7, unlocked: true },
        { name: 'Bronze', icon: '🥉', minStreak: 5, unlocked: true },
    ],

    nextEvents: [
        { date: '2026-05-16', name: 'Treino Livre', time: '10:00', type: 'evento' },
        { date: '2026-05-20', name: 'Avaliação de Faixas', time: '19:00', type: 'avaliacao' },
        { date: '2026-06-05', name: 'Open de Jiu-Jitsu', time: '08:00', type: 'competicao' },
    ],

    getBeltColor(belt) {
        const colors = {
            'Branca': 'belt-white',
            'Azul': 'belt-blue',
            'Roxa': 'belt-purple',
            'Marrom': 'belt-brown',
            'Preta': 'belt-black',
            'Cinza': 'belt-white',
            'Amarela': 'belt-white',
            'Laranja': 'belt-white',
            'Verde': 'belt-white',
        };
        return colors[belt] || 'belt-white';
    },

    getBeltEmoji(belt) {
        const emojis = {
            'Branca': '⬜',
            'Azul': '🟦',
            'Roxa': '🟪',
            'Marrom': '🟫',
            'Preta': '⬛',
        };
        return emojis[belt] || '⬜';
    },

    getClassesUntilNextDegree(student) {
        const category = student.category || 'adulto';
        const beltInfo = this.beltSystem[category].find(b => b.belt === student.belt);
        if (!beltInfo) return { needed: 0, remaining: 0, progress: 100 };

        const classesForCurrentDegree = (student.degree + 1) * beltInfo.classesPerDegree;
        const progress = (student.totalClasses / classesForCurrentDegree) * 100;
        const remaining = Math.max(0, classesForCurrentDegree - student.totalClasses);

        return { needed: classesForCurrentDegree, remaining, progress: Math.min(100, progress) };
    },

    getClassesUntilNextBelt(student) {
        const category = student.category || 'adulto';
        const beltInfo = this.beltSystem[category].find(b => b.belt === student.belt);
        if (!beltInfo || !beltInfo.classesForNextBelt) return null;
        const progress = (student.totalClasses / beltInfo.classesForNextBelt) * 100;
        const remaining = Math.max(0, beltInfo.classesForNextBelt - student.totalClasses);
        return { needed: beltInfo.classesForNextBelt, remaining, progress: Math.min(100, progress) };
    },

    getMonthlyTrend(student) {
        const freq = student.monthlyFrequency || [];
        if (freq.length < 2) return { direction: 'stable', percent: 0 };
        const last = freq[freq.length - 1];
        const prev = freq[freq.length - 2];
        const diff = last - prev;
        return {
            direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable',
            percent: prev > 0 ? Math.round((diff / prev) * 100) : 0,
            value: last,
        };
    },

    generateShareImage(student, achievement) {
        const canvas = document.getElementById('share-canvas');
        canvas.width = 600;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, 600, 600);
        grad.addColorStop(0, '#0a0a0a');
        grad.addColorStop(0.5, '#1a0a0a');
        grad.addColorStop(1, '#0a0a0a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 600, 600);

        ctx.fillStyle = 'rgba(201, 168, 76, 0.05)';
        ctx.beginPath();
        ctx.arc(500, 100, 300, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(139, 26, 26, 0.08)';
        ctx.beginPath();
        ctx.arc(100, 500, 250, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#c9a84c';
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OSSTRACK', 300, 60);

        ctx.beginPath();
        ctx.arc(300, 180, 60, 0, Math.PI * 2);
        ctx.strokeStyle = '#c9a84c';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#1e1e1e';
        ctx.fill();

        ctx.fillStyle = '#c9a84c';
        ctx.font = '40px Inter, sans-serif';
        ctx.fillText(student.name.charAt(0).toUpperCase(), 300, 200);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 32px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(student.name, 300, 290);

        ctx.fillStyle = '#c9a84c';
        ctx.font = '18px Inter, sans-serif';
        ctx.fillText(`${student.belt} ${'★'.repeat((student.degree || 0) + 1)}`, 300, 320);

        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.font = '16px Inter, sans-serif';
        ctx.fillText(achievement || 'Conquista Desbloqueada!', 300, 370);

        ctx.fillStyle = '#c9a84c';
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.fillText('🔥', 300, 410);

        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText('Toda presença conta. 🇧🇷', 300, 550);

        return canvas.toDataURL('image/png');
    }
};

let APP_STATE = {
    currentUser: null,
    currentPage: 'home',
    loggedIn: false,
};

function getCurrentUser() {
    return APP_STATE.currentUser;
}

function isLoggedIn() {
    return APP_STATE.loggedIn;
}

function login(email, password) {
    for (const key in MOCK_DATA.users) {
        const user = MOCK_DATA.users[key];
        if (user.email === email && user.password === password) {
            APP_STATE.currentUser = user;
            APP_STATE.loggedIn = true;
            return { success: true, user };
        }
    }
    return { success: false, error: 'E-mail ou senha inválidos' };
}

function logout() {
    APP_STATE.currentUser = null;
    APP_STATE.loggedIn = false;
}

const MOCK_LOCATION = {
    lat: -8.0476,
    lng: -34.8770,
    accuracy: 15,
};

function isWithinRadius(userLat, userLng) {
    const acad = MOCK_DATA.academy;
    const R = 6371000;
    const dLat = (userLat - acad.lat) * Math.PI / 180;
    const dLng = (userLng - acad.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(acad.lat * Math.PI / 180) * Math.cos(userLat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const dist = R * c;
    return dist <= acad.radius;
}
