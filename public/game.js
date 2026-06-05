// ==============================================
// ECOAVENTURA KIDS - JUEGO COMPLETO
// Sistema de Audio + Introducción Videojuego + Tutorial
// ==============================================

// ==============================================
// SISTEMA DE AUDIO MEJORADO
// ==============================================

class AudioManager {
    constructor() {
        this.enabled = true;
        this.audioContext = null;
        this.tts = null;
        this.voice = null;
        this.welcomePlayed = false;
        this.init();
    }

    init() {
        // Crear contexto de audio
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Configurar Text-to-Speech
        this.tts = window.speechSynthesis;
        
        // Esperar a que las voces se carguen
        const loadVoices = () => {
            const voices = this.tts.getVoices();
            // Buscar voz en español
            this.voice = voices.find(v => v.lang.startsWith('es')) || voices[0];
        };
        
        if (this.tts) {
            loadVoices();
            this.tts.addEventListener('voiceschanged', loadVoices);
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
        this.playSound(523.25, 0.2); // Do
        setTimeout(() => this.playSound(659.25, 0.2), 150); // Mi
        setTimeout(() => this.playSound(783.99, 0.4), 300); // Sol
    }

    playError() {
        if (!this.enabled) return;
        this.playSound(300, 0.2, 'triangle');
        setTimeout(() => this.playSound(250, 0.3, 'triangle'), 150);
    }

    playClick() {
        if (!this.enabled) return;
        this.playSound(800, 0.1, 'sine');
    }

    playButtonClick() {
        if (!this.enabled) return;
        // Melodía especial para botón JUGAR
        this.playSound(600, 0.15);
        setTimeout(() => this.playSound(800, 0.15), 100);
        setTimeout(() => this.playSound(1000, 0.2), 200);
    }

    playApplause() {
        if (!this.enabled) return;
        const bufferSize = this.audioContext.sampleRate * 2;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = this.audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const gainNode = this.audioContext.createGain();
        gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1.5);
        
        whiteNoise.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        whiteNoise.start();
        whiteNoise.stop(this.audioContext.currentTime + 1.5);
    }

