// ================================
// DECK DE CARTAS COMPLETO
// ================================

const deckData = [
    // Cartas Comuns
    { id: 1, nome: "Leão Bravo", atk: 1500, def: 100, img: "img/1.webp", type: "common" },
    { id: 2, nome: "Leão Armado", atk: 1600, def: 900, img: "img/2.webp", type: "common" },
    { id: 3, nome: "Leão Nervoso", atk: 1000, def: 600, img: "img/3.webp", type: "common" },
    { id: 4, nome: "Hipo Guerreiro", atk: 900, def: 750, img: "img/4.webp", type: "common" },
    { id: 5, nome: "Hipo Romano", atk: 1000, def: 650, img: "img/5.webp", type: "common" },
    { id: 6, nome: "Tigre Bárbaro", atk: 1250, def: 730, img: "img/6.webp", type: "common" },
    { id: 7, nome: "Tigre Guerreiro", atk: 1300, def: 930, img: "img/7.webp", type: "common" },
    { id: 8, nome: "Panda Viking", atk: 1380, def: 1100, img: "img/8.webp", type: "common" },
    { id: 9, nome: "Panda Soldado", atk: 750, def: 920, img: "img/9.webp", type: "common" },
    { id: 10, nome: "Panda Encrenca", atk: 1010, def: 750, img: "img/10.webp", type: "common" },
    { id: 11, nome: "Panda Cavaleiro", atk: 1150, def: 800, img: "img/11.webp", type: "common" },
    { id: 12, nome: "Coelho Ninja", atk: 750, def: 700, img: "img/12.webp", type: "common" },
    { id: 13, nome: "Coelho Ninja Armado", atk: 600, def: 750, img: "img/13.webp", type: "common" },
    { id: 14, nome: "Coelho Duas Espadas", atk: 890, def: 700, img: "img/14.webp", type: "common" },

     { id: 15, nome: "Gambá Ninja", atk: 890, def: 1300, img: "img/15.webp", type: "common" },
      { id: 16, nome: "Gambá Aprendiz", atk: 730, def: 1100, img: "img/16.webp", type: "common" },
       { id: 17, nome: "Gambá Mestre", atk: 950, def: 1400, img: "img/17.webp", type: "common" },
        { id: 18, nome: "Gambravo", atk: 800, def: 1000, img: "img/18.webp", type: "common" },
         { id: 19, nome: "Javali Bravo", atk: 950, def: 650, img: "img/19.webp", type: "common" },
          { id: 20, nome: "Javali Focinho Rosa", atk: 850, def: 750, img: "img/20.webp", type: "common" },
           { id: 21, nome: "Javali Espadachim", atk: 1000, def: 850, img: "img/21.webp", type: "common" },
            { id: 22, nome: "Macaco Romano", atk: 1100, def: 850, img: "img/22.webp", type: "common" },
             { id: 23, nome: "Macaco Bábaro", atk: 1000, def: 950, img: "img/23.webp", type: "common" },
              { id: 24, nome: "Macaco Bárbaro Romano", atk: 950, def: 750, img: "img/24.webp", type: "common" },


    { id: 25, nome: "Elefante Bárbaro", atk: 1500, def: 890, img: "img/25.webp", type: "common" },
      { id: 26, nome: "Elefante Romano", atk: 1300, def: 990, img: "img/26.webp", type: "common" },
       { id: 27, nome: "Elefante General", atk: 1300, def: 1000, img: "img/27.webp", type: "common" },
        { id: 28, nome: "Elefante Soldado", atk: 1200, def: 700, img: "img/28.webp", type: "common" },
         { id: 29, nome: "Águia Barbaro", atk: 1200, def: 650, img: "img/29.webp", type: "common" },
          { id: 30, nome: "Águia Brutos", atk: 1000, def: 850, img: "img/30.webp", type: "common" },
           { id: 31, nome: "Águia Viking", atk: 1200, def: 700, img: "img/31.webp", type: "common" },
            { id: 32, nome: "Águia Bárbaro", atk: 950, def: 750, img: "img/32.webp", type: "common" },
             { id: 33, nome: "Lobo Lutador", atk: 1300, def: 750, img: "img/33.webp", type: "common" },
              { id: 34, nome: "Lobo Boxeador", atk: 1000, def: 850, img: "img/34.webp", type: "common" },
    

    { id: 35, nome: "Lobo Punk", atk: 1100, def: 650, img: "img/35.webp", type: "common" },
      { id: 36, nome: "Lobo Guarda-Baixa", atk: 1100, def: 550, img: "img/36.webp", type: "common" },
       { id: 37, nome: "Pinguin Maluco", atk: 700, def: 500, img: "img/37.webp", type: "common" },
        { id: 38, nome: "Pinguin Lutador", atk: 900, def: 750, img: "img/38.webp", type: "common" },
         { id: 39, nome: "Pinguin Boxeador", atk: 900, def: 790, img: "img/39.webp", type: "common" },
          { id: 40, nome: "Gato Bravo", atk: 750, def: 800, img: "img/40.webp", type: "common" },
           { id: 41, nome: "Gato Lutador", atk: 1200, def: 750, img: "img/41.webp", type: "common" },
            { id: 42, nome: "Gato Urbano", atk: 1100, def: 700, img: "img/42.webp", type: "common" },
             { id: 43, nome: "Gato Punho", atk: 920, def: 740, img: "img/43.webp", type: "common" },
              { id: 44, nome: "Coruja Thor", atk: 900, def: 850, img: "img/44.webp", type: "common" },



                 { id: 45, nome: "Coruja Samurai", atk: 900, def: 750, img: "img/45.webp", type: "common" },
      { id: 46, nome: "Coruja Medieval", atk: 1100, def: 750, img: "img/46.webp", type: "common" },
       { id: 47, nome: "Coruja Mestra", atk: 1200, def: 930, img: "img/47.webp", type: "common" },
        { id: 56, nome: "Canguru Boxeador", atk: 1200, def: 800, img: "img/56.webp", type: "common" },
         { id: 57, nome: "Canguru Guarda Baixa", atk: 780, def: 650, img: "img/57.webp", type: "common" },
          { id: 58, nome: "Canguru Guarda Baixa", atk: 820, def: 650, img: "img/58.webp", type: "common" },
           { id: 59, nome: "Jacaré Moderno", atk: 700, def: 850, img: "img/59.webp", type: "common" },
            { id: 60, nome: "Jacaré Marrento", atk: 800, def: 930, img: "img/60.webp", type: "common" },
             { id: 61, nome: "Jacaré Kickboxer", atk: 1100, def: 930, img: "img/61.webp", type: "common" },
              { id: 62, nome: "Lêmure Lutador Faixa Preta", atk: 1000, def: 750, img: "img/62.webp", type: "common" },


                { id: 63, nome: "Lêmure Lutador Faixa Branca", atk: 750, def: 600, img: "img/63.webp", type: "common" },
             { id: 64, nome: "Jacaré Kickboxer", atk: 890, def: 780, img: "img/64.webp", type: "common" },
            

    
    // Cartas Mágicas
    { id: 49, nome: "Golfinho Mágico", type: "magic", img: "img/49.webp", effect: 'atk_boost', val: 200 },
    { id: 50, nome: "Golfinho Magic", type: "magic", img: "img/50.webp", effect: 'def_boost', val: 200 },
    { id: 51, nome: "Golfinho Mágico III", type: "magic", img: "img/51.webp", effect: 'mix_boost', val: 150 },
    { id: 52, nome: "Cobra Vampiro", type: "magic", img: "img/52.webp", effect: 'vampire', val: 0.5 },
    { id: 53, nome: "Macaco Dorminhoco", type: "magic", img: "img/53.webp", effect: 'strip_def', val: 0 },
    { id: 54, nome: "Bicho-Preguiça Dormindo", type: "magic", img: "img/54.webp", effect: 'negate_atk', val: 0 },
    { id: 55, nome: "Preguiça Dormindo", type: "magic", img: "img/55.webp", effect: 'negate_atk', val: 0 }
];

// ================================
// ESTADO DO JOGO
// ================================

let gameState = {
    playerHP: 4000,
    iaHP: 4000,
    playerHand: [],
    iaHand: [], // ADICIONADO: Mão da IA
    playerBoard: { m1: null, m2: null, magic: null },
    iaBoard: { m1: null, m2: null, magic: null },
    selectedHandIndex: null,
    isMagicAiming: false,
    currentMagicCard: null,
    nextIAAtkZero: false,
    nextPlayerAtkZero: false,
    roundCount: 1,
    turn: null,
    gameActive: false,
    cardsUsed: 0,
    battleLog: [],
    playerMode: 'none',
    iaMode: 'none',
    iaStrategy: 'balanced',
    lastBattleWinner: null,
    playerWins: 0,
    iaWins: 0,
    totalGames: 0,
    lastBattleDamage: 0,
     positionSelectionCard: null,
     playerSpecialBar: 0,        // 0-100%
    iaSpecialBar: 0,           // 0-100%
    playerSpecialReady: false, // Se pode usar carta mágica
    iaSpecialReady: false,     // Se IA pode usar carta mágica
    playerSpecialUsed: false,  // Se já usou a carta mágica neste ciclo
    iaSpecialUsed: false,      // Se IA já usou a carta mágica neste ciclo
    availableMagicCards: [49, 50, 51, 52, 53, 54, 55], // IDs das cartas mágicas
    // NOVAS VARIÁVEIS PARA DECK LIMITADO
    playerDeck: [],
    iaDeck: [],

     battleHistory: [], // Histórico de batalhas
    preBattleStats: {
        player: { m1: null, m2: null },
        ia: { m1: null, m2: null }
    },
    usedCards: {
        player: new Set(),
        ia: new Set()
    },
    cardsDestroyed: {
        player: new Set(),
        ia: new Set()
    }
};

// ================================
// STYLES - DEFINIDO ANTES DE SER USADO
// ================================

const buttonStyles = `
    .btn-action {
        background: linear-gradient(135deg, #4a6fa5, #1a5fb4);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: bold;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: all 0.3s;
        font-family: 'Orbitron', sans-serif;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin: 5px;
    }
    
    .btn-action:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }
    
    .btn-action:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }
    
    .btn-primary {
        background: linear-gradient(135deg, #00b894, #00a085);
    }
    
    .btn-secondary {
        background: linear-gradient(135deg, #6c5ce7, #5b4fcf);
    }
    
    .btn-ia {
        background: linear-gradient(135deg, #e17055, #d63031);
    }
    
    .btn-warning {
        background: linear-gradient(135deg, #fdcb6e, #e17055);
    }
    
    .game-controls {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 10px;
        margin: 20px 0;
    }
    
    .turn-indicator {
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 10px 20px;
        border-radius: 10px;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 10px;
        border: 2px solid #00b894;
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(0, 184, 148, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(0, 184, 148, 0); }
        100% { box-shadow: 0 0 0 0 rgba(0, 184, 148, 0); }
    }
    
    .game-status {
        background: rgba(0, 0, 0, 0.8);
        border-radius: 10px;
        padding: 15px;
        margin: 15px 0;
        border: 1px solid #333;
    }
    
    .status-message {
        color: #00b894;
        font-weight: bold;
        text-align: center;
        margin-bottom: 10px;
    }
    
    #battle-log {
        height: 150px;
        overflow-y: auto;
        padding: 10px;
        background: rgba(0, 0, 0, 0.6);
        border-radius: 5px;
        font-size: 12px;
    }
    
    .log-entry {
        margin: 3px 0;
        padding: 5px;
        border-radius: 3px;
    }
    
    .log-info {
        background: rgba(255, 255, 255, 0.1);
    }
    
    .log-warning {
        background: rgba(253, 203, 110, 0.2);
        color: #fdcb6e;
    }
    
    .log-ia {
        background: rgba(225, 112, 85, 0.2);
        color: #e17055;
    }
    
    .start-options {
        display: flex;
        gap: 20px;
        justify-content: center;
        margin-top: 20px;
    }
    
    .btn-start {
        background: linear-gradient(135deg, #4a6fa5, #1a5fb4);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
        display: flex;
        align-items: center;
        gap: 10px;
        transition: all 0.3s;
        font-family: 'Orbitron', sans-serif;
        text-transform: uppercase;
    }
    
    .btn-start:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
    }
    
    .btn-player {
        background: linear-gradient(135deg, #00b894, #00a085);
    }
    
    .btn-ia {
        background: linear-gradient(135deg, #e17055, #d63031);
    }
`;

const magicStyles = `
    .magic-particle {
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #00d2ff;
        pointer-events: none;
        animation: particleFloat 1s ease-out forwards;
        z-index: 10;
    }
    
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--tx, 0), var(--ty, -50px)) scale(0);
        }
    }
    
    .magic-glow {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at center, rgba(0, 210, 255, 0.4) 0%, transparent 70%);
        animation: glowPulse 0.8s ease-out;
        border-radius: 15px;
        pointer-events: none;
        z-index: 5;
    }
    
    @keyframes glowPulse {
        0% { opacity: 0; transform: scale(0.8); }
        50% { opacity: 1; transform: scale(1.1); }
        100% { opacity: 0; transform: scale(1.3); }
    }
    
    .log-battle {
        background: rgba(233, 69, 96, 0.15) !important;
        color: #e94560 !important;
        border-left: 3px solid #e94560;
    }
    
    .log-magic {
        background: rgba(0, 210, 255, 0.15) !important;
        color: #00d2ff !important;
        border-left: 3px solid #00d2ff;
    }
    
    .magic-active {
        animation: magicFlash 1.5s ease-in-out;
    }
    
    @keyframes magicFlash {
        0%, 100% { 
            box-shadow: 0 0 0 0 rgba(0, 210, 255, 0); 
        }
        50% { 
            box-shadow: 0 0 30px 10px rgba(0, 210, 255, 0.6); 
        }
    }
    
    .slot.magic-active {
        transform: scale(1.05);
        transition: transform 0.3s ease;
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = buttonStyles + magicStyles;
document.head.appendChild(styleSheet);

// ================================
// INICIALIZAÇÃO
// ================================

function startGame(whoStarts) {
    resetGame();
    gameState.turn = whoStarts;
    gameState.gameActive = true;

    playBackgroundMusic();

    // Mostrar/esconder elementos
    const startButtons = document.getElementById('start-buttons');
    const btnPlay = document.getElementById('btn-play');
    const btnDraw = document.getElementById('btn-draw');
    const battlePanel = document.getElementById('battle-panel');
    
    if (startButtons) startButtons.style.display = 'none';
    if (btnPlay) btnPlay.style.display = 'flex';
    if (btnDraw) btnDraw.style.display = 'flex';
    if (battlePanel) battlePanel.style.display = 'flex';
    
    // Criar decks limitados (28 cartas cada)
    createLimitedDecks();
    
    // Comprar cartas iniciais
    drawCards(4);
    
    updateTurnDisplay();
    addBattleLog(`Jogo iniciado! ${whoStarts === 'player' ? 'Você' : 'IA'} começa.`);
    addBattleLog(`Cada jogador tem 28 cartas únicas. O jogo acaba quando as cartas se esgotarem!`, "info");
    addBattleLog(`Vence quem tiver mais HP quando as cartas acabarem!`, "info");
    
    // SE IA COMEÇA, ELA COLOCA CARTAS IMEDIATAMENTE
    if (whoStarts === 'ia') {
        // IA compra cartas e coloca no tabuleiro
        const iaInitialCards = drawCardsForIA(2);
        if (iaInitialCards.length > 0) {
            placeIACards(iaInitialCards);
        }
        
        // Atualizar interface para mostrar cartas da IA
        updateUI();
        
        addBattleLog("IA começou e já colocou cartas no tabuleiro!", "ia");
    }
    
    updatePlayerMode();
    updateIAMode();
    updateBattlePanel();
    updatePlayButton();
    
    // Inicializar botões corretamente
    hideAllIAButtons();
    
    // Se IA começa, mostrar botão
    if(whoStarts === 'ia') {
        showIATurnButton();
        addBattleLog("Clique em 'VEZ DA IA' para começar!", "info");
    }

    addBattleLog(`IA começa com ${gameState.iaHand.length} carta(s) mágica(s)`, "info");
}

// ================================
// BLOCO 1: ATUALIZAÇÕES DE HP E DANOS EM TEMPO REAL
// ================================

// Função para atualizar HP em tempo real
function updateHpRealTime() {
    const playerHPEl = document.getElementById('player-hp');
    const iaHPEl = document.getElementById('ia-hp');
    const playerHPBar = document.getElementById('player-hp-bar');
    const iaHPBar = document.getElementById('ia-hp-bar');
    
    if (playerHPEl) playerHPEl.textContent = gameState.playerHP;
    if (iaHPEl) iaHPEl.textContent = gameState.iaHP;
    
    const playerHPPct = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHPPct = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHPBar) {
        playerHPBar.style.width = `${playerHPPct}%`;
        
        // Adicionar animação de dano
        if (gameState.lastDamageToPlayer > 0) {
            playerHPBar.classList.add('damage-taken');
            setTimeout(() => {
                playerHPBar.classList.remove('damage-taken');
            }, 500);
        }
    }
    
    if (iaHPBar) {
        iaHPBar.style.width = `${iaHPPct}%`;
        
        // Adicionar animação de dano
        if (gameState.lastDamageToIA > 0) {
            iaHPBar.classList.add('damage-taken');
            setTimeout(() => {
                iaHPBar.classList.remove('damage-taken');
            }, 500);
        }
    }
    
    // Resetar danos registrados
    gameState.lastDamageToPlayer = 0;
    gameState.lastDamageToIA = 0;
}

// Função para aplicar dano e atualizar imediatamente
function applyDamageRealTime(side, damage) {
    if (side === 'player') {
        gameState.playerHP = Math.max(0, gameState.playerHP - damage);
        gameState.lastDamageToPlayer = damage;
        
        // Mostrar dano flutuante
        showFloatingDamage('player', damage);
        
    } else if (side === 'ia') {
        gameState.iaHP = Math.max(0, gameState.iaHP - damage);
        gameState.lastDamageToIA = damage;
        
        // Mostrar dano flutuante
        showFloatingDamage('ia', damage);
    }
    
    // Atualizar HP imediatamente
    updateHpRealTime();
    
    // Verificar se alguém perdeu
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => {
            endGame();
        }, 500);
    }
}

// Função para mostrar dano flutuante
function showFloatingDamage(side, damage) {
    const targetElement = side === 'player' ? 
        document.querySelector('.player-hp-container') : 
        document.querySelector('.ia-hp-container');
    
    if (!targetElement) return;
    
    const damageElement = document.createElement('div');
    damageElement.className = `floating-damage ${side}-damage`;
    damageElement.textContent = `-${damage}`;
    damageElement.style.position = 'absolute';
    damageElement.style.color = '#ff5555';
    damageElement.style.fontSize = '20px';
    damageElement.style.fontWeight = 'bold';
    damageElement.style.textShadow = '2px 2px 0 #000';
    damageElement.style.animation = 'floatDamage 1s ease-out forwards';
    damageElement.style.zIndex = '1000';
    
    // Posicionar sobre a barra de HP
    targetElement.style.position = 'relative';
    targetElement.appendChild(damageElement);
    
    // Remover após animação
    setTimeout(() => {
        if (damageElement.parentNode) {
            damageElement.remove();
        }
    }, 1000);
}

// Função para atualizar dano no combate
function handleCombatDamage(winner, damage, winnerCard) {
    if (damage > 0) {
        const loserSide = winner === 'player' ? 'ia' : 'player';
        
        // Aplicar dano em tempo real
        applyDamageRealTime(loserSide, damage);
        
        // Atualizar carta vencedora em tempo real
        if (winnerCard) {
            updateWinnerCardPower(winner, winnerCard, damage);
        }
        
        // Registrar dano para animação
        if (loserSide === 'player') {
            gameState.lastDamageToPlayer = damage;
        } else {
            gameState.lastDamageToIA = damage;
        }
    }
}

// Função auxiliar para atualizar carta vencedora
function updateWinnerCardPower(side, card, damage) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    let slot = null;
    
    // Encontrar slot da carta
    if (board.m1 === card) slot = 'm1';
    else if (board.m2 === card) slot = 'm2';
    
    if (slot) {
        // Registrar mudança de power
        card.powerChange = -Math.floor(damage * 0.1); // Redução de 10% do dano causado
        
        // Atualizar visualmente
        const slotId = side === 'player' ? 
            `p-slot-${slot === 'm1' ? '1' : '2'}` : 
            `ia-slot-${slot === 'm1' ? '1' : '2'}`;
        updateCardSlotStats(slotId, card);
    }
}


// ================================
// BLOCO 2: ATUALIZAÇÕES DE STATS DAS CARTAS
// ================================

// Função para atualizar stats das cartas em tempo real
function updateCardStatsRealTime() {
    // Atualizar cartas do jogador
    if (gameState.playerBoard.m1) {
        updateCardSlotStats('p-slot-1', gameState.playerBoard.m1);
    }
    if (gameState.playerBoard.m2) {
        updateCardSlotStats('p-slot-2', gameState.playerBoard.m2);
    }
    
    // Atualizar cartas da IA
    if (gameState.iaBoard.m1) {
        updateCardSlotStats('ia-slot-1', gameState.iaBoard.m1);
    }
    if (gameState.iaBoard.m2) {
        updateCardSlotStats('ia-slot-2', gameState.iaBoard.m2);
    }
}

// Função para atualizar um slot específico
function updateCardSlotStats(slotId, card) {
    const slot = document.getElementById(slotId);
    if (!slot) return;
    
    const statsElement = slot.querySelector('.card-stats');
    if (statsElement) {
        const currentAtk = Math.floor(card.currentAtk || card.atk || 0);
        const currentDef = Math.floor(card.currentDef || card.def || 0);
        
        statsElement.innerHTML = `
            <span class="atk-stat ${card.currentAtk > (card.atk || 0) ? 'stat-increased' : card.currentAtk < (card.atk || 0) ? 'stat-decreased' : ''}">
                <i class="fas fa-sword"></i> ${currentAtk}
            </span>
            <span class="def-stat ${card.currentDef > (card.def || 0) ? 'stat-increased' : card.currentDef < (card.def || 0) ? 'stat-decreased' : ''}">
                <i class="fas fa-shield"></i> ${currentDef}
            </span>
        `;
        
        // Adicionar animação de mudança de stats
        const atkStat = statsElement.querySelector('.atk-stat');
        const defStat = statsElement.querySelector('.def-stat');
        
        if (atkStat.classList.contains('stat-increased') || atkStat.classList.contains('stat-decreased')) {
            atkStat.classList.add('stat-changed');
            setTimeout(() => {
                atkStat.classList.remove('stat-changed', 'stat-increased', 'stat-decreased');
            }, 1000);
        }
        
        if (defStat.classList.contains('stat-increased') || defStat.classList.contains('stat-decreased')) {
            defStat.classList.add('stat-changed');
            setTimeout(() => {
                defStat.classList.remove('stat-changed', 'stat-increased', 'stat-decreased');
            }, 1000);
        }
    }
}

// Função para atualizar power de carta em tempo real
function updateCardPowerRealTime(card, side, slot) {
    if (!card) return;
    
    const slotId = side === 'player' ? 
        `p-slot-${slot === 'm1' ? '1' : '2'}` : 
        `ia-slot-${slot === 'm1' ? '1' : '2'}`;
    
    updateCardSlotStats(slotId, card);
    
    // Mostrar mudança de power
    if (card.powerChange) {
        showPowerChange(slotId, card.powerChange);
        delete card.powerChange; // Limpar após mostrar
    }
}

// Função para mostrar mudança de power
function showPowerChange(slotId, change) {
    const slot = document.getElementById(slotId);
    if (!slot) return;
    
    const changeElement = document.createElement('div');
    changeElement.className = `power-change ${change > 0 ? 'increase' : 'decrease'}`;
    changeElement.textContent = change > 0 ? `+${change}` : `${change}`;
    changeElement.style.position = 'absolute';
    changeElement.style.top = '10px';
    changeElement.style.right = '10px';
    changeElement.style.color = change > 0 ? '#00ff00' : '#ff5555';
    changeElement.style.fontSize = '14px';
    changeElement.style.fontWeight = 'bold';
    changeElement.style.animation = 'fadeOutUp 1s ease-out forwards';
    changeElement.style.zIndex = '100';
    
    slot.appendChild(changeElement);
    
    setTimeout(() => {
        if (changeElement.parentNode) {
            changeElement.remove();
        }
    }, 1000);
}


// ================================
// BLOCO 3: ATUALIZAÇÕES DA INTERFACE DO JOGO
// ================================

// Função principal de atualização da interface
function updateGameInterface() {
    // Atualizar HP em tempo real
    updateHpRealTime();
    
    // Atualizar stats das cartas
    updateCardStatsRealTime();
    
    // Atualizar barras especiais
    updateSpecialBarsDisplay();
    
    // Atualizar contadores de deck
    updateDeckCount();
    
    // Atualizar painel de batalha
    updateBattlePanel();
    
    // Atualizar modos
    updatePlayerMode();
    updateIAMode();
    
    // Atualizar botões
    updatePlayButton();
    
    // Atualizar placar
    updateScoreboard();
}

// Atualização contínua do estado do jogo
function startRealtimeUpdates() {
    // Atualizar a cada 100ms (10 vezes por segundo)
    setInterval(() => {
        if (gameState.gameActive) {
            updateGameInterface();
        }
    }, 100);
}

// Iniciar quando o jogo começar
function initRealtimeSystem() {
    // Adicionar variáveis de rastreamento
    if (!gameState.lastDamageToPlayer) gameState.lastDamageToPlayer = 0;
    if (!gameState.lastDamageToIA) gameState.lastDamageToIA = 0;
    
    // Iniciar atualizações em tempo real
    startRealtimeUpdates();
    
    // Configurar listeners para atualizações
    setupUpdateListeners();
}

// Configurar listeners para atualizações
function setupUpdateListeners() {
    // Atualizar após interações do usuário
    document.addEventListener('click', function() {
        if (gameState.gameActive) {
            setTimeout(updateGameInterface, 50);
        }
    });
    
    // Atualizar após ações do teclado
    document.addEventListener('keydown', function() {
        if (gameState.gameActive) {
            setTimeout(updateGameInterface, 50);
        }
    });
}

function createLimitedDecks() {
    // Resetar decks
    gameState.playerDeck = [];
    gameState.iaDeck = [];
    gameState.usedCards = { player: new Set(), ia: new Set() };
    gameState.cardsDestroyed = { player: new Set(), ia: new Set() };
    gameState.iaHand = []; // Resetar mão da IA
    
    // Filtrar APENAS cartas comuns (sem cartas mágicas)
    const commonCardsOnly = deckData.filter(card => card && card.type === 'common');
    
    console.log("DEBUG: Total de cartas comuns encontradas:", commonCardsOnly.length);
    
    // Agora precisamos de 28 cartas por jogador = 56 cartas no total
    const totalCardsNeeded = 56;
    const availableCommons = commonCardsOnly.length;
    
    if (availableCommons < totalCardsNeeded) {
        console.error(`Não há cartas comuns suficientes! Necessário: ${totalCardsNeeded}, Disponível: ${availableCommons}`);
        addBattleLog(`⚠️ Cartas insuficientes! Usando ${availableCommons} cartas disponíveis.`, "warning");
        
        // Usar todas as cartas disponíveis e distribuir igualmente
        return createLimitedDecksWithAvailableCards(commonCardsOnly);
    }
    
    // Embaralhar as cartas comuns
    const shuffledCards = [...commonCardsOnly];
    for (let i = shuffledCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
    }
    
    // Pegar as primeiras 56 cartas para os decks
    const cardsForDecks = shuffledCards.slice(0, totalCardsNeeded);
    
    // Distribuir 28 cartas para cada jogador
    for (let i = 0; i < totalCardsNeeded; i++) {
        const originalCard = cardsForDecks[i];
        
        if (!originalCard || typeof originalCard !== 'object') {
            console.error("Carta inválida:", originalCard);
            continue;
        }
        
        // Criar uma cópia segura da carta
        const cardCopy = {
            id: originalCard.id,
            nome: originalCard.nome,
            atk: originalCard.atk || 0,
            def: originalCard.def || 0,
            img: originalCard.img || '',
            type: originalCard.type || 'common',
            currentAtk: originalCard.atk || 0,
            currentDef: originalCard.def || 0,
            position: null,
            uniqueId: `${originalCard.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
        
        if (i < 28) {
            // Primeiras 28 para jogador
            gameState.playerDeck.push(cardCopy);
            gameState.usedCards.player.add(cardCopy.id);
        } else {
            // Próximas 28 para IA
            gameState.iaDeck.push(cardCopy);
            gameState.usedCards.ia.add(cardCopy.id);
        }
    }
    
    addBattleLog("Decks criados: 28 cartas comuns para cada jogador", "info");
    updateDeckCount();
}

