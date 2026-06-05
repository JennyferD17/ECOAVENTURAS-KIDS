// ==============================================
// SISTEMA DE AUDIO
// ==============================================

class AudioManager {
    constructor() {
        this.enabled = true;
        this.audioContext = null;
        this.sounds = {};
        this.currentMusic = null;
        this.init();
    }

    init() {
        // Crear contexto de audio
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Cargar sonidos (usando Text-to-Speech del navegador)
        this.tts = window.speechSynthesis;
        this.voice = null;
        
        // Configurar voz en español
        if (this.tts) {
            const voices = this.tts.getVoices();
            this.voice = voices.find(v => v.lang.startsWith('es')) || voices[0];
            
            // Si las voces no están cargadas aún, esperar
            if (voices.length === 0) {
                this.tts.addEventListener('voiceschanged', () => {
                    const newVoices = this.tts.getVoices();
                    this.voice = newVoices.find(v => v.lang.startsWith('es')) || newVoices[0];
                });
            }
        }
    }

    playSound(frequency, duration, type = 'sine') {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    playSuccess() {
        if (!this.enabled) return;
        // Melodía de éxito
        this.playSound(523.25, 0.2); // Do
        setTimeout(() => this.playSound(659.25, 0.2), 100); // Mi
        setTimeout(() => this.playSound(783.99, 0.4), 200); // Sol
    }

    playError() {
        if (!this.enabled) return;
        // Sonido de error
        this.playSound(200, 0.3, 'sawtooth');
    }

    playClick() {
        if (!this.enabled) return;
        this.playSound(800, 0.1);
    }

    playApplause() {
        if (!this.enabled) return;
        // Simular aplausos con ruido blanco
        const bufferSize = this.audioContext.sampleRate * 2;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = this.audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const gainNode = this.audioContext.createGain();
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1.5);
        
        whiteNoise.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        whiteNoise.start();
        whiteNoise.stop(this.audioContext.currentTime + 1.5);
    }

    playVictoryMusic() {
        if (!this.enabled) return;
        // Melodía de victoria
        const notes = [
            { freq: 523.25, duration: 0.2 }, // Do
            { freq: 587.33, duration: 0.2 }, // Re
            { freq: 659.25, duration: 0.2 }, // Mi
            { freq: 783.99, duration: 0.4 }, // Sol
            { freq: 659.25, duration: 0.2 }, // Mi
            { freq: 783.99, duration: 0.6 }  // Sol
        ];
        
        let time = 0;
        notes.forEach(note => {
            setTimeout(() => this.playSound(note.freq, note.duration), time * 1000);
            time += note.duration;
        });
    }

