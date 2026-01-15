// Estado del Juego
const gameState = {
    currentLevel: 1,
    totalDimes: 0,
    completedLevels: [],
    unlockedRewards: [],
    achievements: [],
    totalAnswers: 0,
    correctAnswers: 0
};

// Sistema de Logros
const achievements = [
    {
        id: 'first_level',
        name: 'Primer Paso',
        description: 'Completa tu primer nivel',
        icon: '🎯',
        condition: (state) => state.completedLevels.length >= 1
    },
    {
        id: 'half_way',
        name: 'A Medio Camino',
        description: 'Completa 3 niveles',
        icon: '🚶',
        condition: (state) => state.completedLevels.length >= 3
    },
    {
        id: 'master',
        name: 'Maestro Minero',
        description: 'Completa todos los niveles',
        icon: '👑',
        condition: (state) => state.completedLevels.length >= 5
    },
    {
        id: 'rich',
        name: 'Rico en DIMES',
        description: 'Acumula 500 DIMES',
        icon: '💰',
        condition: (state) => state.totalDimes >= 500
    },
    {
        id: 'perfect',
        name: 'Respuestas Perfectas',
        description: 'Responde correctamente 5 preguntas',
        icon: '⭐',
        condition: (state) => state.correctAnswers >= 5
    },
    {
        id: 'shopper',
        name: 'Gran Comprador',
        description: 'Canjea tu primera recompensa',
        icon: '🛒',
        condition: (state) => state.unlockedRewards.length >= 1
    }
];

// Niveles del Juego
const levels = [
    {
        id: 1,
        title: "Conociendo la Minería Legal",
        progress: 0,
        dialogue: "¡Bienvenido! La minería legal en Perú representa el 10% del PBI y el 60% de las exportaciones totales del país. Es fundamental para nuestro desarrollo económico.",
        scenario: {
            elements: [
                { icon: "🏫", name: "Escuela", description: "Mejorada con Canon Minero" },
                { icon: "🏥", name: "Hospital", description: "Construido con recursos mineros" },
                { icon: "🛣️", name: "Carretera", description: "Infraestructura desarrollada" }
            ]
        },
        challenge: {
            question: "¿Qué porcentaje del PBI representa la minería legal en Perú?",
            options: [
                { text: "5%", correct: false },
                { text: "10%", correct: true },
                { text: "15%", correct: false },
                { text: "20%", correct: false }
            ],
            explanation: "La minería legal representa el 10% del PBI peruano, siendo uno de los sectores más importantes de la economía nacional."
        },
        dimesReward: 50
    },
    {
        id: 2,
        title: "El Canon Minero",
        progress: 0,
        dialogue: "El Canon Minero es el dinero que las empresas mineras pagan al Estado y que se distribuye a las regiones donde se realiza la actividad minera.",
        scenario: {
            elements: [
                { icon: "💰", name: "Canon Minero", description: "Recursos para desarrollo" },
                { icon: "📚", name: "Educación", description: "Mejora de escuelas" },
                { icon: "💧", name: "Agua Potable", description: "Proyectos de saneamiento" }
            ]
        },
        challenge: {
            question: "¿Qué es el Canon Minero?",
            options: [
                { text: "Un impuesto que pagan las empresas mineras al Estado", correct: true },
                { text: "Un tipo de mineral", correct: false },
                { text: "Una herramienta minera", correct: false },
                { text: "Un método de extracción", correct: false }
            ],
            explanation: "El Canon Minero es el dinero que las empresas mineras pagan al Estado y que se distribuye a las regiones donde se realiza la actividad minera, financiando proyectos de desarrollo local."
        },
        dimesReward: 75
    },
    {
        id: 3,
        title: "Minería Responsable y Sostenible",
        progress: 0,
        dialogue: "La minería legal debe cumplir con estrictos estándares ambientales y sociales. Las empresas deben proteger el medio ambiente y trabajar con las comunidades.",
        scenario: {
            elements: [
                { icon: "🌱", name: "Revegetación", description: "Restauración ambiental" },
                { icon: "🤝", name: "Comunidad", description: "Diálogo y participación" },
                { icon: "♻️", name: "Reciclaje", description: "Gestión de residuos" }
            ]
        },
        challenge: {
            question: "¿Qué debe hacer una empresa minera legal para ser responsable?",
            options: [
                { text: "Solo extraer minerales sin preocuparse por el ambiente", correct: false },
                { text: "Cumplir estándares ambientales y trabajar con comunidades", correct: true },
                { text: "Operar sin permisos", correct: false },
                { text: "Ignorar las leyes ambientales", correct: false }
            ],
            explanation: "La minería legal y responsable debe cumplir con estrictos estándares ambientales, trabajar en diálogo con las comunidades locales, y contribuir al desarrollo sostenible."
        },
        dimesReward: 100
    },
    {
        id: 4,
        title: "Impacto en las Comunidades",
        progress: 0,
        dialogue: "Cuando la minería es legal y responsable, las comunidades se benefician con mejores servicios de salud, educación, infraestructura y oportunidades de empleo.",
        scenario: {
            elements: [
                { icon: "👨‍💼", name: "Empleo", description: "Oportunidades laborales" },
                { icon: "🏗️", name: "Infraestructura", description: "Carreteras y puentes" },
                { icon: "💡", name: "Tecnología", description: "Acceso a internet y energía" }
            ]
        },
        challenge: {
            question: "¿Cómo beneficia la minería legal a las comunidades?",
            options: [
                { text: "Solo genera dinero para el gobierno", correct: false },
                { text: "Mejora servicios de salud, educación e infraestructura", correct: true },
                { text: "No beneficia a nadie", correct: false },
                { text: "Solo beneficia a las empresas", correct: false }
            ],
            explanation: "La minería legal beneficia a las comunidades a través del Canon Minero, que financia mejoras en salud, educación, infraestructura, y genera empleo directo e indirecto."
        },
        dimesReward: 125
    },
    {
        id: 5,
        title: "Licencia Social",
        progress: 0,
        dialogue: "La licencia social es la aceptación de las comunidades hacia los proyectos mineros. Se obtiene mediante diálogo, transparencia y beneficios reales para la población.",
        scenario: {
            elements: [
                { icon: "🗣️", name: "Diálogo", description: "Comunicación constante" },
                { icon: "👁️", name: "Transparencia", description: "Información clara" },
                { icon: "✅", name: "Aceptación", description: "Licencia social obtenida" }
            ]
        },
        challenge: {
            question: "¿Qué es la licencia social en minería?",
            options: [
                { text: "Un documento del gobierno", correct: false },
                { text: "La aceptación de las comunidades hacia proyectos mineros", correct: true },
                { text: "Un tipo de mineral", correct: false },
                { text: "Un permiso ambiental", correct: false }
            ],
            explanation: "La licencia social es la aceptación y apoyo de las comunidades locales hacia los proyectos mineros. Se obtiene mediante diálogo transparente, participación ciudadana y beneficios reales para la población."
        },
        dimesReward: 150
    }
];