// Função auxiliar para quando não há cartas suficientes
function createLimitedDecksWithAvailableCards(commonCards) {
    const availableCards = [...commonCards];
    const totalCards = availableCards.length;
    const cardsPerPlayer = Math.min(28, Math.floor(totalCards / 2));
    
    console.log(`DEBUG: Criando decks com ${totalCards} cartas disponíveis (${cardsPerPlayer} por jogador)`);
    
    // Embaralhar
    for (let i = availableCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableCards[i], availableCards[j]] = [availableCards[j], availableCards[i]];
    }
    
    // Distribuir cartas
    for (let i = 0; i < totalCards && i < (cardsPerPlayer * 2); i++) {
        const originalCard = availableCards[i];
        
        if (!originalCard || typeof originalCard !== 'object') {
            continue;
        }
        
        const cardCopy = {
            id: originalCard.id,
            nome: originalCard.nome,
            atk: originalCard.atk || 0,
            def: originalCard.def || 0,
            img: originalCard.img || '',
            type: originalCard.type || 'common',
            currentAtk: originalCard.atk || 0,
            currentDef: originalCard.def || 0,
            position: null,
            uniqueId: `${originalCard.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
        
        if (i < cardsPerPlayer) {
            gameState.playerDeck.push(cardCopy);
            gameState.usedCards.player.add(cardCopy.id);
        } else {
            gameState.iaDeck.push(cardCopy);
            gameState.usedCards.ia.add(cardCopy.id);
        }
    }
    
    const playerCount = gameState.playerDeck.length;
    const iaCount = gameState.iaDeck.length;
    
    addBattleLog(`Decks criados: ${playerCount} cartas para você, ${iaCount} para IA`, "info");
    updateDeckCount();
}

function updateDeckCount() {
    const playerDeckCount = gameState.playerDeck.length;
    const iaDeckCount = gameState.iaDeck.length;
    
    // Atualizar elementos se existirem
    const playerDeckElement = document.getElementById('player-deck-count');
    const iaDeckElement = document.getElementById('ia-deck-count');
    
    // Se os elementos existem, atualizar apenas o deck
    if (playerDeckElement) {
        playerDeckElement.textContent = `Deck: ${playerDeckCount}/28`;
        
        // Adicionar aviso se deck estiver baixo
        if (playerDeckCount <= 3) {
            playerDeckElement.classList.add('low-cards');
            if (!gameState.playerLowDeckWarned) {
                addBattleLog("⚠️ Seu deck está quase acabando!", "warning");
                gameState.playerLowDeckWarned = true;
            }
        } else {
            playerDeckElement.classList.remove('low-cards');
        }
    }
    
    if (iaDeckElement) {
        iaDeckElement.textContent = `Deck: ${iaDeckCount}/28`;
        
        // Adicionar aviso se deck da IA estiver baixo
        if (iaDeckCount <= 3) {
            iaDeckElement.classList.add('low-cards');
            if (!gameState.iaLowDeckWarned) {
                addBattleLog("⚠️ Deck da IA está quase acabando!", "info");
                gameState.iaLowDeckWarned = true;
            }
        } else {
            iaDeckElement.classList.remove('low-cards');
        }
    }
}

function iaTurnButton() {
    if (!gameState.gameActive) {
        addBattleLog("O jogo não está ativo!");
        return;
    }
    
    if (gameState.turn !== 'ia') {
        addBattleLog("Não é a vez da IA!");
        return;
    }
    
    // Esconder botão
    hideAllIAButtons();
    
    // Executar turno da IA
    iaPlay();
}

function showPassTurnButton() {
    const passTurnBtn = document.getElementById('btn-pass-turn');
    const iaTurnBtn = document.getElementById('btn-ia-turn');
    
    if (passTurnBtn) {
        passTurnBtn.style.display = 'flex';
        passTurnBtn.disabled = false;
    }
    if (iaTurnBtn) {
        iaTurnBtn.style.display = 'block';
    }
}

function showIATurnButton() {
    const passTurnBtn = document.getElementById('btn-pass-turn');
    const iaTurnBtn = document.getElementById('btn-ia-turn');
    
    if (passTurnBtn) {
        passTurnBtn.style.display = 'block';
    }
    if (iaTurnBtn) {
        iaTurnBtn.style.display = 'flex';
        iaTurnBtn.disabled = false;
    }
}

function hideAllIAButtons() {
    const passTurnBtn = document.getElementById('btn-pass-turn');
    const iaTurnBtn = document.getElementById('btn-ia-turn');
    
    if (passTurnBtn) {
        passTurnBtn.style.display = 'block';
    }
    if (iaTurnBtn) {
        iaTurnBtn.style.display = 'none';
    }
}

function analyzeOpponentAndPlan() {
    const playerCards = [
        {card: gameState.playerBoard.m1, slot: 'm1'},
        {card: gameState.playerBoard.m2, slot: 'm2'}
    ].filter(c => c && c.card); // Filtro adicional para garantir que card existe
    
    const iaCards = [
        {card: gameState.iaBoard.m1, slot: 'm1'},
        {card: gameState.iaBoard.m2, slot: 'm2'}
    ].filter(c => c && c.card); // Filtro adicional
    
    if (playerCards.length === 0) {
        addBattleLog("IA: Usuário não tem cartas, atacando diretamente", "ia");
        gameState.iaStrategy = 'aggressive';
        // Criar análise básica mesmo sem cartas
        gameState.lastAnalysis = {
            playerCards: [],
            iaCards: iaCards,
            matchups: [],
            playerTotalPower: 0,
            iaTotalPower: calculateIATotalPower(iaCards),
            strongMatchups: 0,
            weakMatchups: 0
        };
        return;
    }
    
    // Calcular força total
    let playerTotalPower = 0;
    let iaTotalPower = 0;
    
    playerCards.forEach(pc => {
        if (pc.card.position === 'vertical') {
            playerTotalPower += pc.card.currentAtk || pc.card.atk || 0;
        } else {
            playerTotalPower += pc.card.currentDef || pc.card.def || 0;
        }
    });
    
    iaCards.forEach(ic => {
        if (ic.card.position === 'vertical') {
            iaTotalPower += ic.card.currentAtk || ic.card.atk || 0;
        } else {
            iaTotalPower += ic.card.currentDef || ic.card.def || 0;
        }
    });
    
    // Analisar matchups individuais
    const matchups = analyzeCardMatchups(playerCards, iaCards);
    
    // Decidir estratégia baseada na análise
    let strongMatchups = matchups.filter(m => m && m.iaCanWin);
    let weakMatchups = matchups.filter(m => m && !m.iaCanWin && !m.isEqual);
    
    addBattleLog(`IA: ${strongMatchups.length} combate(s) favorável(is), ${weakMatchups.length} desfavorável(is)`, "ia");
    
    if (strongMatchups.length >= weakMatchups.length && iaTotalPower >= playerTotalPower * 0.8) {
        // IA tem vantagem - atacar agressivamente
        gameState.iaStrategy = 'aggressive';
        addBattleLog("IA: Vantagem detectada! Atacando agressivamente", "ia");
    } else if (weakMatchups.length > 0) {
        // IA está em desvantagem - estratégia defensiva para enfraquecer
        gameState.iaStrategy = 'weakening';
        addBattleLog("IA: Em desvantagem, focando em enfraquecer cartas inimigas", "ia");
    } else {
        // Situação equilibrada
        gameState.iaStrategy = Math.random() > 0.5 ? 'aggressive' : 'defensive';
        addBattleLog(`IA: Situação equilibrada, ${gameState.iaStrategy}`, "ia");
    }
    
    // Salvar análise para uso posterior
    gameState.lastAnalysis = {
        playerCards,
        iaCards,
        matchups,
        playerTotalPower,
        iaTotalPower,
        strongMatchups: strongMatchups.length,
        weakMatchups: weakMatchups.length
    };
}


function calculateIATotalPower(iaCards) {
    if (!iaCards || iaCards.length === 0) return 0;
    
    return iaCards.reduce((total, ic) => {
        if (!ic || !ic.card) return total;
        
        if (ic.card.position === 'vertical') {
            return total + (ic.card.currentAtk || ic.card.atk || 0);
        } else {
            return total + (ic.card.currentDef || ic.card.def || 0);
        }
    }, 0);
}


function analyzeCardMatchups(playerCards, iaCards) {
    const matchups = [];
    
    // Verificar se temos cartas válidas
    if (!iaCards || iaCards.length === 0 || !playerCards || playerCards.length === 0) {
        return matchups;
    }
    
    // Para cada carta da IA, encontrar a melhor carta do usuário para enfrentar
    iaCards.forEach(iaCard => {
        // Verificar se iaCard é válido
        if (!iaCard || !iaCard.card) return;
        
        let bestTarget = null;
        let bestScore = -Infinity;
        let canWin = false;
        
        playerCards.forEach(playerCard => {
            // Verificar se playerCard é válido
            if (!playerCard || !playerCard.card) return;
            
            // Calcular matchup baseado nos modos
            const iaValue = iaCard.card.position === 'vertical' ? 
                          (iaCard.card.currentAtk || iaCard.card.atk || 0) : 
                          (iaCard.card.currentDef || iaCard.card.def || 0);
            
            const playerValue = playerCard.card.position === 'vertical' ? 
                              (playerCard.card.currentAtk || playerCard.card.atk || 0) : 
                              (playerCard.card.currentDef || playerCard.card.def || 0);
            
            // Pontuação do matchup
            let score = 0;
            
            if (iaCard.card.position === 'vertical' && playerCard.card.position === 'vertical') {
                // Ataque vs Ataque
                score = iaValue - playerValue;
                canWin = iaValue > playerValue;
            } else if (iaCard.card.position === 'vertical' && playerCard.card.position === 'horizontal') {
                // Ataque vs Defesa
                score = iaValue - playerValue;
                canWin = iaValue > playerValue;
            } else if (iaCard.card.position === 'horizontal' && playerCard.card.position === 'vertical') {
                // Defesa vs Ataque
                score = (iaCard.card.currentDef || iaCard.card.def || 0) - playerValue;
                canWin = (iaCard.card.currentDef || iaCard.card.def || 0) >= playerValue;
            }
            
            // Preferir alvos mais fáceis (maior diferença positiva)
            if (score > bestScore) {
                bestScore = score;
                bestTarget = playerCard;
                canWin = score > 0;
            }
        });
        
        if (bestTarget) {
            matchups.push({
                iaCard,
                playerCard: bestTarget,
                score: bestScore,
                iaCanWin: canWin,
                isEqual: bestScore === 0
            });
        }
    });
    
    return matchups;
}


// ================================
// SISTEMA DE BARRA DE PROGRESSO MÁGICO
// ================================

function updateSpecialBars(winner) {
    // Verificar se winner é válido
    if (!winner || (winner !== 'player' && winner !== 'ia')) {
        console.warn("Winner inválido para updateSpecialBars:", winner);
        return;
    }
    
    if (winner === 'player') {
        // Vitória do jogador
        gameState.playerSpecialBar = Math.min(100, gameState.playerSpecialBar + 25);
        gameState.playerSpecialUsed = false; // Resetar uso se ganhou rodada
        
        addBattleLog(`📊 Sua barra especial: ${gameState.playerSpecialBar}%`, "info");
        
        if (gameState.playerSpecialBar >= 100 && !gameState.playerSpecialReady) {
            gameState.playerSpecialReady = true;
            addBattleLog("✨ BARRA ESPECIAL CHEIA! Uma carta mágica aleatória será adicionada à sua mão!", "magic");
            
            // Dar carta mágica ao jogador
            const magicCard = giveRandomMagicCard('player');
            if (!magicCard) {
                addBattleLog("Erro ao gerar carta mágica especial!", "warning");
            }
        }
        
    } else if (winner === 'ia') {
        // Vitória da IA
        gameState.iaSpecialBar = Math.min(100, gameState.iaSpecialBar + 25);
        gameState.iaSpecialUsed = false; // Resetar uso se ganhou rodada
        
        addBattleLog(`📊 Barra especial da IA: ${gameState.iaSpecialBar}%`, "ia");
        
        if (gameState.iaSpecialBar >= 100 && !gameState.iaSpecialReady) {
            gameState.iaSpecialReady = true;
            addBattleLog("✨ IA - Barra especial cheia! Recebeu uma carta mágica!", "ia");
            
            // Dar carta mágica à IA
            const magicCard = giveRandomMagicCard('ia');
            if (!magicCard) {
                addBattleLog("Erro ao gerar carta mágica especial para IA!", "warning");
            }
        }
    }
    
    // Atualizar visualmente as barras
    updateSpecialBarsDisplay();
}

function updateSpecialBarsDisplay() {
    const playerBar = document.getElementById('player-special-bar');
    const iaBar = document.getElementById('ia-special-bar');
    const playerPercent = document.getElementById('player-special-percent');
    const iaPercent = document.getElementById('ia-special-percent');
    
    if (playerBar) {
        playerBar.style.width = `${gameState.playerSpecialBar}%`;
        playerBar.className = `special-bar-fill ${gameState.playerSpecialReady ? 'ready' : ''}`;
        
        // Adicionar tooltip
        playerBar.title = `Barra especial: ${gameState.playerSpecialBar}%\n${gameState.playerSpecialReady ? 'Carta disponível!' : gameState.playerSpecialUsed ? 'Carta usada neste ciclo' : 'Aguarde 4 vitórias'}`;
    }
    
    if (iaBar) {
        iaBar.style.width = `${gameState.iaSpecialBar}%`;
        iaBar.className = `special-bar-fill ${gameState.iaSpecialReady ? 'ready' : ''}`;
        
        // Adicionar tooltip
        iaBar.title = `Barra especial IA: ${gameState.iaSpecialBar}%`;
    }
    
    if (playerPercent) {
        if (gameState.playerSpecialReady) {
            playerPercent.innerHTML = '<i class="fas fa-bolt"></i> PRONTO!';
            playerPercent.style.color = '#00ff00';
        } else if (gameState.playerSpecialUsed) {
            playerPercent.innerHTML = '<i class="fas fa-check"></i> USADA';
            playerPercent.style.color = '#aaaaaa';
        } else {
            playerPercent.textContent = `${gameState.playerSpecialBar}%`;
            playerPercent.style.color = '#ffffff';
        }
    }
    
    if (iaPercent) {
        if (gameState.iaSpecialReady) {
            iaPercent.innerHTML = '<i class="fas fa-bolt"></i> PRONTO!';
            iaPercent.style.color = '#ff5555';
        } else if (gameState.iaSpecialUsed) {
            iaPercent.innerHTML = '<i class="fas fa-check"></i> USADA';
            iaPercent.style.color = '#aaaaaa';
        } else {
            iaPercent.textContent = `${gameState.iaSpecialBar}%`;
            iaPercent.style.color = '#ffffff';
        }
    }
}

function giveRandomMagicCard(side) {
    // Verificar se side é válido
    if (side !== 'player' && side !== 'ia') {
        console.error("Side inválido para giveRandomMagicCard:", side);
        return null;
    }
    
    // Array de cartas mágicas disponíveis
    const magicCardsAvailable = [
        { id: 49, nome: "Golfinho Mágico", type: "magic", img: "img/49.webp", effect: 'atk_boost', val: 200 },
        { id: 50, nome: "Golfinho Magic", type: "magic", img: "img/50.webp", effect: 'def_boost', val: 200 },
        { id: 51, nome: "Golfinho Mágico III", type: "magic", img: "img/51.webp", effect: 'mix_boost', val: 150 },
        { id: 52, nome: "Cobra Vampiro", type: "magic", img: "img/52.webp", effect: 'vampire', val: 0.5 },
        { id: 53, nome: "Macaco Dorminhoco", type: "magic", img: "img/53.webp", effect: 'strip_def', val: 0 },
        { id: 54, nome: "Bicho-Preguiça Dormindo", type: "magic", img: "img/54.webp", effect: 'negate_atk', val: 0 },
        { id: 55, nome: "Preguiça Dormindo", type: "magic", img: "img/55.webp", effect: 'negate_atk', val: 0 }
    ];
    
    if (magicCardsAvailable.length === 0) {
        addBattleLog("Não há cartas mágicas disponíveis!", "warning");
        return null;
    }
    
    // Escolher uma carta mágica aleatória
    const randomIndex = Math.floor(Math.random() * magicCardsAvailable.length);
    const magicCardTemplate = magicCardsAvailable[randomIndex];
    
    // Criar uma cópia da carta
    const magicCard = JSON.parse(JSON.stringify(magicCardTemplate));
    magicCard.uniqueId = `${magicCard.id}_special_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    if (side === 'player') {
        // Verificar se playerHand existe
        if (!Array.isArray(gameState.playerHand)) {
            gameState.playerHand = [];
        }
        
        // Adicionar à mão do jogador
        gameState.playerHand.push(magicCard);
        addBattleLog(`🎁 ✨ BARRA ESPECIAL CHEIA! Você recebeu: ${magicCard.nome}`, "magic");
        
        // Resetar barra
        gameState.playerSpecialBar = 0;
        gameState.playerSpecialReady = false;
        gameState.playerSpecialUsed = true; // Marcar como usada neste ciclo
        
        // Mostrar notificação especial
        showSpecialReadyNotification(side);
        
        // Renderizar mão
        renderHand();
        updateHandCount();
        
    } else if (side === 'ia') {
        // Verificar se iaHand existe
        if (!Array.isArray(gameState.iaHand)) {
            gameState.iaHand = [];
        }
        
        // Adicionar à mão da IA
        gameState.iaHand.push(magicCard);
        addBattleLog(`🎁 ✨ IA - Barra especial cheia! Recebeu: ${magicCard.nome}`, "ia");
        
        // Resetar barra
        gameState.iaSpecialBar = 0;
        gameState.iaSpecialReady = false;
        gameState.iaSpecialUsed = true; // Marcar como usada neste ciclo
    }
    
    updateSpecialBarsDisplay();
    return magicCard;
}


function initializeSpecialBars() {
    // Inicializar todas as propriedades da barra especial
    if (gameState.playerSpecialBar === undefined) gameState.playerSpecialBar = 0;
    if (gameState.iaSpecialBar === undefined) gameState.iaSpecialBar = 0;
    if (gameState.playerSpecialReady === undefined) gameState.playerSpecialReady = false;
    if (gameState.iaSpecialReady === undefined) gameState.iaSpecialReady = false;
    if (gameState.playerSpecialUsed === undefined) gameState.playerSpecialUsed = false;
    if (gameState.iaSpecialUsed === undefined) gameState.iaSpecialUsed = false;
    
    // Garantir que availableMagicCards exista
    if (!gameState.availableMagicCards || !Array.isArray(gameState.availableMagicCards)) {
        gameState.availableMagicCards = [49, 50, 51, 52, 53, 54, 55];
    }
    
    updateSpecialBarsDisplay();
}

function makeStrategicDecision() {
    // Se não temos análise, fazer uma
    if (!gameState.lastAnalysis) {
        analyzeOpponentAndPlan();
    }
    
    const analysis = gameState.lastAnalysis;
    
    // Verificar se a análise existe
    if (!analysis) {
        addBattleLog("IA: Não foi possível analisar a situação", "ia");
        return { action: 'default', target: null };
    }
    
    // Verificar se matchups existem
    if (!analysis.matchups || analysis.matchups.length === 0) {
        addBattleLog("IA: Nenhum matchup disponível para análise", "ia");
        return { action: 'default', target: null };
    }
    
    switch(gameState.iaStrategy) {
        case 'aggressive':
            return aggressiveStrategy(analysis);
        case 'weakening':
            return weakeningStrategy(analysis);
        case 'defensive':
            return defensiveStrategy(analysis);
        default:
            return balancedStrategy(analysis);
    }
}

function balancedStrategy(analysis) {
    // Verificar se analysis existe
    if (!analysis) {
        return { action: 'default', target: null };
    }
    
    // Estratégia balanceada: mistura de agressivo e defensivo
    const rand = Math.random();
    
    if (rand < 0.4) {
        const aggressiveResult = aggressiveStrategy(analysis);
        if (aggressiveResult.action !== 'default') {
            return aggressiveResult;
        }
    } 
    
    if (rand < 0.7) {
        const weakeningResult = weakeningStrategy(analysis);
        if (weakeningResult.action !== 'default') {
            return weakeningResult;
        }
    }
    
    const defensiveResult = defensiveStrategy(analysis);
    if (defensiveResult.action !== 'default') {
        return defensiveResult;
    }
    
    return { action: 'default', target: null };
}

function defensiveStrategy(analysis) {
    // Verificar se analysis existe
    if (!analysis || !analysis.iaCards) {
        return { action: 'default', target: null };
    }
    
    // Estratégia defensiva: proteger e esperar oportunidade
    addBattleLog("IA: Estratégia defensiva - protegendo e esperando", "ia");
    
    // Filtrar cartas válidas
    const validIaCards = analysis.iaCards.filter(ic => ic && ic.card);
    
    // Se tem carta de defesa, mantê-la protegida
    const defenseCards = validIaCards.filter(ic => ic.card.position === 'horizontal');
    
    if (defenseCards.length > 0 && defenseCards[0]) {
        return {
            action: 'defend',
            target: defenseCards[0],
            reason: 'Proteger carta defensiva'
        };
    }
    
    // Se não tem defesa, colocar uma
    return {
        action: 'place_defense',
        reason: 'Precisa de proteção'
    };
}


function aggressiveStrategy(analysis) {
    // Verificar se analysis existe
    if (!analysis || !analysis.matchups) {
        return { action: 'default', target: null };
    }
    
    // Estratégia agressiva: atacar as cartas mais fracas do usuário
    addBattleLog("IA: Estratégia agressiva - atacando alvos mais fracos", "ia");
    
    // Filtrar matchups favoráveis
    const favorableMatchups = analysis.matchups
        .filter(m => m && m.iaCanWin)
        .sort((a, b) => (b.score || 0) - (a.score || 0));
    
    if (favorableMatchups.length > 0 && favorableMatchups[0]) {
        return {
            action: 'attack_weakest',
            target: favorableMatchups[0].playerCard,
            matchup: favorableMatchups[0]
        };
    }
    
    // Se não tem matchups favoráveis, tentar pelo menos causar dano
    const allMatchups = analysis.matchups
        .filter(m => m)
        .sort((a, b) => (b.score || 0) - (a.score || 0));
    
    if (allMatchups.length > 0 && allMatchups[0]) {
        return {
            action: 'attack_best_chance',
            target: allMatchups[0].playerCard,
            matchup: allMatchups[0]
        };
    }
    
    return { action: 'default', target: null };
}


function weakeningStrategy(analysis) {
    // Verificar se analysis existe
    if (!analysis || !analysis.playerCards) {
        return { action: 'default', target: null };
    }
    
    // Estratégia de enfraquecimento: focar em reduzir o poder do usuário
    addBattleLog("IA: Estratégia de enfraquecimento - reduzindo poder inimigo", "ia");
    
    // Encontrar a carta mais perigosa do usuário
    let mostDangerousCard = null;
    let highestThreat = -Infinity;
    
    // Filtrar cartas válidas
    const validPlayerCards = analysis.playerCards.filter(pc => pc && pc.card);
    
    if (validPlayerCards.length === 0) {
        return { action: 'default', target: null };
    }
    
    validPlayerCards.forEach(pc => {
        const threatLevel = pc.card.position === 'vertical' ? 
                          (pc.card.currentAtk || pc.card.atk) * 1.5 : 
                          (pc.card.currentDef || pc.card.def) * 1.2;
        
        if (threatLevel > highestThreat) {
            highestThreat = threatLevel;
            mostDangerousCard = pc;
        }
    });
    
    if (!mostDangerousCard) {
        return { action: 'default', target: null };
    }
    
    // Encontrar a melhor carta da IA para enfrentar essa ameaça
    let bestCounter = null;
    let bestCounterScore = -Infinity;
    
    // Filtrar cartas válidas da IA
    const validIaCards = (analysis.iaCards || []).filter(ic => ic && ic.card);
    
    if (validIaCards.length === 0) {
        return {
            action: 'weaken_biggest_threat',
            target: mostDangerousCard,
            counter: null,
            score: -highestThreat
        };
    }
    
    validIaCards.forEach(ic => {
        const counterValue = ic.card.position === 'vertical' ? 
                           (ic.card.currentAtk || ic.card.atk) : 
                           (ic.card.currentDef || ic.card.def);
        
        const enemyValue = mostDangerousCard.card.position === 'vertical' ? 
                         (mostDangerousCard.card.currentAtk || mostDangerousCard.card.atk) : 
                         (mostDangerousCard.card.currentDef || mostDangerousCard.card.def);
        
        const score = counterValue - enemyValue;
        
        if (score > bestCounterScore) {
            bestCounterScore = score;
            bestCounter = ic;
        }
    });
    
    return {
        action: 'weaken_biggest_threat',
        target: mostDangerousCard,
        counter: bestCounter,
        score: bestCounterScore
    };
}

function resetGame() {
    const playerWins = gameState.playerWins || 0;
    const iaWins = gameState.iaWins || 0;
    const totalGames = gameState.totalGames || 0;

    gameState = {
        playerHP: 4000,
        iaHP: 4000,
        playerWins: playerWins,
        iaWins: iaWins,
        totalGames: totalGames,
        playerHand: [],
        iaHand: [],
        playerBoard: { m1: null, m2: null, magic: null },
        iaBoard: { m1: null, m2: null, magic: null },
        selectedHandIndex: null,
        isMagicAiming: false,
        currentMagicCard: null,
        nextIAAtkZero: false,
        nextPlayerAtkZero: false,
        roundCount: 1,
        turn: null,
        gameActive: false,
        battleLog: [],
        playerMode: 'none',
        iaMode: 'none',
        iaStrategy: 'balanced',
        lastBattleWinner: null,
        lastBattleDamage: 0,
        playerDeck: [],
        iaDeck: [],
        usedCards: {
            player: new Set(),
            ia: new Set()
        },
        cardsDestroyed: {
            player: new Set(),
            ia: new Set()
        },
        playerLowDeckWarned: false,
        iaLowDeckWarned: false,
        playerSpecialBar: 0,
        iaSpecialBar: 0,
        playerSpecialReady: false,
        iaSpecialReady: false,
        playerSpecialUsed: false,
        iaSpecialUsed: false,
        availableMagicCards: [49, 50, 51, 52, 53, 54, 55],
        battleHistory: [],
        preBattleStats: {
            player: { m1: null, m2: null },
            ia: { m1: null, m2: null }
        },
        // NOVOS CONTADORES DE CARTAS USADAS NO TABULEIRO
        cardsUsedOnBoard: {
            player: 0, // Cartas colocadas no tabuleiro pelo jogador
            ia: 0,     // Cartas colocadas no tabuleiro pela IA
            magic: 0   // Cartas mágicas usadas
        }
    };
    
    updateUI();
    renderHand();
    clearBattleLog();
    
    // Resetar display de elementos
    const battlePanel = document.getElementById('battle-panel');
    const roundResult = document.getElementById('round-result');
    
    if (battlePanel) battlePanel.style.display = 'flex';
    if (roundResult) roundResult.style.display = 'none';
    
    // Resetar todos os botões
    hideAllIAButtons();
    
    // Resetar contadores de deck
    updateDeckCount();
    
    // Mostrar botões iniciais
    const startButtons = document.getElementById('start-buttons');
    const btnPlay = document.getElementById('btn-play');
    const btnDraw = document.getElementById('btn-draw');
    
    if (startButtons) startButtons.style.display = 'flex';
    if (btnPlay) btnPlay.style.display = 'none';
    if (btnDraw) btnDraw.style.display = 'none';
    
    // Inicializar barras especiais
    updateSpecialBarsDisplay();
}

function showSpecialReadyNotification(side) {
    if (side === 'player') {
        const notification = document.createElement('div');
        notification.className = 'special-ready-notification';
        notification.innerHTML = `
            <div class="special-notification-content">
                <i class="fas fa-bolt"></i>
                <h3>CARTA ESPECIAL DISPONÍVEL!</h3>
                <p>Uma carta mágica aleatória foi adicionada à sua mão!</p>
                <div class="special-card-preview">
                    <i class="fas fa-star"></i>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 4000);
    }
}

// ================================
// INICIALIZAÇÃO DA PÁGINA
// ================================

function initializeAudio() {
    console.log("Usando sistema de áudio unificado...");
    
    // Verificar se o sistema de áudio já está carregado
    if (typeof playSound !== 'undefined') {
        // Sistema já carregado, apenas configurar
        setupButtonSounds();
        setupCardHoverSounds();
        
        // Iniciar música se habilitada
        if (typeof audioConfig !== 'undefined' && audioConfig.musicEnabled) {
            setTimeout(() => {
                if (typeof playBackgroundMusic === 'function') {
                    playBackgroundMusic();
                }
            }, 1000);
        }
    } else {
        // Tentar carregar o sistema de áudio
        console.log("Carregando sistema de áudio unificado...");
        const audioScript = document.createElement('script');
        audioScript.src = 'audio-unified.js';
        audioScript.async = false;
        document.head.appendChild(audioScript);
        
        audioScript.onload = function() {
            console.log("Sistema de áudio unificado carregado para desktop");
            setupButtonSounds();
            setupCardHoverSounds();
            
            if (typeof playBackgroundMusic === 'function') {
                setTimeout(playBackgroundMusic, 1000);
            }
        };
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateUI();
    updateHandCount();
    updateTurnDisplay();
    updateScoreboard();
    updatePlayButton();
    
    // Inicializar áudio
    initializeAudio();
    
    // Configurar sons
    setupButtonSounds();
    setupCardHoverSounds();
       setupSlotClickListeners();
    // Garantir que os botões comecem corretamente
    hideAllIAButtons();

    // Configurar som nos slots
    document.querySelectorAll('.slot.active-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            playClickSound();
        });
    });

    // Configurar sons nas seleções de posição
    const btnAttack = document.getElementById('btn-attack-position');
    if (btnAttack) {
        btnAttack.addEventListener('click', () => {
            playCardPositionSound('vertical');
        });
    }

    const btnDefense = document.getElementById('btn-defense-position');
    if (btnDefense) {
        btnDefense.addEventListener('click', () => {
            playCardPositionSound('horizontal');
        });
    }
    
    console.log("Card Battle Arena - Sistema completo carregado!");
        document.querySelectorAll('.monster-slot.active-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            // Mostrar o hand-container quando clicar em um slot de monstro
            const handContainer = document.querySelector('.hand-container');
            if (handContainer) {
                handContainer.style.display = 'block';
            }
        });
    });

});

function setupSlotClickListeners() {
    // Adicionar listeners para todos os slots de monstro
    const monsterSlots = document.querySelectorAll('.monster-slot');
    
    monsterSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            const slotId = this.id;
            placeInSlot(getSlotKey(slotId));
        });
    });
}

function getSlotKey(slotElementId) {
    // Converter ID do elemento para chave do gameState
    switch(slotElementId) {
        case 'p-slot-1':
            return 'm1';
        case 'p-slot-2':
            return 'm2';
        case 'p-slot-magic':
            return 'magic';
        case 'ia-slot-1':
            return 'm1'; // Para IA
        case 'ia-slot-2':
            return 'm2'; // Para IA
        case 'ia-slot-magic':
            return 'magic'; // Para IA
        default:
            return null;
    }
}

function setupButtonSounds() {
    // Adicionar som ao botão JOGAR RODADA
    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) {
        btnPlay.addEventListener('click', function() {
            playSound('play-round');
        });
    }
    
    // Adicionar som ao botão PASSAR TURNO
    const btnPassTurn = document.getElementById('btn-pass-turn');
    if (btnPassTurn) {
        btnPassTurn.addEventListener('click', function() {
            playSound('pass-turn');
        });
    }
    
    // Adicionar som ao botão VEZ DA IA
    const btnIATurn = document.getElementById('btn-ia-turn');
    if (btnIATurn) {
        btnIATurn.addEventListener('click', function() {
            playSound('ia-turn');
        });
    }
    
    // Adicionar som aos botões gerais
    document.querySelectorAll('.btn-start, .btn-action, .btn-small').forEach(button => {
        button.addEventListener('click', function() {
            playClickSound();
        });
    });
}


function setupCardHoverSounds() {
    document.addEventListener('mouseover', function(e) {
        const cardElement = e.target.closest('.card-hand');
        if (cardElement && audioConfig && audioConfig.sfxEnabled) {
            // Pequeno delay para não tocar muito frequentemente
            if (!cardElement.dataset.hoverPlayed) {
                cardElement.dataset.hoverPlayed = 'true';
                playCardHoverSound();
                
                // Resetar após 300ms
                setTimeout(() => {
                    cardElement.dataset.hoverPlayed = '';
                }, 300);
            }
        }
    }, true);
}

// ================================
// SISTEMA DE COMPRA DE CARTAS
// ================================

function drawCards(n) {
    if (!gameState.gameActive) return;
    
    const drawnCards = [];
    for(let i = 0; i < n; i++) {
        if (gameState.playerHand.length >= 10) {
            addBattleLog("Mão cheia! Não pode comprar mais cartas.");
            break;
        }
        
        if (gameState.playerDeck.length === 0) {
            addBattleLog("⚠️ Seu deck está esgotado!", "warning");
            
            // Verificar se pode terminar o jogo
            setTimeout(() => {
                if (checkForDeckExhaustion()) {
                    return;
                }
            }, 500);
            
            break;
        }
        
        // Tirar carta do deck do jogador
        const cardIndex = Math.floor(Math.random() * gameState.playerDeck.length);
        const card = gameState.playerDeck.splice(cardIndex, 1)[0];
        
        // Verificar se a carta é válida
        if (!card || typeof card !== 'object') {
            console.error("Carta inválida no deck do jogador:", card);
            continue;
        }
        
        // Marcar como usada pelo jogador
        gameState.usedCards.player.add(card.id);
        
        // Garantir que os valores existam
        card.currentAtk = card.atk || 0;
        card.currentDef = card.def || 0;
        card.position = null;
        
        gameState.playerHand.push(card);
        drawnCards.push(card);
    }
    
    if (drawnCards.length > 0) {
        addBattleLog(`Você comprou ${drawnCards.length} carta(s) comum(ns)`);
        renderHand();
        updateHandCount();
        updateDeckCount();
        
        // Verificar se depois de comprar, o deck ficou vazio
        if (gameState.playerDeck.length === 0) {
            addBattleLog("❌ Seu deck está completamente esgotado!", "warning");
        }
    }
    
    return drawnCards;
}

function drawCardsManual(n) {
    if (gameState.turn !== 'player') {
        addBattleLog("Aguarde sua vez para comprar cartas!");
        return;
    }
    
    if (gameState.playerDeck.length === 0) {
        addBattleLog("Seu deck está esgotado!");
        return;
    }
    
    drawCards(n);
}

// ================================
// SISTEMA DE MODOS (ATAQUE/DEFESA)
// ================================

function updatePlayerMode() {
    const playerAtkCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(card => card && card.position === 'vertical');
    const playerDefCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(card => card && card.position === 'horizontal');
    
    // Se não tem cartas
    if (playerAtkCards.length === 0 && playerDefCards.length === 0) {
        gameState.playerMode = 'none';
    }
    // Se tem pelo menos 1 carta de ataque
    else if (playerAtkCards.length > 0) {
        gameState.playerMode = 'attack';
    }
    // Se só tem carta(s) de defesa
    else {
        gameState.playerMode = 'defense';
    }
    
    const modeElement = document.getElementById('player-mode');
    if (modeElement) {
        modeElement.className = `mode-display mode-${gameState.playerMode}`;
        modeElement.innerHTML = `
            <i class="fas ${gameState.playerMode === 'attack' ? 'fa-sword' : 
                          gameState.playerMode === 'defense' ? 'fa-shield' : 'fa-question'}"></i>
            ${gameState.playerMode.toUpperCase()}
        `;
    }
}

function updateIAMode() {
    const iaAtkCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(card => card && card.position === 'vertical');
    const iaDefCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(card => card && card.position === 'horizontal');
    
    // CORREÇÃO: Verificar se tem mais de 1 carta em defesa
    if (iaDefCards.length > 1) {
        addBattleLog("⚠️ IA tem mais de 1 carta em defesa! Corrigindo...", "ia");
        fixIADefenseCards();
        // Recalcular após correção
        return updateIAMode();
    }
    
    // Se não tem cartas
    if (iaAtkCards.length === 0 && iaDefCards.length === 0) {
        gameState.iaMode = 'none';
    }
    // Se tem pelo menos 1 carta de ataque
    else if (iaAtkCards.length > 0) {
        gameState.iaMode = 'attack';
    }
    // Se só tem carta(s) de defesa (no máximo 1)
    else {
        gameState.iaMode = 'defense';
    }
    
    const modeElement = document.getElementById('ia-mode');
    if (modeElement) {
        modeElement.className = `mode-display mode-${gameState.iaMode}`;
        modeElement.innerHTML = `
            <i class="fas ${gameState.iaMode === 'attack' ? 'fa-sword' : 
                          gameState.iaMode === 'defense' ? 'fa-shield' : 'fa-question'}"></i>
            ${gameState.iaMode.toUpperCase()}
        `;
    }
}

function fixIADefenseCards() {
    const iaDefCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(card => card && card.position === 'horizontal');
    
    // Se tiver mais de 1 carta em defesa, mudar o excesso para ataque
    if (iaDefCards.length > 1) {
        // Encontrar a carta com menor defesa para mudar para ataque
        let cardToChange = null;
        let minDef = Infinity;
        
        iaDefCards.forEach(card => {
            const def = card.currentDef || card.def;
            if (def < minDef) {
                minDef = def;
                cardToChange = card;
            }
        });
        
        // Mudar para posição de ataque
        if (cardToChange) {
            cardToChange.position = 'vertical';
            addBattleLog(`🔄 IA mudou ${cardToChange.nome} para posição de ATAQUE`, "ia");
        }
    }
}

function checkForDeckExhaustion() {
    // Verificar se algum jogador não tem mais cartas no deck, mão E tabuleiro
    const playerTotalCards = gameState.playerDeck.length + 
                           gameState.playerHand.length + 
                           (gameState.playerBoard.m1 ? 1 : 0) + 
                           (gameState.playerBoard.m2 ? 1 : 0);
    
    const iaTotalCards = gameState.iaDeck.length + 
                        gameState.iaHand.length + 
                        (gameState.iaBoard.m1 ? 1 : 0) + 
                        (gameState.iaBoard.m2 ? 1 : 0);
    
    addBattleLog(`DEBUG: Cartas restantes - Jogador: ${playerTotalCards}, IA: ${iaTotalCards}`, "info");
    
    // Se AMBOS não têm cartas, fim de jogo
    if (playerTotalCards === 0 && iaTotalCards === 0) {
        setTimeout(() => {
            endGameByCardExhaustion();
        }, 1000);
        return true;
    }
    
    // Se apenas UM não tem cartas, ainda pode continuar por mais um turno
    // Mas se for a vez dele e ele não tem cartas, o jogo deve acabar
    if (playerTotalCards === 0) {
        if (gameState.turn === 'player') {
            addBattleLog("⚠️ Você não tem mais cartas para jogar!", "warning");
            setTimeout(() => {
                endGameByCardExhaustion();
            }, 1000);
            return true;
        } else {
            addBattleLog("⚠️ Você não tem mais cartas, mas ainda é a vez da IA", "warning");
        }
    }
    
    if (iaTotalCards === 0) {
        if (gameState.turn === 'ia') {
            addBattleLog("⚠️ IA não tem mais cartas para jogar!", "ia");
            setTimeout(() => {
                endGameByCardExhaustion();
            }, 1000);
            return true;
        } else {
            addBattleLog("⚠️ IA não tem mais cartas, mas ainda é sua vez", "info");
        }
    }
    
    return false;
}

function endGameByCardExhaustion() {
    if (!gameState.gameActive) return;
    
    gameState.gameActive = false;
    gameState.totalGames++;
    
    // DETERMINAR VENCEDOR PELO HP
    let winner;
    let reason;
    
    if (gameState.playerHP > gameState.iaHP) {
        winner = 'player';
        reason = `Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP}) após esgotar as cartas!`;
        gameState.playerWins++;
    } else if (gameState.iaHP > gameState.playerHP) {
        winner = 'ia';
        reason = `IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP}) após esgotar as cartas!`;
        gameState.iaWins++;
    } else {
        // Empate de HP
        winner = 'draw';
        reason = "Empate! Ambos têm o mesmo HP após esgotar as cartas!";
    }
    
    // Atualizar placar
    updateScoreboard();
    
    // Mostrar resultado
    const gameResultTitle = document.getElementById('game-result-title');
    const gameResultText = document.getElementById('game-result-text');
    const victoryIcon = document.getElementById('victory-icon');
    const finalRoundCount = document.getElementById('final-round-count');
    const finalCardsUsed = document.getElementById('final-cards-used');
    const finalHPLeft = document.getElementById('final-hp-left');
    
    if (gameResultTitle) gameResultTitle.textContent = 
        winner === 'player' ? 'VITÓRIA!' : 
        winner === 'ia' ? 'DERROTA!' : 
        'EMPATE!';
    
    if (gameResultText) gameResultText.textContent = reason;
    
    if (victoryIcon) victoryIcon.innerHTML = 
        winner === 'player' ? '<i class="fas fa-trophy"></i>' :
        winner === 'ia' ? '<i class="fas fa-skull-crossbones"></i>' :
        '<i class="fas fa-handshake"></i>';
    
    if (finalRoundCount) finalRoundCount.textContent = gameState.roundCount;
    if (finalCardsUsed) finalCardsUsed.textContent = gameState.cardsUsed;
    if (finalHPLeft) finalHPLeft.textContent = 
        `${gameState.playerHP} vs ${gameState.iaHP}`;
    
    // Adicionar detalhes ao modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        // Remover placar antigo se existir
        const existingScore = modalContent.querySelector('.final-scoreboard');
        if (existingScore) {
            existingScore.remove();
        }
        
        const scoreHTML = `
            <div class="final-scoreboard">
                <h4>Resultado Final</h4>
                <div class="score-row">
                    <span class="score-label">HP Final:</span>
                    <span class="score-value">Você ${gameState.playerHP} - ${gameState.iaHP} IA</span>
                </div>
                <div class="score-row">
                    <span class="score-label">Vencedor:</span>
                    <span class="score-value">${winner === 'player' ? 'Você (mais HP)' : winner === 'ia' ? 'IA (mais HP)' : 'Empate'}</span>
                </div>
                <div class="score-row">
                    <span class="score-label">Rodadas:</span>
                    <span class="score-value">${gameState.roundCount}</span>
                </div>
                <div class="score-row">
                    <span class="score-label">Motivo:</span>
                    <span class="score-value">Cartas esgotadas - vitória por HP</span>
                </div>
            </div>
        `;
        
        modalContent.insertAdjacentHTML('beforeend', scoreHTML);
    }
    
    const gameOverModal = document.getElementById('game-over-modal');
    if (gameOverModal) gameOverModal.style.display = 'flex';
    
    addBattleLog(`=== FIM DE JOGO ===`, "round");
    addBattleLog(`Cartas esgotadas! ${reason}`, 
                 winner === 'player' ? "victory" : 
                 winner === 'ia' ? "defeat" : "info");
    
    // Adicionar detalhes do motivo do fim
    addBattleLog(`HP final: Você ${gameState.playerHP} - ${gameState.iaHP} IA`, "info");
    addBattleLog(`Motivo: Cartas esgotadas - vitória por HP`, "info");
}

function handleDirectAttackWhenNoCards() {
    const playerHasBoardCards = gameState.playerBoard.m1 !== null || gameState.playerBoard.m2 !== null;
    const iaHasBoardCards = gameState.iaBoard.m1 !== null || gameState.iaBoard.m2 !== null;
    
    // Se jogador não tem cartas no tabuleiro mas IA tem
    if (!playerHasBoardCards && iaHasBoardCards && gameState.iaMode === 'attack') {
        // Ataque direto da IA
        const totalAtk = calculateTotalAtk('ia');
        const directDamage = Math.floor(totalAtk * 0.3);
        gameState.playerHP = Math.max(0, gameState.playerHP - directDamage);
        
        addBattleLog(`🎯 ATAQUE DIRETO DA IA! Sem cartas para defender!`, "damage");
        addBattleLog(`💥 Você sofreu ${directDamage} de dano direto!`, "damage");
        showDamageEffect('player', directDamage);
        
        // Verificar se jogador perdeu por HP
        if (gameState.playerHP <= 0) {
            setTimeout(() => endGame(), 1000);
        }
    }
    
    // Se IA não tem cartas no tabuleiro mas jogador tem
    if (!iaHasBoardCards && playerHasBoardCards && gameState.playerMode === 'attack') {
        // Ataque direto do jogador
        const totalAtk = calculateTotalAtk('player');
        const directDamage = Math.floor(totalAtk * 0.3);
        gameState.iaHP = Math.max(0, gameState.iaHP - directDamage);
        
        addBattleLog(`🎯 SEU ATAQUE DIRETO! IA sem cartas para defender!`, "damage");
        addBattleLog(`💥 IA sofreu ${directDamage} de dano direto!`, "damage");
        showDamageEffect('ia', directDamage);
        
        // Verificar se IA perdeu por HP
        if (gameState.iaHP <= 0) {
            setTimeout(() => endGame(), 1000);
        }
    }
}




function endGameByCardsExhaustion() {
    if (!gameState.gameActive) return;
    
    gameState.gameActive = false;
    gameState.totalGames++;
        endGameByDeckExhaustion();
    // Determinar vencedor pelo placar
    let winner;
    let reason;
    
    if (gameState.playerWins > gameState.iaWins) {
        winner = 'player';
        reason = `Você venceu por ter mais vitórias (${gameState.playerWins} vs ${gameState.iaWins})!`;
        gameState.playerWins++; // Incrementar a vitória atual
    } else if (gameState.iaWins > gameState.playerWins) {
        winner = 'ia';
        reason = `IA venceu por ter mais vitórias (${gameState.iaWins} vs ${gameState.playerWins})!`;
        gameState.iaWins++; // Incrementar a vitória atual
    } else {
        // Empate no placar - decidir por HP
        if (gameState.playerHP > gameState.iaHP) {
            winner = 'player';
            reason = `Empate no placar! Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP})!`;
            gameState.playerWins++;
        } else if (gameState.iaHP > gameState.playerHP) {
            winner = 'ia';
            reason = `Empate no placar! IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP})!`;
            gameState.iaWins++;
        } else {
            // Empate total
            winner = 'draw';
            reason = "Empate total! Ambos têm a mesma pontuação e HP!";
        }
    }
    
    // Atualizar placar
    updateScoreboard();
    
    // Mostrar resultado
    const gameResultTitle = document.getElementById('game-result-title');
    const gameResultText = document.getElementById('game-result-text');
    const victoryIcon = document.getElementById('victory-icon');
    const finalRoundCount = document.getElementById('final-round-count');
    const finalCardsUsed = document.getElementById('final-cards-used');
    const finalHPLeft = document.getElementById('final-hp-left');
    
    if (gameResultTitle) gameResultTitle.textContent = 
        winner === 'player' ? 'VITÓRIA!' : 
        winner === 'ia' ? 'DERROTA!' : 
        'EMPATE!';
    
    if (gameResultText) gameResultText.textContent = reason;
    
    if (victoryIcon) victoryIcon.innerHTML = 
        winner === 'player' ? '<i class="fas fa-trophy"></i>' :
        winner === 'ia' ? '<i class="fas fa-skull-crossbones"></i>' :
        '<i class="fas fa-handshake"></i>';
    
    if (finalRoundCount) finalRoundCount.textContent = gameState.roundCount;
    if (finalCardsUsed) finalCardsUsed.textContent = gameState.cardsUsed;
    if (finalHPLeft) finalHPLeft.textContent = 
        `${gameState.playerHP} vs ${gameState.iaHP}`;
    
    // Adicionar placar ao modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        const scoreHTML = `
            <div class="final-scoreboard">
                <h4>Placar Final</h4>
                <div class="score-row">
                    <span class="score-label">Você:</span>
                    <span class="score-value">${gameState.playerWins} vitória(s)</span>
                </div>
                <div class="score-row">
                    <span class="score-label">IA:</span>
                    <span class="score-value">${gameState.iaWins} vitória(s)</span>
                </div>
                <div class="score-row">
                    <span class="score-label">Partidas:</span>
                    <span class="score-value">${gameState.totalGames}</span>
                </div>
            </div>
        `;
        
        const existingScore = modalContent.querySelector('.final-scoreboard');
        if (existingScore) {
            existingScore.outerHTML = scoreHTML;
        } else {
            modalContent.insertAdjacentHTML('beforeend', scoreHTML);
        }
    }
    
    const gameOverModal = document.getElementById('game-over-modal');
    if (gameOverModal) gameOverModal.style.display = 'flex';
    
    addBattleLog(`=== FIM DE JOGO ===`, "round");
    addBattleLog(`Cartas esgotadas! ${reason}`, 
                 winner === 'player' ? "victory" : 
                 winner === 'ia' ? "defeat" : "info");
}


function endGameByDeckExhaustion() {
    if (!gameState.gameActive) return;
    
    gameState.gameActive = false;
    gameState.totalGames++;
    
    // DETERMINAR VENCEDOR PELO HP
    let winner;
    let reason;
    
    if (gameState.playerHP > gameState.iaHP) {
        winner = 'player';
        reason = `Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP}) após esgotar as cartas!`;
        gameState.playerWins++;
    } else if (gameState.iaHP > gameState.playerHP) {
        winner = 'ia';
        reason = `IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP}) após esgotar as cartas!`;
        gameState.iaWins++;
    } else {
        // Empate de HP
        winner = 'draw';
        reason = "Empate! Ambos têm o mesmo HP após esgotar as cartas!";
    }
    
    // Atualizar placar
    updateScoreboard();
    
    // Mostrar resultado
    const gameResultTitle = document.getElementById('game-result-title');
    const gameResultText = document.getElementById('game-result-text');
    const victoryIcon = document.getElementById('victory-icon');
    const finalRoundCount = document.getElementById('final-round-count');
    const finalCardsUsed = document.getElementById('final-cards-used');
    const finalHPLeft = document.getElementById('final-hp-left');
    
    if (gameResultTitle) gameResultTitle.textContent = 
        winner === 'player' ? 'VITÓRIA!' : 
        winner === 'ia' ? 'DERROTA!' : 
        'EMPATE!';
    
    if (gameResultText) gameResultText.textContent = reason;
    
    if (victoryIcon) victoryIcon.innerHTML = 
        winner === 'player' ? '<i class="fas fa-trophy"></i>' :
        winner === 'ia' ? '<i class="fas fa-skull-crossbones"></i>' :
        '<i class="fas fa-handshake"></i>';
    
    // CALCULAR ESTATÍSTICAS FINAIS - CARTAS USADAS NO TABULEIRO
    const playerCardsOnBoard = gameState.cardsUsedOnBoard.player || 0;
    const iaCardsOnBoard = gameState.cardsUsedOnBoard.ia || 0;
    const totalCardsOnBoard = playerCardsOnBoard + iaCardsOnBoard;
    
    const magicCardsUsed = gameState.cardsUsedOnBoard.magic || 0;
    
    const playerCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.player ? 
                                gameState.cardsDestroyed.player.size : 0;
    const iaCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.ia ? 
                            gameState.cardsDestroyed.ia.size : 0;
    const totalCardsDestroyed = playerCardsDestroyed + iaCardsDestroyed;
    
    const playerFinalHP = gameState.playerHP;
    const iaFinalHP = gameState.iaHP;
    const hpDifference = Math.abs(playerFinalHP - iaFinalHP);
    
    if (finalRoundCount) finalRoundCount.textContent = gameState.roundCount || 1;
    if (finalCardsUsed) finalCardsUsed.textContent = `${totalCardsOnBoard} cartas colocadas no tabuleiro`;
    if (finalHPLeft) finalHPLeft.textContent = `${playerFinalHP} vs ${iaFinalHP}`;
    
    // Adicionar detalhes completos ao modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        const existingScore = modalContent.querySelector('.final-scoreboard');
        if (existingScore) {
            existingScore.remove();
        }
        
        const scoreHTML = `
            <div class="final-scoreboard">
                <h4>📊 ESTATÍSTICAS DO JOGO</h4>
                
                <div class="stats-section">
                    <h5>🏆 RESULTADO FINAL</h5>
                    <div class="score-row">
                        <span class="score-label">Vencedor:</span>
                        <span class="score-value ${winner === 'player' ? 'player-win' : winner === 'ia' ? 'ia-win' : 'draw'}">
                            ${winner === 'player' ? '🎮 VOCÊ' : winner === 'ia' ? '🤖 IA' : '⚖️ EMPATE'}
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">HP Final:</span>
                        <span class="score-value">
                            Você: <span class="hp-player">${playerFinalHP}</span> 
                            vs 
                            IA: <span class="hp-ia">${iaFinalHP}</span>
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Diferença:</span>
                        <span class="score-value">${hpDifference} HP</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Motivo:</span>
                        <span class="score-value">Cartas esgotadas - vitória por HP</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>⏱️ DURAÇÃO</h5>
                    <div class="score-row">
                        <span class="score-label">Rodadas Jogadas:</span>
                        <span class="score-value">${gameState.roundCount || 1}</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>🃏 CARTAS USADAS NO TABULEIRO</h5>
                    <div class="score-row">
                        <span class="score-label">Total de Cartas:</span>
                        <span class="score-value">${totalCardsOnBoard} cartas colocadas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Você colocou:</span>
                        <span class="score-value">${playerCardsOnBoard} cartas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">IA colocou:</span>
                        <span class="score-value">${iaCardsOnBoard} cartas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Mágicas:</span>
                        <span class="score-value">${magicCardsUsed}</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Destruídas:</span>
                        <span class="score-value">${totalCardsDestroyed}</span>
                    </div>
                </div>
            </div>
        `;
        
        modalContent.insertAdjacentHTML('beforeend', scoreHTML);
    }
    
    const gameOverModal = document.getElementById('game-over-modal');
    if (gameOverModal) gameOverModal.style.display = 'flex';
    
    addBattleLog(`=== FIM DE JOGO ===`, "round");
    addBattleLog(`Cartas esgotadas! ${reason}`, 
                 winner === 'player' ? "victory" : 
                 winner === 'ia' ? "defeat" : "info");
    
    // Adicionar estatísticas ao log
    addBattleLog(`📊 Cartas no tabuleiro: Você ${playerCardsOnBoard} | IA ${iaCardsOnBoard} | Rodadas: ${gameState.roundCount || 1} | HP final: ${playerFinalHP} vs ${iaFinalHP}`, "info");
}

// ================================
// PAINEL DE BATALHA
// ================================

function updateBattlePanel() {
    const playerAtkTotal = calculateTotalAtk('player');
    const playerDefTotal = calculateTotalDef('player');
    const iaAtkTotal = calculateTotalAtk('ia');
    const iaDefTotal = calculateTotalDef('ia');
    
    const playerAtkTotalEl = document.getElementById('player-atk-total');
    const playerDefTotalEl = document.getElementById('player-def-total');
    const iaAtkTotalEl = document.getElementById('ia-atk-total');
    const iaDefTotalEl = document.getElementById('ia-def-total');
    const currentRoundEl = document.getElementById('current-round');
    
    if (playerAtkTotalEl) playerAtkTotalEl.textContent = playerAtkTotal;
    if (playerDefTotalEl) playerDefTotalEl.textContent = playerDefTotal;
    if (iaAtkTotalEl) iaAtkTotalEl.textContent = iaAtkTotal;
    if (iaDefTotalEl) iaDefTotalEl.textContent = iaDefTotal;
    if (currentRoundEl) currentRoundEl.textContent = gameState.roundCount;
    
    updatePlayerMode();
    updateIAMode();
}

// ================================
// RENDERIZAÇÃO DA MÃO
// ================================

function renderHand() {
    const handDiv = document.getElementById('player-hand');
    if (!handDiv) return;
    
    handDiv.innerHTML = '';
    
    // Verificar se há slots disponíveis
    const emptySlotsCount = (!gameState.playerBoard.m1 ? 1 : 0) + (!gameState.playerBoard.m2 ? 1 : 0);
    
    gameState.playerHand.forEach((card, i) => {
        const el = document.createElement('div');
        el.className = `card-hand ${card.type} ${gameState.selectedHandIndex === i ? 'selected' : ''}`;
        
        // Adicionar indicador de slot disponível
        const canPlace = emptySlotsCount > 0;
        
        el.innerHTML = `
            <img src="${card.img}" class="card-img" alt="${card.nome}">
            <div class="card-info">
                <div class="card-name">${card.nome}</div>
                ${card.type === 'common' ? 
                    `<div class="card-stats-mini">
                        <span class="atk-mini">A:${card.atk}</span>
                        <span class="def-mini">D:${card.def}</span>
                    </div>` : 
                    `<div class="magic-label">MÁGICA</div>`
                }
            </div>
            ${!canPlace && card.type === 'common' ? 
                '<div class="no-slot-indicator"><i class="fas fa-ban"></i></div>' : ''}
        `;
        
        el.onclick = () => {
            selectFromHand(i);
            // Se clicar em uma carta, manter o hand-container aberto
            const handContainer = document.querySelector('.hand-container');
            if (handContainer) {
                handContainer.style.display = 'block';
                addCloseButtonToHandContainer();
            }
        };
        handDiv.appendChild(el);
    });
    
    // Mostrar mensagem se não há slots
    if (emptySlotsCount === 0 && gameState.playerHand.some(c => c.type === 'common')) {
        const warningDiv = document.createElement('div');
        warningDiv.className = 'hand-warning';
        warningDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>Sem slots disponíveis para cartas comuns</span>
        `;
        handDiv.parentNode.insertBefore(warningDiv, handDiv.nextSibling);
    }
}