    playVictoryMusic() {
        if (!this.enabled) return;
        const notes = [
            { freq: 523.25, duration: 0.2 },
            { freq: 587.33, duration: 0.2 },
            { freq: 659.25, duration: 0.2 },
            { freq: 783.99, duration: 0.4 },
            { freq: 659.25, duration: 0.2 },
            { freq: 783.99, duration: 0.6 }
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

        this.tts.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.85; // Más lento para niños
        utterance.pitch = 1.3; // Voz infantil
        utterance.volume = 1.0;
        
        if (this.voice) {
            utterance.voice = this.voice;
        }

        if (callback) {
            utterance.onend = callback;
        }

        this.tts.speak(utterance);
    }

    playWelcome() {
        if (this.welcomePlayed) return;
        
        setTimeout(() => {
            this.speak('¡Bienvenido a Eco Aventura Kids!');
            this.welcomePlayed = true;
        }, 1500);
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
// DATOS DEL JUEGO
// ==============================================

const AVATARS = {
    lion: { emoji: '🦁', name: 'León' },
    turtle: { emoji: '🐢', name: 'Tortuga' },
    hummingbird: { emoji: '🐦', name: 'Colibrí' },
    panda: { emoji: '🐼', name: 'Panda' },
    dolphin: { emoji: '🐬', name: 'Delfín' },
    elephant: { emoji: '🐘', name: 'Elefante' },
    owl: { emoji: '🦉', name: 'Búho' },
    fox: { emoji: '🦊', name: 'Zorro' }
};

const WASTE_ITEMS = [
    { id: 'plastic-bottle', name: 'Botella de plástico', type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1558640476-437a2b9438a2?w=400&h=400&fit=crop' },
    { id: 'cardboard-box', name: 'Caja de cartón', type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?w=400&h=400&fit=crop' },
    { id: 'paper', name: 'Papel', type: 'recyclable',
        imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.4OsvIE0zTkOH71dMvyYttAHaEv?pid=Api&P=0&h=180' },
    { id: 'glass-bottle', name: 'Botella de vidrio', type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?w=400&h=400&fit=crop' },
    { id: 'aluminum-can', name: 'Lata de aluminio', type: 'recyclable',
        imageUrl: 'https://images.unsplash.com/photo-1665429333866-95c65952c7e4?w=400&h=400&fit=crop' },
    { id: 'banana-peel', name: 'Cáscara de banana', type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579523360589-120f265e0988?w=400&h=400&fit=crop' },
    { id: 'apple-core', name: 'Corazón de manzana', type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1579247289081-dc2a9832539c?w=400&h=400&fit=crop' },
    { id: 'food-scraps', name: 'Restos de comida', type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1585285072892-a52481577926?w=400&h=400&fit=crop' },
    { id: 'orange-peel', name: 'Cáscara de naranja', type: 'organic',
        imageUrl: 'https://images.unsplash.com/photo-1549492824-12c7cd53e0ca?w=400&h=400&fit=crop' },
    { id: 'tissue', name: 'Papel higiénico', type: 'non-recyclable',
        imageUrl: 'https://www.laprensagrafica.com/__export/1727299015719/sites/prensagrafica/img/2024/09/25/papel_higienico.jpeg_20896918.jpeg' },
    { id: 'dirty-napkin', name: 'Servilleta sucia', type: 'non-recyclable',
        imageUrl: 'https://thumbs.dreamstime.com/b/servilleta-usada-cuadrado-aislada-en-blanco-47370885.jpg' }
];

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

// NARRACIONES TIPO VIDEOJUEGO
const NARRATIONS = {
    scene1: 'Hace mucho tiempo... en nuestro hermoso planeta Tierra... algo terrible sucedió. La basura comenzó a aparecer por todas partes. El planeta se puso muy triste.',
    scene2: 'Pero entonces... apareció un héroe especial. ¡Eres TÚ! El guardián del planeta. Con tus poderes especiales, puedes salvar la Tierra.',
    scene3: 'Los sabios del planeta te dieron tres canecas mágicas. Cada unaa tiene un poder diferente. La caneca blanca, la caneca verde y la caneca negra. Juntass limpiarán el mundo.',
    scene4: 'Si usas bien las canecas mágicas, el planeta volverá a sonreír. Los árboles crecerán, las flores florecerán, y todos seremos felices. ¡Tu aventura comienza ahora!',
    tutorialWhite: 'Este es la cenca blanca mágica.En ella se pueden transformar los residuos aprovechables. Ponle botellas de plástico, cajas de cartón, papeles limpios, y botellas de vidrio. ¡Él los convertirá en cosas nuevas!',
    tutorialGreen: 'Este es la caneca verde mágica. Ella ama la naturaleza. Dale cáscaras de frutas, restos de comida, y cáscaras de verduras. ¡Él los convertirá en tierra fértil para las plantas!',
    tutorialBlack: 'Este es la caneca negar mágica. Ella cuida lo que ya no se puede usar. Dale papel higiénico usado y servilletas sucias. ¡Él se encargará de ellos de forma segura!'
};

// ==============================================
// CONTROLADOR DE INTRODUCCIÓN VIDEOJUEGO
// ==============================================

class IntroController {
    constructor(audioManager, onComplete) {
        this.audio = audioManager;
        this.onComplete = onComplete;
        this.currentScene = 1;
        this.totalScenes = 4;
        this.isPlaying = false;
    }

    start() {
        this.isPlaying = true;
        this.showScene(1);
    }

    showScene(sceneNumber) {
        document.querySelectorAll('.intro-scene').forEach(scene => {
            scene.classList.remove('active');
        });

        const scene = document.getElementById(`scene-${sceneNumber}`);
        if (scene) {
            scene.classList.add('active');
            this.narrateScene(sceneNumber);
        }

        this.currentScene = sceneNumber;

        if (sceneNumber < this.totalScenes) {
            setTimeout(() => {
                if (this.isPlaying) {
                    this.showScene(sceneNumber + 1);
                }
            }, 10000); // 8 segundos por escena para narración completa
        } else {
            setTimeout(() => {
                if (this.isPlaying) {
                    this.complete();
                }
            }, 10000);
        }
    }

    narrateScene(sceneNumber) {
        let narration = '';
        switch (sceneNumber) {
            case 1: narration = NARRATIONS.scene1; break;
            case 2: narration = NARRATIONS.scene2; break;
            case 3: narration = NARRATIONS.scene3; break;
            case 4: narration = NARRATIONS.scene4; break;
        }
        
        setTimeout(() => {
            this.audio.speak(narration);
        }, 1000);
    }

    skip() {
        this.isPlaying = false;
        this.complete();
    }

    complete() {
        if (this.onComplete) {
            this.onComplete();
        }
    }
}

// ==============================================
// CONTROLADOR DE TUTORIAL INTERACTIVO
// ==============================================

class TutorialController {
    constructor(audioManager, onComplete) {
        this.audio = audioManager;
        this.onComplete = onComplete;
        this.currentStep = 0;
        this.totalSteps = 3;
        this.steps = ['tutorial-white', 'tutorial-green', 'tutorial-black'];
    }

    start() {
        this.showStep(0);
    }

    showStep(stepIndex) {
        document.querySelectorAll('.tutorial-step').forEach(step => {
            step.classList.remove('active');
        });

        const step = document.getElementById(this.steps[stepIndex]);
        if (step) {
            step.classList.add('active');
            this.narrateStep(stepIndex);
        }

        const dots = document.querySelectorAll('.tutorial-dots .dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === stepIndex);
        });

        document.getElementById('prev-tutorial').disabled = (stepIndex === 0);
        document.getElementById('next-tutorial').disabled = (stepIndex === this.totalSteps - 1);

        this.currentStep = stepIndex;
    }

    narrateStep(stepIndex) {
        let narration = '';
        switch (stepIndex) {
            case 0: narration = NARRATIONS.tutorialWhite; break;
            case 1: narration = NARRATIONS.tutorialGreen; break;
            case 2: narration = NARRATIONS.tutorialBlack; break;
        }
        
        setTimeout(() => {
            this.audio.speak(narration);
        }, 1000);
    }

    next() {
        if (this.currentStep < this.totalSteps - 1) {
            this.audio.playClick();
            this.showStep(this.currentStep + 1);
        }
    }

    prev() {
        if (this.currentStep > 0) {
            this.audio.playClick();
            this.showStep(this.currentStep - 1);
        }
    }

    complete() {
        this.audio.playClick();
        if (this.onComplete) {
            this.onComplete();
        }
    }
}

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
    constructor(audioManager) {
        this.currentScreen = 'welcome-screen';
        this.audio = audioManager;
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
        }
    }
}

// ==============================================
// CONTROLADOR PRINCIPAL DEL JUEGO
// ==============================================

class GameController {
    constructor() {
        this.audio = new AudioManager();
        this.gameState = new GameState();
        this.navigation = new Navigation(this.audio);
        this.introController = null;
        this.tutorialController = null;
        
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
        
        // Audio de bienvenida
        this.audio.playWelcome();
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

        // Botón JUGAR con sonido especial
        document.getElementById('play-btn').addEventListener('click', () => {
            this.audio.playButtonClick(); // Sonido especial
            setTimeout(() => {
                this.navigation.showScreen('avatar-screen');
                this.audio.speak('Elige tu guardián favorito. Toca el que más te guste');
            }, 400);
        });

        // Estadísticas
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

        // Skip Intro
        document.getElementById('skip-intro-btn').addEventListener('click', () => {
            this.audio.playClick();
            if (this.introController) {
                this.introController.skip();
            }
        });

        // Tutorial Navigation
        document.getElementById('prev-tutorial').addEventListener('click', () => {
            if (this.tutorialController) {
                this.tutorialController.prev();
            }
        });

        document.getElementById('next-tutorial').addEventListener('click', () => {
            if (this.tutorialController) {
                this.tutorialController.next();
            }
        });

        document.getElementById('finish-tutorial-btn').addEventListener('click', () => {
            if (this.tutorialController) {
                this.tutorialController.complete();
            }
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
            this.navigation.showScreen('missions-screen');
            this.clearHintTimer();
        });

        // Celebración
        document.getElementById('next-level-btn').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('missions-screen');
        });

        document.getElementById('back-to-missions-completion').addEventListener('click', () => {
            this.audio.playClick();
            this.navigation.showScreen('missions-screen');
        });

        // Modal Estadísticas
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
                this.navigation.showScreen('welcome-screen');
            }
        });

        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const wasteItem = document.getElementById('waste-item');
        const bins = document.querySelectorAll('.droppable-bin');

        // Touch events
        wasteItem.addEventListener('touchstart', (e) => {
            if (this.isProcessing) return;
            wasteItem.classList.add('dragging');
            this.audio.playClick();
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

        // Drag events
        wasteItem.addEventListener('dragstart', (e) => {
            if (this.isProcessing) {
                e.preventDefault();
                return;
            }
            
            wasteItem.classList.add('dragging');
            this.draggedItem = this.currentItems[this.currentItemIndex];
            this.clearHintTimer();
            this.audio.playClick();
        });

        wasteItem.addEventListener('dragend', () => {
            wasteItem.classList.remove('dragging');
        });

        bins.forEach(bin => {
            bin.addEventListener('dragover', (e) => {
                e.preventDefault();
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
        document.getElementById('intro-avatar').textContent = avatarData.emoji;
        
        this.audio.speak(`Elegiste a ${avatarData.name}. ¡Excelente elección!`, () => {
            setTimeout(() => {
                this.startIntro();
            }, 1000);
        });
    }

    startIntro() {
        this.navigation.showScreen('intro-screen');
        
        this.introController = new IntroController(this.audio, () => {
            this.startTutorial();
        });
        
        this.introController.start();
    }

    startTutorial() {
        this.navigation.showScreen('tutorial-screen');
        
        this.tutorialController = new TutorialController(this.audio, () => {
            this.gameState.completeTutorial();
            this.navigation.showScreen('missions-screen');
            this.audio.speak('Selecciona tu misión. Empieza por el nivel uno');
        });
        
        this.tutorialController.start();
    }

    startLevel(level) {
        this.currentLevel = level;
        this.currentScore = 0;
        this.completedItems = [];
        this.currentItemIndex = 0;
        this.isProcessing = false;

        const itemsPerLevel = level === 1 ? 5 : level === 2 ? 8 : 11;
        const shuffled = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
        this.currentItems = shuffled.slice(0, itemsPerLevel);

        this.navigation.showScreen('game-screen');
        this.updateGameUI();
        this.showCurrentItem();
        
        setTimeout(() => {
            this.audio.speak('¿Dónde va este residuo? Arrastra la imagen al contenedor correcto');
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

        this.audio.speak(`Este es ${item.name}`);

        wasteItem.style.animation = 'none';
        setTimeout(() => {
            wasteItem.style.animation = '';
        }, 10);
        
        this.isProcessing = false;
    }

    handleDrop(itemType, binType) {
        if (this.isProcessing) return;
        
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

        this.audio.playVictoryMusic();
        setTimeout(() => {
            this.audio.playApplause();
        }, 500);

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
        
        setTimeout(() => {
            this.audio.speak('¡Felicitaciones! Completaste la misión. Ganaste una insignia especial');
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

        document.getElementById('total-score').textContent = this.gameState.progress.totalScore;
        document.getElementById('total-badges').textContent = this.gameState.progress.badges.length;
    }
}

// ==============================================
// INICIALIZACIÓN
// ==============================================

document.addEventListener('DOMContentLoaded', () => {
    const game = new GameController();
    window.game = game; // Para debugging
});