// Recompensas disponibles
const rewards = [
    {
        id: 1,
        name: "Auriculares Huawei",
        icon: "🎧",
        cost: 200,
        description: "Auriculares inalámbricos de alta calidad"
    },
    {
        id: 2,
        name: "Smartwatch Huawei",
        icon: "⌚",
        cost: 500,
        description: "Reloj inteligente con múltiples funciones"
    },
    {
        id: 3,
        name: "Tablet Huawei",
        icon: "📱",
        cost: 800,
        description: "Tablet para estudiar y trabajar"
    },
    {
        id: 4,
        name: "Smartphone Huawei",
        icon: "📲",
        cost: 1000,
        description: "Teléfono inteligente de última generación"
    },
    {
        id: 5,
        name: "Laptop Huawei",
        icon: "💻",
        cost: 1500,
        description: "Computadora portátil para productividad"
    }
];

// Inicialización del Juego
document.addEventListener('DOMContentLoaded', () => {
    initializeGame();
});

function initializeGame() {
    // Botones de navegación
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('nextLevelBtn').addEventListener('click', nextLevel);
    document.getElementById('restartBtn').addEventListener('click', restartGame);
    document.getElementById('backToGameBtn').addEventListener('click', backToGame);
    document.getElementById('statsBtn').addEventListener('click', showStats);
    
    // Modal de estadísticas
    const statsModal = document.getElementById('statsModal');
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            statsModal.classList.remove('active');
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === statsModal) {
            statsModal.classList.remove('active');
        }
    });
    
    // Inicializar canvas de partículas
    initParticles();
    
    // Cargar estado guardado
    loadGameState();
    updateUI();
    checkAchievements();
}