function updateHandContainerMessage() {
    const handDiv = document.getElementById('player-hand');
    if (!handDiv) return;
    
    if (gameState.playerHand.length === 0) {
        // Se não tem cartas, mostrar mensagem
        if (!document.querySelector('.empty-hand-message')) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'empty-hand-message';
            messageDiv.innerHTML = `
                <i class="fas fa-hand"></i>
                <h3>Sua mão está vazia</h3>
                <p>Clique em "Comprar Cartas" para obter novas cartas</p>
                <button class="btn-action" onclick="drawCardsManual(2)">
                    <i class="fas fa-download"></i> Comprar 2 Cartas
                </button>
            `;
            
            messageDiv.style.cssText = `
                text-align: center;
                padding: 40px 20px;
                color: rgba(255, 255, 255, 0.7);
            `;
            
            handDiv.parentNode.insertBefore(messageDiv, handDiv);
        }
    } else {
        // Remover mensagem se tiver cartas
        const messageDiv = document.querySelector('.empty-hand-message');
        if (messageDiv) {
            messageDiv.remove();
        }
    }
}

// Chamar esta função quando atualizar a mão
const originalRenderHand = renderHand;
window.renderHand = function() {
    originalRenderHand();
    updateHandContainerMessage();
};

console.log("Botão de fechar hand-container adicionado!");

const additionalStyles = `
    @keyframes slideUpFeedback {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideDownFeedback {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
    
    .occupied-highlight {
        border: 2px solid #e17055 !important;
        animation: pulseOccupied 1s infinite;
    }
    
    @keyframes pulseOccupied {
        0%, 100% { box-shadow: 0 0 0 0 rgba(225, 112, 85, 0.7); }
        50% { box-shadow: 0 0 0 10px rgba(225, 112, 85, 0); }
    }
    
    .no-slot-indicator {
        position: absolute;
        top: 5px;
        right: 5px;
        background: #e17055;
        color: white;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
    }
    
    .hand-warning {
        background: rgba(225, 112, 85, 0.2);
        color: #e17055;
        padding: 10px;
        border-radius: 5px;
        margin-top: 10px;
        font-size: 12px;
        display: none;
        align-items: center;
        gap: 8px;
        text-align: center;
        border: 1px solid rgba(225, 112, 85, 0.3);
    }
`;

const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

function updateHandCount() {
    const handCountEl = document.getElementById('hand-count');
    if (handCountEl) handCountEl.textContent = gameState.playerHand.length;
}

// ================================
// SELEÇÃO DE CARTAS DA MÃO
// ================================

function selectFromHand(index) {
    if (!gameState.gameActive || gameState.turn !== 'player') {
        addBattleLog("Não é sua vez!");
        return;
    }
    
    const card = gameState.playerHand[index];
    
    if (gameState.selectedHandIndex === index) {
        gameState.selectedHandIndex = null;
        renderHand();
        return;
    }
    
    gameState.selectedHandIndex = index;

    // Tocar som de seleção
    playCardSelectSound();
    
    // Se for carta comum, mostrar modal de posição
    if(card.type === 'common') {
        // Verificar se há slots disponíveis primeiro
        const emptySlotsCount = (!gameState.playerBoard.m1 ? 1 : 0) + (!gameState.playerBoard.m2 ? 1 : 0);
        
        if (emptySlotsCount === 0) {
            addBattleLog("❌ Todos os slots estão ocupados! Descarte uma carta primeiro.");
            
            // Mostrar feedback visual
            showNoSlotsAvailableFeedback();
            
            // Desselecionar
            gameState.selectedHandIndex = null;
            renderHand();
            return;
        }
        
        // Mostrar modal de posição
        showPositionSelection(card);
    } else {
        // Para cartas mágicas
        selectMagicCard(card);
    }
    
    renderHand();
}

function showNoSlotsAvailableFeedback() {
    // Destacar slots ocupados
    document.querySelectorAll('.slot').forEach(slot => {
        if (!slot.id.includes('ia-slot') && !slot.classList.contains('empty')) {
            slot.classList.add('occupied-highlight');
            setTimeout(() => {
                slot.classList.remove('occupied-highlight');
            }, 2000);
        }
    });
    
    // Mostrar mensagem
    const feedback = document.createElement('div');
    feedback.className = 'no-slots-feedback';
    feedback.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>Todos os slots estão ocupados!</span>
        <small>Descarte uma carta ou aguarde espaço</small>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(225, 112, 85, 0.95);
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: bold;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        z-index: 9999;
        animation: slideUpFeedback 0.3s ease-out;
        border: 2px solid #d63031;
        text-align: center;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    // Remover após 3 segundos
    setTimeout(() => {
        feedback.style.animation = 'slideDownFeedback 0.3s ease-out forwards';
        setTimeout(() => {
            feedback.remove();
        }, 300);
    }, 3000);
}


function updateScoreboard() {
    const scoreElement = document.getElementById('score-display');
    if (!scoreElement) {
        // Criar elemento se não existir
        createScoreboardElement();
        return;
    }
    
    scoreElement.innerHTML = `
        <div class="score-title">PLACAR</div>
        <div class="score-stats">
            <div class="score-player">
                <i class="fas fa-user"></i>
                <span class="score-value">${gameState.playerWins}</span>
            </div>
            <div class="score-vs">VS</div>
            <div class="score-ia">
                <span class="score-value">${gameState.iaWins}</span>
                <i class="fas fa-robot"></i>
            </div>
        </div>
        <div class="score-total">Partidas: ${gameState.totalGames}</div>
    `;
}

function canAttackOrDefend(attackerSide) {
    const defenderSide = attackerSide === 'player' ? 'ia' : 'player';
    const defenderBoard = defenderSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const attackerBoard = attackerSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
    
    // Verificar se o ATACANTE tem cartas no tabuleiro
    const attackerHasCards = attackerBoard.m1 !== null || attackerBoard.m2 !== null;
    if (!attackerHasCards) {
        return {
            canProceed: false,
            message: `${attackerSide === 'player' ? 'Você' : 'IA'} não tem cartas no tabuleiro para atacar/defender!`
        };
    }
    
    // Verificar se o DEFENSOR tem cartas no tabuleiro
    const defenderHasCards = defenderBoard.m1 !== null || defenderBoard.m2 !== null;
    if (!defenderHasCards) {
        return {
            canProceed: false,
            message: `${defenderSide === 'player' ? 'Você' : 'IA'} não tem cartas no tabuleiro! Não é possível atacar ou defender.`
        };
    }
    
    // Verificar se o atacante tem cartas no modo correto
    const attackerMode = attackerSide === 'player' ? gameState.playerMode : gameState.iaMode;
    if (attackerMode === 'none') {
        return {
            canProceed: false,
            message: `${attackerSide === 'player' ? 'Você' : 'IA'} não está em modo de ataque ou defesa!`
        };
    }
    
    // Verificar se o defensor tem cartas no modo correto
    const defenderMode = defenderSide === 'player' ? gameState.playerMode : gameState.iaMode;
    if (defenderMode === 'none') {
        return {
            canProceed: false,
            message: `${defenderSide === 'player' ? 'Você' : 'IA'} não está em modo de ataque ou defesa!`
        };
    }
    
    return { canProceed: true, message: '' };
}