    speak(text, callback) {
        if (!this.enabled || !this.tts) {
            if (callback) callback();
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1.2;
        
        if (this.voice) {
            utterance.voice = this.voice;
        }

        if (callback) {
            utterance.onend = callback;
        }

        this.tts.speak(utterance);
    }

    toggle() {
        this.enabled = !this.enabled;
        if (!this.enabled && this.tts) {
            this.tts.cancel();
        }
        return this.enabled;
    }
}

// ==============================================
// DATOS DEL JUEGO CON API
// ==============================================

const API_URL = '/api';

const WASTE_ITEMS = [
    // Aprovechables (Blanco)
    {
        id: 'plastic-bottle',
        name: 'Botella de plástico',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1558640476-437a2b9438a2?w=400&h=400&fit=crop'
    },
    {
        id: 'cardboard-box',
        name: 'Caja de cartón',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?w=400&h=400&fit=crop'
    },
    {
        id: 'paper',
        name: 'Papel',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1556888334-c15510fac1ab?w=400&h=400&fit=crop'
    },
    {
        id: 'glass-bottle',
        name: 'Botella de vidrio',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?w=400&h=400&fit=crop'
    },
    {
        id: 'aluminum-can',
        name: 'Lata de aluminio',
        type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1665429333866-95c65952c7e4?w=400&h=400&fit=crop'
    },
    // Orgánicos (Verde)
    {
        id: 'banana-peel',
        name: 'Cáscara de banana',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579523360589-120f265e0988?w=400&h=400&fit=crop'
    },
    {
        id: 'apple-core',
        name: 'Corazón de manzana',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579247289081-dc2a9832539c?w=400&h=400&fit=crop'
    },
    {
        id: 'food-scraps',
        name: 'Restos de comida',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1585285072892-a52481577926?w=400&h=400&fit=crop'
    },
    {
        id: 'orange-peel',
        name: 'Cáscara de naranja',
        type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1549492824-12c7cd53e0ca?w=400&h=400&fit=crop'
    },
    // No aprovechables (Negro)
    {
        id: 'tissue',
        name: 'Papel higiénico',
        type: 'non-recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1588318072736-5d5a82354cb9?w=400&h=400&fit=crop'
    },
    {
        id: 'dirty-napkin',
        name: 'Servilleta sucia',
        type: 'non-recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1513710281312-7a43f9cdbfcc?w=400&h=400&fit=crop'
    }
];

const AVATARS = {
    lion: { emoji: '🦁', name: 'León' },
    turtle: { emoji: '🐢', name: 'Tortuga' },
    hummingbird: { emoji: '🐦', name: 'Colibrí' },
    panda: { emoji: '🐼', name: 'Panda' },
    dolphin: { emoji: '🐬', name: 'Delfín' }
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
        '¡Excelente, Guardián del Planeta!',
        '¡Muy bien! ¡Eres increíble!',
        '¡Perfecto! ¡Sigue así!',
        '¡Lo hiciste genial! ¡Bravo!'
    ],
    incorrect: [
        '¡Casi lo logras! Inténtalo de nuevo',
        'Piensa un poco más, tú puedes',
        'Recuerda los colores de los contenedores'
    ]
};

const NARRATIONS = {
    welcome: '¡Bienvenido a Eco Aventura Kids! El juego donde aprenderás a cuidar nuestro planeta',
    selectAvatar: 'Elige tu guardián favorito. Toca el que más te guste',
    intro: 'El planeta necesita tu ayuda para mantenerlo limpio y verde. ¿Estás listo para esta aventura?',
    tutorialWhite: 'Contenedor Blanco. Aquí van los residuos aprovechables como plástico, cartón, papel y vidrio',
    tutorialGreen: 'Contenedor Verde. Aquí van los residuos orgánicos como cáscaras de frutas y restos de comida',
    tutorialBlack: 'Contenedor Negro. Aquí van los residuos no aprovechables como papel higiénico y servilletas sucias',
    selectMission: 'Selecciona tu misión. Empieza por el nivel uno',
    gameInstruction: '¿Dónde va este residuo? Arrastra la imagen al contenedor correcto',
    levelComplete: '¡Felicitaciones! Completaste el nivel. Ganaste una insignia especial'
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
        // También sincronizar con el servidor si hay API disponible
        this.syncWithServer();
    }

    async syncWithServer() {
        try {
            await fetch(`${API_URL}/progress`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(this.progress)
            });
        } catch (error) {
            console.log('Modo offline - datos guardados localmente');
        }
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
    constructor(audioManager) {
        this.currentScreen = 'welcome-screen';
        this.audio = audioManager;
    }

    showScreen(screenId, narration = null) {
        // Ocultar todas las pantallas
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Mostrar la pantalla solicitada
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
            
            // Narrar si hay mensaje
            if (narration) {
                setTimeout(() => {
                    this.audio.speak(narration);
                }, 500);
            }
        }
    }
}

// ==============================================
// CONTROLADOR DEL JUEGO
// ==============================================

class GameController {
    constructor() {
        this.audio = new AudioManager();
        this.gameState = new GameState();
        this.navigation = new Navigation(this.audio);
        this.currentLevel = 1;
        this.currentScore = 0;
        this.currentItems = [];
        this.completedItems = [];
        this.currentItemIndex = 0;
        this.hintTimer = null;
        this.draggedItem = null;
        this.isProcessing = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUI();
        
        // Mensaje de bienvenida después de un momento
        setTimeout(() => {
            this.audio.speak(NARRATIONS.welcome);
        }, 1000);
    }