function startGame() {
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');
    loadLevel(gameState.currentLevel);
}

function loadLevel(levelNumber) {
    const level = levels[levelNumber - 1];
    if (!level) {
        showCompletionMessage();
        return;
    }

    // Actualizar UI del nivel
    document.getElementById('levelTitle').textContent = `Nivel ${levelNumber}: ${level.title}`;
    document.getElementById('dialogueText').textContent = level.dialogue;
    document.getElementById('currentLevel').textContent = levelNumber;
    
    // Actualizar progreso
    updateProgress(level.progress);
    
    // Mostrar escenario
    displayScenario(level.scenario);
    
    // Mostrar desafío
    displayChallenge(level.challenge);
    
    // Ocultar botón siguiente nivel
    document.getElementById('nextLevelBtn').style.display = 'none';
    
    // Mostrar información educativa si el nivel está completado
    if (gameState.completedLevels.includes(levelNumber)) {
        showEducationalInfo(level.challenge.explanation);
    }
}

function displayScenario(scenario) {
    const scenarioElements = document.getElementById('scenarioElements');
    scenarioElements.innerHTML = '';
    
    scenario.elements.forEach(element => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'scenario-element';
        elementDiv.innerHTML = `
            <div class="scenario-element-icon">${element.icon}</div>
            <div style="font-weight: bold; margin-bottom: 5px;">${element.name}</div>
            <div style="font-size: 12px; color: var(--text-light);">${element.description}</div>
        `;
        scenarioElements.appendChild(elementDiv);
    });
}

function displayChallenge(challenge) {
    const questionElement = document.getElementById('challengeQuestion');
    const optionsContainer = document.getElementById('optionsContainer');
    const educationalInfo = document.getElementById('educationalInfo');
    
    questionElement.textContent = challenge.question;
    optionsContainer.innerHTML = '';
    educationalInfo.classList.remove('active');
    
    challenge.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option.text;
        optionBtn.addEventListener('click', () => handleAnswer(option, challenge, optionBtn));
        optionsContainer.appendChild(optionBtn);
    });
}

function handleAnswer(option, challenge, buttonElement) {
    const options = document.querySelectorAll('.option-btn');
    options.forEach(btn => btn.disabled = true);
    
    gameState.totalAnswers++;
    
    if (option.correct) {
        buttonElement.classList.add('correct');
        gameState.correctAnswers++;
        const dimesEarned = levels[gameState.currentLevel - 1].dimesReward;
        gameState.totalDimes += dimesEarned;
        
        if (!gameState.completedLevels.includes(gameState.currentLevel)) {
            gameState.completedLevels.push(gameState.currentLevel);
        }
        
        // Efectos visuales
        showDimesNotification(dimesEarned);
        createParticles();
        showCelebration();
        
        // Mostrar información educativa
        setTimeout(() => {
            showEducationalInfo(challenge.explanation);
            document.getElementById('nextLevelBtn').style.display = 'block';
        }, 1000);
        
        // Actualizar DIMES y verificar logros
        updateDimes();
        checkAchievements();
        saveGameState();
    } else {
        buttonElement.classList.add('incorrect');
        // Mostrar la respuesta correcta
        options.forEach(btn => {
            const optionText = btn.textContent;
            const correctOption = challenge.options.find(opt => opt.correct);
            if (optionText === correctOption.text) {
                btn.classList.add('correct');
            }
        });
        
        setTimeout(() => {
            showEducationalInfo(challenge.explanation);
        }, 1000);
    }
}

function showEducationalInfo(explanation) {
    const educationalInfo = document.getElementById('educationalInfo');
    educationalInfo.innerHTML = `
        <h4>📚 Información Importante</h4>
        <p>${explanation}</p>
    `;
    educationalInfo.classList.add('active');
}

function updateProgress(progress) {
    const progressBar = document.getElementById('levelProgress');
    const level = levels[gameState.currentLevel - 1];
    const progressPercent = gameState.completedLevels.includes(gameState.currentLevel) ? 100 : progress;
    progressBar.style.width = `${progressPercent}%`;
}

function updateDimes() {
    document.getElementById('dimesCount').textContent = gameState.totalDimes;
    document.getElementById('totalDimes').textContent = gameState.totalDimes;
    updateRewardsPanel();
}