function createScoreboardElement() {
    const scoreDiv = document.createElement('div');
    scoreDiv.id = 'score-display';
    scoreDiv.className = 'adicioneumaclass';
    
    document.body.appendChild(scoreDiv);
    updateScoreboard();
}

function showPositionSelection(card) {
    // Esconder a seleção da mão
    gameState.selectedHandIndex = null;
    renderHand();
    
    // Atualizar informações da carta no modal
    updatePositionModal(card);
    
    // Mostrar modal
    const modal = document.getElementById('position-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
    
    // Adicionar efeito sonoro
    playCardSelectSound();
}


function updatePositionModal(card) {
    // Atualizar imagem e informações da carta
    const cardImg = document.getElementById('position-card-img');
    const cardName = document.getElementById('position-card-name');
    const cardAtk = document.getElementById('position-card-atk');
    const cardDef = document.getElementById('position-card-def');
    
    if (cardImg) cardImg.src = card.img;
    if (cardName) cardName.textContent = card.nome;
    if (cardAtk) cardAtk.textContent = card.atk;
    if (cardDef) cardDef.textContent = card.def;
    
    // Calcular cartas atuais e disponíveis
    const playerAttackCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const playerDefenseCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    const attackSlotsAvailable = 2 - playerAttackCards;
    const defenseSlotsAvailable = 1 - playerDefenseCards;
    
    // Verificar slots vazios
    const emptySlots = [];
    if (!gameState.playerBoard.m1) emptySlots.push('Slot 1');
    if (!gameState.playerBoard.m2) emptySlots.push('Slot 2');
    
    // Atualizar contadores
    const currentAtkCards = document.getElementById('current-atk-cards');
    const currentDefCards = document.getElementById('current-def-cards');
    const availableSlotsInfo = document.getElementById('available-slots-info');
    
    if (currentAtkCards) currentAtkCards.textContent = `${playerAttackCards}/2`;
    if (currentDefCards) currentDefCards.textContent = `${playerDefenseCards}/1`;
    
    // Mostrar informações de slots disponíveis
    if (availableSlotsInfo) {
        if (emptySlots.length > 0) {
            availableSlotsInfo.innerHTML = `
                <div class="slots-available">
                    <i class="fas fa-check-circle"></i>
                    <span>Slots disponíveis: ${emptySlots.join(', ')}</span>
                </div>
                <div class="auto-place-info">
                    <small>A carta será colocada automaticamente</small>
                </div>
            `;
        } else {
            availableSlotsInfo.innerHTML = `
                <div class="slots-unavailable">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>Todos os slots estão ocupados!</span>
                </div>
            `;
        }
    }
    
    // Configurar botões
    const btnAttack = document.getElementById('btn-attack-position');
    const btnDefense = document.getElementById('btn-defense-position');
    
    if (btnAttack) {
        const canPlaceAttack = attackSlotsAvailable > 0 && emptySlots.length > 0;
        btnAttack.disabled = !canPlaceAttack;
        btnAttack.onclick = () => selectPosition('vertical', card);
        
        if (!canPlaceAttack) {
            btnAttack.innerHTML = `
                <div class="position-icon">
                    <i class="fas fa-ban"></i>
                </div>
                <div class="position-details">
                    <span class="position-title">NÃO DISPONÍVEL</span>
                    <span class="position-desc">${attackSlotsAvailable === 0 ? 'Limite de ataque' : 'Sem slots vazios'}</span>
                </div>
            `;
        }
    }
    
    if (btnDefense) {
        const canPlaceDefense = defenseSlotsAvailable > 0 && emptySlots.length > 0;
        btnDefense.disabled = !canPlaceDefense;
        btnDefense.onclick = () => selectPosition('horizontal', card);
        
        if (!canPlaceDefense) {
            btnDefense.innerHTML = `
                <div class="position-icon">
                    <i class="fas fa-ban"></i>
                </div>
                <div class="position-details">
                    <span class="position-title">NÃO DISPONÍVEL</span>
                    <span class="position-desc">${defenseSlotsAvailable === 0 ? 'Limite de defesa' : 'Sem slots vazios'}</span>
                </div>
            `;
        }
    }
    
    // Guardar referência da carta selecionada
    gameState.positionSelectionCard = card;
}

// ============================================
// ADICIONAR ESTILOS CSS
// ============================================

const desktopAutoPlaceStyles = `
    /* Animação para carta colocada */
    .card-placed-animation {
        animation: cardPlacePulse 0.5s ease-in-out;
    }
    
    @keyframes cardPlacePulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes floatUp {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
        20% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateX(-50%) translateY(-10px);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
    
    @keyframes shakeNoSlot {
        0%, 100% { transform: translate(-50%, -50%); }
        25% { transform: translate(-52%, -50%); }
        75% { transform: translate(-48%, -50%); }
    }
    
    /* Informações no modal */
    .slots-available {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #00b894;
        font-weight: bold;
        margin-top: 10px;
    }
    
    .slots-unavailable {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #e17055;
        font-weight: bold;
        margin-top: 10px;
    }
    
    .auto-place-info {
        font-size: 12px;
        color: #666;
        margin-top: 5px;
        text-align: center;
    }
    
    /* Slot destacado quando vazio */
    .slot.empty:not(.ia-slot) {
        border: 2px dashed #00b894 !important;
        background: rgba(0, 184, 148, 0.1) !important;
    }
    
    .slot.empty:not(.ia-slot):hover {
        border: 2px solid #00b894 !important;
        background: rgba(0, 184, 148, 0.2) !important;
        cursor: pointer;
    }
`;

// Adicionar estilos ao documento
const autoPlaceStyleSheet = document.createElement('style');
autoPlaceStyleSheet.textContent = desktopAutoPlaceStyles;
document.head.appendChild(autoPlaceStyleSheet);

function selectPosition(position, card) {
    // Tocar som da posição escolhida
    playCardPositionSound(position);
    
    // Animar o botão selecionado
    const selectedBtn = position === 'vertical' ? 
        document.getElementById('btn-attack-position') : 
        document.getElementById('btn-defense-position');
    
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
        setTimeout(() => {
            selectedBtn.classList.remove('selected');
        }, 1000);
    }
    
    // Fechar modal
    const modal = document.getElementById('position-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Encontrar a carta na mão do jogador
    const cardIndex = gameState.playerHand.findIndex(c => 
        c && c.id === card.id
    );
    
    if (cardIndex === -1) {
        addBattleLog("Erro: Carta não encontrada na mão!");
        return;
    }
    
    // Aplicar posição à carta
    gameState.playerHand[cardIndex].position = position;
    
    // ENCONTRAR UM SLOT VAZIO AUTOMATICAMENTE
    const emptySlot = findEmptySlotForCard(card, position);
    
    if (!emptySlot) {
        addBattleLog("❌ Não há slots disponíveis para esta posição!");
        
        // Mostrar feedback visual
        showSlotUnavailableFeedback();
        
        // Resetar posição da carta
        gameState.playerHand[cardIndex].position = null;
        return;
    }
    
    // COLOCAR A CARTA AUTOMATICAMENTE NO SLOT ENCONTRADO
    placeCardInSlotAutomatically(cardIndex, emptySlot);
    
    // Mostrar feedback visual
    showPositionFeedback(position, emptySlot);
}


function findEmptySlotForCard(card, position) {
    // Verificar se já tem cartas no tabuleiro
    const playerAttackCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const playerDefenseCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    // Verificar limites
    if (position === 'vertical' && playerAttackCards >= 2) {
        return null; // Limite de ataque atingido
    }
    
    if (position === 'horizontal' && playerDefenseCards >= 1) {
        return null; // Limite de defesa atingido
    }
    
    // Procurar slot vazio
    if (!gameState.playerBoard.m1) {
        return 'm1';
    }
    
    if (!gameState.playerBoard.m2) {
        return 'm2';
    }
    
    return null; // Nenhum slot vazio
}


function placeCardInSlotAutomatically(cardIndex, slotId) {
    const card = gameState.playerHand[cardIndex];
    
    if (!card) return;
    
    // Verificar se slot está disponível
    if (gameState.playerBoard[slotId]) {
        addBattleLog(`Slot ${slotId} já está ocupado!`);
        return;
    }
    
    // Remover da mão e colocar no tabuleiro
    gameState.playerHand.splice(cardIndex, 1);
    gameState.playerBoard[slotId] = card;
    
    // CONTAR CARTA USADA NO TABULEIRO
    gameState.cardsUsedOnBoard.player++;
    
    // Tocar som de colocação
    playCardPlaceSound();
    
    // Adicionar log
    const positionText = card.position === 'vertical' ? 'ATAQUE' : 'DEFESA';
    const slotName = slotId === 'm1' ? 'Monstro 1' : 'Monstro 2';
    addBattleLog(`${card.nome} colocado automaticamente no ${slotName} (${positionText})`);
    
    // Atualizar interface
    updateUI();
    updateBattlePanel();
    renderHand();
    updateHandCount();
    updatePlayerMode();
    updatePlayButton();
    
    // Resetar seleção
    gameState.selectedHandIndex = null;
}


function showSlotUnavailableFeedback() {
    const feedback = document.createElement('div');
    feedback.className = 'slot-unavailable-feedback';
    feedback.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>Não há slots disponíveis!</span>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 85, 85, 0.9);
        color: white;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 18px;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 9999;
        animation: shakeNoSlot 0.5s ease-in-out;
        border: 3px solid #ff0000;
    `;
    
    document.body.appendChild(feedback);
    
    // Remover após 2 segundos
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

function highlightAvailableSlots() {
    // Remover highlights anteriores
    document.querySelectorAll('.monster-slot').forEach(slot => {
        slot.classList.remove('highlight-available');
    });
    
    // Destacar slots vazios
    if (!gameState.playerBoard.m1) {
        const slot1 = document.getElementById('p-slot-1');
        if (slot1) {
            slot1.classList.add('highlight-available');
            slot1.innerHTML += '<div class="slot-hint">Clique para colocar aqui</div>';
        }
    }
    
    if (!gameState.playerBoard.m2) {
        const slot2 = document.getElementById('p-slot-2');
        if (slot2) {
            slot2.classList.add('highlight-available');
            slot2.innerHTML += '<div class="slot-hint">Clique para colocar aqui</div>';
        }
    }
}


function showPositionFeedback(position, slotId) {
    const slotElement = document.getElementById(`p-slot-${slotId === 'm1' ? '1' : '2'}`);
    
    if (!slotElement) return;
    
    // Adicionar animação ao slot
    slotElement.classList.add('card-placed-animation');
    
    // Criar feedback flutuante
    const feedback = document.createElement('div');
    feedback.className = 'position-feedback-desktop';
    feedback.innerHTML = `
        <i class="fas fa-${position === 'vertical' ? 'sword' : 'shield'}"></i>
        <span>Carta colocada em ${slotId === 'm1' ? 'Slot 1' : 'Slot 2'}</span>
    `;
    
    feedback.style.cssText = `
        position: absolute;
        top: -60px;
        left: 50%;
        transform: translateX(-50%);
        background: ${position === 'vertical' ? 'rgba(255, 85, 85, 0.9)' : 'rgba(85, 85, 255, 0.9)'};
        color: white;
        padding: 10px 20px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 100;
        animation: floatUp 1.5s ease-in-out forwards;
        white-space: nowrap;
        border: 2px solid ${position === 'vertical' ? '#ff5555' : '#5555ff'};
    `;
    
    slotElement.appendChild(feedback);
    
    // Remover feedback após animação
    setTimeout(() => {
        feedback.remove();
        slotElement.classList.remove('card-placed-animation');
    }, 1500);
}

// Adicione esta animação aos estilos
const positionFeedbackStyles = `
@keyframes fadeInOut {
    0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.8);
    }
    20% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.1);
    }
    40% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
    80% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
    100% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.8);
    }
}
`;

// Adicione os estilos ao documento
const positionStyleSheet = document.createElement('style');
positionStyleSheet.textContent = positionFeedbackStyles;
document.head.appendChild(positionStyleSheet);

function cancelPositionSelection() {
    const modal = document.getElementById('position-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Resetar seleção
    gameState.selectedHandIndex = null;
    delete gameState.positionSelectionCard;
    
    // Tocar som de cancelamento
    playClickSound();
    
    // Renderizar mão
    renderHand();
}

console.log("Sistema de colocação automática de cartas ativado!");

function addCloseButtonToHandContainer() {
    const handContainer = document.querySelector('.hand-container');
    if (!handContainer) return;
    
    // Verificar se já tem botão de fechar
    const existingCloseBtn = handContainer.querySelector('.close-hand-btn');
    if (existingCloseBtn) return;
    
    // Criar botão de fechar
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-hand-btn';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.title = 'Fechar mão';
    closeBtn.onclick = closeHandContainer;
    
    // Adicionar estilos ao botão
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(255, 85, 85, 0.9);
        border: 2px solid white;
        color: white;
        font-size: 14px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 100;
        transition: all 0.3s ease;
    `;
    
    // Adicionar efeito hover
    closeBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = 'rgba(255, 85, 85, 1)';
        this.style.boxShadow = '0 0 10px rgba(255, 85, 85, 0.8)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = 'rgba(255, 85, 85, 0.9)';
        this.style.boxShadow = 'none';
    });
    
    // Adicionar botão ao container
    handContainer.style.position = 'relative'; // Para posicionar o botão
    handContainer.appendChild(closeBtn);
}

// Função para fechar o hand-container
function closeHandContainer() {
    const handContainer = document.querySelector('.hand-container');
    if (!handContainer) return;
    
    // Tocar som de fechar
    if (typeof playClickSound === 'function') {
        playClickSound();
    }
    
    // Animação de fechar
    handContainer.style.animation = 'slideDownHand 0.3s ease forwards';
    
    // Após animação, esconder
    setTimeout(() => {
        handContainer.style.display = 'none';
        handContainer.style.animation = '';
    }, 300);
}



function openHandContainer() {
    const handContainer = document.querySelector('.hand-container');
    if (!handContainer) return;
    
    // Tocar som de abrir
    if (typeof playClickSound === 'function') {
        playClickSound();
    }
    
    // Mostrar com animação
    handContainer.style.display = 'block';
    handContainer.style.animation = 'slideUpHand 0.3s ease';
    
    // Adicionar botão de fechar se não existir
    setTimeout(addCloseButtonToHandContainer, 100);
    
    // Remover animação após completar
    setTimeout(() => {
        handContainer.style.animation = '';
    }, 300);
}

// Animação CSS para abrir/fechar
const handAnimationsCSS = `
@keyframes slideUpHand {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideDownHand {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(20px);
    }
}

/* Melhorar estilo do hand-container existente */
.hand-container {
    transition: all 0.3s ease;
    min-height: 327px;
    position: relative;
}

/* Botão flutuante para abrir mão (se quiser adicionar) */
.open-hand-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4a6fa5, #1a5fb4);
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
}

.open-hand-btn:hover {
    transform: scale(1.1) rotate(90deg);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

/* Quando hand-container está aberto, esconder botão de abrir */
.hand-container[style*="display: block"] ~ .open-hand-btn {
    opacity: 0;
    pointer-events: none;
}

/* Botão de fechar dentro do hand-container */
.close-hand-btn:hover {
    transform: scale(1.1) rotate(90deg);
}

/* Adicionar overlay quando hand-container estiver aberto */
.hand-container-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 998;
    display: none;
    backdrop-filter: blur(3px);
}

.hand-container[style*="display: block"] + .hand-container-overlay {
    display: block;
}
`;

// Adicionar estilos ao documento
const handAnimationsStyle = document.createElement('style');
handAnimationsStyle.textContent = handAnimationsCSS;
document.head.appendChild(handAnimationsStyle);

// Modificar a função showHandForSelection para usar a nova função
function showHandForSelection() {
    // Garantir que a mão esteja visível
    const handOverlay = document.getElementById('mobile-hand-overlay');
    if (!handOverlay) {
        // Para desktop, usar a função de abrir
        openHandContainer();
    } else if (!handOverlay.classList.contains('active')) {
        toggleMobileHand();
    }
    
    // Atualizar cartas na mão
    updateMobileHand();
}

// Adicionar botão flutuante para abrir a mão (opcional)
function addFloatingOpenHandButton() {
    const openBtn = document.createElement('button');
    openBtn.className = 'open-hand-btn';
    openBtn.innerHTML = '<i class="fas fa-hand"></i>';
    openBtn.title = 'Abrir mão de cartas';
    openBtn.onclick = openHandContainer;
    
    document.body.appendChild(openBtn);
}

// Inicializar quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar botão de fechar ao hand-container existente
    setTimeout(addCloseButtonToHandContainer, 1000);
    
    // Adicionar botão flutuante para abrir (opcional)
    setTimeout(addFloatingOpenHandButton, 1500);
    
    // Adicionar overlay para fechar ao clicar fora (opcional)
    const overlay = document.createElement('div');
    overlay.className = 'hand-container-overlay';
    overlay.onclick = closeHandContainer;
    document.body.appendChild(overlay);
});

// Adicionar atalho de teclado (ESC para fechar)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const handContainer = document.querySelector('.hand-container');
        if (handContainer && handContainer.style.display === 'block') {
            closeHandContainer();
        }
    }
});

// ================================
// SISTEMA DE CARTAS MÁGICAS
// ================================

function selectMagicCard(magicCard) {
    if (gameState.turn !== 'player') {
        addBattleLog("Aguarde sua vez para usar magias!");
        return;
    }
    
    gameState.currentMagicCard = magicCard;
    gameState.isMagicAiming = true;
    showMagicTargetModal(magicCard);
}

function showMagicTargetModal(magicCard) {
    const modal = document.getElementById('magic-target-modal');
    const description = document.getElementById('magic-description');
    const optionsDiv = document.querySelector('.target-options');
    
    if (!modal || !description || !optionsDiv) return;
    
    const effectDescriptions = {
        'atk_boost': 'Aumenta o ataque de uma carta aliada em 200 pontos',
        'def_boost': 'Aumenta a defesa de uma carta aliada em 200 pontos',
        'mix_boost': 'Aumenta ataque e defesa de uma carta aliada em 150 pontos',
        'vampire': 'Rouba 50% do ataque de uma carta INIMIGA e adiciona à sua carta',
        'strip_def': 'Remove totalmente a DEF de uma carta INIMIGA',
        'negate_atk': 'O próximo ataque do INIMIGO será zero'
    };
    
    description.textContent = `${magicCard.nome}: ${effectDescriptions[magicCard.effect]}`;
    optionsDiv.innerHTML = '';
    
    const availableTargets = getAvailableMagicTargets(magicCard.effect);
    
    if (availableTargets.length === 0) {
        description.textContent += "\n\n❌ Nenhum alvo disponível!";
        setTimeout(() => cancelMagicSelection(), 2000);
        return;
    }
    
    availableTargets.forEach(target => {
        const option = document.createElement('div');
        option.className = 'target-card';
        
        if (target.type === 'ally') {
            option.innerHTML = `<i class="fas fa-user"></i><br>${target.name}`;
            option.onclick = () => applyMagicEffect(magicCard, `${target.side}_${target.slot}`);
        } else if (target.type === 'enemy') {
            option.innerHTML = `<i class="fas fa-robot"></i><br>${target.name}`;
            option.onclick = () => applyMagicEffect(magicCard, `${target.side}_${target.slot}`);
        } else if (target.type === 'global') {
            option.innerHTML = '<i class="fas fa-globe"></i><br>Próximo ataque inimigo';
            option.onclick = () => applyMagicEffect(magicCard, 'global');
        }
        
        optionsDiv.appendChild(option);
    });
    
    modal.style.display = 'flex';
    highlightTargetSlots(magicCard.effect);
}

function getAvailableMagicTargets(effect) {
    const targets = [];
    const isPlayerTurn = gameState.turn === 'player';
    const userSide = isPlayerTurn ? 'player' : 'ia';
    const enemySide = isPlayerTurn ? 'ia' : 'player';
    
    switch(effect) {
        case 'atk_boost':
        case 'def_boost':
        case 'mix_boost':
            // Magias de boost: apenas cartas ALIADAS (do usuário)
            const allyBoard = userSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
            
            if (allyBoard.m1) {
                targets.push({
                    type: 'ally',
                    side: userSide,
                    slot: 'm1',
                    name: allyBoard.m1.nome
                });
            }
            if (allyBoard.m2) {
                targets.push({
                    type: 'ally',
                    side: userSide,
                    slot: 'm2',
                    name: allyBoard.m2.nome
                });
            }
            break;
            
        case 'vampire':
        case 'strip_def':
            // Magias ofensivas: apenas cartas INIMIGAS
            const enemyBoard = enemySide === 'player' ? gameState.playerBoard : gameState.iaBoard;
            
            if (enemyBoard.m1) {
                targets.push({
                    type: 'enemy',
                    side: enemySide,
                    slot: 'm1',
                    name: `${enemySide === 'ia' ? 'IA' : 'Jogador'}: ${enemyBoard.m1.nome}`
                });
            }
            if (enemyBoard.m2) {
                targets.push({
                    type: 'enemy',
                    side: enemySide,
                    slot: 'm2',
                    name: `${enemySide === 'ia' ? 'IA' : 'Jogador'}: ${enemyBoard.m2.nome}`
                });
            }
            break;
            
        case 'negate_atk':
            // Magia global (afeta o próximo ataque inimigo)
            targets.push({
                type: 'global',
                name: `Próximo ataque ${enemySide === 'ia' ? 'da IA' : 'seu'} será zero`
            });
            break;
    }
    
    return targets;
}

function removeMagicCardAfterUse(magicCard) {
    if (!magicCard) return;
    
    // Tentar remover do tabuleiro primeiro
    if (gameState.playerBoard.magic && gameState.playerBoard.magic.id === magicCard.id) {
        gameState.playerBoard.magic = null;
    } else if (gameState.iaBoard.magic && gameState.iaBoard.magic.id === magicCard.id) {
        gameState.iaBoard.magic = null;
    }
    
    // Tentar remover da mão do jogador
    const playerHandIndex = gameState.playerHand.findIndex(card => card.id === magicCard.id);
    if (playerHandIndex > -1) {
        gameState.playerHand.splice(playerHandIndex, 1);
    }
    
    // Tentar remover da mão da IA (se for o caso)
    const iaHandIndex = gameState.iaHand.findIndex(card => card.id === magicCard.id);
    if (iaHandIndex > -1) {
        gameState.iaHand.splice(iaHandIndex, 1);
    }
    
    // Atualizar interface
    renderHand();
    updateHandCount();
    updateUI();
}

function highlightTargetSlots(effect) {
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('active-target');
    });
    
    const isPlayerTurn = gameState.turn === 'player';
    
    if (['atk_boost', 'def_boost', 'mix_boost'].includes(effect)) {
        // Boost em cartas ALIADAS
        const allySide = isPlayerTurn ? 'player' : 'ia';
        if (allySide === 'player') {
            if (gameState.playerBoard.m1) {
                const slot = document.getElementById('p-slot-1');
                if (slot) slot.classList.add('active-target');
            }
            if (gameState.playerBoard.m2) {
                const slot = document.getElementById('p-slot-2');
                if (slot) slot.classList.add('active-target');
            }
        } else {
            if (gameState.iaBoard.m1) {
                const slot = document.getElementById('ia-slot-1');
                if (slot) slot.classList.add('active-target');
            }
            if (gameState.iaBoard.m2) {
                const slot = document.getElementById('ia-slot-2');
                if (slot) slot.classList.add('active-target');
            }
        }
    } else if (['vampire', 'strip_def'].includes(effect)) {
        // Magias ofensivas em cartas INIMIGAS
        const enemySide = isPlayerTurn ? 'ia' : 'player';
        if (enemySide === 'ia') {
            if (gameState.iaBoard.m1) {
                const slot = document.getElementById('ia-slot-1');
                if (slot) slot.classList.add('active-target');
            }
            if (gameState.iaBoard.m2) {
                const slot = document.getElementById('ia-slot-2');
                if (slot) slot.classList.add('active-target');
            }
        } else {
            if (gameState.playerBoard.m1) {
                const slot = document.getElementById('p-slot-1');
                if (slot) slot.classList.add('active-target');
            }
            if (gameState.playerBoard.m2) {
                const slot = document.getElementById('p-slot-2');
                if (slot) slot.classList.add('active-target');
            }
        }
    } else if (effect === 'negate_atk') {
        // Magia global - mostrar ambos os lados
        const slot1 = document.getElementById('ia-slot-1');
        const slot2 = document.getElementById('ia-slot-2');
        const pslot1 = document.getElementById('p-slot-1');
        const pslot2 = document.getElementById('p-slot-2');
        if (slot1) slot1.classList.add('active-target');
        if (slot2) slot2.classList.add('active-target');
        if (pslot1) pslot1.classList.add('active-target');
        if (pslot2) pslot2.classList.add('active-target');
    }
}

function cancelMagicSelection() {
    gameState.isMagicAiming = false;
    gameState.currentMagicCard = null;
    gameState.selectedHandIndex = null;
    
    const modal = document.getElementById('magic-target-modal');
    if (modal) modal.style.display = 'none';
    
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('active-target');
    });
    
    renderHand();
}

// ================================
// COLOCAR CARTAS NO TABULEIRO
// ================================

function placeInSlot(slotId) {
    if (!gameState.gameActive || gameState.selectedHandIndex === null) {
        addBattleLog("Nenhuma carta selecionada!");
        return;
    }
    
    const card = gameState.playerHand[gameState.selectedHandIndex];
    
    // Verificar se a carta tem posição definida
    if (card.type === 'common' && !card.position) {
        addBattleLog("Selecione uma posição para a carta primeiro!");
        
        // Mostrar modal de posição novamente
        setTimeout(() => {
            showPositionSelection(card);
        }, 500);
        return;
    }
    
    // Verificar se o slot está disponível
    if (card.type === 'common' && (slotId === 'm1' || slotId === 'm2')) {
        if (gameState.playerBoard[slotId]) {
            addBattleLog(`Slot ${slotId === 'm1' ? 'Monstro 1' : 'Monstro 2'} já está ocupado!`);
            return;
        }
        
        // Verificar limites de cartas
        if (!canPlaceCard(slotId, card)) {
            return;
        }
        
        // Remover da mão e colocar no tabuleiro
        const placedCard = gameState.playerHand.splice(gameState.selectedHandIndex, 1)[0];
        gameState.playerBoard[slotId] = placedCard;
        
        // CONTAR CARTA USADA NO TABULEIRO (JOGADOR)
        gameState.cardsUsedOnBoard.player++;
        
        const positionText = placedCard.position === 'vertical' ? 'ATAQUE' : 'DEFESA';
        const slotName = slotId === 'm1' ? 'Monstro 1' : 'Monstro 2';
        addBattleLog(`${placedCard.nome} colocado no ${slotName} (${positionText})`);
        
        // Tocar som de colocação
        playCardPlaceSound();
        
    } else if (card.type === 'magic' && slotId === 'magic') {
        if (gameState.playerBoard.magic) {
            addBattleLog("Já existe uma carta mágica no tabuleiro!");
            return;
        }
        
        // Remover da mão e colocar no tabuleiro mágico
        const placedCard = gameState.playerHand.splice(gameState.selectedHandIndex, 1)[0];
        gameState.playerBoard.magic = placedCard;
        
        // CONTAR CARTA MÁGICA USADA
        gameState.cardsUsedOnBoard.magic++;
        
        addBattleLog(`${placedCard.nome} colocada no slot mágico`);
        
        // Tocar som de colocação
        playCardPlaceSound();
        
        // Se for carta mágica que precisa de alvo, mostrar modal
        if (['atk_boost', 'def_boost', 'mix_boost', 'vampire', 'strip_def', 'negate_atk'].includes(card.effect)) {
            setTimeout(() => {
                selectMagicCard(card);
            }, 1000);
        }
    } else {
        addBattleLog("Slot inválido para este tipo de carta!");
        return;
    }
    
    // Resetar seleção
    gameState.selectedHandIndex = null;
    
    // Remover highlights
    document.querySelectorAll('.monster-slot').forEach(slot => {
        slot.classList.remove('highlight-available');
        const hint = slot.querySelector('.slot-hint');
        if (hint) hint.remove();
    });
    
    // Atualizar interface
    updateUI();
    updateBattlePanel();
    renderHand();
    updateHandCount();
    updatePlayerMode();
    updatePlayButton();
}


document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const positionModal = document.getElementById('position-modal');
        if (positionModal && positionModal.style.display === 'flex') {
            cancelPositionSelection();
        }
        
        const magicModal = document.getElementById('magic-target-modal');
        if (magicModal && magicModal.style.display === 'flex') {
            cancelMagicSelection();
        }
    }
});

function isBoardEmpty(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    return board.m1 === null && board.m2 === null;
}

function updatePlayButton() {
    const btnPlay = document.getElementById('btn-play');
    if (!btnPlay) return;
    
    const playerHasCards = !isBoardEmpty('player');
    const iaHasCards = !isBoardEmpty('ia');
    
    if (playerHasCards && iaHasCards) {
        // Verificar se ambos têm cartas no modo correto
        updatePlayerMode();
        updateIAMode();
        
        const canProceed = canAttackOrDefend('player');
        if (canProceed.canProceed) {
            btnPlay.disabled = false;
            btnPlay.title = "Jogar Rodada";
        } else {
            btnPlay.disabled = true;
            btnPlay.title = canProceed.message || "Não pode jogar rodada";
        }
    } else {
        btnPlay.disabled = true;
        btnPlay.title = playerHasCards ? 
            "IA não tem cartas no tabuleiro" : 
            "Você não tem cartas no tabuleiro";
    }
}

function canPlaceCard(slotId, card) {
    if (card.type !== 'common') return true;
    
    const playerAttackCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical');
    const playerDefenseCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal');
    
    // Verificar se já tem 2 cartas de ataque
    if (card.position === 'vertical' && playerAttackCards.length >= 2) {
        addBattleLog("❌ Máximo de 2 cartas de ATAQUE!");
        return false;
    }
    
    // Verificar se já tem carta de defesa
    if (card.position === 'horizontal' && playerDefenseCards.length >= 1) {
        addBattleLog("❌ Máximo de 1 carta de DEFESA!");
        return false;
    }
    
    return true;
}

// ================================
// APLICAR EFEITOS MÁGICOS
// ================================

// Primeiro, vamos corrigir a função applyMagicEffect para cada caso específico

