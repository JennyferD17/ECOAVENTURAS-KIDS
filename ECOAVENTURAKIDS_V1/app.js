// ==============================================
// DATOS DEL JUEGO
// ==============================================

const WASTE_ITEMS = [
    // Aprovechables (Blanco)
    {
        id: 'plastic-bottle',
        name: 'Botella de plástico',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1558640476-437a2b9438a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwYm90dGxlJTIwcmVjeWNsaW5nfGVufDF8fHx8MTc3MjU4NzE1M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'cardboard-box',
        name: 'Caja de cartón',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkYm9hcmQlMjBib3h8ZW58MXx8fHwxNzcyNTg3MTUzfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'paper',
        name: 'Papel',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1556888334-c15510fac1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMHNoZWV0cyUyMHdoaXRlfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'glass-bottle',
        name: 'Botella de vidrio',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGJvdHRsZSUyMGNsZWFyfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'aluminum-can',
        name: 'Lata de aluminio',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1665429333866-95c65952c7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGNhbiUyMHNvZGF8ZW58MXx8fHwxNzcyNTg3MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    // Orgánicos (Verde)
    {
        id: 'banana-peel',
        name: 'Cáscara de banana',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579523360589-120f265e0988?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5hbmElMjBwZWVsfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'apple-core',
        name: 'Corazón de manzana',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579247289081-dc2a9832539c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsZSUyMGNvcmV8ZW58MXx8fHwxNzcyNTg3MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'food-scraps',
        name: 'Restos de comida',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1585285072892-a52481577926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwc2NyYXBzJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzI1ODcxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'orange-peel',
        name: 'Cáscara de naranja',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1549492824-12c7cd53e0ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBwZWVsfGVufDF8fHx8MTc3MjU4NzE1NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    // No aprovechables (Negro)
    {
        id: 'tissue',
        name: 'Papel higiénico',
        type: 'non-recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1588318072736-5d5a82354cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2lsZXQlMjBwYXBlciUyMHJvbGx8ZW58MXx8fHwxNzcyNTg3MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        id: 'dirty-napkin',
        name: 'Servilleta sucia',
        type: 'non-recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1513710281312-7a43f9cdbfcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMG5hcGtpbnxlbnwxfHx8fDE3NzI1ODcxNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
];

const AVATARS = {
    lion: '🦁',
    turtle: '🐢',
    hummingbird: '🐦'
};

const BADGES = {
    'first-steps': { name: 'Primeros Pasos', icon: '⭐' },
    'recycling-hero': { name: 'Héroe del Reciclaje', icon: '🏆' },
    'eco-guardian': { name: 'Guardián Eco', icon: '🌟' },
    'perfect-score': { name: 'Puntaje Perfecto', icon: '💫' },
    'level-master': { name: 'Maestro de Nivel', icon: '🎖️' }
};

const AUDIO_MESSAGES = {
    correct: [
        '¡Excelente, Guardián!',
        '¡Muy bien!',
        '¡Perfecto!',
        '¡Lo hiciste increíble!'
    ],
    incorrect: [
        '¡Casi! Inténtalo de nuevo',
        'Piensa un poco más',
        'Recuerda los colores'
    ]
};

// ==============================================
// GESTIÓN DEL ESTADO DEL JUEGO
// ==============================================

class GameState {
    constructor() {
        this.loadProgress();
    }

    getDefaultProgress() {
        return {
            avatar: null,
            currentLevel: 1,
            totalScore: 0,
            badges: [],
            completedLevels: [],
            tutorialCompleted: false,
            stats: {
                correctAnswers: 0,
                incorrectAnswers: 0,
                totalAttempts: 0
            }
        };
    }

    loadProgress() {
        const saved = localStorage.getItem('ecoaventura_progress');
        this.progress = saved ? JSON.parse(saved) : this.getDefaultProgress();
    }

    saveProgress() {
        localStorage.setItem('ecoaventura_progress', JSON.stringify(this.progress));
    }

    setAvatar(avatar) {
        this.progress.avatar = avatar;
        this.saveProgress();
    }

    completeTutorial() {
        this.progress.tutorialCompleted = true;
        this.saveProgress();
    }

    completeLevel(level, score) {
        if (!this.progress.completedLevels.includes(level)) {
            this.progress.completedLevels.push(level);
        }
        this.progress.totalScore += score;
        this.progress.currentLevel = Math.max(this.progress.currentLevel, level + 1);
        this.saveProgress();
    }

    addBadge(badgeId) {
        if (!this.progress.badges.includes(badgeId)) {
            this.progress.badges.push(badgeId);
            this.saveProgress();
        }
    }

    recordAnswer(isCorrect) {
        if (isCorrect) {
            this.progress.stats.correctAnswers++;
        } else {
            this.progress.stats.incorrectAnswers++;
        }
        this.progress.stats.totalAttempts++;
        this.saveProgress();
    }

    resetProgress() {
        this.progress = this.getDefaultProgress();
        this.saveProgress();
    }
}

// ==============================================
// NAVEGACIÓN ENTRE PANTALLAS
// ==============================================

class Navigation {
    constructor() {
        this.currentScreen = 'welcome-screen';
    }

    showScreen(screenId) {
        // Ocultar todas las pantallas
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Mostrar la pantalla solicitada
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
        }
    }
}

// ==============================================
// CONTROLADOR DEL JUEGO
// ==============================================

class GameController {
    constructor() {
        this.gameState = new GameState();
        this.navigation = new Navigation();
        this.currentLevel = 1;
        this.currentScore = 0;
        this.currentItems = [];
        this.completedItems = [];
        this.currentItemIndex = 0;
        this.hintTimer = null;
        this.draggedItem = null;
        this.isProcessing = false; // Nuevo flag para evitar múltiples arrastres

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUI();
    }

    setupEventListeners() {
        // Pantalla de Bienvenida
        document.getElementById('play-btn').addEventListener('click', () => {
            this.navigation.showScreen('avatar-screen');
        });

        document.getElementById('stats-btn').addEventListener('click', () => {
            this.showStats();
        });

        // Selección de Avatar
        document.querySelectorAll('.avatar-card').forEach(card => {
            card.addEventListener('click', () => {
                const avatar = card.dataset.avatar;
                this.selectAvatar(avatar);
            });
        });

        // Tutorial
        document.getElementById('start-tutorial-btn').addEventListener('click', () => {
            this.navigation.showScreen('tutorial-screen');
        });

        document.getElementById('finish-tutorial-btn').addEventListener('click', () => {
            this.gameState.completeTutorial();
            this.navigation.showScreen('missions-screen');
        });

        // Mapa de Misiones
        document.querySelectorAll('.mission-node').forEach(node => {
            node.addEventListener('click', () => {
                const level = parseInt(node.dataset.level);
                this.startLevel(level);
            });
        });

        // Juego
        document.getElementById('back-to-missions').addEventListener('click', () => {
            this.navigation.showScreen('missions-screen');
            this.clearHintTimer();
        });

        // Pantalla de Celebración
        document.getElementById('next-level-btn').addEventListener('click', () => {
            this.navigation.showScreen('missions-screen');
        });

        document.getElementById('back-to-missions-completion').addEventListener('click', () => {
            this.navigation.showScreen('missions-screen');
        });

        // Modal de Estadísticas
        document.getElementById('close-stats').addEventListener('click', () => {
            document.getElementById('stats-modal').classList.remove('active');
        });

        document.getElementById('reset-progress-btn').addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso?')) {
                this.gameState.resetProgress();
                document.getElementById('stats-modal').classList.remove('active');
                this.updateUI();
                this.navigation.showScreen('welcome-screen');
            }
        });

        // Cerrar modal al hacer click fuera
        document.getElementById('stats-modal').addEventListener('click', (e) => {
            if (e.target.id === 'stats-modal') {
                document.getElementById('stats-modal').classList.remove('active');
            }
        });

        // Setup Drag & Drop
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const wasteItem = document.getElementById('waste-item');
        const bins = document.querySelectorAll('.droppable-bin');

        // Drag events para el residuo
        wasteItem.addEventListener('dragstart', (e) => {
            // Prevenir arrastre si ya estamos procesando o no hay item válido
            if (this.isProcessing || this.currentItemIndex >= this.currentItems.length) {
                e.preventDefault();
                return;
            }
            
            wasteItem.classList.add('dragging');
            this.draggedItem = this.currentItems[this.currentItemIndex];
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', e.target.innerHTML);
            this.clearHintTimer();
        });

        wasteItem.addEventListener('dragend', () => {
            wasteItem.classList.remove('dragging');
        });

        // Drop events para los contenedores
        bins.forEach(bin => {
            bin.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                bin.classList.add('drag-over');
            });

            bin.addEventListener('dragleave', () => {
                bin.classList.remove('drag-over');
            });

            bin.addEventListener('drop', (e) => {
                e.preventDefault();
                bin.classList.remove('drag-over');

                if (this.draggedItem && !this.isProcessing) {
                    const binType = bin.dataset.type;
                    this.handleDrop(this.draggedItem.type, binType);
                    this.draggedItem = null;
                }
            });
        });
    }

    selectAvatar(avatar) {
        this.gameState.setAvatar(avatar);
        const avatarEmoji = AVATARS[avatar];
        document.getElementById('selected-avatar').textContent = avatarEmoji;
        this.navigation.showScreen('intro-screen');
    }

    startLevel(level) {
        this.currentLevel = level;
        this.currentScore = 0;
        this.completedItems = [];
        this.currentItemIndex = 0;
        this.isProcessing = false; // Resetear flag

        // Seleccionar items según el nivel
        const itemsPerLevel = level === 1 ? 5 : level === 2 ? 8 : 11;
        const shuffled = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
        this.currentItems = shuffled.slice(0, itemsPerLevel);

        this.navigation.showScreen('game-screen');
        this.updateGameUI();
        this.showCurrentItem();
        this.startHintTimer();
    }

    showCurrentItem() {
        if (this.currentItemIndex >= this.currentItems.length) {
            // Si no hay más items, completar el nivel inmediatamente
            this.completeLevel();
            return;
        }

        const item = this.currentItems[this.currentItemIndex];
        const wasteImage = document.getElementById('waste-image');
        const wasteItem = document.getElementById('waste-item');
        
        // Asegurarse de que el item sea arrastrable
        wasteItem.setAttribute('draggable', 'true');
        wasteImage.src = item.imageUrl;
        wasteImage.alt = item.name;

        // Reiniciar animación
        wasteItem.style.animation = 'none';
        setTimeout(() => {
            wasteItem.style.animation = '';
        }, 10);
        
        // Resetear el flag de procesamiento
        this.isProcessing = false;
    }

    handleDrop(itemType, binType) {
        // Prevenir múltiples procesamiento simultáneos
        if (this.isProcessing) {
            return;
        }
        
        this.isProcessing = true;
        const isCorrect = itemType === binType;

        this.gameState.recordAnswer(isCorrect);

        if (isCorrect) {
            const messages = AUDIO_MESSAGES.correct;
            const message = messages[Math.floor(Math.random() * messages.length)];

            this.currentScore += 10;
            this.completedItems.push(this.currentItemIndex);

            this.showFeedback(true, message);

            // Deshabilitar arrastre temporalmente
            const wasteItem = document.getElementById('waste-item');
            wasteItem.setAttribute('draggable', 'false');

            setTimeout(() => {
                this.currentItemIndex++;
                this.updateGameUI();

                if (this.currentItemIndex >= this.currentItems.length) {
                    this.completeLevel();
                } else {
                    this.showCurrentItem();
                    this.startHintTimer();
                }
            }, 2000);
        } else {
            const messages = AUDIO_MESSAGES.incorrect;
            const message = messages[Math.floor(Math.random() * messages.length)];

            this.currentScore = Math.max(0, this.currentScore - 3);

            this.showFeedback(false, message);

            setTimeout(() => {
                this.updateGameUI();
                this.startHintTimer();
                this.isProcessing = false; // Permitir intentar de nuevo
            }, 2000);
        }
    }

    showFeedback(isCorrect, message) {
        const overlay = document.getElementById('feedback-overlay');
        const emoji = document.getElementById('feedback-emoji');
        const messageEl = document.getElementById('feedback-message');

        emoji.textContent = isCorrect ? '🎉' : '🤔';
        messageEl.textContent = message;

        overlay.classList.add('active');

        setTimeout(() => {
            overlay.classList.remove('active');
        }, 1500);
    }

    completeLevel() {
        this.clearHintTimer();
        this.gameState.completeLevel(this.currentLevel, this.currentScore);

        // Otorgar insignias
        const newBadges = [];

        if (this.currentScore >= this.currentItems.length * 10) {
            this.gameState.addBadge('perfect-score');
            if (!newBadges.includes('perfect-score')) {
                newBadges.push('perfect-score');
            }
        }

        if (this.currentLevel === 1) {
            this.gameState.addBadge('first-steps');
            if (!newBadges.includes('first-steps')) {
                newBadges.push('first-steps');
            }
        }

        if (this.currentLevel === 3) {
            this.gameState.addBadge('eco-guardian');
            if (!newBadges.includes('eco-guardian')) {
                newBadges.push('eco-guardian');
            }
        }

        // Actualizar pantalla de celebración
        document.getElementById('completion-score').textContent = this.currentScore;

        const badgesContainer = document.getElementById('new-badges');
        badgesContainer.innerHTML = '';

        if (newBadges.length > 0) {
            newBadges.forEach(badgeId => {
                const badge = BADGES[badgeId];
                const badgeEl = document.createElement('div');
                badgeEl.className = 'badge-item';
                badgeEl.innerHTML = `
                    <div class="icon">${badge.icon}</div>
                    <div class="name">${badge.name}</div>
                `;
                badgesContainer.appendChild(badgeEl);
            });
        }

        this.createConfetti();
        this.navigation.showScreen('completion-screen');
        this.updateUI();
    }

    createConfetti() {
        const container = document.getElementById('confetti');
        container.innerHTML = '';

        const colors = ['#fbbf24', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
        }
    }

    updateGameUI() {
        document.getElementById('current-score').textContent = this.currentScore;
        document.getElementById('current-level').textContent = this.currentLevel;
        document.getElementById('completed-count').textContent = this.completedItems.length;
        document.getElementById('total-count').textContent = this.currentItems.length;

        const progress = (this.completedItems.length / this.currentItems.length) * 100;
        document.getElementById('game-progress').style.width = progress + '%';
    }

    startHintTimer() {
        this.clearHintTimer();

        this.hintTimer = setTimeout(() => {
            const currentItem = this.currentItems[this.currentItemIndex];
            const correctBin = document.querySelector(`.droppable-bin[data-type="${currentItem.type}"]`);

            if (correctBin) {
                correctBin.classList.add('highlighted');
                document.getElementById('hint-text').classList.add('show');

                setTimeout(() => {
                    correctBin.classList.remove('highlighted');
                    document.getElementById('hint-text').classList.remove('show');
                }, 3000);
            }
        }, 10000);
    }

    clearHintTimer() {
        if (this.hintTimer) {
            clearTimeout(this.hintTimer);
            this.hintTimer = null;
        }

        document.querySelectorAll('.droppable-bin').forEach(bin => {
            bin.classList.remove('highlighted');
        });
        document.getElementById('hint-text').classList.remove('show');
    }

    showStats() {
        const stats = this.gameState.progress.stats;
        const accuracy = stats.totalAttempts > 0
            ? Math.round((stats.correctAnswers / stats.totalAttempts) * 100)
            : 0;

        document.getElementById('stat-correct').textContent = stats.correctAnswers;
        document.getElementById('stat-incorrect').textContent = stats.incorrectAnswers;
        document.getElementById('stat-total').textContent = stats.totalAttempts;
        document.getElementById('stat-accuracy').textContent = accuracy + '%';

        const badgesContainer = document.getElementById('earned-badges');
        badgesContainer.innerHTML = '';

        if (this.gameState.progress.badges.length === 0) {
            badgesContainer.innerHTML = '<p style="color: #6b7280;">No hay insignias aún. ¡Sigue jugando!</p>';
        } else {
            this.gameState.progress.badges.forEach(badgeId => {
                const badge = BADGES[badgeId];
                if (badge) {
                    const badgeEl = document.createElement('div');
                    badgeEl.className = 'badge';
                    badgeEl.textContent = `${badge.icon} ${badge.name}`;
                    badgesContainer.appendChild(badgeEl);
                }
            });
        }

        document.getElementById('stats-modal').classList.add('active');
    }

    updateUI() {
        // Actualizar mapa de misiones
        document.querySelectorAll('.mission-node').forEach(node => {
            const level = parseInt(node.dataset.level);

            if (this.gameState.progress.completedLevels.includes(level)) {
                node.classList.add('completed');
                node.classList.remove('locked');
            } else if (level > this.gameState.progress.currentLevel) {
                node.classList.add('locked');
                node.classList.remove('completed');
            } else {
                node.classList.remove('locked', 'completed');
            }
        });

        // Actualizar puntuación total y insignias
        document.getElementById('total-score').textContent = this.gameState.progress.totalScore;
        document.getElementById('total-badges').textContent = this.gameState.progress.badges.length;
    }
}

// ==============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ==============================================

document.addEventListener('DOMContentLoaded', () => {
    const game = new GameController();
});