function updateRewardsPanel() {
    const rewardsList = document.getElementById('rewardsList');
    rewardsList.innerHTML = '';
    
    const recentRewards = gameState.completedLevels.slice(-3).reverse();
    recentRewards.forEach(levelNum => {
        const rewardItem = document.createElement('div');
        rewardItem.className = 'reward-item';
        rewardItem.innerHTML = `
            <strong>Nivel ${levelNum} completado</strong><br>
            <span style="color: var(--gold-color);">+${levels[levelNum - 1].dimesReward} DIMES</span>
        `;
        rewardsList.appendChild(rewardItem);
    });
}

function nextLevel() {
    if (gameState.currentLevel < levels.length) {
        gameState.currentLevel++;
        loadLevel(gameState.currentLevel);
        saveGameState();
    } else {
        showCompletionMessage();
    }
}

function showCompletionMessage() {
    const levelContent = document.querySelector('.level-content');
    levelContent.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 80px; margin-bottom: 20px;">🎉</div>
            <h2 style="color: var(--primary-color); margin-bottom: 20px;">¡Felicitaciones!</h2>
            <p style="font-size: 18px; margin-bottom: 30px;">
                Has completado todos los niveles de Minequest. 
                Has aprendido sobre la importancia de la minería legal en Perú.
            </p>
            <div style="background: linear-gradient(135deg, #FFF9C4 0%, #FFE082 100%); padding: 20px; border-radius: 15px; margin-bottom: 30px;">
                <div style="font-size: 24px; font-weight: bold; color: var(--dark-gold);">
                    Total DIMES acumulados: ${gameState.totalDimes}
                </div>
            </div>
            <button onclick="showRewardsScreen()" class="btn btn-primary" style="margin-right: 15px;">
                Ver Recompensas
            </button>
            <button onclick="restartGame()" class="btn btn-outline">
                Jugar de Nuevo
            </button>
        </div>
    `;
}

function showRewardsScreen() {
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('rewardsScreen').classList.add('active');
    displayRewardsShop();
}

function displayRewardsShop() {
    const rewardsShop = document.getElementById('rewardsShop');
    rewardsShop.innerHTML = '';
    
    rewards.forEach(reward => {
        const rewardCard = document.createElement('div');
        const canAfford = gameState.totalDimes >= reward.cost;
        const isUnlocked = gameState.unlockedRewards.includes(reward.id);
        
        rewardCard.className = `reward-card ${canAfford ? 'affordable' : 'unaffordable'}`;
        rewardCard.innerHTML = `
            <div class="reward-icon">${reward.icon}</div>
            <div class="reward-name">${reward.name}</div>
            <div class="reward-cost">${reward.cost} DIMES</div>
            <div class="reward-description">${reward.description}</div>
            ${isUnlocked ? 
                '<div style="color: var(--success-green); font-weight: bold; margin-top: 10px;">✓ Canjeado</div>' :
                `<button class="redeem-btn" ${canAfford ? '' : 'disabled'} onclick="redeemReward(${reward.id})">
                    Canjear
                </button>`
            }
        `;
        rewardsShop.appendChild(rewardCard);
    });
}

function redeemReward(rewardId) {
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) return;
    
    if (gameState.totalDimes >= reward.cost && !gameState.unlockedRewards.includes(rewardId)) {
        if (confirm(`¿Deseas canjear ${reward.cost} DIMES por ${reward.name}?`)) {
            gameState.totalDimes -= reward.cost;
            gameState.unlockedRewards.push(rewardId);
            updateDimes();
            displayRewardsShop();
            checkAchievements();
            saveGameState();
            alert(`¡Felicidades! Has canjeado ${reward.name}. Los productos Huawei estarán disponibles próximamente.`);
        }
    }
}

function backToGame() {
    document.getElementById('rewardsScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');
    loadLevel(gameState.currentLevel);
}

function restartGame() {
    if (confirm('¿Estás seguro de que deseas reiniciar el juego? Perderás todo tu progreso.')) {
        gameState.currentLevel = 1;
        gameState.totalDimes = 0;
        gameState.completedLevels = [];
        gameState.unlockedRewards = [];
        gameState.achievements = [];
        gameState.totalAnswers = 0;
        gameState.correctAnswers = 0;
        saveGameState();
        loadLevel(1);
        updateDimes();
        checkAchievements();
    }
}

// Guardar y cargar estado del juego
function saveGameState() {
    localStorage.setItem('minequest_gameState', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('minequest_gameState');
    if (saved) {
        const savedState = JSON.parse(saved);
        Object.assign(gameState, savedState);
    }
    updateDimes();
}

function updateUI() {
    updateDimes();
    if (document.getElementById('gameScreen').classList.contains('active')) {
        loadLevel(gameState.currentLevel);
    }
}

// Sistema de Logros
function checkAchievements() {
    achievements.forEach(achievement => {
        if (!gameState.achievements.includes(achievement.id) && achievement.condition(gameState)) {
            gameState.achievements.push(achievement.id);
            showAchievementNotification(achievement);
            saveGameState();
        }
    });
    updateStatsDisplay();
}

function showAchievementNotification(achievement) {
    // Crear notificación de logro
    const notification = document.createElement('div');
    notification.className = 'dimes-notification show';
    notification.innerHTML = `
        <div class="dimes-notification-content">
            <span style="font-size: 40px;">${achievement.icon}</span>
            <div>
                <div style="font-size: 18px;">¡Logro Desbloqueado!</div>
                <div style="font-size: 16px;">${achievement.name}</div>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Sistema de Partículas
let particles = [];
let animationId = null;

function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function createParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,
            life: 1,
            decay: Math.random() * 0.02 + 0.01,
            size: Math.random() * 5 + 3,
            color: `hsl(${Math.random() * 60 + 30}, 100%, 50%)`
        });
    }
    
    if (!animationId) {
        animateParticles(ctx);
    }
}