function applyMagicEffect(magicCard, target) {
    if (!magicCard) return;

    playMagicSound(magicCard.effect);
    
    createMagicAnimation(target);
    
    // Verificar se é uma carta especial (da barra)
    const isSpecialCard = magicCard.uniqueId && magicCard.uniqueId.includes('_special_');
    
    let targetCard = null;
    let targetSide = '';
    let targetSlot = '';
    
    // Verificar se o target é válido e extrair informações
    if (target && target.includes('_')) {
        targetSide = target.split('_')[0];
        targetSlot = target.split('_')[1];
        
        if (targetSide === 'player') {
            targetCard = gameState.playerBoard[targetSlot];
        } else if (targetSide === 'ia') {
            targetCard = gameState.iaBoard[targetSlot];
        }
    }
    
    // DETERMINAR CORRETAMENTE QUEM ESTÁ USANDO A MAGIA
    let userSide = '';
    
    // Se é turno da IA e a carta está na mão da IA OU no tabuleiro da IA
    if (gameState.turn === 'ia') {
        // Verificar se a carta está na mão da IA
        const isInIAHand = gameState.iaHand.some(card => card && card.id === magicCard.id);
        // Verificar se a carta está no tabuleiro mágico da IA
        const isOnIABoard = gameState.iaBoard.magic && gameState.iaBoard.magic.id === magicCard.id;
        
        if (isInIAHand || isOnIABoard) {
            userSide = 'ia';
        } else {
            userSide = 'player'; // Por padrão, se não for da IA, é do jogador
        }
    } 
    // Se é turno do jogador
    else if (gameState.turn === 'player') {
        // Verificar se a carta está na mão do jogador
        const isInPlayerHand = gameState.playerHand.some(card => card && card.id === magicCard.id);
        // Verificar se a carta está no tabuleiro mágico do jogador
        const isOnPlayerBoard = gameState.playerBoard.magic && gameState.playerBoard.magic.id === magicCard.id;
        
        if (isInPlayerHand || isOnPlayerBoard) {
            userSide = 'player';
        } else {
            userSide = 'ia'; // Por padrão, se não for do jogador, é da IA
        }
    }
    
    const enemySide = userSide === 'player' ? 'ia' : 'player';
    
    if (isSpecialCard) {
        addBattleLog(`⚡ CARTA ESPECIAL USADA!`, "magic");
    }
    
    addBattleLog(`🔮 ${userSide === 'player' ? 'Você' : 'IA'} usou ${magicCard.nome}!`, "magic");
    
    // APLICAR EFEITOS CORRETAMENTE
    switch(magicCard.effect) {
        case 'atk_boost':
        case 'def_boost':
        case 'mix_boost':
            // Magias de boost: sempre aplicam em cartas ALIADAS (do usuário)
            if (targetCard && targetSide === userSide) {
                const boostValue = magicCard.val || (magicCard.effect === 'mix_boost' ? 150 : 200);
                
                if (magicCard.effect === 'atk_boost' || magicCard.effect === 'mix_boost') {
                    targetCard.currentAtk = (targetCard.currentAtk || targetCard.atk || 0) + boostValue;
                    addBattleLog(`✨ ${targetCard.nome} (${userSide === 'player' ? 'Sua' : 'IA'}) ganhou +${boostValue} de ATK!`, "magic");
                }
                if (magicCard.effect === 'def_boost' || magicCard.effect === 'mix_boost') {
                    targetCard.currentDef = (targetCard.currentDef || targetCard.def || 0) + boostValue;
                    addBattleLog(`✨ ${targetCard.nome} (${userSide === 'player' ? 'Sua' : 'IA'}) ganhou +${boostValue} de DEF!`, "magic");
                }
                updateUI();
            } else {
                addBattleLog(`❌ Alvo inválido! ${magicCard.nome} deve ser usada em uma carta aliada.`, "warning");
            }
            break;
            
        case 'vampire':
            // VAMPIRO: Rouba 50% do ATK de uma carta INIMIGA para uma carta ALIADA
            if (targetCard && targetSide === enemySide) {
                const enemyCard = targetCard;
                const stolenAtk = Math.floor((enemyCard.currentAtk || enemyCard.atk || 0) * 0.5);
                
                if (stolenAtk > 0) {
                    // Reduzir ATK da carta inimiga
                    enemyCard.currentAtk = Math.max(0, (enemyCard.currentAtk || enemyCard.atk || 0) - stolenAtk);
                    
                    // Adicionar ATK a uma carta aliada
                    const allyBoard = userSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
                    const allyCards = [allyBoard.m1, allyBoard.m2].filter(c => c);
                    
                    if (allyCards.length > 0) {
                        // Escolher a carta aliada com menos ATK para receber o boost
                        const allyCard = allyCards.reduce((best, card) => 
                            (card.currentAtk || card.atk || 0) < (best.currentAtk || best.atk || 0) ? card : best
                        );
                        allyCard.currentAtk = (allyCard.currentAtk || allyCard.atk || 0) + stolenAtk;
                        
                        addBattleLog(`🩸 ${userSide === 'player' ? 'Você' : 'IA'} vampirizou ${stolenAtk} ATK de ${enemyCard.nome} para ${allyCard.nome}`, "magic");
                    } else {
                        addBattleLog(`⚠️ ${userSide === 'player' ? 'Você' : 'IA'} não tem carta aliada para receber o ATK!`, "warning");
                    }
                    updateUI();
                } else {
                    addBattleLog(`⚠️ ${enemyCard.nome} não tem ATK suficiente para vampirizar!`, "warning");
                }
            } else {
                addBattleLog(`❌ Alvo inválido! Vampiro deve ser usado em uma carta inimiga.`, "warning");
            }
            break;
            
        case 'strip_def':
            // STRIP DEF: Remove TODA a DEF de uma carta INIMIGA
            if (targetCard && targetSide === enemySide) {
                const enemyCard = targetCard;
                const originalDef = enemyCard.currentDef || enemyCard.def || 0;
                
                if (originalDef > 0) {
                    enemyCard.currentDef = 0;
                    addBattleLog(`🔪 ${userSide === 'player' ? 'Você' : 'IA'} removeu TODA a defesa (${originalDef}) de ${enemyCard.nome}!`, "magic");
                    updateUI();
                } else {
                    addBattleLog(`⚠️ ${enemyCard.nome} já não tem defesa para remover!`, "warning");
                }
            } else {
                addBattleLog(`❌ Alvo inválido! Strip Def deve ser usado em uma carta inimiga.`, "warning");
            }
            break;
            
        case 'negate_atk':
            // NEGATE ATK: Próximo ataque do OPONENTE será zero
            if (userSide === 'player') {
                // Jogador usando: próximo ataque da IA será zero
                gameState.nextIAAtkZero = true;
                addBattleLog(`⛔ Próximo ataque da IA será ZERO!`, "magic");
            } else {
                // IA usando: próximo ataque do jogador será zero
                gameState.nextPlayerAtkZero = true;
                addBattleLog(`⛔ IA negou seu próximo ataque!`, "magic");
            }
            break;
    }
    
    // Marcar carta especial como usada
    if (isSpecialCard) {
        if (userSide === 'player') {
            gameState.playerSpecialUsed = true;
        } else {
            gameState.iaSpecialUsed = true;
        }
        updateSpecialBarsDisplay();
    }
    
    // Descartar a carta após aplicar o efeito
    setTimeout(() => {
        removeMagicCardAfterUse(magicCard);
        addBattleLog(`🃏 ${magicCard.nome} foi descartada`, "info");
    }, 500);
    
    // Limpar seleção
    const modal = document.getElementById('magic-target-modal');
    if (modal) modal.style.display = 'none';
    gameState.isMagicAiming = false;
    gameState.currentMagicCard = null;
    gameState.selectedHandIndex = null;
    
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('active-target');
    });
    
    updateUI();
    updateBattlePanel();
    renderHand();
}

function updateBoardIndicators() {
    // Atualizar contadores de cartas
    const playerAtkCount = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const playerDefCount = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    const playerAtkCountEl = document.getElementById('player-atk-count');
    const playerDefCountEl = document.getElementById('player-def-count');
    
    if (playerAtkCountEl) playerAtkCountEl.textContent = `${playerAtkCount}/2`;
    if (playerDefCountEl) playerDefCountEl.textContent = `${playerDefCount}/1`;
    
    const iaAtkCount = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const iaDefCount = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    const iaAtkCountEl = document.getElementById('ia-atk-count');
    const iaDefCountEl = document.getElementById('ia-def-count');
    
    if (iaAtkCountEl) iaAtkCountEl.textContent = `${iaAtkCount}/2`;
    if (iaDefCountEl) iaDefCountEl.textContent = `${iaDefCount}/1`;
}

function createMagicAnimation(target) {
    let targetElement;
    
    if (target === 'global') {
        targetElement = document.querySelector('.ia-board');
    } else {
        const [side, slot] = target.split('_');
        const slotNumber = slot === 'm1' ? '1' : slot === 'm2' ? '2' : 'magic';
        targetElement = document.getElementById(`${side === 'player' ? 'p' : 'ia'}-slot-${slotNumber}`);
    }
    
    if (!targetElement) return;
    
    // Adicionar uma animação mais longa para mostrar o efeito
    targetElement.classList.add('magic-active');
    
    // Criar partículas
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'magic-particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 0.5}s`;
            targetElement.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }, i * 50);
    }
    
    // Glow effect
    const glow = document.createElement('div');
    glow.className = 'magic-glow';
    targetElement.appendChild(glow);
    
    setTimeout(() => {
        glow.remove();
        targetElement.classList.remove('magic-active');
    }, 1500);
}

// ================================
// IA INTELIGENTE
// ================================

function iaPlay() {
   if (!gameState.gameActive) return;
    
    // Verificar se os decks estão esgotados ANTES de qualquer ação
    if (checkForDeckExhaustion()) {
        hideAllIAButtons();
        return;
    }
    
    addBattleLog("🤖 Turno da IA - Analisando estratégia...", "ia");
    
    // Verificar se a IA tem cartas para jogar
    const iaHasCards = gameState.iaDeck.length > 0 || 
                      gameState.iaHand.length > 0 ||
                      gameState.iaBoard.m1 !== null ||
                      gameState.iaBoard.m2 !== null;
    
    if (!iaHasCards) {
        addBattleLog("IA não tem mais cartas para jogar!", "ia");
        setTimeout(() => {
            endGameByCardExhaustion();
        }, 1000);
        return;
    }

    
    
    // 1. VERIFICAR SE IA DEVE RECEBER CARTA ESPECIAL DA BARRA
    if (gameState.iaSpecialReady && !gameState.iaSpecialUsed) {
        // A carta mágica já foi dada na função updateSpecialBars
        // Aqui só verificamos se ela tem carta mágica para usar
        const hasMagicCard = gameState.iaHand.some(card => card && card.type === 'magic');
        
        if (hasMagicCard) {
            addBattleLog("🤖 IA tem carta mágica especial para usar!", "ia");
        }
    }
    
    // 2. USAR CARTAS MÁGICAS ESPECIAIS SE TIVER (apenas da barra)
    iaUseMagicCards();
    
    // 3. ANÁLISE AVANÇADA DO OPONENTE
    analyzeOpponentAndPlan();
    
    // 4. Comprar cartas (2 por turno para IA também) - APENAS CARTAS COMUNS
    if (gameState.iaDeck.length > 0) {
        const iaCardsDrawn = drawCardsForIA(2);
        
        // Colocar cartas comuns no tabuleiro
        if (iaCardsDrawn.length > 0) {
            placeIACardsStrategically(iaCardsDrawn);
        }
        
        // Verificar aviso de deck baixo
        checkLowDeckWarning();
    } else {
        addBattleLog("Deck da IA está esgotado!", "ia");
    }
    
    // 5. Atualizar visualização do tabuleiro da IA
    updateIAVisualBoard();
    
    // 6. Realizar batalha se possível
    updatePlayerMode();
    updateIAMode();
    
    const canBattle = canAttackOrDefend('ia');
    if (canBattle.canProceed && gameState.playerMode !== 'none' && gameState.iaMode !== 'none') {
        // Resolver batalha
        resolveIABattle();
    } else {
        addBattleLog(canBattle.message || "IA não pode batalhar agora.", "ia");
    }
    
    // 7. Passar turno para o jogador
    gameState.turn = 'player';
    updateTurnDisplay();
    hideAllIAButtons();

    
    
    addBattleLog("✅ Sua vez! A IA terminou seu turno.", "info");
    updateUI();
}


function iaUseStrategicMagic(decision) {
    if (!gameState.gameActive || gameState.turn !== 'ia') return;
    
    if (gameState.iaHand.length === 0) return;
    
    addBattleLog("🤖 IA analisando magias estrategicamente...", "ia");
    
    let magicUsed = 0;
    const maxMagicPerTurn = 2;
    
    for (let i = 0; i < gameState.iaHand.length && magicUsed < maxMagicPerTurn; i++) {
        const magicCard = gameState.iaHand[i];
        
        // Usar magia baseada na estratégia
        const shouldUse = shouldIAUseStrategicMagic(magicCard, decision);
        
        if (shouldUse && !gameState.iaBoard.magic) {
            gameState.iaBoard.magic = magicCard;
            renderBoardSlot('ia-slot-magic', magicCard);
            
            setTimeout(() => {
                const target = getStrategicMagicTarget(magicCard, decision);
                if (target) {
                    applyMagicEffect(magicCard, target);
                    addBattleLog(`🔮 IA usou ${magicCard.nome} estrategicamente!`, "ia");
                    
                    const index = gameState.iaHand.indexOf(magicCard);
                    if (index > -1) {
                        gameState.iaHand.splice(index, 1);
                    }
                }
            }, 1000);
            
            magicUsed++;
        }
    }
}


function shouldIAUseStrategicMagic(magicCard, decision) {
    const analysis = gameState.lastAnalysis;
    
    switch(magicCard.effect) {
        case 'atk_boost':
            // Usar boost se IA está atacando e tem cartas de ataque
            return gameState.iaStrategy === 'aggressive' || 
                   decision.action.includes('attack');
            
        case 'def_boost':
            // Usar boost se IA está defendendo
            return gameState.iaStrategy === 'defensive' || 
                   decision.action === 'defend';
            
        case 'vampire':
            // Usar vampire se o usuário tem carta forte
            return analysis && analysis.playerTotalPower > analysis.iaTotalPower;
            
        case 'strip_def':
            // Usar strip_def se o usuário tem defesa forte
            const hasStrongDefense = analysis && analysis.playerCards.some(pc => 
                pc.card.position === 'horizontal' && 
                (pc.card.currentDef || pc.card.def) > 800
            );
            return hasStrongDefense;
            
        case 'negate_atk':
            // Usar negate_atk se o usuário está atacando com força
            return gameState.playerMode === 'attack' && 
                   calculateTotalAtk('player') > 1200;
            
        default:
            return false;
    }
}