    setupEventListeners() {
        // Control de Audio
        document.getElementById('toggle-audio').addEventListener('click', () => {
            const enabled = this.audio.toggle();
            const btn = document.getElementById('toggle-audio');
            btn.textContent = enabled ? '🔊' : '🔇';
            btn.classList.toggle('muted', !enabled);
            this.audio.playClick();
        });

        // Pantalla de Bienvenida
        document.getElementById('play-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('avatar-screen', NARRATIONS.selectAvatar);
        });

        document.getElementById('stats-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.showStats();
        });

        // Selección de Avatar
        document.querySelectorAll('.avatar-card').forEach(card => {
            card.addEventListener('click', () => {
                this.audio.playClick();
                const avatar = card.dataset.avatar;
                this.selectAvatar(avatar);
            });
        });

        // Tutorial
        document.getElementById('start-tutorial-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('tutorial-screen');
            
            // Narrar cada contenedor
            setTimeout(() => {
                this.audio.speak(NARRATIONS.tutorialWhite, () => {
                    setTimeout(() => {
                        this.audio.speak(NARRATIONS.tutorialGreen, () => {
                            setTimeout(() => {
                                this.audio.speak(NARRATIONS.tutorialBlack);
                            }, 1000);
                        });
                    }, 1000);
                });
            }, 500);
        });

        document.getElementById('finish-tutorial-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.gameState.completeTutorial();
            this.navigation.showScreen('missions-screen', NARRATIONS.selectMission);
        });

        // Mapa de Misiones
        document.querySelectorAll('.mission-node').forEach(node => {
            node.addEventListener('click', () => {
                const level = parseInt(node.dataset.level);
                if (!node.classList.contains('locked')) {
                    this.audio.playClick();
                    this.startLevel(level);
                }
            });
        });

        // Juego
        document.getElementById('back-to-missions').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('missions-screen', NARRATIONS.selectMission);
            this.clearHintTimer();
        });

        // Pantalla de Celebración
        document.getElementById('next-level-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('missions-screen', NARRATIONS.selectMission);
        });

        document.getElementById('back-to-missions-completion').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('missions-screen', NARRATIONS.selectMission);
        });

        // Modal de Estadísticas
        document.getElementById('close-stats').addEventListener('click', () => {
            this.audio.playClick();
            document.getElementById('stats-modal').classList.remove('active');
        });

        document.getElementById('reset-progress-btn').addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso?')) {
                this.audio.playClick();
                this.gameState.resetProgress();
                document.getElementById('stats-modal').classList.remove('active');
                this.updateUI();
                this.navigation.showScreen('welcome-screen', NARRATIONS.welcome);
            }
        });

        // Cerrar modal al hacer click fuera
        document.getElementById('stats-modal').addEventListener('click', (e) => {
            if (e.target.id === 'stats-modal') {
                this.audio.playClick();
                document.getElementById('stats-modal').classList.remove('active');
            }
        });

        // Setup Drag & Drop
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const wasteItem = document.getElementById('waste-item');
        const bins = document.querySelectorAll('.droppable-bin');

        // Eventos táctiles para dispositivos móviles
        let touchStartX = 0;
        let touchStartY = 0;

        wasteItem.addEventListener('touchstart', (e) => {
            if (this.isProcessing || this.currentItemIndex >= this.currentItems.length) {
                return;
            }
            const touch = e.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
            wasteItem.classList.add('dragging');
            this.audio.playClick();
        });

        wasteItem.addEventListener('touchmove', (e) => {
            e.preventDefault();
        });

        wasteItem.addEventListener('touchend', (e) => {
            wasteItem.classList.remove('dragging');
            const touch = e.changedTouches[0];
            const element = document.elementFromPoint(touch.clientX, touch.clientY);
            const bin = element.closest('.droppable-bin');
            
            if (bin && !this.isProcessing) {
                const binType = bin.dataset.type;
                const item = this.currentItems[this.currentItemIndex];
                this.handleDrop(item.type, binType);
            }
        });

        // Drag events para escritorio
        wasteItem.addEventListener('dragstart', (e) => {
            if (this.isProcessing || this.currentItemIndex >= this.currentItems.length) {
                e.preventDefault();
                return;
            }
            
            wasteItem.classList.add('dragging');
            this.draggedItem = this.currentItems[this.currentItemIndex];
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', e.target.innerHTML);
            this.clearHintTimer();
            this.audio.playClick();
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
        const avatarData = AVATARS[avatar];
        document.getElementById('selected-avatar').textContent = avatarData.emoji;
        
        this.audio.speak(`Elegiste a ${avatarData.name}. ¡Excelente elección!`, () => {
            setTimeout(() => {
                this.navigation.showScreen('intro-screen', NARRATIONS.intro);
            }, 500);
        });
    }

    startLevel(level) {
        this.currentLevel = level;
        this.currentScore = 0;
        this.completedItems = [];
        this.currentItemIndex = 0;
        this.isProcessing = false;

        // Seleccionar items según el nivel
        const itemsPerLevel = level === 1 ? 5 : level === 2 ? 8 : 11;
        const shuffled = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
        this.currentItems = shuffled.slice(0, itemsPerLevel);

        this.navigation.showScreen('game-screen');
        this.updateGameUI();
        this.showCurrentItem();
        
        // Narrar instrucciones
        setTimeout(() => {
            this.audio.speak(NARRATIONS.gameInstruction);
        }, 500);
        
        this.startHintTimer();
    }

    showCurrentItem() {
        if (this.currentItemIndex >= this.currentItems.length) {
            this.completeLevel();
            return;
        }

        const item = this.currentItems[this.currentItemIndex];
        const wasteImage = document.getElementById('waste-image');
        const wasteItem = document.getElementById('waste-item');
        
        wasteItem.setAttribute('draggable', 'true');
        wasteImage.src = item.imageUrl;
        wasteImage.alt = item.name;

        // Narrar el residuo
        this.audio.speak(`Este es ${item.name}`);

        // Reiniciar animación
        wasteItem.style.animation = 'none';
        setTimeout(() => {
            wasteItem.style.animation = '';
        }, 10);
        
        this.isProcessing = false;
    }

    handleDrop(itemType, binType) {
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

            this.audio.playSuccess();
            this.showFeedback(true, message);
            
            // Narrar mensaje de éxito
            setTimeout(() => {
                this.audio.speak(message);
            }, 500);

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
            }, 3000);
        } else {
            const messages = AUDIO_MESSAGES.incorrect;
            const message = messages[Math.floor(Math.random() * messages.length)];

            this.currentScore = Math.max(0, this.currentScore - 3);

            this.audio.playError();
            this.showFeedback(false, message);
            
            // Narrar mensaje de error
            setTimeout(() => {
                this.audio.speak(message);
            }, 500);

            setTimeout(() => {
                this.updateGameUI();
                this.startHintTimer();
                this.isProcessing = false;
            }, 3000);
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
        }, 2500);
    }

    completeLevel() {
        this.clearHintTimer();
        this.gameState.completeLevel(this.currentLevel, this.currentScore);

        // Sonidos de celebración
        this.audio.playVictoryMusic();
        setTimeout(() => {
            this.audio.playApplause();
        }, 500);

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
        
        // Narrar victoria
        setTimeout(() => {
            this.audio.speak(NARRATIONS.levelComplete);
        }, 1000);
        
        this.updateUI();
    }

    createConfetti() {
        const container = document.getElementById('confetti');
        container.innerHTML = '';

        const colors = ['#fbbf24', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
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
                
                // Narrar pista
                this.audio.speak('Mira el brillo. Este es el contenedor correcto');

                setTimeout(() => {
                    correctBin.classList.remove('highlighted');
                    document.getElementById('hint-text').classList.remove('show');
                }, 4000);
            }
        }, 15000);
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
    
    // Hacer global para debugging
    window.game = game;
});