function animateParticles(ctx) {
    const canvas = document.getElementById('particlesCanvas');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles = particles.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.2; // gravedad
        particle.life -= particle.decay;
        
        if (particle.life > 0) {
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            return true;
        }
        return false;
    });
    
    if (particles.length > 0) {
        animationId = requestAnimationFrame(() => animateParticles(ctx));
    } else {
        animationId = null;
    }
}

// Efecto de celebración
function showCelebration() {
    const celebrations = ['🎉', '✨', '🌟', '💫', '⭐'];
    const emoji = celebrations[Math.floor(Math.random() * celebrations.length)];
    
    const celebration = document.createElement('div');
    celebration.className = 'celebration-effect';
    celebration.textContent = emoji;
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.remove();
    }, 1000);
}

// Notificación de DIMES
function showDimesNotification(amount) {
    const notification = document.createElement('div');
    notification.className = 'dimes-notification show';
    notification.innerHTML = `
        <div class="dimes-notification-content">
            <span style="font-size: 30px;">💰</span>
            <div>
                <div>+${amount} DIMES</div>
                <div style="font-size: 14px; font-weight: normal;">¡Bien hecho!</div>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 2500);
}

// Estadísticas
function showStats() {
    const modal = document.getElementById('statsModal');
    updateStatsDisplay();
    modal.classList.add('active');
}

function updateStatsDisplay() {
    document.getElementById('statLevelsCompleted').textContent = gameState.completedLevels.length;
    document.getElementById('statTotalDimes').textContent = gameState.totalDimes;
    document.getElementById('statRewardsUnlocked').textContent = gameState.unlockedRewards.length;
    document.getElementById('statAchievements').textContent = gameState.achievements.length;
    
    // Mostrar logros
    const achievementsList = document.getElementById('achievementsList');
    if (achievementsList) {
        achievementsList.innerHTML = '';
        achievements.forEach(achievement => {
            const isUnlocked = gameState.achievements.includes(achievement.id);
            const achievementItem = document.createElement('div');
            achievementItem.className = `achievement-item ${isUnlocked ? 'unlocked' : 'achievement-locked'}`;
            achievementItem.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-info">
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-description">${achievement.description}</div>
                </div>
                ${isUnlocked ? '<span style="font-size: 24px;">✓</span>' : '<span style="font-size: 24px; opacity: 0.3;">🔒</span>'}
            `;
            achievementsList.appendChild(achievementItem);
        });
    }
}

// Hacer funciones disponibles globalmente
window.redeemReward = redeemReward;
window.showRewardsScreen = showRewardsScreen;
window.restartGame = restartGame;

// Botón para abrir panel de recompensas desde el juego
document.addEventListener('DOMContentLoaded', () => {
    const dimesCounterBtn = document.getElementById('dimesCounterBtn');
    if (dimesCounterBtn) {
        dimesCounterBtn.addEventListener('click', () => {
            showRewardsScreen();
        });
    }
});