function resolveStrategicBattle(decision) {
    // Aplicar efeitos de negação
    const playerAtkModifier = gameState.nextPlayerAtkZero ? 0 : 1;
    const iaAtkModifier = gameState.nextIAAtkZero ? 0 : 1;
    
    // Resetar flags de negação
    if (gameState.nextPlayerAtkZero) {
        addBattleLog("😴 Seu ataque foi anulado pela magia!", "magic");
        gameState.nextPlayerAtkZero = false;
    }
    if (gameState.nextIAAtkZero) {
        addBattleLog("😴 Ataque da IA foi anulado pela magia!", "magic");
        gameState.nextIAAtkZero = false;
    }
    
    addBattleLog(`🤖 IA usando estratégia: ${gameState.iaStrategy}`, "ia");
    
    // Determinar cartas para batalha
    const playerCards = getCardsForBattle('player');
    const iaCards = getCardsForBattle('ia');
    
    if (playerCards.length === 0 || iaCards.length === 0) {
        handleNoCardsBattle(playerCards, iaCards);
        return;
    }
    
    // ORDENAR cartas estrategicamente baseado na decisão
    let orderedIACards = [...iaCards];
    
    if (decision.action === 'attack_weakest' || decision.action === 'weaken_biggest_threat') {
        // Ordenar para atacar alvos específicos
        orderedIACards.sort((a, b) => {
            const aPower = a.card.position === 'vertical' ? 
                          (a.card.currentAtk || a.card.atk) : 
                          (a.card.currentDef || a.card.def);
            const bPower = b.card.position === 'vertical' ? 
                          (b.card.currentAtk || b.card.atk) : 
                          (b.card.currentDef || b.card.def);
            return bPower - aPower; // Mais forte primeiro
        });
    } else if (decision.action === 'defend') {
        // Ordenar para defesa
        orderedIACards.sort((a, b) => {
            const aDef = a.card.currentDef || a.card.def;
            const bDef = b.card.currentDef || b.card.def;
            return bDef - aDef; // Melhor defesa primeiro
        });
    }
    
    // ORDENAR cartas do jogador do mais fraco para o mais forte
    const orderedPlayerCards = [...playerCards].sort((a, b) => {
        const aPower = a.card.position === 'vertical' ? 
                      (a.card.currentAtk || a.card.atk) : 
                      (a.card.currentDef || a.card.def);
        const bPower = b.card.position === 'vertical' ? 
                      (b.card.currentAtk || b.card.atk) : 
                      (b.card.currentDef || b.card.def);
        return aPower - bPower; // Mais fraco primeiro (IA ataca os mais fracos)
    });
    
    let playerWins = 0;
    let iaWins = 0;
    let totalDamageToPlayer = 0;
    let totalDamageToIA = 0;
    
    // REALIZAR COMBATES um-a-um com alvos estratégicos
    for (let i = 0; i < Math.min(orderedPlayerCards.length, orderedIACards.length); i++) {
        const playerCard = orderedPlayerCards[i];
        const iaCard = orderedIACards[i];
        
        if (!playerCard || !iaCard) continue;
        
        // Anunciar alvo estratégico
        if (i === 0 && decision.target) {
            addBattleLog(`🎯 IA mirando em ${playerCard.card.nome} (estratégia: ${decision.action.replace(/_/g, ' ')})`, "ia");
        }
        
        const combatResult = resolveSingleCombat(playerCard, iaCard, playerAtkModifier, iaAtkModifier);
        
        if (combatResult.winner === 'player') {
            playerWins++;
            totalDamageToIA += combatResult.damage;
            gameState.iaHP = Math.max(0, gameState.iaHP - combatResult.damage);
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else if (combatResult.winner === 'ia') {
            iaWins++;
            totalDamageToPlayer += combatResult.damage;
            gameState.playerHP = Math.max(0, gameState.playerHP - combatResult.damage);
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else {
            // Empate - ambas cartas destruídas
            addBattleLog(`💥 Empate! Ambas cartas destruídas`, "destruction");
            
            // Destruir ambas cartas e atualizar barras
            destroyCard('player', playerCardData.slot, playerCardData.card.nome);
            destroyCard('ia', iaCardData.slot, iaCardData.card.nome);
            
            return { winner: null, damage: 0, winnerCard: null };
}
    }
    
    // Mostrar resultado
    if (iaWins > playerWins) {
        addBattleLog(`🤖 Estratégia funcionou! IA venceu ${iaWins} combate(s)`, "ia");
        showRoundResult("ia", totalDamageToPlayer, `IA venceu usando estratégia ${gameState.iaStrategy}`);
    } else if (playerWins > iaWins) {
        addBattleLog(`🤖 Estratégia falhou! Você venceu ${playerWins} combate(s)`, "ia");
        showRoundResult("player", totalDamageToIA, `Você superou a estratégia da IA`);
    } else {
        addBattleLog(`🤖 Empate estratégico! Ambos venceram ${playerWins} combate(s)`, "info");
        showRoundResult("draw", 0, "Combate equilibrado");
    }
    
    // Mostrar danos
    if (totalDamageToPlayer > 0) {
        showDamageEffect('player', totalDamageToPlayer);
    }
    if (totalDamageToIA > 0) {
        showDamageEffect('ia', totalDamageToIA);
    }
}


const specialBarUpdateStyles = `
@keyframes specialBarIncrease {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}

.special-bar-fill.increasing {
    animation: specialBarIncrease 0.5s ease-in-out;
}

.special-bar-notification {
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 210, 255, 0.9);
    color: white;
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: bold;
    z-index: 100;
    white-space: nowrap;
    border: 1px solid #00d2ff;
}

.special-bar-notification::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid rgba(0, 210, 255, 0.9);
}
`;

// Adicionar ao documento
const specialBarStyleSheet = document.createElement('style');
specialBarStyleSheet.textContent = specialBarUpdateStyles;
document.head.appendChild(specialBarStyleSheet);

function placeIACardsStrategically(iaCards, decision) {
    const monsters = iaCards;
    
    if (monsters.length === 0) return;
    
    // CORREÇÃO: Mudar de const para let
    let currentAttackCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    
    let currentDefenseCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    // Decidir posições baseadas na estratégia
    monsters.forEach((card, index) => {
        const slot = !gameState.iaBoard.m1 ? 'm1' : !gameState.iaBoard.m2 ? 'm2' : null;
        
        if (!slot) return;
        
        // Escolher posição baseada na estratégia
        if (gameState.iaStrategy === 'aggressive' && currentAttackCards < 2) {
            card.position = 'vertical';
        } else if (gameState.iaStrategy === 'defensive' && currentDefenseCards === 0) {
            card.position = 'horizontal';
        } else if (gameState.iaStrategy === 'weakening') {
            // Para estratégia de enfraquecimento, preferir ataque
            card.position = currentAttackCards < 2 ? 'vertical' : 'horizontal';
        } else {
            // Balanceado
            card.position = currentAttackCards < 2 ? 'vertical' : 'horizontal';
        }
        
        gameState.iaBoard[slot] = card;
        addBattleLog(`IA colocou ${card.nome} (${card.position === 'vertical' ? 'ATAQUE' : 'DEFESA'}) - Estratégia: ${gameState.iaStrategy}`, "ia");
        renderBoardSlot(`ia-slot-${slot === 'm1' ? '1' : '2'}`, card);
        
        // Atualizar contadores - AGORA PODE porque são let, não const
        if (card.position === 'vertical') {
            currentAttackCards++;
        } else {
            currentDefenseCards++;
        }
    });
    
    updateIAMode();
    updateDeckCount();
    updateUI();
}

// Nova função para atualizar visualmente o tabuleiro da IA
function updateIAVisualBoard() {
    // Renderizar todas as cartas da IA
    renderBoardSlot('ia-slot-1', gameState.iaBoard.m1);
    renderBoardSlot('ia-slot-2', gameState.iaBoard.m2);
    renderBoardSlot('ia-slot-magic', gameState.iaBoard.magic);
    
    // Atualizar painel de batalha
    updateBattlePanel();
}

function resolveIABattle() {
    if (!gameState.gameActive || gameState.turn !== 'ia') {
        addBattleLog("Não é a vez da IA ou jogo não está ativo", "warning");
        return;
    }
    
    // Verificar se a IA pode atacar/defender
    const canProceed = canAttackOrDefend('ia');
    if (!canProceed.canProceed) {
        addBattleLog(canProceed.message, "ia");
        return;
    }
    
    // Aplicar efeitos de negação
    const playerAtkModifier = gameState.nextPlayerAtkZero ? 0 : 1;
    const iaAtkModifier = gameState.nextIAAtkZero ? 0 : 1;
    
    // Resetar flags de negação
    if (gameState.nextPlayerAtkZero) {
        addBattleLog("😴 Seu ataque foi anulado pela magia!", "magic");
        gameState.nextPlayerAtkZero = false;
    }
    if (gameState.nextIAAtkZero) {
        addBattleLog("😴 Ataque da IA foi anulado pela magia!", "magic");
        gameState.nextIAAtkZero = false;
    }
    
    // Determinar cartas para batalha
    const playerCards = getCardsForBattle('player');
    const iaCards = getCardsForBattle('ia');
    
    if (playerCards.length === 0 || iaCards.length === 0) {
        addBattleLog("IA: Não há cartas para batalhar neste modo.", "ia");
        return;
    }
    
    let playerWins = 0;
    let iaWins = 0;
    let totalDamageToPlayer = 0;
    let totalDamageToIA = 0;
    
    // REALIZAR COMBATES um-a-um
    for (let i = 0; i < Math.min(playerCards.length, iaCards.length); i++) {
        const playerCard = playerCards[i];
        const iaCard = iaCards[i];
        
        if (!playerCard || !iaCard || !playerCard.card || !iaCard.card) continue;
        
        const combatResult = resolveSingleCombat(playerCard, iaCard, playerAtkModifier, iaAtkModifier);
        
        if (combatResult.winner === 'player') {
            playerWins++;
            totalDamageToIA += combatResult.damage;
            
            // Aplicar dano ao HP da IA
            gameState.iaHP = Math.max(0, gameState.iaHP - combatResult.damage);
            
            // Reduzir poder da carta vencedora
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else if (combatResult.winner === 'ia') {
            iaWins++;
            totalDamageToPlayer += combatResult.damage;
            
            // Aplicar dano ao HP do jogador
            gameState.playerHP = Math.max(0, gameState.playerHP - combatResult.damage);
            
            // Reduzir poder da carta vencedora
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else {
            // Empate - ambas cartas são destruídas
            if (playerCard.card && playerCard.slot) {
                destroyCard('player', playerCard.slot, playerCard.card.nome);
            }
            if (iaCard.card && iaCard.slot) {
                destroyCard('ia', iaCard.slot, iaCard.card.nome);
            }
        }
    }
    
    // Mostrar resultado
    if (iaWins > playerWins) {
        addBattleLog(`🤖 IA venceu ${iaWins} combate(s)! Dano causado: ${totalDamageToPlayer}`, "ia");
        showRoundResult("ia", totalDamageToPlayer, `IA venceu ${iaWins} combate(s)`);
    } else if (playerWins > iaWins) {
        addBattleLog(`🤖 Você venceu ${playerWins} combate(s)! Dano causado: ${totalDamageToIA}`, "damage");
        showRoundResult("player", totalDamageToIA, `Você venceu ${playerWins} combate(s)`);
    } else {
        addBattleLog(`🤖 Empate! Ambos venceram ${playerWins} combate(s)`, "info");
        showRoundResult("draw", 0, "Combate equilibrado");
    }
    
    // Mostrar danos
    if (totalDamageToPlayer > 0) {
        showDamageEffect('player', totalDamageToPlayer);
    }
    if (totalDamageToIA > 0) {
        showDamageEffect('ia', totalDamageToIA);
    }
    
    // Atualizar modos após a batalha
    updatePlayerMode();
    updateIAMode();
}

function analyzeRealSituation() {
    const playerCards = [gameState.playerBoard.m1, gameState.playerBoard.m2].filter(c => c);
    const iaCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
    
    // Calcular poder REAL
    let playerAttackPower = 0;
    let playerDefensePower = 0;
    let iaAttackPower = 0;
    let iaDefensePower = 0;
    
    playerCards.forEach(card => {
        if (card.position === 'vertical') {
            playerAttackPower += card.currentAtk || card.atk || 0;
        } else {
            playerDefensePower += card.currentDef || card.def || 0;
        }
    });
    
    iaCards.forEach(card => {
        if (card.position === 'vertical') {
            iaAttackPower += card.currentAtk || card.atk || 0;
        } else {
            iaDefensePower += card.currentDef || card.def || 0;
        }
    });
    
    // Decidir estratégia baseada em ANÁLISE REAL
    const hpDifference = gameState.playerHP - gameState.iaHP;
    
    if (hpDifference > 2000) {
        // Jogador tem muita vantagem de HP - IA deve ser defensiva
        gameState.iaStrategy = 'defensive';
        addBattleLog("IA: Jogador tem grande vantagem de HP, defendendo", "ia");
    } else if (playerAttackPower > iaDefensePower * 1.5) {
        // Jogador pode quebrar defesa facilmente - contra-atacar
        gameState.iaStrategy = 'aggressive';
        addBattleLog("IA: Jogador pode quebrar defesa, atacando", "ia");
    } else if (iaAttackPower > playerDefensePower) {
        // IA tem vantagem de ataque - explorar
        gameState.iaStrategy = 'aggressive';
        addBattleLog("IA: Tenho vantagem de ataque, explorando", "ia");
    } else if (gameState.playerMode === 'attack') {
        // Jogador está atacando - defender
        gameState.iaStrategy = 'defensive';
        addBattleLog("IA: Jogador atacando, defendendo", "ia");
    } else {
        // Situação equilibrada
        gameState.iaStrategy = Math.random() > 0.5 ? 'aggressive' : 'defensive';
        addBattleLog(`IA: Situação equilibrada, ${gameState.iaStrategy}`, "ia");
    }
}

function drawCardsForIA(n) {
    const drawnCards = [];
    
    for(let i = 0; i < n; i++) {
        if (gameState.iaDeck.length === 0) {
            addBattleLog("⚠️ Deck da IA está esgotado!", "ia");
            
            // Verificar se pode terminar o jogo
            setTimeout(() => {
                if (checkForDeckExhaustion()) {
                    return;
                }
            }, 500);
            
            break;
        }
        
        // Tirar carta do deck da IA
        const cardIndex = Math.floor(Math.random() * gameState.iaDeck.length);
        const card = gameState.iaDeck.splice(cardIndex, 1)[0];
        
        // Verificar se a carta é válida
        if (!card || typeof card !== 'object') {
            console.error("Carta inválida no deck da IA:", card);
            continue;
        }
        
        // Marcar como usada pela IA
        gameState.usedCards.ia.add(card.id);
        
        // Garantir que os valores existam
        card.currentAtk = card.atk || 0;
        card.currentDef = card.def || 0;
        card.position = null;
        
        drawnCards.push(card);
    }
    
    if (drawnCards.length > 0) {
        addBattleLog(`IA comprou ${drawnCards.length} carta(s) comum(ns)`, "ia");
        updateDeckCount();
        
        // Verificar se depois de comprar, o deck ficou vazio
        if (gameState.iaDeck.length === 0) {
            addBattleLog("❌ Deck da IA está completamente esgotado!", "ia");
        }
    }
    
    return drawnCards;
}

function checkLowDeckWarning() {
    const playerLowDeck = gameState.playerDeck.length <= 3;
    const iaLowDeck = gameState.iaDeck.length <= 3;
    
    if (playerLowDeck && !gameState.playerLowDeckWarned) {
        addBattleLog("⚠️ Atenção! Seu deck está quase acabando!", "warning");
        gameState.playerLowDeckWarned = true;
    }
    
    if (iaLowDeck && !gameState.iaLowDeckWarned) {
        addBattleLog("⚠️ Deck da IA está quase acabando!", "info");
        gameState.iaLowDeckWarned = true;
    }
}

// Adicionar as flags de aviso ao gameState
gameState.playerLowDeckWarned = false;
gameState.iaLowDeckWarned = false;

function iaUseMagicCards() {
    if (!gameState.gameActive || gameState.turn !== 'ia') return;
    
    // Verificar se a IA tem cartas mágicas na mão
    const magicCards = gameState.iaHand.filter(card => card && card.type === 'magic');
    
    if (magicCards.length === 0) {
        return; // IA não tem cartas mágicas
    }
    
    addBattleLog("🤖 IA analisando cartas mágicas...", "ia");
    
    // Tentar usar até 1 carta mágica por turno
    let magicUsed = 0;
    const maxMagicPerTurn = 1;
    
    // Analisar cada carta mágica
    for (let i = 0; i < magicCards.length && magicUsed < maxMagicPerTurn; i++) {
        const magicCard = magicCards[i];
        
        // Verificar se pode usar esta mágica agora
        if (shouldIAUseMagic(magicCard)) {
            addBattleLog(`IA decidiu usar: ${magicCard.nome}`, "ia");
            
            // Obter o melhor alvo
            const target = getBestMagicTarget(magicCard);
            if (target) {
                magicUsed++;
                
                // Aplicar efeito imediatamente (sem colocar no tabuleiro mágico)
                setTimeout(() => {
                    applyMagicEffect(magicCard, target);
                    
                    // Remover da mão da IA
                    const index = gameState.iaHand.findIndex(card => card && card.id === magicCard.id);
                    if (index > -1) {
                        gameState.iaHand.splice(index, 1);
                    }
                    
                    addBattleLog(`IA usou ${magicCard.nome} com sucesso!`, "ia");
                }, 1000);
                
                break; // Usar apenas uma magia por turno
            } else {
                addBattleLog(`IA não encontrou alvo para ${magicCard.nome}`, "ia");
            }
        }
    }
    
    if (magicUsed === 0) {
        addBattleLog("IA não usou cartas mágicas neste turno", "ia");
    }
}

function getBestMagicTarget(magicCard) {
    if (!magicCard || !magicCard.effect) return null;
    
    const playerCards = [
        {card: gameState.playerBoard.m1, slot: 'm1'},
        {card: gameState.playerBoard.m2, slot: 'm2'}
    ].filter(c => c && c.card && typeof c.card === 'object');
    
    const iaCards = [
        {card: gameState.iaBoard.m1, slot: 'm1'},
        {card: gameState.iaBoard.m2, slot: 'm2'}
    ].filter(c => c && c.card && typeof c.card === 'object');
    
    // Para IA, ela sempre é a usuária das magias
    const userSide = 'ia';
    const enemySide = 'player';
    
    switch(magicCard.effect) {
        case 'atk_boost':
        case 'def_boost':
        case 'mix_boost':
            // Magias de boost: IA deve escolher suas próprias cartas (aliadas)
            if (iaCards.length === 0) {
                addBattleLog("IA: Não tenho cartas para boost", "ia");
                return null;
            }
            
            if (magicCard.effect === 'def_boost') {
                // Para def_boost: escolher carta de defesa da IA
                const defCards = iaCards.filter(c => c.card.position === 'horizontal');
                if (defCards.length === 0) {
                    // Se não tem carta em defesa, escolher qualquer carta
                    const randomCard = iaCards[Math.floor(Math.random() * iaCards.length)];
                    return `ia_${randomCard.slot}`;
                }
                const bestDef = defCards.reduce((best, current) => {
                    const currentDef = current.card.currentDef || current.card.def || 0;
                    const bestDefVal = best.card.currentDef || best.card.def || 0;
                    return currentDef > bestDefVal ? current : best;
                });
                return `ia_${bestDef.slot}`;
            } else {
                // Para atk_boost ou mix_boost: escolher carta de ataque da IA
                const atkCards = iaCards.filter(c => c.card.position === 'vertical');
                if (atkCards.length === 0) {
                    // Se não tem carta em ataque, escolher qualquer carta
                    const randomCard = iaCards[Math.floor(Math.random() * iaCards.length)];
                    return `ia_${randomCard.slot}`;
                }
                const bestAtk = atkCards.reduce((best, current) => {
                    const currentAtk = current.card.currentAtk || current.card.atk || 0;
                    const bestAtkVal = best.card.currentAtk || best.card.atk || 0;
                    return currentAtk > bestAtkVal ? current : best;
                });
                return `ia_${bestAtk.slot}`;
            }
            
        case 'vampire':
            // VAMPIRO: IA deve escolher cartas do jogador (inimigas) com mais ATK
            if (playerCards.length === 0) {
                addBattleLog("IA: Jogador não tem cartas para vampirizar", "ia");
                return null;
            }
            
            // Escolher carta do jogador com mais ATK
            const playerAtkCards = playerCards.filter(c => c.card.position === 'vertical');
            const targetCards = playerAtkCards.length > 0 ? playerAtkCards : playerCards;
            const bestTarget = targetCards.reduce((best, current) => {
                const currentAtk = current.card.currentAtk || current.card.atk || 0;
                const bestAtkVal = best.card.currentAtk || best.card.atk || 0;
                return currentAtk > bestAtkVal ? current : best;
            });
            return `player_${bestTarget.slot}`;
            
        case 'strip_def':
            // STRIP DEF: IA deve escolher cartas do jogador (inimigas) com mais DEF
            if (playerCards.length === 0) {
                addBattleLog("IA: Jogador não tem cartas para remover defesa", "ia");
                return null;
            }
            
            // Escolher carta do jogador com mais DEF (preferencialmente em defesa)
            const playerDefCards = playerCards.filter(c => c.card.position === 'horizontal');
            const stripTargetCards = playerDefCards.length > 0 ? playerDefCards : playerCards;
            const stripBestTarget = stripTargetCards.reduce((best, current) => {
                const currentDef = current.card.currentDef || current.card.def || 0;
                const bestDefVal = best.card.currentDef || best.card.def || 0;
                return currentDef > bestDefVal ? current : best;
            });
            return `player_${stripBestTarget.slot}`;
            
        case 'negate_atk':
            // NEGATE ATK: Escolher qualquer carta do jogador como alvo visual
            if (playerCards.length > 0) {
                const randomCard = playerCards[Math.floor(Math.random() * playerCards.length)];
                return `player_${randomCard.slot}`;
            }
            return 'global';
            
        default:
            return null;
    }
}

function shouldIAUseMagic(magicCard) {
    if (!magicCard || !magicCard.effect) {
        return false;
    }
    
    const playerCards = [gameState.playerBoard.m1, gameState.playerBoard.m2].filter(c => c);
    const iaCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
    
    // Verificar se há alvos disponíveis
    const hasPlayerCards = playerCards.length > 0;
    const hasIACards = iaCards.length > 0;
    
    // Decidir baseado no efeito
    switch(magicCard.effect) {
        case 'atk_boost':
        case 'def_boost':
        case 'mix_boost':
            // Boost: usar se IA tem cartas
            return hasIACards && Math.random() > 0.4;
            
        case 'vampire':
            // Vampiro: usar se jogador tem carta com bom ATK
            return hasPlayerCards && playerCards.some(card => 
                (card.currentAtk || card.atk || 0) > 500
            ) && Math.random() > 0.3;
            
        case 'strip_def':
            // Strip Def: usar se jogador tem carta com boa DEF
            return hasPlayerCards && playerCards.some(card => 
                (card.currentDef || card.def || 0) > 500
            ) && Math.random() > 0.4;
            
        case 'negate_atk':
            // Negate Atk: usar se jogador está em modo ataque
            return gameState.playerMode === 'attack' && Math.random() > 0.5;
            
        default:
            return Math.random() > 0.5;
    }
}

function placeIACards(iaCards) {
    // Colocar apenas cartas comuns em slots vazios
    const monsters = iaCards;
    
    // Contar cartas atuais
    const currentAttackCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const currentDefenseCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    if (!gameState.iaBoard.m1 && monsters.length > 0) {
        const card = monsters.shift();
        
        // DECIDIR POSIÇÃO COM LIMITES
        if (gameState.iaStrategy === 'defensive' && currentDefenseCards === 0) {
            card.position = 'horizontal';
        } else if (gameState.iaStrategy === 'aggressive' && currentAttackCards < 2) {
            card.position = 'vertical';
        } else {
            // Estratégia balanceada ou limites atingidos
            if (currentAttackCards < 2) {
                card.position = 'vertical';
            } else if (currentDefenseCards === 0) {
                card.position = 'horizontal';
            } else {
                // Ambos os limites atingidos, não pode colocar
                addBattleLog(`IA não pode colocar ${card.nome} - limites atingidos`, "ia");
                return;
            }
        }
        
        gameState.iaBoard.m1 = card;
        
        // CONTAR CARTA USADA PELA IA
        gameState.cardsUsedOnBoard.ia++;
        
        addBattleLog(`IA colocou ${card.nome} em M1 (${card.position === 'vertical' ? 'ATAQUE' : 'DEFESA'})`, "ia");
        
        // ATUALIZAR VISUALMENTE O SLOT DA IA
        renderBoardSlot('ia-slot-1', card);
    }
    
    // Recalcular contagens após colocar primeira carta
    const updatedAttackCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const updatedDefenseCards = [gameState.iaBoard.m1, gameState.iaBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    if (!gameState.iaBoard.m2 && monsters.length > 0) {
        const card = monsters.shift();
        
        // DECIDIR POSIÇÃO COM LIMITES
        if (gameState.iaStrategy === 'defensive' && updatedDefenseCards === 0) {
            card.position = 'horizontal';
        } else if (gameState.iaStrategy === 'aggressive' && updatedAttackCards < 2) {
            card.position = 'vertical';
        } else {
            // Estratégia balanceada
            if (updatedAttackCards < 2) {
                card.position = 'vertical';
            } else if (updatedDefenseCards === 0) {
                card.position = 'horizontal';
            } else {
                // Ambos os limites atingidos
                addBattleLog(`IA não pode colocar ${card.nome} - limites atingidos`, "ia");
                return;
            }
        }
        
        gameState.iaBoard.m2 = card;
        
        // CONTAR CARTA USADA PELA IA
        gameState.cardsUsedOnBoard.ia++;
        
        addBattleLog(`IA colocou ${card.nome} em M2 (${card.position === 'vertical' ? 'ATAQUE' : 'DEFESA'})`, "ia");
        
        // ATUALIZAR VISUALMENTE O SLOT DA IA
        renderBoardSlot('ia-slot-2', card);
    }
    
    // Cartas mágicas - colocar no tabuleiro se tiver
    if (gameState.iaBoard.magic) {
        // CONTAR CARTA MÁGICA USADA PELA IA
        gameState.cardsUsedOnBoard.magic++;
        
        // ATUALIZAR VISUALMENTE O SLOT MÁGICO DA IA
        renderBoardSlot('ia-slot-magic', gameState.iaBoard.magic);
    }
    
    updateIAMode();
    updateDeckCount();
    updateUI();
}
function updateIAHandInfo() {
    const magicCount = gameState.iaHand.length;
    if (magicCount > 0) {
        addBattleLog(`IA tem ${magicCount} carta(s) mágica(s) na mão`, "info");
    }
}

// ================================
// NOVO SISTEMA DE COMBATE
// ================================

  //  handleDirectAttackWhenNoCards();

function playRound() {

    
      if (!gameState.gameActive) {
        addBattleLog("O jogo ainda não começou!");
        return;
    }
    
    if (gameState.turn !== 'player') {
        addBattleLog("Aguarde sua vez!");
        return;
    }
    
    // Verificar se o jogador tem cartas para jogar
    const playerHasCards = gameState.playerDeck.length > 0 || 
                          gameState.playerHand.length > 0 ||
                          gameState.playerBoard.m1 !== null ||
                          gameState.playerBoard.m2 !== null;
    
    if (!playerHasCards) {
        addBattleLog("Você não tem mais cartas para jogar!", "warning");
        setTimeout(() => {
            endGameByCardExhaustion();
        }, 1000);
        return;
    }
    
    // Verificar se os decks estão esgotados
    if (checkForDeckExhaustion()) {
        return;
    }
    
    // Verificar se os decks estão esgotados ANTES de jogar
  
    
    // Verificar se o jogador pode atacar/defender
    const canProceed = canAttackOrDefend('player');
    if (!canProceed.canProceed) {
        addBattleLog(canProceed.message, "warning");
        
        // Mostrar botão para passar turno se não pode jogar
        if (canProceed.message.includes("não tem cartas no tabuleiro")) {
            showPassTurnButton();
        }
        return;
    }

     savePreBattleStats();
    
    addBattleLog("=== RODADA " + gameState.roundCount + " ===", "round");
    addBattleLog(`Modo: Você (${gameState.playerMode.toUpperCase()}) vs IA (${gameState.iaMode.toUpperCase()})`, "info");
    
    updateBattlePanel();
    
    // Resetar flags
    gameState.lastBattleWinner = null;
    gameState.lastBattleDamage = 0;
    
    // Resolver batalha
    resolveNewBattleSystemCorrected();
    
    // Verificar fim de jogo por HP
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        endGame();
        return;
    }
    
    gameState.roundCount++;
    const roundCountEl = document.getElementById('round-count');
    if (roundCountEl) roundCountEl.textContent = gameState.roundCount;
    
    // Jogador compra 2 cartas (se ainda tiver no deck)
    if (gameState.playerDeck.length > 0) {
        drawCards(2);
        
        // Verificar aviso de deck baixo
        checkLowDeckWarning();
    } else {
        addBattleLog("Seu deck está esgotado!", "warning");
    }
    
    // Verificar se acabaram as cartas DEPOIS de comprar
    if (checkForDeckExhaustion()) {
        return;
    }
    
    // Virar o turno
    gameState.turn = 'ia';
    updateTurnDisplay();
    
    // MOSTRAR BOTÃO "VEZ DA IA"
    showIATurnButton();
}

function passTurnToIA() {
    if (!gameState.gameActive || gameState.turn !== 'player') return;
    
    // Verificar se o jogador tem cartas antes de passar
    const playerHasCards = gameState.playerDeck.length > 0 || 
                          gameState.playerHand.length > 0 ||
                          gameState.playerBoard.m1 !== null ||
                          gameState.playerBoard.m2 !== null;
    
    if (!playerHasCards) {
        addBattleLog("Você não tem cartas para continuar!", "warning");
        setTimeout(() => {
            endGameByCardExhaustion();
        }, 1000);
        return;
    }
    
    addBattleLog("Você passou o turno para a IA", "info");
    
    gameState.turn = 'ia';
    updateTurnDisplay();
    
    // Esconder botão PASSAR TURNO
    const passTurnBtn = document.getElementById('btn-pass-turn');
    if (passTurnBtn) passTurnBtn.style.display = 'block';
    
    // Mostrar botão VEZ DA IA
    showIATurnButton();
}

function resolveNewBattleSystemCorrected() {
    // Verificar se ambos têm cartas para batalhar
    const playerHasCards = gameState.playerBoard.m1 !== null || gameState.playerBoard.m2 !== null;
    const iaHasCards = gameState.iaBoard.m1 !== null || gameState.iaBoard.m2 !== null;
    
    if (!playerHasCards || !iaHasCards) {
        addBattleLog("❌ Não é possível batalhar! Um dos jogadores não tem cartas no tabuleiro.", "warning");
        return;
    }

function updateCardCountDisplay() {
    const playerDeckCountElement = document.getElementById('player-deck-count');
    const iaDeckCountElement = document.getElementById('ia-deck-count');
    
    if (!playerDeckCountElement || !iaDeckCountElement) {
        // Se os elementos não existem, criar dinamicamente
        createDeckCountElements();
        return;
    }
    
    // Calcular cartas totais do jogador
    const totalPlayerCards = gameState.playerDeck.length + 
                           gameState.playerHand.length + 
                           (gameState.playerBoard.m1 ? 1 : 0) + 
                           (gameState.playerBoard.m2 ? 1 : 0);
    
    // Calcular cartas totais da IA
    const totalIACards = gameState.iaDeck.length + 
                        gameState.iaHand.length + 
                        (gameState.iaBoard.m1 ? 1 : 0) + 
                        (gameState.iaBoard.m2 ? 1 : 0);
    
    // Atualizar os elementos
    playerDeckCountElement.textContent = `Cartas: ${totalPlayerCards}/28`;
    iaDeckCountElement.textContent = `Cartas: ${totalIACards}/28`;
    
    // Adicionar classe de aviso se estiver com poucas cartas
    if (totalPlayerCards <= 5) {
        playerDeckCountElement.classList.add('low-cards');
    } else {
        playerDeckCountElement.classList.remove('low-cards');
    }
    
    if (totalIACards <= 5) {
        iaDeckCountElement.classList.add('low-cards');
    } else {
        iaDeckCountElement.classList.remove('low-cards');
    }
}

function createDeckCountElements() {
    // Verificar se já existe o elemento do jogador
    let playerDeckCount = document.getElementById('player-deck-count');
    if (!playerDeckCount) {
        playerDeckCount = document.createElement('div');
        playerDeckCount.id = 'player-deck-count';
        playerDeckCount.className = 'deck-count';
        
        // Encontrar onde inserir (provavelmente perto do HP do jogador)
        const playerHPBar = document.getElementById('player-hp-bar');
        if (playerHPBar && playerHPBar.parentNode) {
            playerHPBar.parentNode.appendChild(playerDeckCount);
        }
    }
    
    // Verificar se já existe o elemento da IA
    let iaDeckCount = document.getElementById('ia-deck-count');
    if (!iaDeckCount) {
        iaDeckCount = document.createElement('div');
        iaDeckCount.id = 'ia-deck-count';
        iaDeckCount.className = 'deck-count';
        
        // Encontrar onde inserir (provavelmente perto do HP da IA)
        const iaHPBar = document.getElementById('ia-hp-bar');
        if (iaHPBar && iaHPBar.parentNode) {
            iaHPBar.parentNode.appendChild(iaDeckCount);
        }
    }
}
    
    // Aplicar efeitos de negação
    const playerAtkModifier = gameState.nextPlayerAtkZero ? 0 : 1;
    const iaAtkModifier = gameState.nextIAAtkZero ? 0 : 1;
    
    // Resetar flags de negação
   if (gameState.nextPlayerAtkZero) {
        addBattleLog("⚠️ ATENÇÃO: Seu próximo ataque será ZERO devido à magia negate_atk!", "warning");
    }
    if (gameState.nextIAAtkZero) {
        addBattleLog("⚠️ ATENÇÃO: Próximo ataque da IA será ZERO devido à magia negate_atk!", "info");
    }
    
    addBattleLog(`=== RODADA ${gameState.roundCount} ===`, "round");
    addBattleLog(`Modo: Você (${gameState.playerMode.toUpperCase()}) vs IA (${gameState.iaMode.toUpperCase()})`, "info");
    
    // Determinar qual combinação de cartas vai lutar
    const playerCards = getCardsForBattle('player');
    const iaCards = getCardsForBattle('ia');
    
    // Se não há cartas para lutar no modo atual
    if (playerCards.length === 0 || iaCards.length === 0) {
        handleNoCardsBattle(playerCards, iaCards);
        return;
    }
    
    // ORDENAR cartas por valor (maior primeiro)
    playerCards.sort((a, b) => {
        const aVal = gameState.playerMode === 'attack' ? 
                     (a.card.currentAtk || a.card.atk) : 
                     (a.card.currentDef || a.card.def);
        const bVal = gameState.playerMode === 'attack' ? 
                     (b.card.currentAtk || b.card.atk) : 
                     (b.card.currentDef || a.card.def);
        return bVal - aVal;
    });
    
    iaCards.sort((a, b) => {
        const aVal = gameState.iaMode === 'attack' ? 
                     (a.card.currentAtk || a.card.atk) : 
                     (a.card.currentDef || a.card.def);
        const bVal = gameState.iaMode === 'attack' ? 
                     (b.card.currentAtk || b.card.atk) : 
                     (b.card.currentDef || a.card.def);
        return bVal - aVal;
    });
    
    let playerWins = 0;
    let iaWins = 0;
    let totalDamageToPlayer = 0;
    let totalDamageToIA = 0;
    
    // REALIZAR COMBATES um-a-um
    for (let i = 0; i < Math.min(playerCards.length, iaCards.length); i++) {
        const playerCard = playerCards[i];
        const iaCard = iaCards[i];
        
        if (!playerCard || !iaCard) continue;
        
        const combatResult = resolveSingleCombat(playerCard, iaCard, playerAtkModifier, iaAtkModifier);
        
        if (combatResult.winner === 'player') {
            playerWins++;
            totalDamageToIA += combatResult.damage;
            
            // Aplicar dano ao HP da IA
            gameState.iaHP = Math.max(0, gameState.iaHP - combatResult.damage);
            
            // Reduzir poder da carta vencedora
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else if (combatResult.winner === 'ia') {
            iaWins++;
            totalDamageToPlayer += combatResult.damage;
            
            // Aplicar dano ao HP do jogador
            gameState.playerHP = Math.max(0, gameState.playerHP - combatResult.damage);
            
            // Reduzir poder da carta vencedora
            reduceWinnerPower(combatResult.winnerCard, combatResult.damage + 10);
            
        } else {
            // Empate - ambas cartas são destruídas
            destroyCard('player', playerCard.slot, playerCard.card.nome);
            destroyCard('ia', iaCard.slot, iaCard.card.nome);
        }
    }
    
    // Mostrar resultado final da rodada
    showFinalBattleResult(playerWins, iaWins, totalDamageToPlayer, totalDamageToIA);
}

function resolveSingleCombat(playerCardData, iaCardData, playerAtkModifier, iaAtkModifier) {
    const playerCard = playerCardData.card;
    const iaCard = iaCardData.card;
    
    // Obter valores CORRETOS baseados no modo
    let playerValue, iaValue, playerMode, iaMode;
    
    if (gameState.playerMode === 'attack') {
        playerValue = (playerCard.currentAtk || playerCard.atk) * playerAtkModifier;
        playerMode = 'ATK';
    } else {
        playerValue = playerCard.currentDef || playerCard.def;
        playerMode = 'DEF';
    }
    
    if (gameState.iaMode === 'attack') {
        iaValue = (iaCard.currentAtk || iaCard.atk) * iaAtkModifier;
        iaMode = 'ATK';
    } else {
        iaValue = iaCard.currentDef || iaCard.def;
        iaMode = 'DEF';
    }
    
    addBattleLog(`⚔️ ${playerCard.nome} (${playerMode}:${playerValue}) vs ${iaCard.nome} (${iaMode}:${iaValue})`, "battle");

      // RESETAR FLAGS DE NEGAÇÃO APÓS USAR
    if (gameState.nextPlayerAtkZero && gameState.playerMode === 'attack') {
        addBattleLog("😴 Seu ataque foi anulado pela magia negate_atk!", "magic");
        gameState.nextPlayerAtkZero = false; // Reset após usar
    }
    if (gameState.nextIAAtkZero && gameState.iaMode === 'attack') {
        addBattleLog("😴 Ataque da IA foi anulado pela magia negate_atk!", "magic");
        gameState.nextIAAtkZero = false; // Reset após usar
    }
    
    // CASO 1: ATAQUE vs ATAQUE
    if (playerMode === 'ATK' && iaMode === 'ATK') {
        return resolveAtkVsAtk(playerCardData, iaCardData, playerValue, iaValue);
    }
    
    // CASO 2: ATAQUE vs DEFESA
    else if (playerMode === 'ATK' && iaMode === 'DEF') {
        return resolveAtkVsDef(playerCardData, iaCardData, playerValue, iaValue);
    }
    
    // CASO 3: DEFESA vs ATAQUE
    else if (playerMode === 'DEF' && iaMode === 'ATK') {
        return resolveDefVsAtk(playerCardData, iaCardData, playerValue, iaValue);
    }
    
    // CASO 4: DEFESA vs DEFESA
    else {
        addBattleLog(`🛡️ Ambos defendendo - sem combate`, "info");
        return { winner: null, damage: 0, winnerCard: null };
    }
}

function resolveDefVsAtk(playerCardData, iaCardData, playerDef, iaAtk) {
    if (iaAtk > playerDef) {
        const damage = iaAtk - playerDef;
        addBattleLog(`✅ ${iaCardData.card.nome} quebra defesa! Dano: ${damage}`, "damage");
        
        // Destruir carta do jogador
        destroyCard('player', playerCardData.slot, playerCardData.card.nome);
        
        return {
            winner: 'ia',
            damage: damage,
            winnerCard: iaCardData.card
        };
        
    } else if (playerDef > iaAtk) {
        const damage = playerDef - iaAtk;
        addBattleLog(`🛡️ ${playerCardData.card.nome} defende com sucesso! Dano: ${damage}`, "defense");
        
        // Destruir carta da IA
        destroyCard('ia', iaCardData.slot, iaCardData.card.nome);
        
        return {
            winner: 'player',
            damage: damage,
            winnerCard: playerCardData.card
        };
        
    } else {
        // Empate
        addBattleLog(`⚖️ Empate! Ambas cartas sobrevivem`, "info");
        return { winner: null, damage: 0, winnerCard: null };
    }
}

function resolveAtkVsDef(playerCardData, iaCardData, playerAtk, iaDef) {
    if (playerAtk > iaDef) {
        const damage = playerAtk - iaDef;
        addBattleLog(`✅ ${playerCardData.card.nome} quebra defesa! Dano: ${damage}`, "damage");
        
        // Destruir carta da IA
        destroyCard('ia', iaCardData.slot, iaCardData.card.nome);
        
        return {
            winner: 'player',
            damage: damage,
            winnerCard: playerCardData.card
        };
        
    } else if (iaDef > playerAtk) {
        const damage = iaDef - playerAtk;
        addBattleLog(`🛡️ ${iaCardData.card.nome} defende com sucesso! Dano: ${damage}`, "defense");
        
        // Destruir carta do jogador
        destroyCard('player', playerCardData.slot, playerCardData.card.nome);
        
        return {
            winner: 'ia',
            damage: damage,
            winnerCard: iaCardData.card
        };
        
    } else {
        // Empate
        addBattleLog(`⚖️ Empate! Ambas cartas sobrevivem`, "info");
        return { winner: null, damage: 0, winnerCard: null };
    }
}

function resolveAtkVsAtk(playerCardData, iaCardData, playerAtk, iaAtk) {
    if (playerAtk > iaAtk) {
        const damage = playerAtk - iaAtk;
        addBattleLog(`✅ ${playerCardData.card.nome} vence! Dano: ${damage}`, "damage");
        
        // Destruir carta da IA
        destroyCard('ia', iaCardData.slot, iaCardData.card.nome);
        
        return {
            winner: 'player',
            damage: damage,
            winnerCard: playerCardData.card
        };
        
    } else if (iaAtk > playerAtk) {
        const damage = iaAtk - playerAtk;
        addBattleLog(`✅ ${iaCardData.card.nome} vence! Dano: ${damage}`, "damage");
        
        // Destruir carta do jogador
        destroyCard('player', playerCardData.slot, playerCardData.card.nome);
        
        return {
            winner: 'ia',
            damage: damage,
            winnerCard: iaCardData.card
        };
        
    } else {
        // Empate - ambas cartas destruídas
        addBattleLog(`💥 Empate! Ambas cartas destruídas`, "destruction");
        return { winner: null, damage: 0, winnerCard: null };
    }
}

function getCardsForBattle(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const mode = side === 'player' ? gameState.playerMode : gameState.iaMode;
    
    const cards = [];
    
    if (mode === 'attack') {
        // Para ataque, pegar TODAS as cartas em posição de ataque
        if (board.m1 && board.m1.position === 'vertical') {
            cards.push({card: board.m1, slot: 'm1'});
        }
        if (board.m2 && board.m2.position === 'vertical') {
            cards.push({card: board.m2, slot: 'm2'});
        }
    } else if (mode === 'defense') {
        // Para defesa, pegar a carta em posição de defesa
        if (board.m1 && board.m1.position === 'horizontal') {
            cards.push({card: board.m1, slot: 'm1'});
        }
        if (board.m2 && board.m2.position === 'horizontal') {
            cards.push({card: board.m2, slot: 'm2'});
        }
    }
    
    return cards;
}

function reduceWinnerPower(card, usedPower) {
    if (!card) return;
    
    // Reduzir poder da carta vencedora
    if (card.currentAtk !== undefined) {
        const newAtk = Math.max(0, (card.currentAtk || card.atk) - usedPower);
        card.currentAtk = newAtk;
        
        if (card.currentAtk <= 0) {
            addBattleLog(`💀 ${card.nome} esgotou seu poder e foi destruído!`, "destruction");
            
            // Encontrar e destruir a carta no tabuleiro
            // Identificar de quem é a carta para atualizar a barra correta
            destroyExhaustedCard(card);
        } else {
            addBattleLog(`📉 ${card.nome} agora tem ${Math.floor(newAtk)} de poder`, "info");
        }
    }
    
    if (card.currentDef !== undefined) {
        const newDef = Math.max(0, (card.currentDef || card.def) - usedPower);
        card.currentDef = newDef;
        
        if (card.currentDef <= 0) {
            addBattleLog(`💀 ${card.nome} esgotou sua defesa e foi destruído!`, "destruction");
            
            // Encontrar e destruir a carta no tabuleiro
            // Identificar de quem é a carta para atualizar a barra correta
            destroyExhaustedCard(card);
        } else {
            addBattleLog(`📉 ${card.nome} agora tem ${Math.floor(newDef)} de defesa`, "info");
        }
    }
}

function destroyExhaustedCard(card) {
    // Procurar a carta no tabuleiro do jogador
    if (gameState.playerBoard.m1 === card) {
        gameState.playerBoard.m1 = null;
        destroyAnimation('p-slot-1', card.nome);
        
        // ATUALIZAR BARRA ESPECIAL DA IA (pois destruiu carta do jogador)
        updateSpecialBarOnCardDestroy('ia');
        
    } else if (gameState.playerBoard.m2 === card) {
        gameState.playerBoard.m2 = null;
        destroyAnimation('p-slot-2', card.nome);
        
        // ATUALIZAR BARRA ESPECIAL DA IA
        updateSpecialBarOnCardDestroy('ia');
    }
    
    // Procurar a carta no tabuleiro da IA
    if (gameState.iaBoard.m1 === card) {
        gameState.iaBoard.m1 = null;
        destroyAnimation('ia-slot-1', card.nome);
        
        // ATUALIZAR BARRA ESPECIAL DO JOGADOR (pois destruiu carta da IA)
        updateSpecialBarOnCardDestroy('player');
        
    } else if (gameState.iaBoard.m2 === card) {
        gameState.iaBoard.m2 = null;
        destroyAnimation('ia-slot-2', card.nome);
        
        // ATUALIZAR BARRA ESPECIAL DO JOGADOR
        updateSpecialBarOnCardDestroy('player');
    }
}

function showFinalBattleResult(playerWins, iaWins, damageToPlayer, damageToIA) {
    const resultDiv = document.getElementById('round-result');
    
    let resultHTML = '';
    let roundWinner = null;
    
    // Determinar vencedor da RODADA
    if (playerWins > iaWins) {
        roundWinner = 'player';
        playWinRoundSound('player');
        resultHTML = `
            <div class="result-player-win">
                <i class="fas fa-trophy"></i>
                <h3>VOCÊ VENCEU A RODADA!</h3>
                <p>${playerWins} combate(s) vencidos</p>
                ${damageToIA > 0 ? `<div class="damage-amount">Dano causado: ${damageToIA}</div>` : ''}
                ${damageToPlayer > 0 ? `<div class="damage-suffered">Dano sofrido: ${damageToPlayer}</div>` : ''}
            </div>
        `;
    } else if (iaWins > playerWins) {
        roundWinner = 'ia';
        playWinRoundSound('ia');
        resultHTML = `
            <div class="result-ia-win">
                <i class="fas fa-robot"></i>
                <h3>IA VENCEU A RODADA</h3>
                <p>${iaWins} combate(s) vencidos</p>
                ${damageToPlayer > 0 ? `<div class="damage-amount">Dano causado: ${damageToPlayer}</div>` : ''}
                ${damageToIA > 0 ? `<div class="damage-suffered">Dano sofrido: ${damageToIA}</div>` : ''}
            </div>
        `;
    } else {
        resultHTML = `
            <div class="result-draw">
                <i class="fas fa-balance-scale"></i>
                <h3>EMPATE NA RODADA</h3>
                <p>${playerWins === 0 && iaWins === 0 ? 'Nenhum combate resolvido' : 'Combates equilibrados'}</p>
                ${damageToPlayer > 0 || damageToIA > 0 ? 
                    `<div class="damage-amount">Dano total: ${damageToPlayer + damageToIA}</div>` : ''}
            </div>
        `;
    }
    
    // ATUALIZAR BARRAS ESPECIAIS (SÓ SE HOUVER UM VENCEDOR)
    if (roundWinner && roundWinner === 'player' || roundWinner === 'ia') {
        updateSpecialBars(roundWinner);
    }
    
    if (resultDiv) {
        resultDiv.innerHTML = resultHTML;
        resultDiv.style.display = 'block';
        
        setTimeout(() => {
            resultDiv.style.display = 'none';
        }, 4000);
    }
    
    // Atualizar HP visualmente
    showDamageEffect('player', damageToPlayer);
    showDamageEffect('ia', damageToIA);
}

function handleNoCardsBattle(playerCards, iaCards) {
    if (playerCards.length === 0 && iaCards.length === 0) {
        addBattleLog("❌ Nenhuma carta em posição de combate!", "info");
        showRoundResult("draw", 0, "Sem cartas para combater");
        
    } else if (playerCards.length === 0) {
        // IA tem cartas, jogador não tem
        if (gameState.iaMode === 'attack') {
            // IA ataca diretamente
            const totalAtk = calculateTotalAtk('ia');
            const directDamage = Math.floor(totalAtk * 0.3); // Ataque direto é mais fraco
            gameState.playerHP = Math.max(0, gameState.playerHP - directDamage);
            
            addBattleLog(`🎯 ATAQUE DIRETO! IA sem oposição!`, "damage");
            addBattleLog(`💥 Você sofreu ${directDamage} de dano direto!`, "damage");
            showDamageEffect('player', directDamage);
            showRoundResult("ia", directDamage, "Ataque direto - sem defesa");
        } else {
            addBattleLog(`🛡️ IA está defendendo, você não tem carta para atacar`, "info");
            showRoundResult("ia", 0, "IA defendendo");
        }
        
    } else if (iaCards.length === 0) {
        // Jogador tem cartas, IA não tem
        if (gameState.playerMode === 'attack') {
            // Jogador ataca diretamente
            const totalAtk = calculateTotalAtk('player');
            const directDamage = Math.floor(totalAtk * 0.3); // Ataque direto é mais fraco
            gameState.iaHP = Math.max(0, gameState.iaHP - directDamage);
            
            addBattleLog(`🎯 ATAQUE DIRETO! IA sem defesa!`, "damage");
            addBattleLog(`💥 IA sofreu ${directDamage} de dano direto!`, "damage");
            showDamageEffect('ia', directDamage);
            showRoundResult("player", directDamage, "Ataque direto - IA sem carta");
        } else {
            addBattleLog(`🛡️ Você está defendendo, IA não tem carta para atacar`, "info");
            showRoundResult("player", 0, "Você defendendo");
        }
    }
}

function destroyCard(side, slot, card) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const slotId = side === 'player' ? `p-slot-${slot === 'm1' ? '1' : '2'}` : 
                                     `ia-slot-${slot === 'm1' ? '1' : '2'}`;
    
    if (board[slot]) {
        // Marcar carta como destruída
        gameState.cardsDestroyed[side].add(board[slot].id);
        addBattleLog(`💀 ${board[slot].nome} foi destruído!`, "destruction");

        // ATUALIZAR BARRA DE ESPECIAL DO OPONENTE
        const opponentSide = side === 'player' ? 'ia' : 'player';
        updateSpecialBarOnCardDestroy(opponentSide);
        
        playCardDestroySound();
        
        // Remover do tabuleiro
        board[slot] = null;
    }
    
    // Animação de destruição
    destroyAnimation(slotId);
    
    // Atualizar modos
    updatePlayerMode();
    updateIAMode();
    updateBattlePanel();
    
    // Verificar se após destruição, o jogador ficou sem cartas
    checkForEmptyBoardAfterDestruction(side);
}

function updateSpecialBarOnCardDestroy(side) {
    // side = quem DESTRUIU a carta (oponente do dono da carta destruída)
    
    if (side === 'player') {
        // Jogador destruiu uma carta da IA
        if (!gameState.playerSpecialReady) {
            gameState.playerSpecialBar = Math.min(100, gameState.playerSpecialBar + 25);
            
            // Feedback visual
            const playerBar = document.getElementById('player-special-bar');
            if (playerBar) {
                playerBar.classList.add('increasing');
                setTimeout(() => playerBar.classList.remove('increasing'), 500);
                
                // Mostrar notificação
                const notification = document.createElement('div');
                notification.className = 'special-bar-notification';
                notification.textContent = '+25%';
                notification.style.left = `${gameState.playerSpecialBar}%`;
                playerBar.parentElement.appendChild(notification);
                
                setTimeout(() => notification.remove(), 1000);
            }
            
            addBattleLog(`📊 Sua barra especial: ${gameState.playerSpecialBar}% (+25%)`, "magic");
            
            if (gameState.playerSpecialBar >= 100 && !gameState.playerSpecialReady) {
                gameState.playerSpecialReady = true;
                gameState.playerSpecialUsed = false;
                addBattleLog("✨ BARRA ESPECIAL CHEIA! Carta mágica disponível!", "magic");
                
                // Dar carta mágica ao jogador
                const magicCard = giveRandomMagicCard('player');
                if (!magicCard) {
                    addBattleLog("Erro ao gerar carta mágica especial!", "warning");
                }
            }
        }
    } else if (side === 'ia') {
        // IA destruiu uma carta do jogador
        if (!gameState.iaSpecialReady) {
            gameState.iaSpecialBar = Math.min(100, gameState.iaSpecialBar + 25);
            
            // Feedback visual
            const iaBar = document.getElementById('ia-special-bar');
            if (iaBar) {
                iaBar.classList.add('increasing');
                setTimeout(() => iaBar.classList.remove('increasing'), 500);
            }
            
            addBattleLog(`📊 Barra especial da IA: ${gameState.iaSpecialBar}% (+25%)`, "ia");
            
            if (gameState.iaSpecialBar >= 100 && !gameState.iaSpecialReady) {
                gameState.iaSpecialReady = true;
                gameState.iaSpecialUsed = false;
                addBattleLog("✨ IA - Barra especial cheia! Recebeu carta mágica!", "ia");
                
                // Dar carta mágica à IA
                const magicCard = giveRandomMagicCard('ia');
                if (!magicCard) {
                    addBattleLog("Erro ao gerar carta mágica especial para IA!", "warning");
                }
            }
        }
    }
    
    // Atualizar visualmente as barras
    updateSpecialBarsDisplay();
}

function checkForEmptyBoardAfterDestruction(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const hasCards = board.m1 !== null || board.m2 !== null;
    const opponentSide = side === 'player' ? 'ia' : 'player';
    
    if (!hasCards) {
        addBattleLog(`${side === 'player' ? 'Você' : 'IA'} ficou sem cartas no tabuleiro!`, 
                     side === 'player' ? "warning" : "ia");
        
        // Se for a vez do oponente, ele não pode atacar/defender
        if (gameState.turn === opponentSide) {
            addBattleLog(`${opponentSide === 'player' ? 'Você' : 'IA'} não pode atacar/defender agora!`, 
                         opponentSide === 'player' ? "info" : "ia");
        }
    }
}

function destroyAnimation(elementId, cardName) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    el.classList.add('fragmenting');
    
    // Adicionar efeito visual de destruição
    for (let i = 0; i < 8; i++) {
        const fragment = document.createElement('div');
        fragment.className = 'card-fragment';
        fragment.style.left = `${Math.random() * 80 + 10}%`;
        fragment.style.top = `${Math.random() * 80 + 10}%`;
        fragment.style.backgroundColor = i % 2 === 0 ? '#ff5555' : '#ffaa00';
        el.appendChild(fragment);
        
        setTimeout(() => fragment.remove(), 800);
    }
    
    setTimeout(() => {
        el.classList.remove('fragmenting');
        el.innerHTML = `
            <div class="slot-label">Destruído</div>
            <div class="destroyed-text">${cardName}</div>
        `;
        
        // Depois de 1 segundo, mostrar slot vazio
        setTimeout(() => {
            el.innerHTML = '<div class="slot-label">Vazio</div>';
        }, 1000);
    }, 800);
}

function showRoundResult(winner, damage, reason) {
    const resultDiv = document.getElementById('round-result');
    if (!resultDiv) return;
    
    let resultHTML = '';
    
    if (winner === 'player') {
        resultHTML = `
            <div class="result-player-win">
                <i class="fas fa-trophy"></i>
                <h3>VOCÊ VENCEU A RODADA!</h3>
                <p>${reason}</p>
                ${damage > 0 ? `<div class="damage-amount">Dano causado: ${damage}</div>` : ''}
            </div>
        `;
    } else if (winner === 'ia') {
        resultHTML = `
            <div class="result-ia-win">
                <i class="fas fa-robot"></i>
                <h3>IA VENCEU A RODADA</h3>
                <p>${reason}</p>
                ${damage > 0 ? `<div class="damage-amount">Dano sofrido: ${damage}</div>` : ''}
            </div>
        `;
    } else {
        resultHTML = `
            <div class="result-draw">
                <i class="fas fa-balance-scale"></i>
                <h3>EMPATE NA RODADA</h3>
                <p>${reason}</p>
                ${damage > 0 ? `<div class="damage-amount">Dano para ambos: ${damage}</div>` : ''}
            </div>
        `;
    }
    
    resultDiv.innerHTML = resultHTML;
    resultDiv.style.display = 'block';
    
    setTimeout(() => {
        resultDiv.style.display = 'none';
    }, 3000);
}

function showDamageEffect(side, damage) {
    if (damage <= 0) return;

     playDamageSound(side);
    
    const effectDiv = document.createElement('div');
    effectDiv.className = `damage-popup ${side}-damage`;
    effectDiv.textContent = `-${damage}`;
    
    const target = side === 'player' ? document.querySelector('.player-board') : 
                   document.querySelector('.ia-board');
    
    if (target) {
        effectDiv.style.left = '50%';
        effectDiv.style.top = '50%';
        target.appendChild(effectDiv);
        
        setTimeout(() => {
            effectDiv.remove();
        }, 1000);
    }
}

// ================================
// FUNÇÕES DE CÁLCULO
// ================================

function calculateTotalAtk(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    let total = 0;
    
    if (board.m1 && board.m1.position === 'vertical') {
        total += board.m1.currentAtk || board.m1.atk || 0;
    }
    if (board.m2 && board.m2.position === 'vertical') {
        total += board.m2.currentAtk || board.m2.atk || 0;
    }
    
    return total;
}

function calculateTotalDef(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    let total = 0;
    
    if (board.m1 && board.m1.position === 'horizontal') {
        total += board.m1.currentDef || board.m1.def || 0;
    }
    if (board.m2 && board.m2.position === 'horizontal') {
        total += board.m2.currentDef || board.m2.def || 0;
    }
    
    return total;
}

// ================================
// FIM DE JOGO
// ================================

// ================================
// FIM DE JOGO
// ================================

function endGame() {
    if (!gameState.gameActive) return;
    
    // Verificar se realmente há um vencedor por HP zero
    if (gameState.playerHP > 0 && gameState.iaHP > 0) {
        console.log("Nenhum jogador chegou a 0 HP, não mostrando modal");
        return;
    }
    
    gameState.gameActive = false;
    gameState.totalGames++;
    
    // Determinar vencedor pelo HP (quem ainda tem HP)
    const winner = gameState.playerHP > 0 ? 'player' : 'ia';

    // Adicionar verificação para playWinGameSound se existir
    if (typeof playWinGameSound === 'function') {
        playWinGameSound(winner);
    }

    if (winner === 'player') {
        gameState.playerWins++;
    } else {
        gameState.iaWins++;
    }
    
    updateScoreboard();
    
    const gameResultTitle = document.getElementById('game-result-title');
    const gameResultText = document.getElementById('game-result-text');
    const victoryIcon = document.getElementById('victory-icon');
    const finalRoundCount = document.getElementById('final-round-count');
    const finalCardsUsed = document.getElementById('final-cards-used');
    const finalHPLeft = document.getElementById('final-hp-left');
    
    if (gameResultTitle) gameResultTitle.textContent = 
        winner === 'player' ? 'VITÓRIA!' : 'DERROTA!';
    
    if (gameResultText) gameResultText.textContent = 
        winner === 'player' ? 
        'Parabéns! Você derrotou a IA reduzindo seu HP a zero!' : 
        'A IA reduziu seu HP a zero!';
    
    if (victoryIcon) victoryIcon.innerHTML = 
        winner === 'player' ? 
        '<i class="fas fa-trophy"></i>' : 
        '<i class="fas fa-skull-crossbones"></i>';
    
    // CALCULAR ESTATÍSTICAS FINAIS - CARTAS USADAS NO TABULEIRO
    const playerCardsOnBoard = gameState.cardsUsedOnBoard.player || 0;
    const iaCardsOnBoard = gameState.cardsUsedOnBoard.ia || 0;
    const totalCardsOnBoard = playerCardsOnBoard + iaCardsOnBoard;
    
    // Cartas mágicas usadas
    const magicCardsUsed = gameState.cardsUsedOnBoard.magic || 0;
    
    // Cartas destruídas - COM VERIFICAÇÃO
    const playerCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.player ? 
                                gameState.cardsDestroyed.player.size : 0;
    const iaCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.ia ? 
                            gameState.cardsDestroyed.ia.size : 0;
    const totalCardsDestroyed = playerCardsDestroyed + iaCardsDestroyed;
    
    // HP final
    const playerFinalHP = gameState.playerHP;
    const iaFinalHP = gameState.iaHP;
    const hpDifference = Math.abs(playerFinalHP - iaFinalHP);
    
    // Atualizar elementos no modal
    if (finalRoundCount) finalRoundCount.textContent = gameState.roundCount || 1;
    if (finalCardsUsed) finalCardsUsed.textContent = `${totalCardsOnBoard} cartas colocadas no tabuleiro`;
    if (finalHPLeft) finalHPLeft.textContent = `${gameState.playerHP} vs ${gameState.iaHP}`;
    
    // Adicionar detalhes completos ao modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        // Remover placar antigo se existir
        const existingScore = modalContent.querySelector('.final-scoreboard');
        if (existingScore) {
            existingScore.remove();
        }
        
        const scoreHTML = `
            <div class="final-scoreboard">
                <h4>🏆 FIM DE JOGO - HP ZERO</h4>
                
                <div class="stats-section">
                    <h5>📊 PLACAR GERAL</h5>
                    <div class="score-row">
                        <span class="score-label">Suas Vitórias:</span>
                        <span class="score-value player-wins-count">
                            ${gameState.playerWins} vitória(s)
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Vitórias da IA:</span>
                        <span class="score-value ia-wins-count">
                            ${gameState.iaWins} vitória(s)
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Total de Partidas:</span>
                        <span class="score-value">${gameState.totalGames}</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>🎮 RESULTADO DESTA PARTIDA</h5>
                    <div class="score-row">
                        <span class="score-label">Vencedor:</span>
                        <span class="score-value ${winner === 'player' ? 'player-win' : 'ia-win'}">
                            ${winner === 'player' ? '🎮 VOCÊ VENCEU!' : '🤖 IA VENCEU!'}
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">HP Final:</span>
                        <span class="score-value">
                            Você: <span class="hp-value">${playerFinalHP}</span> 
                            vs 
                            IA: <span class="hp-value">${iaFinalHP}</span>
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Rodadas Jogadas:</span>
                        <span class="score-value">${gameState.roundCount || 1}</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Motivo da Vitória:</span>
                        <span class="score-value">HP do oponente chegou a zero!</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>🃏 CARTAS USADAS</h5>
                    <div class="score-row">
                        <span class="score-label">Cartas no Tabuleiro:</span>
                        <span class="score-value">Você ${playerCardsOnBoard} | IA ${iaCardsOnBoard}</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Mágicas:</span>
                        <span class="score-value">${magicCardsUsed}</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Destruídas:</span>
                        <span class="score-value">${totalCardsDestroyed}</span>
                    </div>
                </div>
            </div>
        `;
        
        modalContent.insertAdjacentHTML('beforeend', scoreHTML);
    }

    
    
      const gameOverModal = document.getElementById('game-over-modal');
    if (gameOverModal) gameOverModal.style.display = 'flex';
    
    // Destacar as vitórias no modal
    highlightWinsInModal(winner);
    
    addBattleLog(`=== FIM DE JOGO ===`, "round");
    addBattleLog(`${winner === 'player' ? 'VOCÊ VENCEU!' : 'IA VENCEU!'}`, 
                 winner === 'player' ? "victory" : "defeat");
    addBattleLog(`Motivo: ${winner === 'player' ? 'IA' : 'Você'} ficou sem HP!`, "info");
    addBattleLog(`🏆 Placar Geral: Você ${gameState.playerWins} - ${gameState.iaWins} IA (${gameState.totalGames} partidas)`, "info");
}

// ================================
// MODIFICAR FUNÇÃO DE VERIFICAÇÃO DE HP
// ================================

// Modificar a função que aplica dano para verificar HP zero
function applyDamageRealTime(side, damage) {
    if (side === 'player') {
        gameState.playerHP = Math.max(0, gameState.playerHP - damage);
        gameState.lastDamageToPlayer = damage;
        
        // Mostrar dano flutuante
        showFloatingDamage('player', damage);
        
    } else if (side === 'ia') {
        gameState.iaHP = Math.max(0, gameState.iaHP - damage);
        gameState.lastDamageToIA = damage;
        
        // Mostrar dano flutuante
        showFloatingDamage('ia', damage);
    }
    
    // Atualizar HP imediatamente
    updateHpRealTime();
    
    // Verificar se alguém chegou a 0 HP
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => {
            endGame(); // Agora só mostrará modal se HP for zero
        }, 1000); // Pequeno delay para ver animações
    }
}

// ================================
// MODIFICAR FUNÇÕES QUE CHAMAM endGame()
// ================================

// Modificar endGameByCardExhaustion para não chamar endGame() direto
function endGameByCardExhaustion() {
    if (!gameState.gameActive) return;
    
    gameState.gameActive = false;
    gameState.totalGames++;
    
    // Verificar se algum jogador tem 0 HP
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        // Se alguém tem 0 HP, mostrar modal normal
        setTimeout(() => {
            endGame();
        }, 500);
        return;
    }
    
    // Se ninguém tem 0 HP, mostrar modal especial para fim por cartas
    endGameByDeckExhaustion();
}

// Modificar endGameByDeckExhaustion para não usar modal se houver vencedor por HP
function endGameByDeckExhaustion() {
    if (!gameState.gameActive) return;
    
    // Verificar se já há um vencedor por HP zero
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => {
            endGame(); // Usar modal normal de HP zero
        }, 500);
        return;
    }
    
    gameState.gameActive = false;
    gameState.totalGames++;
    
    // DETERMINAR VENCEDOR PELO HP (quem tem mais HP quando cartas acabaram)
    let winner;
    let reason;
    
    if (gameState.playerHP > gameState.iaHP) {
        winner = 'player';
        reason = `Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP}) após esgotar as cartas!`;
        gameState.playerWins++;
    } else if (gameState.iaHP > gameState.playerHP) {
        winner = 'ia';
        reason = `IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP}) após esgotar as cartas!`;
        gameState.iaWins++;
    } else {
        // Empate de HP
        winner = 'draw';
        reason = "Empate! Ambos têm o mesmo HP após esgotar as cartas!";
    }
    
    // Atualizar placar
    updateScoreboard();
    
    // Mostrar resultado
    const gameResultTitle = document.getElementById('game-result-title');
    const gameResultText = document.getElementById('game-result-text');
    const victoryIcon = document.getElementById('victory-icon');
    const finalRoundCount = document.getElementById('final-round-count');
    const finalCardsUsed = document.getElementById('final-cards-used');
    const finalHPLeft = document.getElementById('final-hp-left');
    
    if (gameResultTitle) gameResultTitle.textContent = 
        winner === 'player' ? 'VITÓRIA!' : 
        winner === 'ia' ? 'DERROTA!' : 
        'EMPATE!';
    
    if (gameResultText) gameResultText.textContent = reason;
    
    if (victoryIcon) victoryIcon.innerHTML = 
        winner === 'player' ? '<i class="fas fa-trophy"></i>' :
        winner === 'ia' ? '<i class="fas fa-skull-crossbones"></i>' :
        '<i class="fas fa-handshake"></i>';
    
    // CALCULAR ESTATÍSTICAS FINAIS - CARTAS USADAS NO TABULEIRO
    const playerCardsOnBoard = gameState.cardsUsedOnBoard.player || 0;
    const iaCardsOnBoard = gameState.cardsUsedOnBoard.ia || 0;
    const totalCardsOnBoard = playerCardsOnBoard + iaCardsOnBoard;
    
    const magicCardsUsed = gameState.cardsUsedOnBoard.magic || 0;
    
    const playerCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.player ? 
                                gameState.cardsDestroyed.player.size : 0;
    const iaCardsDestroyed = gameState.cardsDestroyed && gameState.cardsDestroyed.ia ? 
                            gameState.cardsDestroyed.ia.size : 0;
    const totalCardsDestroyed = playerCardsDestroyed + iaCardsDestroyed;
    
    const playerFinalHP = gameState.playerHP;
    const iaFinalHP = gameState.iaHP;
    const hpDifference = Math.abs(playerFinalHP - iaFinalHP);
    
    if (finalRoundCount) finalRoundCount.textContent = gameState.roundCount || 1;
    if (finalCardsUsed) finalCardsUsed.textContent = `${totalCardsOnBoard} cartas colocadas no tabuleiro`;
    if (finalHPLeft) finalHPLeft.textContent = `${playerFinalHP} vs ${iaFinalHP}`;
    
    // Adicionar detalhes completos ao modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        const existingScore = modalContent.querySelector('.final-scoreboard');
        if (existingScore) {
            existingScore.remove();
        }
        
        const scoreHTML = `
            <div class="final-scoreboard">
                <h4>🎯 FIM DE JOGO - CARTAS ESGOTADAS</h4>
                
                <div class="stats-section">
                    <h5>🏆 RESULTADO</h5>
                    <div class="score-row">
                        <span class="score-label">Vencedor:</span>
                        <span class="score-value ${winner === 'player' ? 'player-win' : winner === 'ia' ? 'ia-win' : 'draw'}">
                            ${winner === 'player' ? '🎮 VOCÊ' : winner === 'ia' ? '🤖 IA' : '⚖️ EMPATE'}
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">HP Final:</span>
                        <span class="score-value">
                            Você: <span class="hp-value">${playerFinalHP}</span> 
                            vs 
                            IA: <span class="hp-value">${iaFinalHP}</span>
                        </span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Diferença:</span>
                        <span class="score-value">${hpDifference} HP</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Motivo:</span>
                        <span class="score-value">Cartas esgotadas - vitória por HP maior</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>⏱️ DURAÇÃO</h5>
                    <div class="score-row">
                        <span class="score-label">Rodadas Jogadas:</span>
                        <span class="score-value">${gameState.roundCount || 1}</span>
                    </div>
                </div>
                
                <div class="stats-section">
                    <h5>🃏 CARTAS USADAS NO TABULEIRO</h5>
                    <div class="score-row">
                        <span class="score-label">Total de Cartas:</span>
                        <span class="score-value">${totalCardsOnBoard} cartas colocadas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Você colocou:</span>
                        <span class="score-value">${playerCardsOnBoard} cartas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">IA colocou:</span>
                        <span class="score-value">${iaCardsOnBoard} cartas</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Mágicas:</span>
                        <span class="score-value">${magicCardsUsed}</span>
                    </div>
                    <div class="score-row">
                        <span class="score-label">Cartas Destruídas:</span>
                        <span class="score-value">${totalCardsDestroyed}</span>
                    </div>
                </div>
            </div>
        `;
        
        modalContent.insertAdjacentHTML('beforeend', scoreHTML);
    }
    
    const gameOverModal = document.getElementById('game-over-modal');
    if (gameOverModal) gameOverModal.style.display = 'flex';
    
    addBattleLog(`=== FIM DE JOGO ===`, "round");
    addBattleLog(`Cartas esgotadas! ${reason}`, 
                 winner === 'player' ? "victory" : 
                 winner === 'ia' ? "defeat" : "info");
    
    // Adicionar estatísticas ao log
    addBattleLog(`📊 Cartas no tabuleiro: Você ${playerCardsOnBoard} | IA ${iaCardsOnBoard} | Rodadas: ${gameState.roundCount || 1} | HP final: ${playerFinalHP} vs ${iaFinalHP}`, "info");
}

// ================================
// ADICIONAR ESTILOS PARA AS VITÓRIAS NO MODAL
// ================================
const gameOverModalStyles = `
    /* Estilos para o modal de fim de jogo quando HP chega a zero */
    .final-scoreboard h4 {
        text-align: center;
        margin-bottom: 20px;
        color: #ff5555;
        font-size: 22px;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        border-bottom: 2px solid #ff5555;
        padding-bottom: 10px;
    }
    
    .final-scoreboard h4[style*="FIM DE JOGO - HP ZERO"] {
        color: #ff5555;
        border-color: #ff5555;
    }
    
    .final-scoreboard h4[style*="FIM DE JOGO - CARTAS ESGOTADAS"] {
        color: #fdcb6e;
        border-color: #fdcb6e;
    }
    
    .stats-section h5 {
        color: #fdcb6e;
        margin-bottom: 10px;
        font-size: 16px;
        border-left: 3px solid #fdcb6e;
        padding-left: 8px;
    }
    
    .score-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        padding: 6px 0;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
    }
    
    .score-row:last-child {
        border-bottom: none;
    }
    
    .score-label {
        color: #aaa;
        font-size: 14px;
        flex: 1;
    }
    
    .score-value {
        color: #fff;
        font-weight: bold;
        text-align: right;
        flex: 1;
    }
    
    .player-win {
        color: #00b894 !important;
    }
    
    .ia-win {
        color: #e17055 !important;
    }
    
    .draw {
        color: #fdcb6e !important;
    }
    
    .player-wins-count {
        color: #00b894;
        font-size: 16px;
        font-weight: bold;
    }
    
    .ia-wins-count {
        color: #e17055;
        font-size: 16px;
        font-weight: bold;
    }
    
    .hp-value {
        font-weight: bold;
        font-size: 15px;
    }
    
    .hp-value:first-child {
        color: #00b894;
    }
    
    .hp-value:last-child {
        color: #e17055;
    }
    
    /* Animações para vitória */
    .player-wins-count.highlight {
        animation: playerWinGlow 1.5s ease-in-out infinite;
    }
    
    @keyframes playerWinGlow {
        0% { text-shadow: 0 0 5px rgba(0, 184, 148, 0.5); }
        50% { text-shadow: 0 0 15px rgba(0, 184, 148, 0.8); }
        100% { text-shadow: 0 0 5px rgba(0, 184, 148, 0.5); }
    }
    
    /* Destaque para quando o jogador ganha */
    .score-value.player-win {
        animation: pulseWin 2s ease-in-out;
    }
    
    @keyframes pulseWin {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;

// Adicionar estilos ao documento
const gameOverStyleSheet = document.createElement('style');
gameOverStyleSheet.textContent = gameOverModalStyles;
document.head.appendChild(gameOverStyleSheet);

// ================================
// ADICIONAR FUNÇÃO PARA DESTACAR VITÓRIAS
// ================================

function highlightWinsInModal(winner) {
    // Pequeno delay para garantir que o modal foi renderizado
    setTimeout(() => {
        const playerWinsElement = document.querySelector('.player-wins-count');
        const iaWinsElement = document.querySelector('.ia-wins-count');
        
        if (winner === 'player' && playerWinsElement) {
            playerWinsElement.classList.add('highlight');
            
            // Destacar também o resultado da partida
            const winResultElement = document.querySelector('.score-value.player-win');
            if (winResultElement) {
                winResultElement.classList.add('highlight');
            }
        } else if (winner === 'ia' && iaWinsElement) {
            iaWinsElement.classList.add('highlight');
        }
    }, 300);
}
const modalWinsStyles = `
    .wins-player {
        color: #00b894;
        font-weight: bold;
        font-size: 1.1em;
    }
    
    .wins-ia {
        color: #e17055;
        font-weight: bold;
        font-size: 1.1em;
    }
    
    .wins-player.highlight {
        animation: playerWinPulse 1.5s infinite;
    }
    
    .wins-ia.highlight {
        animation: iaWinPulse 1.5s infinite;
    }
    
    @keyframes playerWinPulse {
        0% { color: #00b894; }
        50% { color: #00ff00; text-shadow: 0 0 10px rgba(0, 255, 0, 0.5); }
        100% { color: #00b894; }
    }
    
    @keyframes iaWinPulse {
        0% { color: #e17055; }
        50% { color: #ff5555; text-shadow: 0 0 10px rgba(255, 85, 85, 0.5); }
        100% { color: #e17055; }
    }
    
    .victory-update {
        background: rgba(0, 184, 148, 0.2);
        border: 2px solid #00b894;
        border-radius: 10px;
        padding: 10px;
        margin: 10px 0;
        text-align: center;
        animation: victoryGlow 2s ease-in-out;
    }
    
    @keyframes victoryGlow {
        0% { box-shadow: 0 0 0 0 rgba(0, 184, 148, 0.7); }
        70% { box-shadow: 0 0 0 15px rgba(0, 184, 148, 0); }
        100% { box-shadow: 0 0 0 0 rgba(0, 184, 148, 0); }
    }
`;

// Adicionar estilos ao documento
const modalWinsStyleSheet = document.createElement('style');
modalWinsStyleSheet.textContent = modalWinsStyles;
document.head.appendChild(modalWinsStyleSheet);

// ================================
// ADICIONAR VERIFICAÇÃO DE RECORDE
// ================================

function checkForNewRecord(winner) {
    const localStorageKey = 'cardBattleRecord';
    const currentRecord = localStorage.getItem(localStorageKey) || 0;
    
    if (winner === 'player') {
        const winStreak = gameState.playerWins;
        
        if (winStreak > currentRecord) {
            localStorage.setItem(localStorageKey, winStreak);
            
            // Mostrar notificação de novo recorde
            const recordElement = document.createElement('div');
            recordElement.className = 'record-notification';
            recordElement.innerHTML = `
                <i class="fas fa-trophy"></i>
                <span>NOVO RECORDE: ${winStreak} vitórias!</span>
                <i class="fas fa-trophy"></i>
            `;
            document.body.appendChild(recordElement);
            
            setTimeout(() => {
                recordElement.remove();
            }, 5000);
            
            return true;
        }
    }
    return false;
}


function showVictoryUpdateInModal(winner) {
    const modalContent = document.querySelector('.modal-content');
    if (!modalContent) return;
    
    // Remover notificação anterior se existir
    const existingUpdate = modalContent.querySelector('.victory-update');
    if (existingUpdate) {
        existingUpdate.remove();
    }
    
    // Adicionar notificação de atualização de vitória
    const victoryUpdateHTML = `
        <div class="victory-update">
            <h4>🎉 VITÓRIA REGISTRADA!</h4>
            <p>${winner === 'player' ? 'Você' : 'IA'} venceu esta partida!</p>
            <p><strong>Placar atual:</strong> Você ${gameState.playerWins} - ${gameState.iaWins} IA</p>
            <p><strong>Total de partidas:</strong> ${gameState.totalGames}</p>
        </div>
    `;
    
    // Inserir no início do modal
    modalContent.insertAdjacentHTML('afterbegin', victoryUpdateHTML);
    
    // Verificar se é um novo recorde
    if (winner === 'player') {
        const isNewRecord = checkForNewRecord(winner);
        if (isNewRecord) {
            const recordHTML = `
                <div class="victory-update" style="background: rgba(255, 215, 0, 0.2); border-color: gold;">
                    <h4>🏆 NOVO RECORDE PESSOAL!</h4>
                    <p>Você estabeleceu um novo recorde de ${gameState.playerWins} vitórias!</p>
                    <p><i class="fas fa-crown"></i> Parabéns!</p>
                </div>
            `;
            modalContent.insertAdjacentHTML('afterbegin', recordHTML);
        }
    }
}

// ================================
// ADICIONAR VERIFICAÇÃO EM playRound()
// ================================

// Modificar playRound para verificar HP antes de mostrar modal
function playRound() {
    if (!gameState.gameActive) {
        addBattleLog("O jogo ainda não começou!");
        return;
    }
    
    if (gameState.turn !== 'player') {
        addBattleLog("Aguarde sua vez!");
        return;
    }
    
    // Verificar se o jogador tem cartas para jogar
    const playerHasCards = gameState.playerDeck.length > 0 || 
                          gameState.playerHand.length > 0 ||
                          gameState.playerBoard.m1 !== null ||
                          gameState.playerBoard.m2 !== null;
    
    if (!playerHasCards) {
        addBattleLog("Você não tem mais cartas para jogar!", "warning");
        setTimeout(() => {
            endGameByCardExhaustion();
        }, 1000);
        return;
    }
    
    // Verificar se os decks estão esgotados
    if (checkForDeckExhaustion()) {
        return;
    }
    
    // Verificar se o jogador pode atacar/defender
    const canProceed = canAttackOrDefend('player');
    if (!canProceed.canProceed) {
        addBattleLog(canProceed.message, "warning");
        
        // Mostrar botão para passar turno se não pode jogar
        if (canProceed.message.includes("não tem cartas no tabuleiro")) {
            showPassTurnButton();
        }
        return;
    }

    savePreBattleStats();
    
    addBattleLog("=== RODADA " + gameState.roundCount + " ===", "round");
    addBattleLog(`Modo: Você (${gameState.playerMode.toUpperCase()}) vs IA (${gameState.iaMode.toUpperCase()})`, "info");
    
    updateBattlePanel();
    
    // Resetar flags
    gameState.lastBattleWinner = null;
    gameState.lastBattleDamage = 0;
    
    // Resolver batalha
    resolveNewBattleSystemCorrected();
    
    // Verificar fim de jogo por HP
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => {
            endGame(); // Só mostrará modal se HP for zero
        }, 1000);
        return;
    }
    
    gameState.roundCount++;
    const roundCountEl = document.getElementById('round-count');
    if (roundCountEl) roundCountEl.textContent = gameState.roundCount;
    
    // Jogador compra 2 cartas (se ainda tiver no deck)
    if (gameState.playerDeck.length > 0) {
        drawCards(2);
        
        // Verificar aviso de deck baixo
        checkLowDeckWarning();
    } else {
        addBattleLog("Seu deck está esgotado!", "warning");
    }
    
    // Verificar se acabaram as cartas DEPOIS de comprar
    if (checkForDeckExhaustion()) {
        return;
    }
    
    // Virar o turno
    gameState.turn = 'ia';
    updateTurnDisplay();
    
    // MOSTRAR BOTÃO "VEZ DA IA"
    showIATurnButton();
}

// ================================
// MODIFICAR A FUNÇÃO DE VERIFICAÇÃO NO COMBATE
// ================================

// Adicionar verificação no final do combate
function showFinalBattleResult(playerWins, iaWins, damageToPlayer, damageToIA) {
    const resultDiv = document.getElementById('round-result');
    
    let resultHTML = '';
    let roundWinner = null;
    
    // Determinar vencedor da RODADA
    if (playerWins > iaWins) {
        roundWinner = 'player';
        playWinRoundSound('player');
        resultHTML = `
            <div class="result-player-win">
                <i class="fas fa-trophy"></i>
                <h3>VOCÊ VENCEU A RODADA!</h3>
                <p>${playerWins} combate(s) vencidos</p>
                ${damageToIA > 0 ? `<div class="damage-amount">Dano causado: ${damageToIA}</div>` : ''}
                ${damageToPlayer > 0 ? `<div class="damage-suffered">Dano sofrido: ${damageToPlayer}</div>` : ''}
            </div>
        `;
    } else if (iaWins > playerWins) {
        roundWinner = 'ia';
        playWinRoundSound('ia');
        resultHTML = `
            <div class="result-ia-win">
                <i class="fas fa-robot"></i>
                <h3>IA VENCEU A RODADA</h3>
                <p>${iaWins} combate(s) vencidos</p>
                ${damageToPlayer > 0 ? `<div class="damage-amount">Dano causado: ${damageToPlayer}</div>` : ''}
                ${damageToIA > 0 ? `<div class="damage-suffered">Dano sofrido: ${damageToIA}</div>` : ''}
            </div>
        `;
    } else {
        resultHTML = `
            <div class="result-draw">
                <i class="fas fa-balance-scale"></i>
                <h3>EMPATE NA RODADA</h3>
                <p>${playerWins === 0 && iaWins === 0 ? 'Nenhum combate resolvido' : 'Combates equilibrados'}</p>
                ${damageToPlayer > 0 || damageToIA > 0 ? 
                    `<div class="damage-amount">Dano total: ${damageToPlayer + damageToIA}</div>` : ''}
            </div>
        `;
    }
    
    // ATUALIZAR BARRAS ESPECIAIS (SÓ SE HOUVER UM VENCEDOR)
    if (roundWinner && roundWinner === 'player' || roundWinner === 'ia') {
        updateSpecialBars(roundWinner);
    }
    
    if (resultDiv) {
        resultDiv.innerHTML = resultHTML;
        resultDiv.style.display = 'block';
        
        setTimeout(() => {
            resultDiv.style.display = 'none';
        }, 4000);
    }
    
    // Mostrar danos
    showDamageEffect('player', damageToPlayer);
    showDamageEffect('ia', damageToIA);
    
    // Verificar se o dano levou alguém a 0 HP
    if (damageToPlayer > 0 && gameState.playerHP <= 0) {
        setTimeout(() => {
            endGame();
        }, 1500);
    } else if (damageToIA > 0 && gameState.iaHP <= 0) {
        setTimeout(() => {
            endGame();
        }, 1500);
    }
}

function restartGame() {
    const gameOverModal = document.getElementById('game-over-modal');
    const magicTargetModal = document.getElementById('magic-target-modal');
    
    if (gameOverModal) gameOverModal.style.display = 'none';
    if (magicTargetModal) magicTargetModal.style.display = 'none';
    
    const startButtons = document.getElementById('start-buttons');
    const btnPlay = document.getElementById('btn-play');
    const btnDraw = document.getElementById('btn-draw');
    const battlePanel = document.getElementById('battle-panel');
    
    if (startButtons) startButtons.style.display = 'flex';
    if (btnPlay) btnPlay.style.display = 'none';
    if (btnDraw) btnDraw.style.display = 'none';
    if (battlePanel) battlePanel.style.display = 'none';
    
    resetGame();
}


// Adicione este CSS no final do arquivo, após todos os outros estilos
const endGameModalStyles = `
    .final-scoreboard {
        background: rgba(0, 0, 0, 0.7);
        border-radius: 10px;
        padding: 15px;
        margin-top: 15px;
        border: 1px solid #333;
    }
    
    .final-scoreboard h4 {
        color: #00b894;
        text-align: center;
        margin-bottom: 15px;
        font-size: 18px;
        border-bottom: 2px solid #00b894;
        padding-bottom: 8px;
    }
    
    .stats-section {
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px dashed #444;
    }
    
    .stats-section h5 {
        color: #fdcb6e;
        margin-bottom: 8px;
        font-size: 14px;
    }
    
    .stats-section:last-child {
        border-bottom: none;
        margin-bottom: 0;
    }
    
    .score-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 5px;
        font-size: 13px;
    }
    
    .score-label {
        color: #aaa;
        flex: 1;
    }
    
    .score-value {
        color: #fff;
        font-weight: bold;
        flex: 1;
        text-align: right;
    }
    
    .score-value.player-win {
        color: #00b894;
    }
    
    .score-value.ia-win {
        color: #e17055;
    }
    
    .score-value.draw {
        color: #fdcb6e;
    }
    
    .hp-player {
        color: #00b894;
    }
    
    .hp-ia {
        color: #e17055;
    }
    
    .modal-content {
        max-width: 600px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    @media (max-width: 768px) {
        .modal-content {
            width: 95%;
            padding: 15px;
        }
        
        .final-scoreboard {
            padding: 10px;
        }
        
        .score-row {
            flex-direction: column;
            margin-bottom: 8px;
        }
        
        .score-label {
            margin-bottom: 2px;
        }
        
        .score-value {
            text-align: left;
        }
    }
`;

// Adicionar estilos ao documento
const endGameStyleSheet = document.createElement('style');
endGameStyleSheet.textContent = endGameModalStyles;
document.head.appendChild(endGameStyleSheet);

// ================================
// ATUALIZAÇÃO DA INTERFACE
// ================================

function updateUI() {
    // Atualizar HP
    const playerHPEl = document.getElementById('player-hp');
    const iaHPEl = document.getElementById('ia-hp');
    const playerHPBar = document.getElementById('player-hp-bar');
    const iaHPBar = document.getElementById('ia-hp-bar');
    
    if (playerHPEl) playerHPEl.textContent = gameState.playerHP;
    if (iaHPEl) iaHPEl.textContent = gameState.iaHP;
    
    const playerHPPct = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHPPct = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHPBar) playerHPBar.style.width = `${playerHPPct}%`;
    if (iaHPBar) iaHPBar.style.width = `${iaHPPct}%`;

      
    
    // Renderizar slots do tabuleiro
    renderBoardSlot('p-slot-1', gameState.playerBoard.m1);
    renderBoardSlot('p-slot-2', gameState.playerBoard.m2);
    renderBoardSlot('p-slot-magic', gameState.playerBoard.magic);
    
    renderBoardSlot('ia-slot-1', gameState.iaBoard.m1);
    renderBoardSlot('ia-slot-2', gameState.iaBoard.m2);
    renderBoardSlot('ia-slot-magic', gameState.iaBoard.magic);

   
    updateBoardStatus();
   
    updatePlayButton();
}


// ================================
// BLOCO 4: MODIFICAÇÕES DAS FUNÇÕES ORIGINAIS
// ================================

// Modificar updateUI para usar sistema em tempo real
const originalUpdateUI = updateUI;
window.updateUI = function() {
    // Chamar função original
    originalUpdateUI.apply(this, arguments);
    
    // Atualizar interface em tempo real
    updateGameInterface();
    
    return;
};

// Modificar reduceWinnerPower para atualizar em tempo real
const originalReduceWinnerPower = reduceWinnerPower;
window.reduceWinnerPower = function(card, usedPower) {
    if (!card) return;
    
    // Registrar stats antes da redução
    const oldAtk = card.currentAtk || card.atk || 0;
    const oldDef = card.currentDef || card.def || 0;
    
    // Chamar função original
    const result = originalReduceWinnerPower.apply(this, arguments);
    
    // Calcular mudança
    const newAtk = card.currentAtk || card.atk || 0;
    const newDef = card.currentDef || card.def || 0;
    
    // Registrar mudança para exibição
    if (card.position === 'vertical') {
        card.powerChange = Math.floor(newAtk - oldAtk);
    } else {
        card.powerChange = Math.floor(newDef - oldDef);
    }
    
    return result;
};

// Modificar applyMagicEffect para atualizar em tempo real
const originalApplyMagicEffect = applyMagicEffect;
window.applyMagicEffect = function(magicCard, target) {
    // Registrar stats antes da magia
    if (target && target.includes('_')) {
        const targetSide = target.split('_')[0];
        const targetSlot = target.split('_')[1];
        const targetBoard = targetSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
        const targetCard = targetBoard[targetSlot];
        
        if (targetCard) {
            targetCard.preMagicStats = {
                atk: targetCard.currentAtk || targetCard.atk,
                def: targetCard.currentDef || targetCard.def
            };
        }
    }
    
    // Aplicar magia
    const result = originalApplyMagicEffect.apply(this, arguments);
    
    // Atualizar visualmente após magia
    setTimeout(() => {
        updateGameInterface();
    }, 100);
    
    return result;
};


// ================================
// BLOCO 5: ESTILOS PARA ANIMAÇÕES EM TEMPO REAL
// ================================

const realtimeStyles = `
/* Animações de dano e HP */
@keyframes floatDamage {
    0% {
        opacity: 1;
        transform: translateY(0);
    }
    100% {
        opacity: 0;
        transform: translateY(-50px);
    }
}

@keyframes fadeOutUp {
    0% {
        opacity: 1;
        transform: translateY(0);
    }
    100% {
        opacity: 0;
        transform: translateY(-30px);
    }
}

@keyframes hpBarDamage {
    0% {
        background-color: #ff5555;
    }
    50% {
        background-color: #ff5555;
    }
    100% {
        background-color: #00b894;
    }
}

@keyframes statChange {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.2);
    }
    100% {
        transform: scale(1);
    }
}

/* Classes para animações */
.hp-bar.damage-taken {
    animation: hpBarDamage 0.5s ease-in-out;
}

.stat-increased {
    color: #00ff00 !important;
}

.stat-decreased {
    color: #ff5555 !important;
}

.stat-changed {
    animation: statChange 0.5s ease-in-out;
}

.floating-damage {
    pointer-events: none;
    user-select: none;
}

.player-damage {
    left: 20px;
    top: 10px;
}

.ia-damage {
    right: 20px;
    top: 10px;
}

.power-change {
    pointer-events: none;
    user-select: none;
}

.power-change.increase {
    color: #00ff00;
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
}

.power-change.decrease {
    color: #ff5555;
    text-shadow: 0 0 5px rgba(255, 85, 85, 0.5);
}

/* Indicadores de estado atual */
.realtime-update {
    transition: all 0.3s ease;
}

.card-stats .stat-updating {
    animation: pulse 0.5s ease-in-out infinite;
}

@keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
}
`;

// Adicionar estilos ao documento
function addRealtimeStyles() {
    const realtimeStyleSheet = document.createElement('style');
    realtimeStyleSheet.textContent = realtimeStyles;
    document.head.appendChild(realtimeStyleSheet);
}


// ================================
// BLOCO 6: INICIALIZAÇÃO DO SISTEMA
// ================================

// Função principal de inicialização
function initRealtimeUpdateSystem() {
    console.log("Inicializando sistema de atualização em tempo real...");
    
    // Adicionar estilos
    addRealtimeStyles();
    
    // Inicializar variáveis de rastreamento
    if (!gameState.lastDamageToPlayer) gameState.lastDamageToPlayer = 0;
    if (!gameState.lastDamageToIA) gameState.lastDamageToIA = 0;
    
    // Melhorar funções de combate
    enhanceCombatFunctions();
    
    // Iniciar sistema quando o jogo começar
    const originalStartGame = startGame;
    window.startGame = function(whoStarts) {
        const result = originalStartGame.apply(this, arguments);
        
        // Iniciar atualizações em tempo real
        initRealtimeSystem();
        
        return result;
    };
    
    console.log("Sistema de atualização em tempo real pronto!");
}

// Inicializar quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar um pequeno delay para garantir que tudo esteja carregado
    setTimeout(initRealtimeUpdateSystem, 1000);
});

// ================================
// BLOCO 7: FUNÇÕES DE ATUALIZAÇÃO DE ESTADO
// ================================

// Atualizar estado do jogador
function updatePlayerState() {
    // Atualizar contagem de cartas
    updateHandCount();
    
    // Atualizar modo do jogador
    updatePlayerMode();
    
    // Atualizar botão de jogar
    updatePlayButton();
    
    // Atualizar interface visual
    updateGameInterface();
}

// Atualizar estado da IA
function updateIAState() {
    // Atualizar modo da IA
    updateIAMode();
    
    // Atualizar interface visual
    updateGameInterface();
}

// Atualizar estado do tabuleiro
function updateBoardState() {
    // Atualizar todas as cartas no tabuleiro
    updateCardStatsRealTime();
    
    // Atualizar modos
    updatePlayerMode();
    updateIAMode();
    
    // Atualizar painel de batalha
    updateBattlePanel();
}

// Atualizar estado completo do jogo
function updateCompleteGameState() {
    // Atualizar HP
    updateHpRealTime();
    
    // Atualizar cartas
    updateCardStatsRealTime();
    
    // Atualizar barras especiais
    updateSpecialBarsDisplay();
    
    // Atualizar decks
    updateDeckCount();
    
    // Atualizar placar
    updateScoreboard();
    
    // Atualizar log de batalha
    updateBattleLog();
    
    // Atualizar turno
    updateTurnDisplay();
}

// Função para forçar atualização imediata
function forceImmediateUpdate() {
    if (!gameState.gameActive) return;
    
    // Usar requestAnimationFrame para atualização suave
    requestAnimationFrame(() => {
        updateCompleteGameState();
    });
}

// Sistema de atualização por eventos
function setupEventBasedUpdates() {
    // Atualizar após cada ação do jogador
    const playerActions = ['playRound', 'drawCardsManual', 'selectFromHand', 'placeInSlot'];
    playerActions.forEach(actionName => {
        if (window[actionName]) {
            const originalAction = window[actionName];
            window[actionName] = function(...args) {
                const result = originalAction.apply(this, args);
                setTimeout(updatePlayerState, 50);
                return result;
            };
        }
    });
    
    // Atualizar após ações da IA
    const iaActions = ['iaPlay', 'iaTurnButton'];
    iaActions.forEach(actionName => {
        if (window[actionName]) {
            const originalAction = window[actionName];
            window[actionName] = function(...args) {
                const result = originalAction.apply(this, args);
                setTimeout(updateIAState, 50);
                return result;
            };
        }
    });
}

// Modificar funções de combate para usar sistema em tempo real
function enhanceCombatFunctions() {
    // Substituir resolveSingleCombat
    const originalResolveSingleCombat = resolveSingleCombat;
    window.resolveSingleCombat = function(playerCardData, iaCardData, playerAtkModifier, iaAtkModifier) {
        const result = originalResolveSingleCombat.apply(this, arguments);
        
        // Se houve dano, atualizar imediatamente
        if (result.damage > 0 && result.winner) {
            handleCombatDamage(result.winner, result.damage, result.winnerCard);
        }
        
        return result;
    };
}

// Inicializar sistema de combate melhorado
enhanceCombatFunctions();


// Adicionar ao estilo existente
const deckCountStyles = `
    .deck-count {
        position: absolute;
        top: 5px;
        right: 5px;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 3px 8px;
        border-radius: 10px;
        font-size: 11px;
        font-weight: bold;
        z-index: 10;
        border: 1px solid #444;
    }
    
    .deck-count.low-cards {
        background: rgba(255, 50, 50, 0.7);
        animation: pulse-warning 1.5s infinite;
    }
    
    @keyframes pulse-warning {
        0% { box-shadow: 0 0 0 0 rgba(255, 50, 50, 0.7); }
        70% { box-shadow: 0 0 0 5px rgba(255, 50, 50, 0); }
        100% { box-shadow: 0 0 0 0 rgba(255, 50, 50, 0); }
    }
    
    .player-hp-container, .ia-hp-container {
        position: relative;
    }
`;

// Adicionar ao documento
const deckCountStyleSheet = document.createElement('style');
deckCountStyleSheet.textContent = deckCountStyles;
document.head.appendChild(deckCountStyleSheet);

function renderBoardSlot(elementId, card) {
    const slot = document.getElementById(elementId);
    if (!slot) return;
    
    if (!card) {
        slot.innerHTML = `
            <div class="slot-label">${slot.classList.contains('magic-slot') ? 'Mágica' : 'Monstro'}</div>
            ${slot.classList.contains('active-slot') ? '<div class="slot-instruction">Clique para colocar</div>' : ''}
        `;
        return;
    }
    
    const isHorizontal = card.position === 'horizontal';
    const rotationClass = isHorizontal ? 'horizontal' : '';
    const isIAMonster = elementId.includes('ia-slot') && !elementId.includes('magic');
    
    slot.innerHTML = `
        <div class="card-container ${rotationClass} ${isIAMonster ? 'ia-card' : ''}">
            <img src="${card.img}" class="card-img" alt="${card.nome}">
            <div class="card-stats">
                <span class="atk-stat">
                    <i class="fas fa-sword"></i> ${Math.floor(card.currentAtk || card.atk || 0)}
                </span>
                <span class="def-stat">
                    <i class="fas fa-shield"></i> ${Math.floor(card.currentDef || card.def || 0)}
                </span>
            </div>
        </div>
        <div class="slot-label">${card.nome}</div>
    `;
    
    // Adicionar indicador de quem é a carta
    if (isIAMonster) {
        slot.querySelector('.card-container').classList.add('ia-card');
    }
}

function updateBoardStatus() {
    const playerStatus = document.getElementById('player-status');
    const iaStatus = document.getElementById('ia-status');
    
    if (playerStatus) {
        const modeText = gameState.playerMode === 'attack' ? 'Modo: ATAQUE' :
                        gameState.playerMode === 'defense' ? 'Modo: DEFESA' : 'Sem cartas';
        playerStatus.textContent = modeText;
    }
    
    if (iaStatus) {
        const modeText = gameState.iaMode === 'attack' ? 'Modo: ATAQUE' :
                        gameState.iaMode === 'defense' ? 'Modo: DEFESA' : 'Sem cartas';
        iaStatus.textContent = modeText;
    }
}

function updateTurnDisplay() {
    const indicator = document.getElementById('current-turn');
    if (!indicator) return;
    
    if (!gameState.turn) {
        indicator.textContent = "Escolha quem começa";
        return;
    }
    
    if (gameState.turn === 'player') {
        indicator.textContent = "SUA VEZ";
        indicator.style.color = "#00b894";
        indicator.innerHTML = `<i class="fas fa-user"></i> SUA VEZ`;
    } else {
        indicator.textContent = "VEZ DA IA";
        indicator.style.color = "#e17055";
        indicator.innerHTML = `<i class="fas fa-robot"></i> VEZ DA IA`;
    }
}

// ================================
// SISTEMA DE LOG DE BATALHA
// ================================

function addBattleLog(message, type = "info") {
    const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const logEntry = { time: timestamp, message, type };
    
    gameState.battleLog.push(logEntry);
    
    if (gameState.battleLog.length > 10) {
        gameState.battleLog.shift();
    }
    
    updateBattleLog();
}

function updateBattleLog() {
    const logDiv = document.getElementById('battle-log');
    if (!logDiv) return;
    
    logDiv.innerHTML = '';
    
    gameState.battleLog.forEach(entry => {
        const logElement = document.createElement('div');
        logElement.className = `log-entry log-${entry.type}`;
        logElement.innerHTML = `
            <span class="log-time">[${entry.time}]</span>
            <span class="log-message">${entry.message}</span>
        `;
        logDiv.appendChild(logElement);
    });
    
    logDiv.scrollTop = logDiv.scrollHeight;
}

function clearBattleLog() {
    gameState.battleLog = [];
    updateBattleLog();
}

// ================================
// FUNÇÕES AUXILIARES
// ================================

function toggleHandView() {
    const hand = document.getElementById('player-hand');
    if (!hand) return;
    
    hand.classList.toggle('expanded');
    
    if (hand.classList.contains('expanded')) {
        hand.style.height = '300px';
        hand.style.flexWrap = 'wrap';
    } else {
        hand.style.height = '160px';
        hand.style.flexWrap = 'nowrap';
    }
}

function discardCard() {
    if (gameState.selectedHandIndex === null) {
        addBattleLog("Selecione uma carta para descartar");
        return;
    }
    
    const card = gameState.playerHand[gameState.selectedHandIndex];
    gameState.playerHand.splice(gameState.selectedHandIndex, 1);
    gameState.selectedHandIndex = null;
    
    addBattleLog(`${card.nome} descartada`);
    
    renderHand();
    updateHandCount();
}

function checkForNewRecord(winner) {
    const localStorageKey = 'cardBattleRecord';
    const currentRecord = localStorage.getItem(localStorageKey) || 0;
    
    if (winner === 'player') {
        const winStreak = gameState.playerWins;
        
        if (winStreak > currentRecord) {
            localStorage.setItem(localStorageKey, winStreak);
            
            // Mostrar notificação de novo recorde
            const recordElement = document.createElement('div');
            recordElement.className = 'record-notification';
            recordElement.innerHTML = `
                <i class="fas fa-trophy"></i>
                <span>NOVO RECORDE: ${winStreak} vitórias!</span>
                <i class="fas fa-trophy"></i>
            `;
            document.body.appendChild(recordElement);
            
            setTimeout(() => {
                recordElement.remove();
            }, 5000);
            
            return true;
        }
    }
    return false;
}




//functions Mobile


// ================================
// INTEGRAÇÃO MOBILE
// ================================

// Tornar gameState global
window.gameState = gameState;

// Função para notificar o mobile sobre atualizações
function notifyMobileUpdate() {
    if (typeof onGameUpdate === 'function') {
        setTimeout(onGameUpdate, 0);
    }
    if (typeof updateMobileUI === 'function') {
        setTimeout(updateMobileUI, 0);
    }
}

// Sobrescrever funções principais para notificar mobile
const functionsToSync = [
    'updateUI', 'renderHand', 'updateTurnDisplay', 
    'updateBattlePanel', 'updatePlayerMode', 'updateIAMode',
    'updateScoreboard', 'updateHandCount', 'updateSpecialBarsDisplay'
];

functionsToSync.forEach(funcName => {
    if (window[funcName] && typeof window[funcName] === 'function') {
        const originalFunc = window[funcName];
        window[funcName] = function(...args) {
            const result = originalFunc.apply(this, args);
            notifyMobileUpdate();
            return result;
        };
    }
});

// Sobrescrever funções de ação para notificar mobile
const actionFunctions = [
    'playRound', 'drawCardsManual', 'passTurnToIA', 'iaTurnButton',
    'startGame', 'selectFromHand', 'placeInSlot'
];

actionFunctions.forEach(funcName => {
    if (window[funcName] && typeof window[funcName] === 'function') {
        const originalFunc = window[funcName];
        window[funcName] = function(...args) {
            const result = originalFunc.apply(this, args);
            // Pequeno delay para garantir que o estado foi atualizado
            setTimeout(notifyMobileUpdate, 100);
            return result;
        };
    }
});

console.log('Card Battle - Sistema principal carregado com integração mobile!');



// Novas funções Mobile

function savePreBattleStats() {
    // Salvar estatísticas antes da batalha
    gameState.preBattleStats = {
        player: {
            m1: gameState.playerBoard.m1 ? {
                nome: gameState.playerBoard.m1.nome,
                atk: gameState.playerBoard.m1.atk,
                def: gameState.playerBoard.m1.def,
                currentAtk: gameState.playerBoard.m1.currentAtk,
                currentDef: gameState.playerBoard.m1.currentDef,
                position: gameState.playerBoard.m1.position,
                img: gameState.playerBoard.m1.img
            } : null,
            m2: gameState.playerBoard.m2 ? {
                nome: gameState.playerBoard.m2.nome,
                atk: gameState.playerBoard.m2.atk,
                def: gameState.playerBoard.m2.def,
                currentAtk: gameState.playerBoard.m2.currentAtk,
                currentDef: gameState.playerBoard.m2.currentDef,
                position: gameState.playerBoard.m2.position,
                img: gameState.playerBoard.m2.img
            } : null
        },
        ia: {
            m1: gameState.iaBoard.m1 ? {
                nome: gameState.iaBoard.m1.nome,
                atk: gameState.iaBoard.m1.atk,
                def: gameState.iaBoard.m1.def,
                currentAtk: gameState.iaBoard.m1.currentAtk,
                currentDef: gameState.iaBoard.m1.currentDef,
                position: gameState.iaBoard.m1.position,
                img: gameState.iaBoard.m1.img
            } : null,
            m2: gameState.iaBoard.m2 ? {
                nome: gameState.iaBoard.m2.nome,
                atk: gameState.iaBoard.m2.atk,
                def: gameState.iaBoard.m2.def,
                currentAtk: gameState.iaBoard.m2.currentAtk,
                currentDef: gameState.iaBoard.m2.currentDef,
                position: gameState.iaBoard.m2.position,
                img: gameState.iaBoard.m2.img
            } : null
        }
    };
}

function getBattleResult() {
    // Comparar estatísticas antes e depois para determinar resultado
    const battleResult = {
        playerCards: [],
        iaCards: [],
        destroyedCards: [],
        damage: {
            player: 0,
            ia: 0
        },
        winner: null,
        round: gameState.roundCount
    };
    
    // Verificar cartas do jogador
    ['m1', 'm2'].forEach(slot => {
        const preCard = gameState.preBattleStats.player[slot];
        const currentCard = gameState.playerBoard[slot];
        
        if (preCard) {
            const cardResult = {
                nome: preCard.nome,
                img: preCard.img,
                position: preCard.position,
                destroyed: !currentCard,
                stats: {
                    before: {
                        atk: preCard.currentAtk || preCard.atk,
                        def: preCard.currentDef || preCard.def
                    },
                    after: currentCard ? {
                        atk: currentCard.currentAtk || currentCard.atk,
                        def: currentCard.currentDef || currentCard.def
                    } : null
                }
            };
            
            battleResult.playerCards.push(cardResult);
            
            if (!currentCard) {
                battleResult.destroyedCards.push({
                    nome: preCard.nome,
                    side: 'player'
                });
            }
        }
    });
    
    // Verificar cartas da IA
    ['m1', 'm2'].forEach(slot => {
        const preCard = gameState.preBattleStats.ia[slot];
        const currentCard = gameState.iaBoard[slot];
        
        if (preCard) {
            const cardResult = {
                nome: preCard.nome,
                img: preCard.img,
                position: preCard.position,
                destroyed: !currentCard,
                stats: {
                    before: {
                        atk: preCard.currentAtk || preCard.atk,
                        def: preCard.currentDef || preCard.def
                    },
                    after: currentCard ? {
                        atk: currentCard.currentAtk || currentCard.atk,
                        def: currentCard.currentDef || currentCard.def
                    } : null
                }
            };
            
            battleResult.iaCards.push(cardResult);
            
            if (!currentCard) {
                battleResult.destroyedCards.push({
                    nome: preCard.nome,
                    side: 'ia'
                });
            }
        }
    });
    
    // Calcular dano baseado na diferença de HP
    // (Para simplicidade, usaremos o dano registrado nos logs)
    return battleResult;
}






