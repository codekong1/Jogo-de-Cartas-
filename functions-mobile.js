// ============================================
// FUNÇÃO DE INICIALIZAÇÃO SEGURA DO JOGO
// ============================================

safeInitializeGame();

// Configurar para inicializar sempre que a página carregar
document.addEventListener('DOMContentLoaded', function() {
    safeInitializeGame();
    
    // Inicializar sistema de decks
    setTimeout(() => {
        if (typeof initializeCardSystem === 'function') {
            initializeCardSystem();
        }
    }, 1000);
});

function safeInitializeGame() {
    console.log("Inicialização segura do jogo...");
    
    // Garantir que gameState existe
    if (!window.gameState) {
        window.gameState = {};
    }
    
    // Inicializar variáveis essenciais
    gameState.playerHP = gameState.playerHP || 4000;
    gameState.iaHP = gameState.iaHP || 4000;
    gameState.roundCount = gameState.roundCount || 0;
    gameState.playerWins = gameState.playerWins || 0;
    gameState.iaWins = gameState.iaWins || 0;
    gameState.totalGames = gameState.totalGames || 0;
    
    // Inicializar arrays e objetos
    gameState.playerHand = gameState.playerHand || [];
    gameState.iaHand = gameState.iaHand || [];
    gameState.playerDeck = gameState.playerDeck || [];
    gameState.iaDeck = gameState.iaDeck || [];
    gameState.playerBoard = gameState.playerBoard || { m1: null, m2: null, magic: null };
    gameState.iaBoard = gameState.iaBoard || { m1: null, m2: null, magic: null };
    
    // Inicializar gameStats com destroyedCards
    if (!gameState.gameStats) {
        gameState.gameStats = {
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            playerMagicUsed: 0,
            iaMagicUsed: 0,
            duelsHistory: [],
            destroyedCards: {
                player: 0,
                ia: 0
            },
            destructionHistory: [],
            playerCardsDrawn: 0,
            iaCardsDrawn: 0
        };
    } else {
        // Garantir que destroyedCards existe dentro de gameStats
        if (!gameState.gameStats.destroyedCards) {
            gameState.gameStats.destroyedCards = {
                player: 0,
                ia: 0
            };
        }
    }
    
    console.log("Jogo inicializado com segurança!");
}

let combatState = {
    currentTurn: null,
    attacksThisTurn: [],
    lastCombatResult: null,
    pendingDamage: []
};

// ============================================
// FUNÇÕES PARA VERSÃO MOBILE
// ============================================

// Estado específico para mobile
let mobileGameState = {
    selectedHandIndex: null,
    selectedSlot: null,
    selectedPosition: null,
    selectedCard: null,
    isHandOpen: false,
    isLogOpen: false,
    isResultModalOpen: false,
    isPositionModalOpen: false,
    isStartModalOpen: true
};

let availableCommonCards = [];
let usedCardIds = new Set();

// Inicialização mobile
document.addEventListener('DOMContentLoaded', function() {
    // Iniciar modal de início
    showStartModal();
    
    // Configurar botões mobile
    setupMobileControls();
    
    // Atualizar interface mobile inicial
    updateMobileUI();
    
    console.log("Card Battle Mobile - Sistema carregado!");
});

document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de decks sem repetição carregado!");
    
    // Inicializar sistema de cartas
    initializeCardSystem();
    
    // Adicionar contadores de deck ao mobile UI
    setTimeout(() => {
        addDeckCountToMobileUI();
    }, 1500);
    
    // Iniciar monitoramento periódico dos decks
    setInterval(() => {
        if (gameState.gameActive) {
            monitorDecks();
        }
    }, 5000);
});

window.debugDecks = function() {
    console.log("=== DEBUG DECKS ===");
    console.log("Cartas disponíveis:", availableCommonCards.length);
    console.log("Cartas usadas:", Array.from(usedCardIds));
    console.log("Deck do Jogador:", gameState.playerDeck.length, "cartas");
    console.log("Deck da IA:", gameState.iaDeck.length, "cartas");
    console.log("Mão do Jogador:", gameState.playerHand.length, "cartas");
    console.log("Mão da IA:", gameState.iaHand.length, "cartas");
    console.log("===================");
};

window.drawTestCard = function(side) {
    const card = getRandomUniqueCard();
    if (card) {
        if (side === 'player') {
            gameState.playerHand.push(card);
            updateMobileHand();
            showCardDrawNotification(card, 'player');
        } else {
            gameState.iaHand.push(card);
            showCardDrawNotification(card, 'ia');
        }
        console.log(`${side} recebeu:`, card);
    }
};

function initializeCardSystem() {
    console.log("Inicializando sistema de cartas (28 por jogador)...");
    
    // Criar array com IDs de todas as cartas comuns (1-48)
    availableCommonCards = Array.from({length: 48}, (_, i) => i + 1);
    
    // Embaralhar cartas disponíveis
    shuffleArray(availableCommonCards);
    
    // Resetar cartas usadas
    usedCardIds = new Set();
    
    console.log(`Sistema de cartas inicializado: ${availableCommonCards.length} cartas disponíveis`);
}

function executeCombatRound() {
    console.log("=== INICIANDO RODADA DE COMBATE ===");
    
    if (!gameState.gameActive) {
        addBattleLog("Jogo não está ativo!", "warning");
        return;
    }
    
    // Verificar se há cartas para combater
    const playerHasCards = gameState.playerBoard.m1 || gameState.playerBoard.m2;
    const iaHasCards = gameState.iaBoard.m1 || gameState.iaBoard.m2;
    
    if (!playerHasCards || !iaHasCards) {
        addBattleLog("Não é possível combater: um dos jogadores não tem cartas!", "warning");
        return;
    }
    
    // Verificar combate 2×1
    const playerCardCount = (gameState.playerBoard.m1 ? 1 : 0) + (gameState.playerBoard.m2 ? 1 : 0);
    const iaCardCount = (gameState.iaBoard.m1 ? 1 : 0) + (gameState.iaBoard.m2 ? 1 : 0);
    
    // Resetar estado do combate
    combatState = {
        currentTurn: gameState.turn,
        attacksThisTurn: [],
        lastCombatResult: null,
        pendingDamage: []
    };
    
    // Incrementar contador de rodadas
    gameState.roundCount++;
    
    // Determinar quem começa atacando
    const startingPlayer = gameState.turn;
    console.log(`Quem começa atacando: ${startingPlayer}`);
    
    // Executar ataques na ordem
    if (startingPlayer === 'player') {
        executePlayerAttacks();
        setTimeout(() => {
            executeIAAttacks();
        }, 500);
    } else {
        executeIAAttacks();
        setTimeout(() => {
            executePlayerAttacks();
        }, 500);
    }
    
    // Processar resultados após todos os ataques
    setTimeout(() => {
        processCombatResults();
    }, 1000);
}

function safeExecuteCombat() {
    try {
        if (!canExecuteCombat()) {
            addBattleLog("Não é possível combater!", "warning");
            return;
        }
        
        executeCombatRound();
    } catch (error) {
        console.error("Erro durante o combate:", error);
        addBattleLog("Erro durante o combate!", "error");
        
        // Restaurar estado seguro
        gameState.gameActive = false;
        updateUI();
    }
}


function getSafeGameStats() {
    if (!window.gameState) {
        window.gameState = {};
    }
    
    if (!gameState.gameStats) {
        gameState.gameStats = {
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            playerMagicUsed: 0,
            iaMagicUsed: 0,
            duelsHistory: [],
            destroyedCards: {
                player: 0,
                ia: 0
            },
            destructionHistory: [],
            playerCardsDrawn: 0,
            iaCardsDrawn: 0
        };
    }
    
    return gameState.gameStats;
}

function canExecuteCombat() {
    // Verificar se as cartas existem e têm valores válidos
    const playerCards = Object.values(getPlayerCardsWithPositions())
        .filter(data => data.card)
        .map(data => data.card);
    
    const iaCards = Object.values(getIACardsWithPositions())
        .filter(data => data.card)
        .map(data => data.card);
    
    if (playerCards.length === 0 || iaCards.length === 0) {
        console.log("Não há cartas suficientes para combate");
        return false;
    }
    
    // Verificar se pelo menos uma carta tem ataque > 0
    const playerHasAttack = playerCards.some(card => (card.currentAtk || card.atk || 0) > 0);
    const iaHasAttack = iaCards.some(card => (card.currentAtk || card.atk || 0) > 0);
    
    if (!playerHasAttack && !iaHasAttack) {
        console.log("Nenhuma carta tem poder de ataque");
        return false;
    }
    
    return true;
}

function executePlayerAttacks() {
    console.log("Jogador atacando...");
    
    const playerCards = getPlayerCardsWithPositions();
    const iaCards = getIACardsWithPositions();
    
    // Converter objeto em array para usar forEach
    const playerCardsArray = Object.values(playerCards);
    const iaCardsArray = Object.values(iaCards);
    
    playerCardsArray.forEach(playerCardData => {
        if (!playerCardData.card || !canCardAttack(playerCardData.card)) {
            return;
        }
        
        const targetPosition = findAttackTargetForCard(playerCardData.position, iaCards);
        
        if (targetPosition && iaCards[targetPosition]) {
            executeSingleCombat(playerCardData, iaCards[targetPosition], 'player');
        } else {
            console.log(`Jogador ${playerCardData.position}: Sem alvo disponível`);
        }
    });
}

function executeIAAttacks() {
    console.log("IA atacando...");
    
    const playerCards = getPlayerCardsWithPositions();
    const iaCards = getIACardsWithPositions();
    
    // Converter objeto em array
    const iaCardsArray = Object.values(iaCards);
    
    iaCardsArray.forEach(iaCardData => {
        if (!iaCardData.card || !canCardAttack(iaCardData.card)) {
            return;
        }
        
        const targetPosition = findAttackTargetForCard(iaCardData.position, playerCards);
        
        if (targetPosition && playerCards[targetPosition]) {
            executeSingleCombat(iaCardData, playerCards[targetPosition], 'ia');
        } else {
            console.log(`IA ${iaCardData.position}: Sem alvo disponível`);
        }
    });
}

function convertCardsObjectToArray(cardsObject) {
    return Object.keys(cardsObject).map(position => {
        return {
            position: position,
            card: cardsObject[position].card,
            slot: cardsObject[position].slot
        };
    });
}

function findAttackTargetForCard(attackerPosition, opponentCards) {
    // opponentCards é um objeto com left e right
    if (attackerPosition === 'left' || attackerPosition === 'right') {
        // Regra: atacar carta na mesma posição se existir
        if (opponentCards[attackerPosition] && opponentCards[attackerPosition].card) {
            return attackerPosition;
        }
        
        // Regra especial: se não houver carta na mesma posição, pode atacar outra posição
        const otherPosition = attackerPosition === 'left' ? 'right' : 'left';
        if (opponentCards[otherPosition] && opponentCards[otherPosition].card) {
            return otherPosition;
        }
    }
    
    return null; // Nenhum alvo disponível
}

function canCardAttack(card) {
    const currentAtk = card.currentAtk || card.atk || 0;
    return currentAtk > 0;
}

function getPlayerCardsWithPositions() {
    return {
        left: { 
            position: 'left', 
            card: gameState.playerBoard.m1,
            slot: 'm1'
        },
        right: { 
            position: 'right', 
            card: gameState.playerBoard.m2,
            slot: 'm2'
        }
    };
}


function getIACardsWithPositions() {
    return {
        left: { 
            position: 'left', 
            card: gameState.iaBoard.m1,
            slot: 'm1'
        },
        right: { 
            position: 'right', 
            card: gameState.iaBoard.m2,
            slot: 'm2'
        }
    };
}

function executeSingleCombat(attackerData, defenderData, attackerSide) {
    const attacker = attackerData.card;
    const defender = defenderData.card;
    const defenderSide = attackerSide === 'player' ? 'ia' : 'player';
    
    console.log(`Combate: ${attackerSide.toUpperCase()} ${attacker.nome} vs ${defenderSide.toUpperCase()} ${defender.nome}`);
    
    // Obter valores atuais
    const attackerAtk = attacker.currentAtk || attacker.atk || 0;
    const attackerDef = attacker.currentDef || attacker.def || 0;
    const defenderAtk = defender.currentAtk || defender.atk || 0;
    const defenderDef = defender.currentDef || defender.def || 0;
    
    console.log(`Antes: Ataque ${attackerAtk}/${attackerDef} vs Defesa ${defenderAtk}/${defenderDef}`);
    
    let result = {
        attackerSide: attackerSide,
        defenderSide: defenderSide,
        attackerCard: attacker,
        defenderCard: defender,
        attackerPosition: attackerData.position,
        defenderPosition: defenderData.position,
        damageToDefender: 0,
        damageToAttacker: 0,
        defenderDestroyed: false,
        attackerDestroyed: false,
        specialBarGain: 0
    };
    
    // Aplicar regras de combate
    if (defenderDef > 0) {
        // CASO 1: Ataque contra Defesa
        result = executeAttackVsDefense(attacker, defender, result);
    } else {
        // CASO 2: Ataque contra Ataque (defesa = 0)
        result = executeAttackVsAttack(attacker, defender, result);
    }
    
    // Registrar o ataque
    combatState.attacksThisTurn.push(result);
    
    // Log detalhado
    logCombatResult(result);
    
    return result;
}



function executeAttackVsDefense(attacker, defender, result) {
    const attackerAtk = attacker.currentAtk || attacker.atk || 0;
    const defenderDef = defender.currentDef || defender.def || 0;
    
    // Calcular dano
    const damage = attackerAtk - defenderDef;
    
    if (damage > 0) {
        // Defesa zerada, ataque restante
        defender.currentDef = 0;
        attacker.currentAtk = damage;
        
        result.damageToDefender = defenderDef; // Defesa consumida
        result.message = `Defesa consumida (${defenderDef}), ataque restante: ${damage}`;
        
    } else if (damage === 0) {
        // Defesa igual ao ataque
        defender.currentDef = 0;
        attacker.currentAtk = 0;
        
        result.damageToDefender = defenderDef;
        result.message = `Empate perfeito! Defesa e ataque zerados`;
        
    } else {
        // Ataque insuficiente, defesa restante
        defender.currentDef = Math.abs(damage);
        attacker.currentAtk = 0;
        
        result.damageToAttacker = attackerAtk; // Ataque consumido
        result.message = `Ataque bloqueado! Defesa restante: ${defender.currentDef}`;
    }
    
    return result;
}


function executeAttackVsAttack(attacker, defender, result) {
    const attackerAtk = attacker.currentAtk || attacker.atk || 0;
    const defenderAtk = defender.currentAtk || defender.atk || 0;
    
    // Calcular ataque resultante
    const resultingAtk = attackerAtk - defenderAtk;
    
    if (resultingAtk > 0) {
        // Defensor destruído, atacante sobrevive
        result.defenderDestroyed = true;
        attacker.currentAtk = resultingAtk;
        defender.currentAtk = 0;
        
        result.damageToDefender = defenderAtk;
        result.specialBarGain = 25; // Adversário ganha 25%
        result.message = `Defensor destruído! Ataque restante: ${resultingAtk}`;
        
    } else if (resultingAtk === 0) {
        // Ambos destruídos
        result.defenderDestroyed = true;
        result.attackerDestroyed = true;
        attacker.currentAtk = 0;
        defender.currentAtk = 0;
        
        result.damageToDefender = defenderAtk;
        result.damageToAttacker = attackerAtk;
        result.specialBarGain = 25; // Ambos ganham 25%
        result.message = `Ambas destruídas!`;
        
    } else {
        // Atacante destruído, defensor sobrevive
        result.attackerDestroyed = true;
        defender.currentAtk = Math.abs(resultingAtk);
        attacker.currentAtk = 0;
        
        result.damageToAttacker = attackerAtk;
        result.specialBarGain = 25; // Adversário ganha 25%
        result.message = `Atacante destruído! Defensor restante: ${defender.currentAtk}`;
    }
    
    return result;
}


function logCombatResult(result) {
    const attackerName = result.attackerCard.nome;
    const defenderName = result.defenderCard.nome;
    const attackerAtk = result.attackerCard.currentAtk || result.attackerCard.atk || 0;
    const defenderAtk = result.defenderCard.currentAtk || result.defenderCard.atk || 0;
    
    console.log(`RESULTADO: ${attackerName} vs ${defenderName}`);
    console.log(`Mensagem: ${result.message}`);
    console.log(`Ataque final: ${attackerAtk}, Defesa final: ${defenderAtk}`);
    console.log(`Destruído? Atacante: ${result.attackerDestroyed}, Defensor: ${result.defenderDestroyed}`);
    console.log(`Ganho de barra especial: ${result.specialBarGain}%`);
}


function processCombatResults() {
    console.log("=== PROCESSANDO RESULTADOS DO COMBATE ===");
    
    // Coletar dano total ao HP
    let totalDamageToPlayer = 0;
    let totalDamageToIA = 0;
    
    // Coletar ganhos de barra especial
    let specialGainPlayer = 0;
    let specialGainIA = 0;
    
    // Processar cada ataque
    combatState.attacksThisTurn.forEach(result => {
        // Calcular dano ao HP
        if (result.defenderDestroyed && result.defenderSide === 'player') {
            totalDamageToPlayer += result.damageToDefender;
        }
        if (result.defenderDestroyed && result.defenderSide === 'ia') {
            totalDamageToIA += result.damageToDefender;
        }
        if (result.attackerDestroyed && result.attackerSide === 'player') {
            totalDamageToPlayer += result.damageToAttacker;
        }
        if (result.attackerDestroyed && result.attackerSide === 'ia') {
            totalDamageToIA += result.damageToAttacker;
        }
        
        // Calcular ganho de barra especial
        if (result.defenderDestroyed && result.specialBarGain > 0) {
            // Adversário ganha barra especial
            const gainer = result.attackerSide;
            if (gainer === 'player') {
                specialGainPlayer += result.specialBarGain;
            } else {
                specialGainIA += result.specialBarGain;
            }
        }
        
        if (result.attackerDestroyed && result.specialBarGain > 0) {
            // Adversário ganha barra especial
            const gainer = result.defenderSide;
            if (gainer === 'player') {
                specialGainPlayer += result.specialBarGain;
            } else {
                specialGainIA += result.specialBarGain;
            }
        }
    });
    
    // Aplicar dano ao HP
    if (totalDamageToPlayer > 0) {
        gameState.playerHP = Math.max(0, gameState.playerHP - totalDamageToPlayer);
        addBattleLog(`💥 Jogador sofreu ${totalDamageToPlayer} de dano!`, "hp_damage");
    }
    
    if (totalDamageToIA > 0) {
        gameState.iaHP = Math.max(0, gameState.iaHP - totalDamageToIA);
        addBattleLog(`💥 IA sofreu ${totalDamageToIA} de dano!`, "hp_damage");
    }
    
    // Aplicar ganho de barra especial
    if (specialGainPlayer > 0) {
        updateSpecialBar('player', specialGainPlayer);
        addBattleLog(`✨ Jogador ganhou +${specialGainPlayer}% barra especial!`, "special");
    }
    
    if (specialGainIA > 0) {
        updateSpecialBar('ia', specialGainIA);
        addBattleLog(`✨ IA ganhou +${specialGainIA}% barra especial!`, "ia_special");
    }
    
    // Remover cartas destruídas
    removeDestroyedCards();
    
    // Atualizar interface
    updateUI();
    updateMobileUI();
    updateMobileSpecialBars();
    
    // Verificar fim de jogo por HP
    checkGameEndByHP();
    
    // Trocar turno
    gameState.turn = gameState.turn === 'player' ? 'ia' : 'player';
    
    // Mostrar resultado detalhado
    showCombatResultModal();
    
    console.log(`Dano total: Jogador ${totalDamageToPlayer}, IA ${totalDamageToIA}`);
    console.log(`Ganho especial: Jogador ${specialGainPlayer}%, IA ${specialGainIA}%`);
}

function getRandomUniqueCard() {
    // Se não houver mais cartas disponíveis, retornar null
    if (availableCommonCards.length === 0) {
        console.log("Não há mais cartas disponíveis no baralho geral!");
        return null;
    }
    
    // Pegar a próxima carta do array embaralhado
    const cardId = availableCommonCards.shift();
    
    // Marcar como usada
    usedCardIds.add(cardId);
    
    // Criar objeto da carta
    const card = createCardObject(cardId);
    
    console.log(`Carta ${cardId} (${card.nome}) retirada do deck. Restam: ${availableCommonCards.length}`);
    
    return card;
}

function createCardObject(id) {
    // Aqui você pode ter suas próprias cartas configuradas
    // Por enquanto, usaremos um sistema básico
    const cardNames = [
        "Dragão Vermelho", "Guerreiro de Aço", "Mago Arcano", "Arqueiro Élfico",
        "Cavaleiro das Sombras", "Besta Mítica", "Golem de Pedra", "Fênix Renascida",
        "Titã do Trovão", "Sereia Encantadora", "Lobisomem Lunar", "Vampiro Noturno",
        "Ninja Silencioso", "Samurai Honorável", "Pirata dos Mares", "Gladiador Arena",
        "Feiticeira Poderosa", "Bruxo das Trevas", "Paladino Sagrado", "Clérigo Devoto",
        "Bárbaro Feroz", "Monge Zen", "Caçador de Recompensas", "Mercenário Implacável",
        "Alquimista Misterioso", "Engenheiro Genial", "Assassino Letal", "Espadachim Veloz",
        "Lanceiro Preciso", "Atirador de Elite", "Defensor Inquebrável", "Guardian Celestial",
        "Demônio Abissal", "Anjo Guardião", "Elemental do Fogo", "Elemental da Água",
        "Elemental da Terra", "Elemental do Ar", "Cavaleiro Dragão", "Mestre dos Espectros",
        "Necromante Sinistro", "Ilusionista Habilidoso", "Bardo Inspirador", "Druida da Natureza",
        "Xamã Tribal", "Invocador de Criaturas", "Cavaleiro Mecânico", "Robô de Combate"
    ];
    
    const nameIndex = (id - 1) % cardNames.length;
    
    return {
        id: id,
        nome: cardNames[nameIndex] || `Carta ${id}`,
        atk: Math.floor(Math.random() * 1000) + 500,
        def: Math.floor(Math.random() * 800) + 300,
        img: `img/card${id}.webp`,
        type: 'common',
        deckId: `card_${id}`,
        originalAtk: 0,
        originalDef: 0,
        currentAtk: 0,
        currentDef: 0
    };
}

// ============================================
// SISTEMA DE INÍCIO DO JOGO
// ============================================

if (typeof playSound === 'undefined') {
    console.log("Aguardando carregamento do sistema de áudio...");
    
    // Tentar carregar o sistema de áudio unificado
    const audioScript = document.createElement('script');
    audioScript.src = 'audio-unified.js';
    audioScript.async = false;
    document.head.appendChild(audioScript);
    
    // Aguardar carregamento
    audioScript.onload = function() {
        console.log("Sistema de áudio unificado carregado para mobile");
        setupMobileAudioControls();
    };
} else {
    setupMobileAudioControls();
}

function setupMobileAudioControls() {
    // Configurar botão de música mobile
    const musicToggle = document.querySelector('.music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', function() {
            if (typeof audioConfig !== 'undefined') {
                audioConfig.musicEnabled = !audioConfig.musicEnabled;
                audioConfig.sfxEnabled = !audioConfig.sfxEnabled;
                
                if (audioConfig.musicEnabled) {
                    if (typeof playBackgroundMusic === 'function') {
                        playBackgroundMusic();
                    }
                    musicToggle.innerHTML = '<i class="fas fa-music"></i><span>Som</span>';
                } else {
                    if (typeof stopBackgroundMusic === 'function') {
                        stopBackgroundMusic();
                    }
                    musicToggle.innerHTML = '<i class="fas fa-music-slash"></i><span>Som</span>';
                }
                
                if (typeof playClickSound === 'function') {
                    playClickSound();
                }
            }
        });
    }
}

window.playRound = safeExecuteCombat;

window.playRound = function() {
    console.log("Iniciando rodada com novo sistema de combate...");
    
    if (!gameState.gameActive) {
        addBattleLog("Jogo não está ativo!", "warning");
        return;
    }
    
    // Verificar se há cartas para combater
    const playerHasCards = gameState.playerBoard.m1 || gameState.playerBoard.m2;
    const iaHasCards = gameState.iaBoard.m1 || gameState.iaBoard.m2;
    
    if (!playerHasCards || !iaHasCards) {
        addBattleLog("Não é possível combater: um dos jogadores não tem cartas!", "warning");
        return;
    }
    
    // Executar rodada de combate
    executeCombatRound();
};


function getCardsByPosition(side) {
    if (side === 'player') {
        return {
            left: gameState.playerBoard.m1,
            right: gameState.playerBoard.m2
        };
    } else {
        return {
            left: gameState.iaBoard.m1,
            right: gameState.iaBoard.m2
        };
    }
}



function handleTwoVsOneCombat(twoCardsSide, oneCardSide) {
    console.log(`Combate especial 2×1: ${twoCardsSide} (2 cartas) vs ${oneCardSide} (1 carta)`);
    
    const twoCards = getCardsByPosition(twoCardsSide);
    const oneCardPos = getSingleCardPosition(oneCardSide);
    
    if (!oneCardPos) return;
    
    const oneCard = oneCardSide === 'player' ? 
        (oneCardPos === 'left' ? gameState.playerBoard.m1 : gameState.playerBoard.m2) :
        (oneCardPos === 'left' ? gameState.iaBoard.m1 : gameState.iaBoard.m2);
    
    // Converter objeto para array
    const attacks = Object.entries(twoCards)
        .filter(([position, card]) => card)
        .map(([position, card]) => ({
            card: card,
            position: position,
            side: twoCardsSide
        }));
    
    // Se não tiver exatamente 2 cartas, não é combate 2×1
    if (attacks.length !== 2) return null;
    
    // Executar ataques simultâneos
    let cumulativeDefenseDamage = 0;
    let cumulativeAttackDamage = 0;
    
    attacks.forEach((attack, index) => {
        if (index === 0) {
            // Primeiro ataque: contra defesa
            const defenderDef = oneCard.currentDef || oneCard.def || 0;
            const attackerAtk = attack.card.currentAtk || attack.card.atk || 0;
            
            const damage = attackerAtk - defenderDef;
            
            if (damage > 0) {
                oneCard.currentDef = 0;
                attack.card.currentAtk = damage;
                cumulativeDefenseDamage = defenderDef;
            } else {
                oneCard.currentDef = Math.abs(damage);
                attack.card.currentAtk = 0;
                cumulativeDefenseDamage = attackerAtk;
            }
        } else {
            // Segundo ataque: contra ataque
            const defenderAtk = oneCard.currentAtk || oneCard.atk || 0;
            const attackerAtk = attack.card.currentAtk || attack.card.atk || 0;
            
            const damage = attackerAtk - defenderAtk;
            
            if (damage > 0) {
                // Defensor destruído
                oneCard.currentAtk = 0;
                attack.card.currentAtk = damage;
                cumulativeAttackDamage = defenderAtk;
                
                // Registrar destruição
                combatState.pendingDamage.push({
                    side: oneCardSide,
                    amount: defenderAtk,
                    cardName: oneCard.nome
                });
            } else if (damage === 0) {
                // Ambos zerados
                oneCard.currentAtk = 0;
                attack.card.currentAtk = 0;
                cumulativeAttackDamage = defenderAtk;
            } else {
                // Atacante destruído
                oneCard.currentAtk = Math.abs(damage);
                attack.card.currentAtk = 0;
                
                // Registrar destruição
                combatState.pendingDamage.push({
                    side: twoCardsSide,
                    amount: attackerAtk,
                    cardName: attack.card.nome
                });
            }
        }
    });
    
    // Registrar resultado
    addBattleLog(`⚔️ Combate 2×1: ${attacks[0]?.card.nome} e ${attacks[1]?.card.nome} vs ${oneCard.nome}`, "battle");
    
    return {
        oneCard: oneCard,
        twoCards: attacks.map(a => a.card),
        defenseDamage: cumulativeDefenseDamage,
        attackDamage: cumulativeAttackDamage
    };
}


function getSingleCardPosition(side) {
    const cards = getCardsByPosition(side);
    
    const leftCard = cards.left;
    const rightCard = cards.right;
    
    if (leftCard && !rightCard) return 'left';
    if (!leftCard && rightCard) return 'right';
    
    return null;
}


document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de combate detalhado carregado!");
    
    // Adicionar botão de teste (opcional)
    setTimeout(() => {
        addTestCombatButton();
    }, 2000);
});

function checkGameEndByHP() {
    // Verificar se algum HP chegou a zero
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        gameState.gameActive = false;
        
        // Determinar vencedor baseado no HP
        let winner, title, message, icon;
        
        if (gameState.playerHP > gameState.iaHP) {
            winner = 'player';
            title = 'VITÓRIA!';
            message = `Você venceu! HP final: ${gameState.playerHP} vs ${gameState.iaHP}`;
            icon = '<i class="fas fa-trophy"></i>';
            
            // Adicionar medalha ao jogador
            addVictoryMedal('player');
            
        } else if (gameState.iaHP > gameState.playerHP) {
            winner = 'ia';
            title = 'DERROTA!';
            message = `IA venceu! HP final: ${gameState.iaHP} vs ${gameState.playerHP}`;
            icon = '<i class="fas fa-skull-crossbones"></i>';
            
            // Adicionar medalha à IA
            addVictoryMedal('ia');
            
        } else {
            winner = 'draw';
            title = 'EMPATE!';
            message = `Empate! Ambos com ${gameState.playerHP} HP`;
            icon = '<i class="fas fa-handshake"></i>';
        }
        
        // Atualizar placar
        if (winner === 'player') {
            gameState.playerWins = (gameState.playerWins || 0) + 1;
        } else if (winner === 'ia') {
            gameState.iaWins = (gameState.iaWins || 0) + 1;
        }
        gameState.totalGames = (gameState.totalGames || 0) + 1;
        
        // Mostrar modal detalhado
        setTimeout(() => {
            createDetailedGameOverModal(winner, title, message, icon, 'hp_zero');
        }, 2000);
        
        return true;
    }
    
    return false;
}

function checkDeckExhaustion() {
    // Verificar se algum jogador não tem mais cartas (deck + mão + tabuleiro)
    const playerHasCards = gameState.playerDeck.length > 0 || 
                          gameState.playerHand.length > 0 ||
                          gameState.playerBoard.m1 || 
                          gameState.playerBoard.m2;
    
    const iaHasCards = gameState.iaDeck.length > 0 || 
                      gameState.iaHand.length > 0 ||
                      gameState.iaBoard.m1 || 
                      gameState.iaBoard.m2;
    
    console.log("Verificando exaustão de deck:");
    console.log("- Jogador tem cartas?", playerHasCards);
    console.log("- IA tem cartas?", iaHasCards);
    console.log("- Deck Jogador:", gameState.playerDeck.length, "/28");
    console.log("- Mão Jogador:", gameState.playerHand.length);
    console.log("- Deck IA:", gameState.iaDeck.length, "/28");
    console.log("- Mão IA:", gameState.iaHand.length);
    
    // Se algum jogador não tem mais cartas EM LUGAR NENHUM
    if ((!playerHasCards || !iaHasCards) && gameState.gameActive && !gameState.gameEnded) {
        gameState.gameActive = false;
        gameState.gameEnded = true;
        
        console.log("Fim de jogo por esgotamento de cartas detectado!");
        
        // Pequeno delay para processar última destruição
        setTimeout(() => {
            determineDeckExhaustionWinner();
        }, 2000);
        
        return true;
    }
    
    return false;
}


document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de decks com 28 cartas carregado!");
    
    // Inicializar sistema de cartas
    initializeCardSystem();
    
    // Adicionar contadores de deck ao mobile UI
    setTimeout(() => {
        addDeckCountToMobileUI();
    }, 1500);
    
    // Iniciar monitoramento periódico dos decks
    setInterval(() => {
        if (gameState.gameActive) {
            monitorDecks();
            updateDeckCountDisplay();
        }
    }, 5000);
    
    // Botão para testar o sistema
    window.debugDecks = function() {
        console.log("=== DEBUG DECKS ===");
        console.log("Cartas disponíveis (geral):", availableCommonCards.length);
        console.log("Cartas usadas:", Array.from(usedCardIds).length);
        console.log("Deck do Jogador:", gameState.playerDeck.length, "/28 cartas");
        console.log("Deck da IA:", gameState.iaDeck.length, "/28 cartas");
        console.log("Mão do Jogador:", gameState.playerHand.length, "cartas");
        console.log("Mão da IA:", gameState.iaHand.length, "cartas");
        console.log("===================");
    };
});


function testCombatSystem() {
    console.log("=== TESTE DO SISTEMA DE COMBATE ===");
    
    // Criar cartas de teste
    const testPlayerCard = {
        nome: "Dragão de Teste",
        atk: 300,
        def: 200,
        currentAtk: 300,
        currentDef: 200,
        position: 'vertical'
    };
    
    const testIACard = {
        nome: "Guerreiro de Teste",
        atk: 250,
        def: 150,
        currentAtk: 250,
        currentDef: 150,
        position: 'vertical'
    };
    
    // Configurar teste
    gameState.playerBoard.m1 = testPlayerCard;
    gameState.iaBoard.m1 = testIACard;
    gameState.gameActive = true;
    gameState.turn = 'player';
    
    // Executar combate
    executeCombatRound();
    
    console.log("Teste concluído!");
}


function addTestCombatButton() {
    const testBtn = document.createElement('button');
    testBtn.innerHTML = '<i class="fas fa-fist-raised"></i> TEST';
    testBtn.style.cssText = `
        position: fixed;
        bottom: 140px;
        right: 10px;
        background: #9d4edd;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        z-index: 9999;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 10px rgba(157, 78, 221, 0.5);
    `;
    testBtn.onclick = testCombatSystem;
    document.body.appendChild(testBtn);
}

window.testCardDestruction = function(side) {
    if (side === 'player') {
        console.log("Teste: Destruindo carta do jogador");
        if (gameState.playerBoard.m1) {
            destroyCardWithReplacement('player', 'm1', gameState.playerBoard.m1);
        } else if (gameState.playerBoard.m2) {
            destroyCardWithReplacement('player', 'm2', gameState.playerBoard.m2);
        } else {
            console.log("Jogador não tem cartas no tabuleiro");
        }
    } else {
        console.log("Teste: Destruindo carta da IA");
        if (gameState.iaBoard.m1) {
            destroyCardWithReplacement('ia', 'm1', gameState.iaBoard.m1);
        } else if (gameState.iaBoard.m2) {
            destroyCardWithReplacement('ia', 'm2', gameState.iaBoard.m2);
        } else {
            console.log("IA não tem cartas no tabuleiro");
        }
    }
};

window.debugHands = function() {
    console.log("=== DEBUG MÃOS ===");
    console.log("Mão do Jogador:", gameState.playerHand.length, "cartas");
    gameState.playerHand.forEach((card, i) => {
        console.log(`  ${i+1}. ${card.nome} (ID: ${card.id})`);
    });
    console.log("Mão da IA:", gameState.iaHand.length, "cartas");
    gameState.iaHand.forEach((card, i) => {
        console.log(`  ${i+1}. ${card.nome} (ID: ${card.id})`);
    });
    console.log("==================");
};

function determineDeckExhaustionWinner() {
    // Determinar vencedor baseado no HP
    let winner, title, message, icon;
    
    if (gameState.playerHP > gameState.iaHP) {
        winner = 'player';
        title = 'VITÓRIA!';
        message = `Você venceu! HP final: ${gameState.playerHP} vs ${gameState.iaHP}`;
        icon = '<i class="fas fa-trophy"></i>';
        
        // Adicionar medalha
        addVictoryMedal('player');
        
    } else if (gameState.iaHP > gameState.playerHP) {
        winner = 'ia';
        title = 'DERROTA!';
        message = `IA venceu! HP final: ${gameState.iaHP} vs ${gameState.playerHP}`;
        icon = '<i class="fas fa-skull-crossbones"></i>';
        
        // Adicionar medalha
        addVictoryMedal('ia');
        
    } else {
        winner = 'draw';
        title = 'EMPATE!';
        message = `Empate! Ambos com ${gameState.playerHP} HP`;
        icon = '<i class="fas fa-handshake"></i>';
    }
    
    // Atualizar placar
    if (winner === 'player') {
        gameState.playerWins = (gameState.playerWins || 0) + 1;
    } else if (winner === 'ia') {
        gameState.iaWins = (gameState.iaWins || 0) + 1;
    }
    gameState.totalGames = (gameState.totalGames || 0) + 1;
    
    // Mostrar modal detalhado
    createDetailedGameOverModal(winner, title, message, icon, 'deck_exhaustion');
}

function updateMedalBadges() {
    // Remover medalhas existentes
    document.querySelectorAll('.victory-medal').forEach(el => el.remove());
    
    // Adicionar medalhas do jogador
    const playerHPBar = document.querySelector('.mobile-player-hp-bar');
    if (playerHPBar && gameState.victoryMedals?.player > 0) {
        for (let i = 0; i < Math.min(gameState.victoryMedals.player, 5); i++) {
            const medal = document.createElement('div');
            medal.className = 'victory-medal player-medal';
            medal.innerHTML = '<i class="fas fa-medal"></i>';
            medal.style.cssText = `
                position: absolute;
                bottom: -25px;
                left: ${i * 25 + 5}px;
                color: #ffd700;
                font-size: 20px;
                z-index: 100;
                text-shadow: 0 2px 5px rgba(0,0,0,0.5);
            `;
            playerHPBar.appendChild(medal);
        }
    }
    
    // Adicionar medalhas da IA
    const iaHPBar = document.querySelector('.mobile-ia-hp-bar');
    if (iaHPBar && gameState.victoryMedals?.ia > 0) {
        for (let i = 0; i < Math.min(gameState.victoryMedals.ia, 5); i++) {
            const medal = document.createElement('div');
            medal.className = 'victory-medal ia-medal';
            medal.innerHTML = '<i class="fas fa-medal"></i>';
            medal.style.cssText = `
                position: absolute;
                bottom: -25px;
                right: ${i * 25 + 5}px;
                color: #c0c0c0;
                font-size: 20px;
                z-index: 100;
                text-shadow: 0 2px 5px rgba(0,0,0,0.5);
            `;
            iaHPBar.appendChild(medal);
        }
    }
}


function updateVictoryMedalsDisplay() {
    // Atualizar no mobile UI
    const playerMedalElement = document.getElementById('player-medal-count');
    const iaMedalElement = document.getElementById('ia-medal-count');
    
    if (playerMedalElement) {
        playerMedalElement.textContent = gameState.victoryMedals?.player || 0;
    }
    
    if (iaMedalElement) {
        iaMedalElement.textContent = gameState.victoryMedals?.ia || 0;
    }
    
    // Atualizar medalhas visuais abaixo das barras de HP
    updateMedalBadges();
}


function addVictoryMedal(side) {
    if (!gameState.victoryMedals) {
        gameState.victoryMedals = {
            player: 0,
            ia: 0
        };
    }
    
    if (side === 'player') {
        gameState.victoryMedals.player++;
    } else if (side === 'ia') {
        gameState.victoryMedals.ia++;
    }
    
    // Atualizar visual das medalhas
    updateVictoryMedalsDisplay();
    
    console.log(`${side.toUpperCase()} ganhou uma medalha! Total:`, gameState.victoryMedals[side]);
}

function resolveDuel(playerCard, iaCard, side) {
    // Obter valores de ataque e defesa (usar current se disponível)
    const playerAtk = playerCard.currentAtk || playerCard.atk || 0;
    const playerDef = playerCard.currentDef || playerCard.def || 0;
    const iaAtk = iaCard.currentAtk || iaCard.atk || 0;
    const iaDef = iaCard.currentDef || iaCard.def || 0;
    
    console.log(`Duelo ${side}:`);
    console.log(`Jogador: ATK=${playerAtk}, DEF=${playerDef}`);
    console.log(`IA: ATK=${iaAtk}, DEF=${iaDef}`);
    
    // **NOVA LÓGICA: ATAQUE vs DEFESA**
    // O ataque do jogador causa dano à defesa da IA
    // O ataque da IA causa dano à defesa do jogador
    
    // Jogador ataca IA
    const damageToIADef = Math.min(playerAtk, iaDef);
    const remainingPlayerAtk = Math.max(0, playerAtk - iaDef);
    
    // IA ataca Jogador
    const damageToPlayerDef = Math.min(iaAtk, playerDef);
    const remainingIAAttack = Math.max(0, iaAtk - playerDef);
    
    // Calcular novos valores
    const newPlayerAtk = remainingPlayerAtk;
    const newPlayerDef = Math.max(0, playerDef - damageToPlayerDef);
    
    const newIAAttack = remainingIAAttack;
    const newIADef = Math.max(0, iaDef - damageToIADef);
    
    console.log(`Resultado:`);
    console.log(`Jogador: ATK=${newPlayerAtk} (era ${playerAtk}), DEF=${newPlayerDef} (era ${playerDef})`);
    console.log(`IA: ATK=${newIAAttack} (era ${iaAtk}), DEF=${newIADef} (era ${iaDef})`);
    
    return {
        side: side,
        playerCard: playerCard,
        iaCard: iaCard,
        playerAtk: playerAtk,
        playerDef: playerDef,
        iaAtk: iaAtk,
        iaDef: iaDef,
        damageToPlayer: damageToPlayerDef,
        damageToIA: damageToIADef,
        playerAfterStats: { atk: newPlayerAtk, def: newPlayerDef },
        iaAfterStats: { atk: newIAAttack, def: newIADef }
    };
}


function resolveCombinedDuel(playerCard, iaCards) {
    // Jogador tem 1 carta, IA tem 2 cartas
    const playerAtk = playerCard.currentAtk || playerCard.atk || 0;
    const playerDef = playerCard.currentDef || playerCard.def || 0;
    
    // Somar ataque das duas cartas da IA
    const ia1Atk = iaCards[0].currentAtk || iaCards[0].atk || 0;
    const ia1Def = iaCards[0].currentDef || iaCards[0].def || 0;
    const ia2Atk = iaCards[1].currentAtk || iaCards[1].atk || 0;
    const ia2Def = iaCards[1].currentDef || iaCards[1].def || 0;
    
    const totalIAAttack = ia1Atk + ia2Atk;
    
    console.log(`Duelo Combinado (IA 2 vs Jogador 1):`);
    console.log(`Jogador: ATK=${playerAtk}, DEF=${playerDef}`);
    console.log(`IA Total: ATK=${totalIAAttack} (${ia1Atk} + ${ia2Atk})`);
    
    // **NOVA LÓGICA: ATAQUE COMBINADO**
    // O ataque combinado da IA causa dano à defesa do jogador
    // O ataque do jogador causa dano à defesa de apenas UMA carta da IA (a que está do seu lado)
    
    // IA ataca com força combinada
    const damageToPlayerDef = Math.min(totalIAAttack, playerDef);
    const remainingIAAttack = Math.max(0, totalIAAttack - playerDef);
    
    // Jogador ataca apenas uma carta da IA (determinar qual baseado na posição)
    // Por simplificação, ataca a primeira carta
    const damageToIA1Def = Math.min(playerAtk, ia1Def);
    const remainingPlayerAtk = Math.max(0, playerAtk - ia1Def);
    
    // Distribuir o ataque restante da IA entre as duas cartas (75 para cada)
    const ia1RemainingAtk = Math.floor(remainingIAAttack / 2);
    const ia2RemainingAtk = remainingIAAttack - ia1RemainingAtk;
    
    // Calcular novos valores
    const newPlayerAtk = remainingPlayerAtk;
    const newPlayerDef = Math.max(0, playerDef - damageToPlayerDef);
    
    const newIA1Atk = ia1RemainingAtk;
    const newIA1Def = Math.max(0, ia1Def - damageToIA1Def);
    
    const newIA2Atk = ia2RemainingAtk;
    const newIA2Def = ia2Def; // Segunda carta não sofre dano de defesa
    
    console.log(`Resultado Combinado:`);
    console.log(`Jogador: ATK=${newPlayerAtk}, DEF=${newPlayerDef}`);
    console.log(`IA Carta 1: ATK=${newIA1Atk}, DEF=${newIA1Def}`);
    console.log(`IA Carta 2: ATK=${newIA2Atk}, DEF=${newIA2Def}`);
    
    return {
        type: 'combined_ia',
        playerCard: playerCard,
        iaCards: iaCards,
        playerAtk: playerAtk,
        playerDef: playerDef,
        totalIAAttack: totalIAAttack,
        damageToPlayer: damageToPlayerDef,
        damageToIA: damageToIA1Def,
        playerAfterStats: { atk: newPlayerAtk, def: newPlayerDef },
        iaLeftAfterStats: { atk: newIA1Atk, def: newIA1Def },
        iaRightAfterStats: { atk: newIA2Atk, def: newIA2Def }
    };
}


function resolveCombinedDuelForPlayer(iaCard, playerCards) {
    // IA tem 1 carta, Jogador tem 2 cartas
    const iaAtk = iaCard.currentAtk || iaCard.atk || 0;
    const iaDef = iaCard.currentDef || iaCard.def || 0;
    
    // Somar ataque das duas cartas do jogador
    const player1Atk = playerCards[0].currentAtk || playerCards[0].atk || 0;
    const player1Def = playerCards[0].currentDef || playerCards[0].def || 0;
    const player2Atk = playerCards[1].currentAtk || playerCards[1].atk || 0;
    const player2Def = playerCards[1].currentDef || playerCards[1].def || 0;
    
    const totalPlayerAttack = player1Atk + player2Atk;
    
    console.log(`Duelo Combinado (Jogador 2 vs IA 1):`);
    console.log(`IA: ATK=${iaAtk}, DEF=${iaDef}`);
    console.log(`Jogador Total: ATK=${totalPlayerAttack} (${player1Atk} + ${player2Atk})`);
    
    // Jogador ataca com força combinada
    const damageToIADef = Math.min(totalPlayerAttack, iaDef);
    const remainingPlayerAttack = Math.max(0, totalPlayerAttack - iaDef);
    
    // IA ataca apenas uma carta do jogador (determinar qual baseado na posição)
    // Por simplificação, ataca a primeira carta
    const damageToPlayer1Def = Math.min(iaAtk, player1Def);
    const remainingIAAttack = Math.max(0, iaAtk - player1Def);
    
    // Distribuir o ataque restante do jogador entre as duas cartas (75 para cada)
    const player1RemainingAtk = Math.floor(remainingPlayerAttack / 2);
    const player2RemainingAtk = remainingPlayerAttack - player1RemainingAtk;
    
    // Calcular novos valores
    const newIAAttack = remainingIAAttack;
    const newIADef = Math.max(0, iaDef - damageToIADef);
    
    const newPlayer1Atk = player1RemainingAtk;
    const newPlayer1Def = Math.max(0, player1Def - damageToPlayer1Def);
    
    const newPlayer2Atk = player2RemainingAtk;
    const newPlayer2Def = player2Def; // Segunda carta não sofre dano de defesa
    
    return {
        type: 'combined_player',
        iaCard: iaCard,
        playerCards: playerCards,
        iaAtk: iaAtk,
        iaDef: iaDef,
        totalPlayerAttack: totalPlayerAttack,
        damageToPlayer: damageToPlayer1Def,
        damageToIA: damageToIADef,
        iaAfterStats: { atk: newIAAttack, def: newIADef },
        playerLeftAfterStats: { atk: newPlayer1Atk, def: newPlayer1Def },
        playerRightAfterStats: { atk: newPlayer2Atk, def: newPlayer2Def }
    };
}

function updateCardStatsAfterBattle(card, newStats, side) {
    if (!card) return;
    
    // Guardar estatísticas anteriores para mostrar na interface
    card.previousAtk = card.currentAtk || card.atk;
    card.previousDef = card.currentDef || card.def;
    
    // Atualizar estatísticas atuais
    card.currentAtk = newStats.atk;
    card.currentDef = newStats.def;
    
    // Atualizar na interface mobile
    updateCardStatsInMobileUI(card, side);
    
    console.log(`${side} ${card.nome} atualizada: ATK=${card.currentAtk}, DEF=${card.currentDef}`);
}


function updateCardStatsInMobileUI(card, side) {
    // Encontrar o elemento correto no mobile UI
    let slotElement;
    
    if (side === 'player') {
        if (gameState.playerBoard.m1 === card) {
            slotElement = document.getElementById('mobile-player-slot-1');
        } else if (gameState.playerBoard.m2 === card) {
            slotElement = document.getElementById('mobile-player-slot-2');
        }
    } else if (side === 'ia') {
        if (gameState.iaBoard.m1 === card) {
            slotElement = document.getElementById('mobile-ia-slot-1');
        } else if (gameState.iaBoard.m2 === card) {
            slotElement = document.getElementById('mobile-ia-slot-2');
        }
    }
    
    if (slotElement) {
        // Atualizar os números abaixo da carta
        const statsOverlay = slotElement.querySelector('.card-stats-overlay');
        if (statsOverlay) {
            const atkElement = statsOverlay.querySelector('.atk-stat');
            const defElement = statsOverlay.querySelector('.def-stat');
            
            if (atkElement) atkElement.textContent = Math.floor(card.currentAtk);
            if (defElement) defElement.textContent = Math.floor(card.currentDef);
        }
        
        // Adicionar animação de atualização
        slotElement.classList.add('stats-updated');
        setTimeout(() => {
            slotElement.classList.remove('stats-updated');
        }, 1000);
    }
}


function checkAndRemoveDestroyedCards() {
    // Verificar cartas do jogador
    [gameState.playerBoard.m1, gameState.playerBoard.m2].forEach((card, index) => {
        if (card && card.currentAtk <= 0 && card.currentDef <= 0) {
            const slot = index === 0 ? 'm1' : 'm2';
            console.log(`💀 Carta do jogador destruída: ${card.nome} no slot ${slot}`);
            addBattleLog(`💀 SUA CARTA FOI DESTRUÍDA: ${card.nome}`, "destruction");
            
            // Marcar para remoção (será removida após animação)
            card.destroyed = true;
        }
    });
    
    // Verificar cartas da IA
    [gameState.iaBoard.m1, gameState.iaBoard.m2].forEach((card, index) => {
        if (card && card.currentAtk <= 0 && card.currentDef <= 0) {
            const slot = index === 0 ? 'm1' : 'm2';
            console.log(`💀 Carta da IA destruída: ${card.nome} no slot ${slot}`);
            addBattleLog(`💀 CARTA DA IA DESTRUÍDA: ${card.nome}`, "destruction");
            
            // Marcar para remoção (será removida após animação)
            card.destroyed = true;
        }
    });
}


function applyHPDamageFromDestroyedCards() {
    // Verificar cartas do jogador destruídas
    [gameState.playerBoard.m1, gameState.playerBoard.m2].forEach((card, index) => {
        if (card && card.destroyed) {
            const slot = index === 0 ? 'm1' : 'm2';
            const totalDamage = (card.originalAtk || card.atk) + (card.originalDef || card.def);
            
            console.log(`Jogador sofre ${totalDamage} de dano pela destruição de ${card.nome}`);
            gameState.playerHP = Math.max(0, gameState.playerHP - totalDamage);
            
            addBattleLog(`💥 Jogador sofreu ${totalDamage} de dano pela destruição de ${card.nome}`, "hp_damage");
            
            // Remover carta do tabuleiro após aplicar dano
            gameState.playerBoard[slot] = null;
            
            // Mostrar animação de dano no HP
            showDamageAnimation('player', totalDamage, slot === 'm1' ? 'left' : 'right');
        }
    });
    
    // Verificar cartas da IA destruídas
    [gameState.iaBoard.m1, gameState.iaBoard.m2].forEach((card, index) => {
        if (card && card.destroyed) {
            const slot = index === 0 ? 'm1' : 'm2';
            const totalDamage = (card.originalAtk || card.atk) + (card.originalDef || card.def);
            
            console.log(`IA sofre ${totalDamage} de dano pela destruição de ${card.nome}`);
            gameState.iaHP = Math.max(0, gameState.iaHP - totalDamage);
            
            addBattleLog(`💥 IA sofreu ${totalDamage} de dano pela destruição de ${card.nome}`, "hp_damage");
            
            // Remover carta do tabuleiro após aplicar dano
            gameState.iaBoard[slot] = null;
            
            // Mostrar animação de dano no HP
            showDamageAnimation('ia', totalDamage, slot === 'm1' ? 'left' : 'right');
        }
    });
}


function showDuelAnimations(battleResults) {
    battleResults.forEach(result => {
        if (result.type === 'combined_ia' || result.type === 'combined_player') {
            // Animação para duelos combinados
            showCombinedDuelAnimation(result);
        } else {
            // Animação para duelos normais
            showNormalDuelAnimation(result);
        }
    });
}



function showNormalDuelAnimation(battle) {
    const { side, playerCard, iaCard } = battle;
    
    // Determinar posições baseadas no lado
    let playerPosition, iaPosition;
    
    if (side === 'left') {
        playerPosition = 'player-left';
        iaPosition = 'ia-left';
    } else if (side === 'right') {
        playerPosition = 'player-right';
        iaPosition = 'ia-right';
    } else {
        playerPosition = 'player-center';
        iaPosition = 'ia-center';
    }
    
    // Criar elemento de animação
    const animationDiv = document.createElement('div');
    animationDiv.className = 'duel-animation';
    animationDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 25000;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 100px;
    `;
    
    animationDiv.innerHTML = `
        <div class="duel-card ${playerPosition}">
            <img src="${playerCard.img}" style="width: 100px; height: 140px; border-radius: 10px; border: 3px solid #00b894;">
            <div class="duel-stats" style="color: #00b894; font-weight: bold; text-align: center;">
                ATK: ${battle.playerAtk} → ${battle.playerAfterStats.atk}<br>
                DEF: ${battle.playerDef} → ${battle.playerAfterStats.def}
            </div>
        </div>
        <div class="vs-circle" style="
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #ff6b6b, #ffd93d);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: white;
            font-size: 1.2rem;
        ">
            VS
        </div>
        <div class="duel-card ${iaPosition}">
            <img src="${iaCard.img}" style="width: 100px; height: 140px; border-radius: 10px; border: 3px solid #e17055;">
            <div class="duel-stats" style="color: #e17055; font-weight: bold; text-align: center;">
                ATK: ${battle.iaAtk} → ${battle.iaAfterStats.atk}<br>
                DEF: ${battle.iaDef} → ${battle.iaAfterStats.def}
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').appendChild(animationDiv);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (animationDiv.parentNode) {
            animationDiv.remove();
        }
    }, 3000);
}



function showCombinedDuelAnimation(battle) {
    const animationDiv = document.createElement('div');
    animationDiv.className = 'combined-duel-animation';
    animationDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 25000;
        text-align: center;
        background: rgba(0,0,0,0.8);
        padding: 20px;
        border-radius: 20px;
        border: 3px solid #9d4edd;
    `;
    
    if (battle.type === 'combined_ia') {
        animationDiv.innerHTML = `
            <div style="color: #e17055; font-weight: bold; margin-bottom: 10px;">
                🤖 IA ATACA COM 2 CARTAS!
            </div>
            <div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 15px;">
                <div>
                    <img src="${battle.iaCards[0].img}" style="width: 80px; height: 112px; border-radius: 8px; border: 2px solid #e17055;">
                    <div style="color: #e17055; font-size: 0.8rem;">ATK: ${battle.iaLeftAfterStats.atk}</div>
                </div>
                <div style="align-self: center; font-size: 2rem; color: #ff6b6b;">+</div>
                <div>
                    <img src="${battle.iaCards[1].img}" style="width: 80px; height: 112px; border-radius: 8px; border: 2px solid #e17055;">
                    <div style="color: #e17055; font-size: 0.8rem;">ATK: ${battle.iaRightAfterStats.atk}</div>
                </div>
            </div>
            <div style="color: #00b894; font-weight: bold;">
                vs
            </div>
            <div style="margin-top: 10px;">
                <img src="${battle.playerCard.img}" style="width: 100px; height: 140px; border-radius: 10px; border: 3px solid #00b894;">
                <div style="color: #00b894;">ATK: ${battle.playerAfterStats.atk} | DEF: ${battle.playerAfterStats.def}</div>
            </div>
        `;
    } else {
        animationDiv.innerHTML = `
            <div style="color: #00b894; font-weight: bold; margin-bottom: 10px;">
                ⚔️ VOCÊ ATACA COM 2 CARTAS!
            </div>
            <div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 15px;">
                <div>
                    <img src="${battle.playerCards[0].img}" style="width: 80px; height: 112px; border-radius: 8px; border: 2px solid #00b894;">
                    <div style="color: #00b894; font-size: 0.8rem;">ATK: ${battle.playerLeftAfterStats.atk}</div>
                </div>
                <div style="align-self: center; font-size: 2rem; color: #4d96ff;">+</div>
                <div>
                    <img src="${battle.playerCards[1].img}" style="width: 80px; height: 112px; border-radius: 8px; border: 2px solid #00b894;">
                    <div style="color: #00b894; font-size: 0.8rem;">ATK: ${battle.playerRightAfterStats.atk}</div>
                </div>
            </div>
            <div style="color: #e17055; font-weight: bold;">
                vs
            </div>
            <div style="margin-top: 10px;">
                <img src="${battle.iaCard.img}" style="width: 100px; height: 140px; border-radius: 10px; border: 3px solid #e17055;">
                <div style="color: #e17055;">ATK: ${battle.iaAfterStats.atk} | DEF: ${battle.iaAfterStats.def}</div>
            </div>
        `;
    }
    
    document.getElementById('mobile-overlay').appendChild(animationDiv);
    
    // Remover após 4 segundos
    setTimeout(() => {
        if (animationDiv.parentNode) {
            animationDiv.remove();
        }
    }, 4000);
}


function addDuelAnimationStyles() {
    const styles = `
        /* Estilos para atualização de estatísticas */
        .stats-updated {
            animation: statsPulse 1s ease;
        }
        
        @keyframes statsPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        /* Posições para animações de duelo */
        .player-left {
            position: fixed;
            left: 20%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .player-right {
            position: fixed;
            right: 20%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .player-center {
            position: fixed;
            left: 30%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .ia-left {
            position: fixed;
            left: 20%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .ia-right {
            position: fixed;
            right: 20%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .ia-center {
            position: fixed;
            right: 30%;
            top: 50%;
            transform: translateY(-50%);
        }
        
        /* Para mobile */
        @media (max-width: 768px) {
            .player-left {
                left: 10%;
            }
            
            .player-right {
                right: 10%;
            }
            
            .player-center {
                left: 15%;
            }
            
            .ia-left {
                left: 10%;
            }
            
            .ia-right {
                right: 10%;
            }
            
            .ia-center {
                right: 15%;
            }
            
            .duel-animation {
                gap: 30px !important;
            }
            
            .duel-animation img {
                width: 60px !important;
                height: 84px !important;
            }
            
            .combined-duel-animation img {
                width: 60px !important;
                height: 84px !important;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// ============================================
// INICIALIZAÇÃO DO SISTEMA DE BATALHA
// ============================================

// Adicionar estilos quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addDuelAnimationStyles, 500);
    
    // Inicializar estatísticas atuais das cartas
    initializeCardCurrentStats();
});



document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de reposição de cartas na mão carregado!");
    
    // Adicionar estilos para cartas na mão
    addHandCardStyles();
    
    // Adicionar badge ao botão da mão
    setTimeout(() => {
        addHandToggleBadge();
    }, 1000);
});

function addHandToggleBadge() {
    const handToggle = document.querySelector('.hand-toggle');
    if (handToggle && !handToggle.querySelector('.count-badge')) {
        const badge = document.createElement('div');
        badge.className = 'count-badge';
        badge.textContent = '0';
        handToggle.style.position = 'relative';
        handToggle.appendChild(badge);
    }
}

function updateModalWithCardStats() {
    const stats = getSafeGameStats();
    
    const playerCardsDrawn = stats.playerCardsDrawn || 0;
    const iaCardsDrawn = stats.iaCardsDrawn || 0;
    const playerDestroyed = stats.destroyedCards?.player || 0;
    const iaDestroyed = stats.destroyedCards?.ia || 0;
    const playerDeckCount = Array.isArray(gameState.playerDeck) ? gameState.playerDeck.length : 0;
    const iaDeckCount = Array.isArray(gameState.iaDeck) ? gameState.iaDeck.length : 0;
    
    return `
        <div class="card-usage-section">
            <h3><i class="fas fa-cards"></i> USO DE CARTAS</h3>
            <div class="card-usage-stats">
                <div class="player-card-usage">
                    <div class="usage-title">VOCÊ USOU</div>
                    <div class="usage-numbers">
                        <div class="usage-item">
                            <span class="usage-label">Cartas do deck:</span>
                            <span class="usage-value">${playerCardsDrawn}/28</span>
                        </div>
                        <div class="usage-item">
                            <span class="usage-label">Destruídas:</span>
                            <span class="usage-value">${playerDestroyed}</span>
                        </div>
                        <div class="usage-item">
                            <span class="usage-label">Restam no deck:</span>
                            <span class="usage-value">${playerDeckCount}</span>
                        </div>
                    </div>
                </div>
                <div class="ia-card-usage">
                    <div class="usage-title">IA USOU</div>
                    <div class="usage-numbers">
                        <div class="usage-item">
                            <span class="usage-label">Cartas do deck:</span>
                            <span class="usage-value">${iaCardsDrawn}/28</span>
                        </div>
                        <div class="usage-item">
                            <span class="usage-label">Destruídas:</span>
                            <span class="usage-value">${iaDestroyed}</span>
                        </div>
                        <div class="usage-item">
                            <span class="usage-label">Restam no deck:</span>
                            <span class="usage-value">${iaDeckCount}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="deck-progress">
                <div class="progress-title">Progresso do seu deck:</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${Math.min((playerCardsDrawn / 28) * 100, 100)}%"></div>
                </div>
                <div class="progress-text">${playerCardsDrawn} de 28 cartas usadas</div>
            </div>
        </div>
    `;
}


gameState.preBattleStats = {
    player: { m1: null, m2: null },
    ia: { m1: null, m2: null }
};


function incrementDestroyedCardCount(side) {
    console.log("Incrementando contador de cartas destruídas para:", side);
    
    const stats = getSafeGameStats();
    
    if (side === 'player') {
        stats.destroyedCards.player = (stats.destroyedCards.player || 0) + 1;
        console.log(`Cartas do jogador destruídas: ${stats.destroyedCards.player}`);
    } else if (side === 'ia') {
        stats.destroyedCards.ia = (stats.destroyedCards.ia || 0) + 1;
        console.log(`Cartas da IA destruídas: ${stats.destroyedCards.ia}`);
    }
}


function registerMagicCardUse(side, magicCard) {
    const stats = getSafeGameStats();
    
    if (!stats.magicCardsUsed) {
        stats.magicCardsUsed = [];
    }
    
    stats.magicCardsUsed.push({
        side: side,
        card: magicCard,
        turn: gameState.roundCount || 0
    });
    
    if (side === 'player') {
        stats.playerMagicUsed = (stats.playerMagicUsed || 0) + 1;
    } else {
        stats.iaMagicUsed = (stats.iaMagicUsed || 0) + 1;
    }
}


function applyRuntimeFixes() {
    console.log("Aplicando correções em tempo de execução...");
    
    // Sobrescrever funções que acessam destroyedCards
    const originalFunctions = {};
    
    // Capturar função original se existir
    if (window.destroyCardWithReplacement) {
        originalFunctions.destroyCardWithReplacement = window.destroyCardWithReplacement;
        
        window.destroyCardWithReplacement = function(side, slot, card) {
            // Usar função segura para incrementar contador
            incrementDestroyedCardCount(side);
            
            // Chamar função original se existir
            if (originalFunctions.destroyCardWithReplacement) {
                return originalFunctions.destroyCardWithReplacement.call(this, side, slot, card);
            }
            
            // Fallback
            console.log(`Carta ${card?.nome} destruída no slot ${slot}`);
            return true;
        };
    }
    
    console.log("Correções aplicadas!");
}






function createDetailedGameOverModal(winner, title, message, icon, reason) {
    console.log("Criando modal de fim de jogo...");
    
    // Remover modal existente
    const existingModal = document.getElementById('detailed-game-over-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // **CORREÇÃO: Usar função segura para gameStats**
    const stats = ensureGameStats();
    
    // Coletar estatísticas com verificações seguras
    const playerMagicUsed = Array.isArray(stats.magicCardsUsed) ? 
        stats.magicCardsUsed.filter(m => m && m.side === 'player') : [];
    const iaMagicUsed = Array.isArray(stats.magicCardsUsed) ? 
        stats.magicCardsUsed.filter(m => m && m.side === 'ia') : [];
    
    const destructionHistory = Array.isArray(stats.destructionHistory) ? stats.destructionHistory : [];
    
    // Obter estatísticas de cartas
    const cardStatsHTML = updateModalWithCardStats();
    
    // Coletar contagem de cartas com verificações seguras
    const playerHandCount = Array.isArray(gameState.playerHand) ? gameState.playerHand.length : 0;
    const iaHandCount = Array.isArray(gameState.iaHand) ? gameState.iaHand.length : 0;
    
    const playerBoardCount = (gameState.playerBoard?.m1 ? 1 : 0) + (gameState.playerBoard?.m2 ? 1 : 0);
    const iaBoardCount = (gameState.iaBoard?.m1 ? 1 : 0) + (gameState.iaBoard?.m2 ? 1 : 0);
    
    // Garantir que medalhas existem
    if (!gameState.victoryMedals) {
        gameState.victoryMedals = { player: 0, ia: 0 };
    }
    
    console.log("Dados coletados para modal:", {
        stats,
        playerMagicUsed: playerMagicUsed.length,
        iaMagicUsed: iaMagicUsed.length,
        playerHandCount,
        iaHandCount
    });
    
    // Criar HTML do modal
    const modalHTML = `
        <div class="detailed-game-over-overlay" id="detailed-game-over-modal">
            <div class="detailed-game-over-modal">
                <!-- Cabeçalho fixo -->
                <div class="game-over-header ${winner}">
                    <div class="game-over-icon">
                        ${icon}
                    </div>
                    <div class="game-over-title">${title}</div>
                    <div class="game-over-message">${message}</div>
                    <div class="game-over-reason">
                        ${reason === 'hp_zero' ? 'Fim por HP zero' : 'Fim por esgotamento de cartas'}
                    </div>
                </div>
                
                <!-- Conteúdo com scroll -->
                <div class="game-over-content-scroll">
                    <!-- Resultado HP -->
                    <div class="hp-result-section">
                        <h3><i class="fas fa-heart"></i> RESULTADO FINAL DE HP</h3>
                        <div class="hp-final-display">
                            <div class="hp-final-player ${winner === 'player' ? 'winner-hp' : ''}">
                                <div class="hp-final-label">VOCÊ</div>
                                <div class="hp-final-value">${gameState.playerHP ?? 0} HP</div>
                                ${winner === 'player' ? '<div class="hp-winner-badge">🏆 VENCEDOR</div>' : ''}
                            </div>
                            <div class="hp-final-vs">VS</div>
                            <div class="hp-final-ia ${winner === 'ia' ? 'winner-hp' : ''}">
                                <div class="hp-final-label">IA</div>
                                <div class="hp-final-value">${gameState.iaHP ?? 0} HP</div>
                                ${winner === 'ia' ? '<div class="hp-winner-badge">🏆 VENCEDOR</div>' : ''}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Cartas Destruídas -->
                    <div class="destruction-section">
                        <h3><i class="fas fa-skull-crossbones"></i> CARTAS DESTRUÍDAS</h3>
                        <div class="destruction-stats">
                            <div class="destruction-player">
                                <div class="destruction-title">Suas cartas destruídas:</div>
                                <div class="destruction-count">${stats.destroyedCards?.player ?? 0}</div>
                            </div>
                            <div class="destruction-ia">
                                <div class="destruction-title">Cartas da IA destruídas:</div>
                                <div class="destruction-count">${stats.destroyedCards?.ia ?? 0}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Uso de Cartas -->
                    ${cardStatsHTML}
                    
                    <!-- Histórico de Duelos -->
                    <div class="duels-section">
                        <h3><i class="fas fa-swords"></i> HISTÓRICO DE DUELOS</h3>
                        <div class="duels-container" id="duels-history-container">
                            <!-- Duelos serão renderizados aqui -->
                        </div>
                    </div>
                    
                    <!-- Estatísticas Gerais -->
                    <div class="stats-section">
                        <h3><i class="fas fa-chart-bar"></i> ESTATÍSTICAS DA PARTIDA</h3>
                        <div class="stats-grid">
                            <div class="stat-item">
                                <div class="stat-label">Rodadas totais</div>
                                <div class="stat-value">${gameState.roundCount ?? 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Suas cartas usadas</div>
                                <div class="stat-value">${stats.playerCardsUsed ?? 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas IA usadas</div>
                                <div class="stat-value">${stats.iaCardsUsed ?? 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas em sua mão</div>
                                <div class="stat-value">${playerHandCount}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas na mão da IA</div>
                                <div class="stat-value">${iaHandCount}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas no tabuleiro</div>
                                <div class="stat-value">
                                    ${playerBoardCount} vs ${iaBoardCount}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Placar com Medalhas -->
                    <div class="scoreboard-section">
                        <h3><i class="fas fa-flag"></i> PLACAR GERAL</h3>
                        <div class="scoreboard-with-medals">
                            <div class="score-player">
                                <div class="score-header">
                                    <i class="fas fa-user"></i>
                                    <span class="score-label">VOCÊ</span>
                                </div>
                                <div class="score-value">${gameState.playerWins ?? 0}</div>
                                <div class="score-medals">
                                    ${gameState.victoryMedals.player > 0 ? 
                                        `<div class="medals-count">
                                            <i class="fas fa-medal" style="color: #ffd700;"></i>
                                            <span>${gameState.victoryMedals.player}</span>
                                        </div>` : 
                                        ''
                                    }
                                </div>
                            </div>
                            <div class="score-vs">VS</div>
                            <div class="score-ia">
                                <div class="score-header">
                                    <span class="score-label">IA</span>
                                    <i class="fas fa-robot"></i>
                                </div>
                                <div class="score-value">${gameState.iaWins ?? 0}</div>
                                <div class="score-medals">
                                    ${gameState.victoryMedals.ia > 0 ? 
                                        `<div class="medals-count">
                                            <i class="fas fa-medal" style="color: #c0c0c0;"></i>
                                            <span>${gameState.victoryMedals.ia}</span>
                                        </div>` : 
                                        ''
                                    }
                                </div>
                            </div>
                        </div>
                        <div class="total-games">Total de Partidas: ${gameState.totalGames ?? 0}</div>
                    </div>
                </div>
                
                <!-- Botões fixos -->
                <div class="game-over-buttons">
                    <button class="btn-new-game" onclick="restartGameWithNewDeck()">
                        <i class="fas fa-redo"></i> NOVA PARTIDA
                    </button>
                    <button class="btn-main-menu" onclick="goToMainMenu()">
                        <i class="fas fa-home"></i> MENU PRINCIPAL
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Renderizar histórico de duelos
    setTimeout(() => {
        renderDuelsHistory();
    }, 100);
    
    console.log("Modal de fim de jogo criado com sucesso!");
}

function safeInitializeGame() {
    console.log("Inicialização segura do jogo...");
    
    // Garantir que gameState existe
    if (!window.gameState) {
        window.gameState = {};
    }
    
    // Inicializar variáveis essenciais
    gameState.playerHP = gameState.playerHP || 4000;
    gameState.iaHP = gameState.iaHP || 4000;
    gameState.roundCount = gameState.roundCount || 0;
    gameState.playerWins = gameState.playerWins || 0;
    gameState.iaWins = gameState.iaWins || 0;
    gameState.totalGames = gameState.totalGames || 0;
    
    // Inicializar arrays e objetos
    gameState.playerHand = gameState.playerHand || [];
    gameState.iaHand = gameState.iaHand || [];
    gameState.playerDeck = gameState.playerDeck || [];
    gameState.iaDeck = gameState.iaDeck || [];
    gameState.playerBoard = gameState.playerBoard || { m1: null, m2: null, magic: null };
    gameState.iaBoard = gameState.iaBoard || { m1: null, m2: null, magic: null };
    
    // Inicializar gameStats
    if (!gameState.gameStats) {
        gameState.gameStats = {
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            playerMagicUsed: 0,
            iaMagicUsed: 0,
            duelsHistory: [],
            destroyedCards: {
                player: 0,
                ia: 0
            },
            destructionHistory: [],
            playerCardsDrawn: 0,
            iaCardsDrawn: 0
        };
    } else {
        // Garantir que destroyedCards existe dentro de gameStats
        if (!gameState.gameStats.destroyedCards) {
            gameState.gameStats.destroyedCards = {
                player: 0,
                ia: 0
            };
        }
    }
    
    // Inicializar medalhas
    if (!gameState.victoryMedals) {
        gameState.victoryMedals = {
            player: 0,
            ia: 0
        };
    }
    
    // Inicializar variáveis de dano
    gameState.lastDamageToPlayer = gameState.lastDamageToPlayer || 0;
    gameState.lastDamageToIA = gameState.lastDamageToIA || 0;
    gameState.lastPlayerCardName = gameState.lastPlayerCardName || '';
    gameState.lastIACardName = gameState.lastIACardName || '';
    
    console.log("Jogo inicializado com segurança!");
}

// ============================================
// EXECUTAR INICIALIZAÇÃO SEGURA
// ============================================

// Executar quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    safeInitializeGame();
    
    // Sobrescrever função startGame para usar inicialização segura
    const originalStartGame = startGame;
    window.startGame = function(whoStarts) {
        // Executar inicialização segura primeiro
        safeInitializeGame();
        
        // Chamar função original
        if (originalStartGame) {
            originalStartGame.call(this, whoStarts);
        } else {
            // Fallback
            gameState.gameActive = true;
            gameState.turn = whoStarts;
            updateUI();
            updateMobileUI();
        }
    };
});







// Executar quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log("Inicializando sistema de correções...");
    
    // Aplicar correções
    applyRuntimeFixes();
    
    // Garantir que gameState existe
    if (!window.gameState) {
        window.gameState = {};
    }
    
    // Garantir que gameStats existe
    ensureGameStats();
    
    console.log("Sistema de correções inicializado!");
    console.log("Estado atual do gameStats:", gameState.gameStats);
});



window.testGameStats = function() {
    console.log("=== TESTE DE gameStats ===");
    console.log("gameState existe?", !!window.gameState);
    console.log("gameStats existe?", !!gameState.gameStats);
    console.log("destroyedCards existe?", !!gameState.gameStats?.destroyedCards);
    console.log("destroyedCards.player:", gameState.gameStats?.destroyedCards?.player ?? "undefined");
    console.log("destroyedCards.ia:", gameState.gameStats?.destroyedCards?.ia ?? "undefined");
    
    // Testar incremento
    console.log("Testando incremento...");
    incrementDestroyedCardCount('player');
    incrementDestroyedCardCount('ia');
    
    console.log("Após incremento:");
    console.log("destroyedCards.player:", gameState.gameStats?.destroyedCards?.player);
    console.log("destroyedCards.ia:", gameState.gameStats?.destroyedCards?.ia);
    console.log("=========================");
};




function initializeCardCurrentStats() {
    // Garantir que todas as cartas tenham currentAtk e currentDef
    [gameState.playerBoard.m1, gameState.playerBoard.m2].forEach(card => {
        if (card) {
            if (!card.currentAtk) card.currentAtk = card.atk;
            if (!card.currentDef) card.currentDef = card.def;
            if (!card.originalAtk) card.originalAtk = card.atk;
            if (!card.originalDef) card.originalDef = card.def;
        }
    });
    
    [gameState.iaBoard.m1, gameState.iaBoard.m2].forEach(card => {
        if (card) {
            if (!card.currentAtk) card.currentAtk = card.atk;
            if (!card.currentDef) card.currentDef = card.def;
            if (!card.originalAtk) card.originalAtk = card.atk;
            if (!card.originalDef) card.originalDef = card.def;
        }
    });
}

// ============================================
// SOBRESCREVER FUNÇÕES EXISTENTES PARA USAR NOVA LÓGICA
// ============================================

// Sobrescrever a função playRound original
window.playRound = playRound;

// Sobrescrever a função updateMobileBoard para mostrar estatísticas atuais
const originalUpdateMobileBoard = updateMobileBoard;
window.updateMobileBoard = function() {
    originalUpdateMobileBoard();
    
    // Atualizar estatísticas atuais nas cartas do mobile
    [gameState.playerBoard.m1, gameState.playerBoard.m2].forEach((card, index) => {
        if (card) {
            const slotElement = document.getElementById(`mobile-player-slot-${index + 1}`);
            if (slotElement) {
                const statsOverlay = slotElement.querySelector('.card-stats-overlay');
                if (statsOverlay) {
                    const atkElement = statsOverlay.querySelector('.atk-stat');
                    const defElement = statsOverlay.querySelector('.def-stat');
                    
                    if (atkElement) atkElement.textContent = Math.floor(card.currentAtk || card.atk);
                    if (defElement) defElement.textContent = Math.floor(card.currentDef || card.def);
                }
            }
        }
    });
    
    [gameState.iaBoard.m1, gameState.iaBoard.m2].forEach((card, index) => {
        if (card) {
            const slotElement = document.getElementById(`mobile-ia-slot-${index + 1}`);
            if (slotElement) {
                const statsOverlay = slotElement.querySelector('.card-stats-overlay');
                if (statsOverlay) {
                    const atkElement = statsOverlay.querySelector('.atk-stat');
                    const defElement = statsOverlay.querySelector('.def-stat');
                    
                    if (atkElement) atkElement.textContent = Math.floor(card.currentAtk || card.atk);
                    if (defElement) defElement.textContent = Math.floor(card.currentDef || card.def);
                }
            }
        }
    });
};

console.log("Sistema de batalha com novas regras carregado!");

function showStartModal() {
    const startModal = document.getElementById('mobile-start-modal');
    if (startModal) {
        startModal.style.display = 'flex';
        startModal.style.opacity = '1';
        startModal.style.visibility = 'visible';
        mobileGameState.isStartModalOpen = true;
    }
}

function hideStartModal() {
    const startModal = document.getElementById('mobile-start-modal');
    if (startModal) {
        startModal.style.display = 'none';
        mobileGameState.isStartModalOpen = false;
    }
}

// Mostrar modal inicial quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que tudo carregou
    setTimeout(() => {
        showStartModal();
        
        // Configurar botões de início
        const playerStartBtn = document.querySelector('.player-start');
        const iaStartBtn = document.querySelector('.ia-start');
        
        if (playerStartBtn) {
            playerStartBtn.onclick = () => startGameMobile('player');
        }
        
        if (iaStartBtn) {
            iaStartBtn.onclick = () => startGameMobile('ia');
        }
    }, 500);
});

function startGameMobile(whoStarts) {
    console.log("Iniciando jogo mobile com sistema de reposição...");
    
    // 1. Garantir inicialização segura
    safeInitializeGame();
    
    // 2. Inicializar sistema de decks
    initializeCompleteDeckSystem();
    
    // 3. Iniciar jogo
    hideStartModal();
    
    // Chamar função principal
    if (typeof startGame === 'function') {
        startGame(whoStarts);
    } else {
        gameState.gameActive = true;
        gameState.turn = whoStarts;
    }
    
    // 4. Inicializar estado mobile
    mobileGameState.selectedHandIndex = null;
    mobileGameState.selectedSlot = null;
    mobileGameState.selectedPosition = null;
    mobileGameState.selectedCard = null;
    
    // 5. Atualizar interface
    updateMobileUI();
    updateDeckCountDisplay();
    
    // 6. Mostrar notificação inicial
    showMobileNotification(`Jogo iniciado! ${whoStarts === 'player' ? 'Você começa' : 'IA começa'}`);
    
    // 7. Tocar som
    if (typeof playSound === 'function') {
        playSound(whoStarts === 'player' ? 'player-turn' : 'ia-turn');
    }
    
    // 8. Se IA começa, mostrar botão
    if (whoStarts === 'ia') {
        setTimeout(() => {
            showMobileNotification("Clique em 'VEZ DA IA' para a IA jogar");
            showIATurnButtonMobile();
        }, 1500);
    }
    
    console.log("Jogo mobile iniciado com sistema de reposição de cartas!");
}


document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de reposição automática de cartas carregado!");
    
    // Inicializar sistema de cartas
    initializeCardSystem();
    
    // Adicionar contadores de deck ao mobile UI
    setTimeout(() => {
        addDeckCountToMobileUI();
    }, 1500);
    
    // Iniciar monitoramento periódico dos decks
    setInterval(() => {
        if (gameState.gameActive) {
            monitorDecks();
            updateDeckCountDisplay();
        }
    }, 3000); // Verificar a cada 3 segundos
    
    // Testar sistema (para debug)
    window.testRepositionSystem = function() {
        console.log("=== TESTE SISTEMA DE REPOSIÇÃO ===");
        console.log("Mão do jogador:", gameState.playerHand.length, "cartas");
        console.log("Deck do jogador:", gameState.playerDeck.length, "/28 cartas");
        
        if (gameState.playerDeck.length > 0) {
            console.log("Testando reposição automática...");
            drawCardFromDeckToHand('player');
        } else {
            console.log("Deck vazio! Não é possível testar.");
        }
    };
});

// ============================================
// INTERAÇÃO COM SLOTS
// ============================================

function selectSlot(slotNumber) {
    if (!gameState.gameActive || gameState.turn !== 'player') {
        showMobileNotification("Não é sua vez!");
        return;
    }
    
    // Verificar se slot está vazio
    const slotKey = slotNumber === 1 ? 'm1' : 'm2';
    if (gameState.playerBoard[slotKey]) {
        showMobileNotification("Slot já ocupado!");
        return;
    }
    
    // Verificar se já está selecionando posição
    if (mobileGameState.selectedSlot === slotNumber) {
        resetSelection();
        return;
    }
    
    // Armazenar slot selecionado
    mobileGameState.selectedSlot = slotNumber;
    
    // Remover seleção anterior de outros slots
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('slot-selected');
    });
    
    // Destacar slot selecionado
    const slotElement = document.getElementById(`mobile-player-slot-${slotNumber}`);
    if (slotElement) {
        slotElement.classList.add('slot-selected');
    }
    
    // Mostrar mão de cartas se tiver cartas disponíveis
    if (gameState.playerHand.length > 0) {
        showHandForSelection();
        showMobileNotification("Selecione uma carta da sua mão");
    } else {
        showMobileNotification("Sua mão está vazia! Compre cartas primeiro.");
        resetSelection();
    }
}

function resetSelection() {
    mobileGameState.selectedSlot = null;
    mobileGameState.selectedCard = null;
    
    document.querySelectorAll('.slot').forEach(slot => {
        slot.classList.remove('slot-selected');
    });
    
    // Fechar qualquer modal de seleção aberto
    if (document.getElementById('mobile-hand-overlay').classList.contains('active')) {
        toggleMobileHand();
    }
}

// ============================================
// SISTEMA DE SELEÇÃO DE CARTAS
// ============================================

function showHandForSelection() {
    // Garantir que a mão esteja visível
    const handOverlay = document.getElementById('mobile-hand-overlay');
    if (!handOverlay.classList.contains('active')) {
        toggleMobileHand();
    }
    
    // Atualizar cartas na mão
    updateMobileHand();
}

function updateMobileHand() {
    console.log("Atualizando mão do usuário...");
    console.log("Cartas na mão:", gameState.playerHand.length);
    console.log("Cartas:", gameState.playerHand.map(c => c.nome));
    
    const handContainer = document.getElementById('mobile-hand-cards');
    if (!handContainer) {
        console.error("Container da mão não encontrado!");
        return;
    }
    
    // Limpar container
    handContainer.innerHTML = '';
    
    if (gameState.playerHand.length === 0) {
        console.log("Mão vazia! Mostrando mensagem...");
        handContainer.innerHTML = `
            <div class="empty-hand-message">
                <i class="fas fa-hand"></i>
                <div class="empty-hand-text">Sua mão está vazia</div>
                <div class="empty-hand-subtext">Destrua cartas para receber novas</div>
            </div>
        `;
        return;
    }
    
    // Adicionar todas as cartas da mão
    gameState.playerHand.forEach((card, index) => {
        console.log(`Adicionando carta ${index}: ${card.nome}`);
        
        const cardElement = document.createElement('div');
        cardElement.className = `hand-card ${mobileGameState.selectedHandIndex === index ? 'selected' : ''}`;
        cardElement.dataset.index = index;
        
        // Verificar se é carta mágica
        const isMagic = card.type === 'magic';
        
        cardElement.innerHTML = `
            <img src="${card.img || 'img/default-card.webp'}" 
                 class="hand-card-img" 
                 alt="${card.nome}"
                 onerror="this.src='img/default-card.webp'">
            <div class="card-info-overlay">
                <div class="card-name-mobile">${card.nome}</div>
                ${!isMagic ? `
                    <div class="card-stats-mobile">
                        <span class="atk-stat">ATK: ${card.atk || 0}</span>
                        <span class="def-stat">DEF: ${card.def || 0}</span>
                    </div>
                ` : `
                    <div class="magic-indicator">MÁGICA</div>
                `}
            </div>
            ${mobileGameState.selectedHandIndex === index ? '<div class="selection-check"><i class="fas fa-check"></i></div>' : ''}
            ${index === gameState.playerHand.length - 1 ? '<div class="new-card-badge">NOVA</div>' : ''}
        `;
        
        cardElement.onclick = () => selectCardFromHand(index, card);
        handContainer.appendChild(cardElement);
    });
    
    // Atualizar contador
    updateHandCountDisplay();
    
    console.log("Mão atualizada com", gameState.playerHand.length, "cartas");
}

function selectCardFromHand(index, card) {

    //  if (typeof playCardPositionSound === 'function') {
    //    playCardPositionSound(position);
  //  }
    if (mobileGameState.selectedSlot === null) {
        showMobileNotification("Selecione um slot primeiro!");
        return;
    }
    
    mobileGameState.selectedHandIndex = index;
    mobileGameState.selectedCard = card;
    
    // Atualizar visual da mão
    updateMobileHand();
    
    // Fechar mão (opcional)
    toggleMobileHand();
    
    // Mostrar modal de posição se for carta comum
    if (card.type === 'common') {
        showPositionModal(card);
    } else {
        // Para cartas mágicas, colocar diretamente
        placeMagicCard(card);
    }
}

function showRoundDamageModal(damageData) {
    const { 
        damageToPlayer = 0, 
        damageToIA = 0,
        playerCardName = '',
        iaCardName = '',
        winner = null,
        destroyedCards = []
    } = damageData || {};
    
    // Criar ou atualizar modal
    if (!document.getElementById('mobile-round-damage-modal')) {
        createRoundDamageModal();
    }
    
    const modal = document.getElementById('mobile-round-damage-modal');
    if (!modal) return;
    
    // Atualizar conteúdo do modal
    updateRoundDamageModal(damageData);
    
    // Mostrar modal
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transition = 'opacity 0.3s ease';
    }, 10);
    
    // Auto-fechar após 4 segundos
    setTimeout(() => {
        closeRoundDamageModal();
    }, 4000);
}


function createRoundDamageModal() {
    // Obter valores do gameState ou usar valores padrão
    const damageToPlayer = gameState.lastDamageToPlayer || 0;
    const damageToIA = gameState.lastDamageToIA || 0;
    const playerCardName = gameState.lastPlayerCardName || '';
    const iaCardName = gameState.lastIACardName || '';
    
    const modalHTML = `
        <div class="mobile-round-damage-modal" id="mobile-round-damage-modal" style="display: none; opacity: 0;">
            <div class="round-damage-content">
                <div class="round-damage-header">
                    <div class="damage-icon">
                        <i class="fas fa-heart-crack"></i>
                    </div>
                    <h3 class="damage-title">RESULTADO DA RODADA</h3>
                    <div class="round-number">Rodada <span id="damage-round-number">${gameState.roundCount || 1}</span></div>
                </div>
                
                <div class="damage-stats-container">
                    <!-- Dano ao Jogador -->
                    <div class="damage-side player-damage-side">
                        <div class="damage-side-label">
                            <i class="fas fa-user"></i> VOCÊ
                        </div>
                        <div class="damage-amount ${damageToPlayer > 0 ? 'damage-suffered' : 'no-damage'}" id="player-damage-amount">
                            ${damageToPlayer > 0 ? `-${damageToPlayer} HP` : 'Sem dano'}
                        </div>
                        ${playerCardName ? `<div class="damage-card">${playerCardName}</div>` : ''}
                    </div>
                    
                    <!-- VS -->
                    <div class="damage-vs">
                        <div class="vs-circle">VS</div>
                    </div>
                    
                    <!-- Dano à IA -->
                    <div class="damage-side ia-damage-side">
                        <div class="damage-side-label">
                            <i class="fas fa-robot"></i> IA
                        </div>
                        <div class="damage-amount ${damageToIA > 0 ? 'damage-inflicted' : 'no-damage'}" id="ia-damage-amount">
                            ${damageToIA > 0 ? `-${damageToIA} HP` : 'Sem dano'}
                        </div>
                        ${iaCardName ? `<div class="damage-card">${iaCardName}</div>` : ''}
                    </div>
                </div>
                
                <div class="damage-summary" id="damage-summary-text">
                    <!-- Resumo será atualizado dinamicamente -->
                </div>
                
                <div class="hp-after-battle">
                    <div class="hp-bar-mini-container">
                        <div class="hp-label-mini">Seu HP:</div>
                        <div class="hp-bar-mini">
                            <div class="hp-fill-mini" id="damage-player-hp-mini"></div>
                        </div>
                        <div class="hp-value-mini" id="damage-player-hp-value">${gameState.playerHP || 4000}</div>
                    </div>
                    <div class="hp-bar-mini-container">
                        <div class="hp-label-mini">HP IA:</div>
                        <div class="hp-bar-mini">
                            <div class="hp-fill-mini ia-hp" id="damage-ia-hp-mini"></div>
                        </div>
                        <div class="hp-value-mini" id="damage-ia-hp-value">${gameState.iaHP || 4000}</div>
                    </div>
                </div>
                
                <button class="btn-damage-close" onclick="closeRoundDamageModal()">
                    <i class="fas fa-check"></i> OK
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente se houver
    const existingModal = document.getElementById('mobile-round-damage-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Inicializar variáveis no gameState se não existirem
    if (!gameState.lastDamageToPlayer) gameState.lastDamageToPlayer = 0;
    if (!gameState.lastDamageToIA) gameState.lastDamageToIA = 0;
    if (!gameState.lastPlayerCardName) gameState.lastPlayerCardName = '';
    if (!gameState.lastIACardName) gameState.lastIACardName = '';
}


function updateRoundDamageModal(damageData) {
    const {
        damageToPlayer = 0,
        damageToIA = 0,
        playerCardName = '',
        iaCardName = '',
        winner = null,
        destroyedCards = [],
        roundNumber = gameState.roundCount,
        battleType = ''
    } = damageData || {};
    
    // Atualizar números da rodada
    const roundNumberElement = document.getElementById('damage-round-number');
    if (roundNumberElement) {
        roundNumberElement.textContent = roundNumber;
    }
    
    // Atualizar danos
    const playerDamageElement = document.getElementById('player-damage-amount');
    const iaDamageElement = document.getElementById('ia-damage-amount');
    
    if (playerDamageElement) {
        playerDamageElement.textContent = damageToPlayer > 0 ? `-${damageToPlayer} HP` : 'Sem dano';
        playerDamageElement.className = damageToPlayer > 0 ? 'damage-amount damage-suffered' : 'damage-amount no-damage';
        
        // Adicionar indicador de destruição se a carta do jogador foi destruída
        if (destroyedCards.includes('player')) {
            playerDamageElement.innerHTML += `<span class="destroyed-indicator">💀 DESTRUÍDA</span>`;
        }
    }
    
    if (iaDamageElement) {
        iaDamageElement.textContent = damageToIA > 0 ? `-${damageToIA} HP` : 'Sem dano';
        iaDamageElement.className = damageToIA > 0 ? 'damage-amount damage-inflicted' : 'damage-amount no-damage';
        
        // Adicionar indicador de destruição se a carta da IA foi destruída
        if (destroyedCards.includes('ia')) {
            iaDamageElement.innerHTML += `<span class="destroyed-indicator">💀 DESTRUÍDA</span>`;
        }
    }
    
    // Atualizar resumo
    const summaryElement = document.getElementById('damage-summary-text');
    if (summaryElement) {
        let summary = '';
        
        if (battleType === "ataque_direto") {
            summary = "🎯 <strong>ATAQUE DIRETO BEM-SUCEDIDO!</strong>";
            if (winner === 'player') {
                summary += `<br>A IA não conseguiu defender!`;
            } else {
                summary += `<br>Você não conseguiu defender!`;
            }
        } else if (destroyedCards.length > 0) {
            if (destroyedCards.includes('player') && destroyedCards.includes('ia')) {
                summary = "💥 <strong>EMPATE DESTRUTIVO!</strong><br>Ambas as cartas foram destruídas!";
            } else if (destroyedCards.includes('player')) {
                summary = "💀 <strong>SUA CARTA FOI DESTRUÍDA!</strong>";
            } else if (destroyedCards.includes('ia')) {
                summary = "🎯 <strong>CARTA DA IA DESTRUÍDA!</strong>";
            }
        } else if (damageToPlayer > 0 && damageToIA > 0) {
            summary = "⚔️ <strong>COMBATE REALIZADO!</strong><br>Ambos sofreram danos!";
        } else if (damageToPlayer > 0) {
            summary = "🛡️ <strong>IA DEFENDEU COM SUCESSO!</strong>";
        } else if (damageToIA > 0) {
            summary = "⚔️ <strong>VOCÊ ATACOU COM SUCESSO!</strong>";
        } else {
            summary = "🛡️ <strong>DEFESA PERFEITA!</strong><br>Nenhum dano sofrido!";
        }
        
        // Adicionar indicador de vencedor
        if (winner === 'player') {
            summary += `<div class="winner-badge">🏆 VOCÊ VENCEU!</div>`;
        } else if (winner === 'ia') {
            summary += `<div class="winner-badge">🤖 IA VENCEU!</div>`;
        } else if (winner === 'draw') {
            summary += `<div class="winner-badge" style="background: linear-gradient(135deg, #fdcb6e, #e17055);">🤝 EMPATE!</div>`;
        }
        
        summaryElement.innerHTML = summary;
    }
    
    // Atualizar HP
    const playerHpValue = document.getElementById('damage-player-hp-value');
    const iaHpValue = document.getElementById('damage-ia-hp-value');
    const playerHpBar = document.getElementById('damage-player-hp-mini');
    const iaHpBar = document.getElementById('damage-ia-hp-mini');
    
    const playerHpPercent = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHpPercent = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHpValue) playerHpValue.textContent = gameState.playerHP;
    if (iaHpValue) iaHpValue.textContent = gameState.iaHP;
    if (playerHpBar) playerHpBar.style.width = `${playerHpPercent}%`;
    if (iaHpBar) iaHpBar.style.width = `${iaHpPercent}%`;
}

function closeRoundDamageModal() {
    const modal = document.getElementById('mobile-round-damage-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// ============================================
// SISTEMA DE POSICIONAMENTO DE CARTAS
// ============================================

function showPositionModal(card) {
    if (!card) return;
    
    mobileGameState.isPositionModalOpen = true;
    
    const positionOverlay = document.getElementById('position-overlay');
    if (!positionOverlay) {
        createPositionModal(card);
        return;
    }
    
    // Atualizar informações
    const cardName = positionOverlay.querySelector('.card-name');
    const cardImage = positionOverlay.querySelector('.card-image');
    const atkStat = positionOverlay.querySelector('.atk-value');
    const defStat = positionOverlay.querySelector('.def-value');
    
    if (cardName) cardName.textContent = card.nome;
    if (cardImage) cardImage.src = card.img;
    if (atkStat) atkStat.textContent = card.atk;
    if (defStat) defStat.textContent = card.def;
    
    // Atualizar contadores de limite
    updatePositionLimits();
    
    positionOverlay.classList.add('active');
}

function createPositionModal(card) {
    const modalHTML = `
        <div class="position-modal-content">
            <h3>Posicionar Carta</h3>
            
            <div class="position-card-preview">
                <img src="${card.img}" class="card-image" alt="${card.nome}">
                <div class="card-info">
                    <h4 class="card-name">${card.nome}</h4>
                    <div class="card-stats">
                        <div class="stat atk-stat">
                            <i class="fas fa-sword"></i>
                            <span class="stat-value atk-value">${card.atk}</span>
                        </div>
                        <div class="stat def-stat">
                            <i class="fas fa-shield"></i>
                            <span class="stat-value def-value">${card.def}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="position-limits">
                <div class="limit-info">
                    <span>ATAQUE:</span>
                    <span class="limit-value" id="mobile-atk-count">0/2</span>
                </div>
                <div class="limit-info">
                    <span>DEFESA:</span>
                    <span class="limit-value" id="mobile-def-count">0/1</span>
                </div>
            </div>
            
            <div class="position-options">
                <button class="position-btn attack-btn" onclick="setCardPosition('attack')" id="btn-mobile-attack">
                    <div class="position-icon">
                        <i class="fas fa-sword"></i>
                    </div>
                    <div class="position-details">
                        <span class="position-title">ATAQUE</span>
                        <small>Usa valor de ATK</small>
                    </div>
                </button>
                
                <button class="position-btn defense-btn" onclick="setCardPosition('defense')" id="btn-mobile-defense">
                    <div class="position-icon">
                        <i class="fas fa-shield"></i>
                    </div>
                    <div class="position-details">
                        <span class="position-title">DEFESA</span>
                        <small>Usa valor de DEF</small>
                    </div>
                </button>
            </div>
            
            <button class="btn-cancel" onclick="cancelPosition()">
                <i class="fas fa-times"></i> Cancelar
            </button>
        </div>
    `;
    
    const overlay = document.createElement('div');
    overlay.className = 'position-overlay';
    overlay.id = 'position-overlay';
    overlay.innerHTML = modalHTML;
    document.getElementById('mobile-overlay').appendChild(overlay);
    
    overlay.classList.add('active');
    updatePositionLimits();
}

function updatePositionLimits() {
    const playerAttackCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const playerDefenseCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    const atkCount = document.getElementById('mobile-atk-count');
    const defCount = document.getElementById('mobile-def-count');
    const attackBtn = document.getElementById('btn-mobile-attack');
    const defenseBtn = document.getElementById('btn-mobile-defense');
    
    if (atkCount) atkCount.textContent = `${playerAttackCards}/2`;
    if (defCount) defCount.textContent = `${playerDefenseCards}/1`;
    
    // Desabilitar botões se limite atingido
    if (attackBtn) {
        attackBtn.disabled = playerAttackCards >= 2;
        if (attackBtn.disabled) {
            attackBtn.innerHTML = `
                <div class="position-icon">
                    <i class="fas fa-ban"></i>
                </div>
                <div class="position-details">
                    <span class="position-title">LIMITE ATINGIDO</span>
                    <small>Máximo: 2 cartas</small>
                </div>
            `;
        }
    }
    
    if (defenseBtn) {
        defenseBtn.disabled = playerDefenseCards >= 1;
        if (defenseBtn.disabled) {
            defenseBtn.innerHTML = `
                <div class="position-icon">
                    <i class="fas fa-ban"></i>
                </div>
                <div class="position-details">
                    <span class="position-title">LIMITE ATINGIDO</span>
                    <small>Máximo: 1 carta</small>
                </div>
            `;
        }
    }
}

function setCardPosition(position) {
    if (!mobileGameState.selectedCard || mobileGameState.selectedSlot === null) {
        showMobileNotification("Selecione uma carta e um slot primeiro!");
        return;
    }

    function drawCardFromDeckToHand(side) {
    console.log(`=== TENTANDO REPOR CARTA NA MÃO (${side}) ===`);
    
    const deck = side === 'player' ? gameState.playerDeck : gameState.iaDeck;
    const hand = side === 'player' ? gameState.playerHand : gameState.iaHand;
    
    // Verificar se há cartas no deck
    if (!Array.isArray(deck) || deck.length === 0) {
        console.log(`${side}: Deck vazio! Não é possível repor carta.`);
        
        if (side === 'player') {
            gameState.playerDeckExhausted = true;
            showNoCardsNotification('player');
        } else {
            gameState.iaDeckExhausted = true;
        }
        
        return null;
    }
    
    // Pegar próxima carta do deck
    const newCard = deck.shift();
    
    // Inicializar estatísticas da carta
    initializeCardStats(newCard);
    
    // Adicionar à mão
    hand.push(newCard);
    
    // Atualizar estatísticas
    if (side === 'player') {
        if (gameState.gameStats) {
            gameState.gameStats.playerCardsDrawn = (gameState.gameStats.playerCardsDrawn || 0) + 1;
        }
        
        console.log(`Jogador recebeu: ${newCard.nome} (ID: ${newCard.id})`);
        console.log(`Deck restante: ${deck.length}/28 cartas`);
        console.log(`Mão agora: ${hand.length} cartas`);
        
        // Mostrar notificação visual
        showCardDrawNotification(newCard, 'player');
        
        // **CRÍTICO: Atualizar visual da mão IMEDIATAMENTE**
        setTimeout(() => {
            updateMobileHand();
            
            // Se a mão não estiver aberta, mostrar temporariamente
            if (!mobileGameState.isHandOpen && hand.length > 0) {
                setTimeout(() => {
                    toggleMobileHand();
                    // Fechar após 3 segundos
                    setTimeout(() => {
                        if (mobileGameState.isHandOpen) {
                            toggleMobileHand();
                        }
                    }, 3000);
                }, 500);
            }
        }, 100);
        
    } else {
        // Para IA
        if (gameState.gameStats) {
            gameState.gameStats.iaCardsDrawn = (gameState.gameStats.iaCardsDrawn || 0) + 1;
        }
        console.log(`IA recebeu: ${newCard.nome}`);
    }
    
    // Atualizar contador de deck no UI
    updateDeckCountDisplay();
    
    return newCard;
}
    
    const card = mobileGameState.selectedCard;
    const slotNumber = mobileGameState.selectedSlot;
    const slotKey = slotNumber === 1 ? 'm1' : 'm2';
    
    // Verificar limites
    const playerAttackCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'vertical').length;
    const playerDefenseCards = [gameState.playerBoard.m1, gameState.playerBoard.m2]
        .filter(c => c && c.position === 'horizontal').length;
    
    if (position === 'attack' && playerAttackCards >= 2) {
        showMobileNotification("Limite de cartas de ataque atingido (máximo: 2)!");
        return;
    }
    
    if (position === 'defense' && playerDefenseCards >= 1) {
        showMobileNotification("Limite de cartas de defesa atingido (máximo: 1)!");
        return;
    }
    
    // Definir posição
    card.position = position === 'attack' ? 'vertical' : 'horizontal';
    
    // Remover da mão
    const handIndex = gameState.playerHand.indexOf(card);
    if (handIndex > -1) {
        gameState.playerHand.splice(handIndex, 1);
    }
    
    // Colocar no tabuleiro
    gameState.playerBoard[slotKey] = card;
    
    // **NOVO: IMPORTANTE - Contar carta usada**
    if (gameState.gameStats) {
        gameState.gameStats.playerCardsUsed = (gameState.gameStats.playerCardsUsed || 0) + 1;
    }
    
    // Tocar som
    if (typeof playCardPositionSound === 'function') {
        playCardPositionSound(position === 'attack' ? 'vertical' : 'horizontal');
    } else if (typeof playSound === 'function') {
        playSound(position === 'attack' ? 'card-attack' : 'card-defense');
    }
    
    // **NOVO: REPOR CARTA NA MÃO DO DECK**
    setTimeout(() => {
        drawCardFromDeckToHand('player');
    }, 300);
    
    // Fechar modal de posição
    cancelPosition();
    
    // Resetar seleção
    resetSelection();
    
    // Atualizar interface
    updateMobileBoard();
    updateMobileHand();
    updateUI();
    
    // Mostrar confirmação
    const positionText = position === 'attack' ? 'ATAQUE' : 'DEFESA';
    showMobileNotification(`${card.nome} colocado em posição de ${positionText}`);
}

function placeMagicCard(card) {
    if (!card || card.type !== 'magic') return;
    
    const slotNumber = mobileGameState.selectedSlot;
    
    // Verificar se já tem carta mágica
    if (gameState.playerBoard.magic) {
        showMobileNotification("Já existe uma carta mágica no tabuleiro!");
        return;
    }
    
    // Remover da mão
    const handIndex = gameState.playerHand.indexOf(card);
    if (handIndex > -1) {
        gameState.playerHand.splice(handIndex, 1);
    }
    
    // Colocar no tabuleiro
    gameState.playerBoard.magic = card;
    
    // **NOVO: Contar carta usada**
    if (gameState.gameStats) {
        gameState.gameStats.playerCardsUsed = (gameState.gameStats.playerCardsUsed || 0) + 1;
    }
    
    // **NOVO: REPOR CARTA NA MÃO**
    setTimeout(() => {
        drawCardFromDeckToHand('player');
    }, 300);
    
    // Tocar som
    playCardPlaceSound();
    
    // Resetar seleção
    resetSelection();
    
    // Atualizar interface
    updateMobileBoard();
    updateMobileHand();
    updateUI();
    
    // Se for carta mágica com efeito imediato, aplicar
    if (['atk_boost', 'def_boost', 'mix_boost', 'vampire', 'strip_def', 'negate_atk'].includes(card.effect)) {
        setTimeout(() => {
            selectMagicCard(card);
        }, 500);
    }
    
    showMobileNotification(`${card.nome} colocada no slot mágico`);
}

function cancelPosition() {
    const positionOverlay = document.getElementById('position-overlay');
    if (positionOverlay) {
        positionOverlay.classList.remove('active');
        // Remover após animação
        setTimeout(() => {
            if (positionOverlay && positionOverlay.classList.contains('active') === false) {
                positionOverlay.remove();
            }
        }, 300);
    }
    
    mobileGameState.isPositionModalOpen = false;
    
    // Voltar para seleção de carta
    if (mobileGameState.selectedSlot !== null && mobileGameState.selectedCard) {
        showHandForSelection();
    }
}

// ============================================
// CONTROLES DE JOGO MOBILE
// ============================================

function setupMobileControls() {
    // Botão de abrir/fechar mão
    const handToggle = document.querySelector('.hand-toggle');
    if (handToggle) {
        handToggle.addEventListener('click', toggleMobileHand);
    }
    
    // Botão de histórico
    const logToggle = document.querySelector('.log-toggle');
    if (logToggle) {
        logToggle.addEventListener('click', toggleBattleLog);
    }
    
    // Botão de som
    const musicToggle = document.querySelector('.music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMobileMusic);
    }
}

function toggleMobileHand() {
    const handOverlay = document.getElementById('mobile-hand-overlay');
    if (!handOverlay) return;
    
    if (handOverlay.classList.contains('active')) {
        handOverlay.classList.remove('active');
        mobileGameState.isHandOpen = false;
    } else {
        handOverlay.classList.add('active');
        mobileGameState.isHandOpen = true;
        updateMobileHand();
    }
}

function toggleBattleLog() {
    // Criar modal de log se não existir
    if (!document.getElementById('battle-log-modal')) {
        createBattleLogModal();
    }
    
    const logModal = document.getElementById('battle-log-modal');
    if (!logModal) return;
    
    if (logModal.classList.contains('active')) {
        logModal.classList.remove('active');
        mobileGameState.isLogOpen = false;
    } else {
        logModal.classList.add('active');
        mobileGameState.isLogOpen = true;
        updateBattleLogModal();
    }
}

function createBattleLogModal() {
    const modalHTML = `
        <div class="battle-log-modal" id="battle-log-modal">
            <div class="log-modal-header">
                <h3><i class="fas fa-scroll"></i> Histórico da Batalha</h3>
                <button class="close-log-modal" onclick="toggleBattleLog()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="log-modal-content" id="log-modal-content">
                <!-- Logs serão inseridos aqui -->
            </div>
            <div class="log-modal-footer">
                <button class="btn-clear-log" onclick="clearBattleLogMobile()">
                    <i class="fas fa-trash"></i> Limpar
                </button>
                <button class="btn-close-log" onclick="toggleBattleLog()">
                    <i class="fas fa-times"></i> Fechar
                </button>
            </div>
        </div>
    `;
    
    const overlay = document.createElement('div');
    overlay.className = 'log-modal-overlay';
    overlay.innerHTML = modalHTML;
    document.getElementById('mobile-overlay').appendChild(overlay);
}

function updateBattleLogModal() {
    const logContent = document.getElementById('log-modal-content');
    if (!logContent) return;
    
    logContent.innerHTML = '';
    
    // Usar os logs do gameState
    gameState.battleLog.forEach(logEntry => {
        const logElement = document.createElement('div');
        logElement.className = `log-entry-mobile log-${logEntry.type || 'info'}`;
        
        logElement.innerHTML = `
            <div class="log-time">[${logEntry.time}]</div>
            <div class="log-message">${logEntry.message}</div>
        `;
        
        logContent.appendChild(logElement);
    });
    
    // Scroll para o final
    logContent.scrollTop = logContent.scrollHeight;
}

function clearBattleLogMobile() {
    gameState.battleLog = [];
    updateBattleLogModal();
    
    // Também limpar o status do jogo
    const gameStatus = document.getElementById('game-status1');
    if (gameStatus) {
        gameStatus.textContent = "Histórico limpo!";
    }
}

function toggleMobileMusic() {
    mobileAudioConfig.mobileMusicEnabled = !mobileAudioConfig.mobileMusicEnabled;
    
    const musicBtn = document.querySelector('.music-toggle');
    
    if (mobileAudioConfig.mobileMusicEnabled) {
        startMobileBackgroundMusic();
        if (musicBtn) {
            musicBtn.innerHTML = '<i class="fas fa-music"></i><span>Som</span>';
        }
        showMobileNotification("Música ligada");
    } else {
        stopMobileBackgroundMusic();
        if (musicBtn) {
            musicBtn.innerHTML = '<i class="fas fa-music-slash"></i><span>Som</span>';
        }
        showMobileNotification("Música desligada");
    }
    
    playMobileClickSound();
}

// ============================================
// RODADA E BATALHA MOBILE
// ============================================

function playRoundMobile() {
    console.log("Jogando rodada (mobile)");
    
    // Verificar se é a vez do jogador
    if (gameState.turn !== 'player') {
        showMobileNotification("Aguarde sua vez!");
        return;
    }

    // Garantir inicialização segura
    safeInitializeGame();
    
    if (typeof playSound === 'function') {
        playSound('play-round');
    }
    
    // Mostrar que a rodada começou
    showMobileNotification("Rodada iniciada!", "info");
    
    // Chamar função principal de combate
    safeExecuteCombat();
    
    // Mostrar botão VEZ DA IA após rodada do jogador
    setTimeout(() => {
        if (gameState.turn === 'ia') {
            showIATurnButtonMobile();
            showMobileNotification("Sua vez terminou. Clique em 'VEZ DA IA'", "info");
        }
        
        // Mostrar resultado após um pequeno delay
        setTimeout(() => {
            try {
                showResultModalMobile();
            } catch (error) {
                console.error("Erro ao mostrar modal de resultado:", error);
            }
        }, 1000);
    }, 1500);
}

function showAttackNegatedNotification(side) {
    const sideText = side === 'player' ? 'SEU ATAQUE' : 'ATAQUE DA IA';
    const color = side === 'player' ? '#ff5555' : '#00b894';
    
    showMobileNotification(
        `⛔ ${sideText} ANULADO pela magia!`,
        "warning"
    );
    
    // Efeito visual
    const negateEffect = document.createElement('div');
    negateEffect.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        color: ${color};
        z-index: 30000;
        animation: negatePulse 1s ease;
    `;
    negateEffect.innerHTML = `⛔ ANULADO`;
    document.getElementById('mobile-overlay').appendChild(negateEffect);
    
    setTimeout(() => negateEffect.remove(), 2000);
}

const negateAnimationCSS = `
@keyframes negatePulse {
    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
    50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
    100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
}
`;

const negateStyle = document.createElement('style');
negateStyle.textContent = negateAnimationCSS;
document.head.appendChild(negateStyle);

function passTurnToIAMobile() {
    if (!gameState.gameActive || gameState.turn !== 'player') {
        showMobileNotification("Não é sua vez!");
        return;
    }
    
    // Chamar função principal
    passTurnToIA();
    
    // Mostrar botão VEZ DA IA
    showIATurnButtonMobile();
    
    showMobileNotification("Turno passado para IA");
}

function iaTurnMobile() {
    console.log("Turno da IA iniciado (mobile)");

       if (typeof playSound === 'function') {
        playSound('ia-turn');
    }
    
    if (!gameState.gameActive || gameState.turn !== 'ia') {
        showMobileNotification("Não é a vez da IA!");
        return;
    }
    
    // Desabilitar botão durante o turno da IA
    hideIATurnButtonMobile();
    
    // Mostrar notificação
    showMobileNotification("IA jogando...", "ia");
    
    // Executar turno da IA usando a função principal
    iaTurnButton();
    
    // Reabilitar botão após um tempo
    setTimeout(() => {
        reenableIATurnButton();
        console.log("Botão VEZ DA IA reabilitado após turno");
    }, 2000);
}

function showIATurnButtonMobile() {
    console.log("Mostrando botão VEZ DA IA");
    
    const iaTurnBtn = document.getElementById('mobile-ia-turn-btn');
    const iaTurnFloating = document.getElementById('mobile-ia-turn-floating');
    
    if (iaTurnBtn) {
        iaTurnBtn.style.display = 'flex';
        iaTurnBtn.disabled = false;
        console.log("Botão normal: visível");
    }
    
    if (iaTurnFloating) {
        iaTurnFloating.style.display = 'flex';
        iaTurnFloating.disabled = false;
        console.log("Botão flutuante: visível");
    }
}

function hideIATurnButtonMobile() {
    const iaTurnBtn = document.getElementById('mobile-ia-turn-btn');
    const iaTurnFloating = document.getElementById('mobile-ia-turn-floating');
    
    // NÃO ESCONDER completamente, apenas desabilitar durante o turno da IA
    if (iaTurnBtn) {
        iaTurnBtn.disabled = true;
        iaTurnBtn.style.opacity = '0.5';
        console.log("Botão normal: desabilitado");
    }
    
    if (iaTurnFloating) {
        iaTurnFloating.disabled = true;
        iaTurnFloating.style.opacity = '0.5';
        console.log("Botão flutuante: desabilitado");
    }
}

function reenableIATurnButton() {
    const iaTurnBtn = document.getElementById('mobile-ia-turn-btn');
    const iaTurnFloating = document.getElementById('mobile-ia-turn-floating');
    
    if (iaTurnBtn) {
        iaTurnBtn.disabled = false;
        iaTurnBtn.style.opacity = '1';
        console.log("Botão normal: reabilitado");
    }
    
    if (iaTurnFloating) {
        iaTurnFloating.disabled = false;
        iaTurnFloating.style.opacity = '1';
        console.log("Botão flutuante: reabilitado");
    }
}


// ============================================
// MODAL DE RESULTADO
// ============================================

function showResultModalMobile() {
    console.log("Mostrando modal de resultado detalhado com estatísticas");
    
    try {
        // Coletar informações da batalha de forma segura
        const battleResult = getBattleResult();
        
        // Determinar vencedor baseado nas cartas destruídas
        let resultTitle, resultColor, resultIcon;
        
        const playerDestroyed = battleResult.playerCards.filter(c => c.destroyed).length;
        const iaDestroyed = battleResult.iaCards.filter(c => c.destroyed).length;
        
        if (playerDestroyed > iaDestroyed) {
            resultTitle = "IA VENCEU";
            resultColor = "#e17055";
            resultIcon = "fa-robot";
        } else if (iaDestroyed > playerDestroyed) {
            resultTitle = "VITÓRIA!";
            resultColor = "#00b894";
            resultIcon = "fa-trophy";
        } else if (playerDestroyed > 0 && iaDestroyed > 0 && playerDestroyed === iaDestroyed) {
            resultTitle = "EMPATE MÚTUO";
            resultColor = "#fdcb6e";
            resultIcon = "fa-balance-scale";
        } else {
            resultTitle = "RESULTADO";
            resultColor = "#00d2ff";
            resultIcon = "fa-swords";
        }
        
        // Criar ou atualizar modal
        if (!document.getElementById('mobile-result-modal')) {
            createDetailedBattleModal();
        }
        
        const resultModal = document.getElementById('mobile-result-modal');
        if (!resultModal) return;
        
        // Atualizar conteúdo do modal
        updateBattleModalContent(battleResult, resultTitle, resultColor, resultIcon);
        
        // Mostrar modal
        resultModal.style.display = 'flex';
        resultModal.style.opacity = '0';
        
        setTimeout(() => {
            resultModal.style.opacity = '1';
            resultModal.style.transition = 'opacity 0.3s ease';
        }, 10);
        
        mobileGameState.isResultModalOpen = true;
        
    } catch (error) {
        console.error("Erro ao mostrar modal de resultado:", error);
        
        // Mostrar modal de erro simplificado
        showErrorModal("Não foi possível mostrar os resultados da batalha.");
    }
}


function showErrorModal(message) {
    const errorModalHTML = `
        <div class="error-modal-overlay">
            <div class="error-modal">
                <div class="error-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h3>Erro no Sistema</h3>
                <p>${message}</p>
                <button class="btn-error-close" onclick="closeErrorModal()">
                    <i class="fas fa-times"></i> FECHAR
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente
    const existingModal = document.querySelector('.error-modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', errorModalHTML);
    
    // Adicionar estilos
    const errorStyles = `
        .error-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 60000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .error-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 20px;
            padding: 30px;
            border: 3px solid #ff5555;
            text-align: center;
            max-width: 400px;
        }
        
        .error-icon {
            font-size: 4rem;
            color: #ff5555;
            margin-bottom: 20px;
        }
        
        .error-modal h3 {
            color: #ff5555;
            font-family: 'Orbitron', sans-serif;
            margin-bottom: 15px;
        }
        
        .error-modal p {
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 25px;
            font-size: 0.95rem;
        }
        
        .btn-error-close {
            padding: 12px 30px;
            background: linear-gradient(135deg, #ff5555, #c0392b);
            border: none;
            border-radius: 10px;
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: 100%;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = errorStyles;
    document.head.appendChild(styleSheet);
}


function closeErrorModal() {
    const modal = document.querySelector('.error-modal-overlay');
    if (modal) {
        modal.remove();
    }
}

function getBattleResult() {
    const stats = getSafeGameStats();
    
    return {
        playerCards: getBattleCards('player'),
        iaCards: getBattleCards('ia'),
        destroyedCards: getDestroyedCardsFromStats(stats),
        roundNumber: gameState.roundCount || 0,
        playerHP: gameState.playerHP || 4000,
        iaHP: gameState.iaHP || 4000,
        playerCardsDestroyed: stats.destroyedCards?.player || 0,
        iaCardsDestroyed: stats.destroyedCards?.ia || 0,
        magicCardsUsed: stats.magicCardsUsed || [],
        duelsHistory: stats.duelsHistory || []
    };
}


function getDestroyedCardsFromStats(stats) {
    const destroyed = [];
    
    if (stats.destroyedCards?.player > 0) {
        for (let i = 0; i < Math.min(stats.destroyedCards.player, 5); i++) {
            destroyed.push({ side: 'player', name: `Carta Destruída ${i + 1}` });
        }
    }
    
    if (stats.destroyedCards?.ia > 0) {
        for (let i = 0; i < Math.min(stats.destroyedCards.ia, 5); i++) {
            destroyed.push({ side: 'ia', name: `Carta IA Destruída ${i + 1}` });
        }
    }
    
    return destroyed;
}


function getBattleCards(side) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const cards = [];
    
    if (board.m1) {
        cards.push({
            card: board.m1,
            stats: {
                before: {
                    atk: board.m1.originalAtk || board.m1.atk || 0,
                    def: board.m1.originalDef || board.m1.def || 0
                },
                after: {
                    atk: board.m1.currentAtk || board.m1.atk || 0,
                    def: board.m1.currentDef || board.m1.def || 0
                }
            },
            destroyed: (board.m1.currentAtk <= 0 && board.m1.currentDef <= 0)
        });
    }
    
    if (board.m2) {
        cards.push({
            card: board.m2,
            stats: {
                before: {
                    atk: board.m2.originalAtk || board.m2.atk || 0,
                    def: board.m2.originalDef || board.m2.def || 0
                },
                after: {
                    atk: board.m2.currentAtk || board.m2.atk || 0,
                    def: board.m2.currentDef || board.m2.def || 0
                }
            },
            destroyed: (board.m2.currentAtk <= 0 && board.m2.currentDef <= 0)
        });
    }
    
    return cards;
}

function createDetailedBattleModal() {
    console.log("Criando modal de batalha detalhado");
    
    const modalHTML = `
        <div class="mobile-result-modal" id="mobile-result-modal" style="display: none; opacity: 0;">
            <div class="result-content">
                <div class="result-header">
                    <div class="result-icon" id="result-icon">
                        <i class="fas fa-trophy"></i>
                    </div>
                    <h3 id="result-title">RESULTADO</h3>
                    <p id="result-message" class="result-summary">Resumo da batalha</p>
                </div>
                
                <div class="battle-container" id="battle-container">
                    <!-- Container para cartas em duelo -->
                </div>
                
                <div class="hp-summary-battle">
                    <div class="hp-player">
                        <div class="hp-label">SEU HP:</div>
                        <div class="hp-value-large">${gameState.playerHP}</div>
                        <div class="hp-bar-large">
                            <div class="hp-fill-large" id="player-hp-large" style="width: 100%"></div>
                        </div>
                    </div>
                    <div class="hp-ia">
                        <div class="hp-label">HP IA:</div>
                        <div class="hp-value-large">${gameState.iaHP}</div>
                        <div class="hp-bar-large">
                            <div class="hp-fill-large ia-hp" id="ia-hp-large" style="width: 100%"></div>
                        </div>
                    </div>
                </div>
                
                <button class="btn-action close-result-btn" onclick="closeResultModal()">
                    <i class="fas fa-check"></i> CONTINUAR
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente
    const existingModal = document.getElementById('mobile-result-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
}

function updateBattleModalContent(battleResult, title, color, icon) {
    // Atualizar título
    const titleElement = document.getElementById('result-title');
    const iconElement = document.getElementById('result-icon');
    const resultContent = document.querySelector('.result-content');
    
    if (titleElement) titleElement.textContent = title;
    if (iconElement) iconElement.innerHTML = `<i class="fas ${icon}"></i>`;
    if (resultContent) {
        resultContent.style.borderColor = color;
        resultContent.style.boxShadow = `0 0 20px ${color}40`;
    }
    
    // Atualizar container de batalha
    const battleContainer = document.getElementById('battle-container');
    if (!battleContainer) return;
    
    let html = `
        <div class="battle-grid">
            <div class="player-column">
                <div class="column-header">
                    <i class="fas fa-user"></i>
                    <span>VOCÊ</span>
                </div>
    `;
    
    // Adicionar cartas do jogador
    battleResult.playerCards.forEach(card => {
        const isDestroyed = card.destroyed;
        const positionIcon = card.position === 'vertical' ? 'fa-sword' : 'fa-shield';
        const positionText = card.position === 'vertical' ? 'ATAQUE' : 'DEFESA';
        
        html += `
            <div class="battle-card ${isDestroyed ? 'destroyed' : ''}">
                <div class="card-header">
                    <div class="card-position">
                        <i class="fas ${positionIcon}"></i>
                        <span>${positionText}</span>
                    </div>
                    ${isDestroyed ? '<div class="destroyed-badge">DESTRUÍDA</div>' : ''}
                </div>
                
                <div class="card-image-container">
                    <img src="${img/card.img}" class="card-image-battle" alt="${card.nome}">
                    ${isDestroyed ? '<div class="destroyed-overlay-battle"></div>' : ''}
                </div>
                
                <div class="card-name-battle">${card.nome}</div>
                
                <div class="stats-comparison">
                    <div class="stats-row">
                        <div class="stat-label">ATK:</div>
                        <div class="stat-values">
                            <span class="stat-before">${card.stats.before.atk}</span>
                            <i class="fas fa-arrow-right"></i>
                            <span class="stat-after ${card.stats.after && card.stats.after.atk < card.stats.before.atk ? 'reduced' : ''}">
                                ${card.stats.after ? card.stats.after.atk : '0'}
                            </span>
                        </div>
                    </div>
                    <div class="stats-row">
                        <div class="stat-label">DEF:</div>
                        <div class="stat-values">
                            <span class="stat-before">${card.stats.before.def}</span>
                            <i class="fas fa-arrow-right"></i>
                            <span class="stat-after ${card.stats.after && card.stats.after.def < card.stats.before.def ? 'reduced' : ''}">
                                ${card.stats.after ? card.stats.after.def : '0'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Se não houver cartas do jogador
    if (battleResult.playerCards.length === 0) {
        html += `
            <div class="no-cards">
                <i class="fas fa-question-circle"></i>
                <span>Sem cartas no duelo</span>
            </div>
        `;
    }
    
    html += `</div>`; // Fecha player-column
    
    // Coluna do VS
    html += `
        <div class="vs-column">
            <div class="vs-circle">
                <div class="vs-text">VS</div>
                <div class="round-number">Rodada ${gameState.roundCount}</div>
            </div>
            
            <div class="destroyed-summary">
                <div class="destroyed-count">
                    <i class="fas fa-skull"></i>
                    <span>${battleResult.destroyedCards.length} Destruídas</span>
                </div>
            </div>
        </div>
    `;
    
    // Coluna da IA
    html += `
        <div class="ia-column">
            <div class="column-header">
                <i class="fas fa-robot"></i>
                <span>IA</span>
            </div>
    `;
    
    // Adicionar cartas da IA
    battleResult.iaCards.forEach(card => {
        const isDestroyed = card.destroyed;
        const positionIcon = card.position === 'vertical' ? 'fa-sword' : 'fa-shield';
        const positionText = card.position === 'vertical' ? 'ATAQUE' : 'DEFESA';
        
        html += `
            <div class="battle-card ${isDestroyed ? 'destroyed' : ''}">
                <div class="card-header">
                    <div class="card-position">
                        <i class="fas ${positionIcon}"></i>
                        <span>${positionText}</span>
                    </div>
                    ${isDestroyed ? '<div class="destroyed-badge">DESTRUÍDA</div>' : ''}
                </div>
                
                <div class="card-image-container">
                    <img src="${img/card.img}" class="card-image-battle" alt="${card.nome}">
                    ${isDestroyed ? '<div class="destroyed-overlay-battle"></div>' : ''}
                </div>
                
                <div class="card-name-battle">${card.nome}</div>
                
                <div class="stats-comparison">
                    <div class="stats-row">
                        <div class="stat-label">ATK:</div>
                        <div class="stat-values">
                            <span class="stat-before">${card.stats.before.atk}</span>
                            <i class="fas fa-arrow-right"></i>
                            <span class="stat-after ${card.stats.after && card.stats.after.atk < card.stats.before.atk ? 'reduced' : ''}">
                                ${card.stats.after ? card.stats.after.atk : '0'}
                            </span>
                        </div>
                    </div>
                    <div class="stats-row">
                        <div class="stat-label">DEF:</div>
                        <div class="stat-values">
                            <span class="stat-before">${card.stats.before.def}</span>
                            <i class="fas fa-arrow-right"></i>
                            <span class="stat-after ${card.stats.after && card.stats.after.def < card.stats.before.def ? 'reduced' : ''}">
                                ${card.stats.after ? card.stats.after.def : '0'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Se não houver cartas da IA
    if (battleResult.iaCards.length === 0) {
        html += `
            <div class="no-cards">
                <i class="fas fa-question-circle"></i>
                <span>Sem cartas no duelo</span>
            </div>
        `;
    }
    
    html += `</div></div>`; // Fecha ia-column e battle-grid
    
    battleContainer.innerHTML = html;
    
    // Atualizar HP
    const playerHpLarge = document.getElementById('player-hp-large');
    const iaHpLarge = document.getElementById('ia-hp-large');
    const playerHpValue = document.querySelector('.hp-player .hp-value-large');
    const iaHpValue = document.querySelector('.hp-ia .hp-value-large');
    
    const playerHpPercent = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHpPercent = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHpLarge) playerHpLarge.style.width = `${playerHpPercent}%`;
    if (iaHpLarge) iaHpLarge.style.width = `${iaHpPercent}%`;
    if (playerHpValue) playerHpValue.textContent = gameState.playerHP;
    if (iaHpValue) iaHpValue.textContent = gameState.iaHP;
}


function createVisualResultModal() {
    console.log("Criando modal de resultado visual");
    
    const modalHTML = `
        <div class="mobile-result-modal" id="mobile-result-modal" style="display: none; opacity: 0;">
            <div class="result-content">
                <div class="result-header">
                    <div class="result-icon" id="result-icon">
                        <i class="fas fa-trophy"></i>
                    </div>
                    <h3 id="result-title">RESULTADO</h3>
                    <p id="result-message" class="result-summary"></p>
                </div>
                
                <div class="battle-visual">
                    <!-- Lado Esquerdo: Jogador -->
                    <div class="player-side">
                        <div class="side-label">
                            <i class="fas fa-user"></i> VOCÊ
                        </div>
                        <div class="card-display" id="player-card-display">
                            <div class="card-placeholder">
                                <i class="fas fa-question"></i>
                                <span>Sem carta</span>
                            </div>
                        </div>
                        <div class="card-status" id="player-card-status"></div>
                        <div class="damage-display" id="player-damage">
                            <i class="fas fa-heart"></i> HP: ${gameState.playerHP}
                        </div>
                    </div>
                    
                    <!-- Centro: VS -->
                    <div class="vs-center">
                        <div class="vs-icon">⚔️</div>
                        <div class="vs-text">VS</div>
                    </div>
                    
                    <!-- Lado Direito: IA -->
                    <div class="ia-side">
                        <div class="side-label">
                            <i class="fas fa-robot"></i> IA
                        </div>
                        <div class="card-display" id="ia-card-display">
                            <div class="card-placeholder">
                                <i class="fas fa-question"></i>
                                <span>Sem carta</span>
                            </div>
                        </div>
                        <div class="card-status" id="ia-card-status"></div>
                        <div class="damage-display" id="ia-damage">
                            <i class="fas fa-heart"></i> HP: ${gameState.iaHP}
                        </div>
                    </div>
                </div>
                
                <div class="result-details">
                    <div class="damage-summary" id="damage-summary">
                        <div class="damage-row">
                            <span class="damage-label">Dano ao Jogador:</span>
                            <span class="damage-value" id="player-damage-value">0</span>
                        </div>
                        <div class="damage-row">
                            <span class="damage-label">Dano à IA:</span>
                            <span class="damage-value" id="ia-damage-value">0</span>
                        </div>
                    </div>
                    
                    <div class="hp-summary">
                        <div class="hp-bar-summary">
                            <div class="hp-label">Seu HP:</div>
                            <div class="hp-bar-mini">
                                <div class="hp-fill-mini" id="player-hp-mini" style="width: 100%"></div>
                            </div>
                            <div class="hp-value-mini" id="player-hp-value">${gameState.playerHP}</div>
                        </div>
                        <div class="hp-bar-summary">
                            <div class="hp-label">HP da IA:</div>
                            <div class="hp-bar-mini">
                                <div class="hp-fill-mini ia-hp" id="ia-hp-mini" style="width: 100%"></div>
                            </div>
                            <div class="hp-value-mini" id="ia-hp-value">${gameState.iaHP}</div>
                        </div>
                    </div>
                </div>
                
                <button class="btn-action close-result-btn" onclick="closeResultModal()">
                    <i class="fas fa-check"></i> CONTINUAR
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente
    const existingModal = document.getElementById('mobile-result-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
}

function updateVisualResultModal(battleData) {
    const {
        playerCard,
        iaCard,
        playerDestroyed,
        iaDestroyed,
        damageToPlayer,
        damageToIA,
        resultTitle,
        resultColor,
        resultIcon,
        battleType
    } = battleData;
    
    // Atualizar título
    const titleElement = document.getElementById('result-title');
    const iconElement = document.getElementById('result-icon');
    const resultContent = document.querySelector('.result-content');
    
    if (titleElement) titleElement.textContent = resultTitle;
    if (iconElement) iconElement.innerHTML = `<i class="fas ${resultIcon}"></i>`;
    if (resultContent) {
        resultContent.style.borderColor = resultColor;
        resultContent.style.boxShadow = `0 0 20px ${resultColor}40`;
    }
    
    // Atualizar cartas do jogador
    const playerCardDisplay = document.getElementById('player-card-display');
    const playerCardStatus = document.getElementById('player-card-status');
    
    if (playerCard) {
        playerCardDisplay.innerHTML = `
            <div class="card-visual ${playerDestroyed ? 'destroyed' : ''}">
                <img src="${playerCard.img}" class="card-image-visual" alt="${playerCard.nome}">
                <div class="card-overlay">
                    <div class="card-name-visual">${playerCard.nome}</div>
                    <div class="card-stats-visual">
                        <span class="atk-stat-visual">
                            <i class="fas fa-sword"></i> ${playerCard.currentAtk || playerCard.atk || 0}
                        </span>
                        <span class="def-stat-visual">
                            <i class="fas fa-shield"></i> ${playerCard.currentDef || playerCard.def || 0}
                        </span>
                    </div>
                </div>
                ${playerDestroyed ? '<div class="destroyed-overlay">DESTRUÍDA</div>' : ''}
            </div>
        `;
        
        if (playerCardStatus) {
            if (playerDestroyed) {
                playerCardStatus.innerHTML = '<span class="status-destroyed">💀 DESTRUÍDA</span>';
            } else if (playerCard.position === 'vertical') {
                playerCardStatus.innerHTML = '<span class="status-attack">⚔️ ATAQUE</span>';
            } else {
                playerCardStatus.innerHTML = '<span class="status-defense">🛡️ DEFESA</span>';
            }
        }
    } else {
        playerCardDisplay.innerHTML = `
            <div class="card-placeholder">
                <i class="fas fa-question"></i>
                <span>Sem carta</span>
            </div>
        `;
        if (playerCardStatus) playerCardStatus.innerHTML = '';
    }
    
    // Atualizar cartas da IA
    const iaCardDisplay = document.getElementById('ia-card-display');
    const iaCardStatus = document.getElementById('ia-card-status');
    
    if (iaCard) {
        iaCardDisplay.innerHTML = `
            <div class="card-visual ${iaDestroyed ? 'destroyed' : ''}">
                <img src="${iaCard.img}" class="card-image-visual" alt="${iaCard.nome}">
                <div class="card-overlay">
                    <div class="card-name-visual">${iaCard.nome}</div>
                    <div class="card-stats-visual">
                        <span class="atk-stat-visual">
                            <i class="fas fa-sword"></i> ${iaCard.currentAtk || iaCard.atk || 0}
                        </span>
                        <span class="def-stat-visual">
                            <i class="fas fa-shield"></i> ${iaCard.currentDef || iaCard.def || 0}
                        </span>
                    </div>
                </div>
                ${iaDestroyed ? '<div class="destroyed-overlay">DESTRUÍDA</div>' : ''}
            </div>
        `;
        
        if (iaCardStatus) {
            if (iaDestroyed) {
                iaCardStatus.innerHTML = '<span class="status-destroyed">💀 DESTRUÍDA</span>';
            } else if (iaCard.position === 'vertical') {
                iaCardStatus.innerHTML = '<span class="status-attack">⚔️ ATAQUE</span>';
            } else {
                iaCardStatus.innerHTML = '<span class="status-defense">🛡️ DEFESA</span>';
            }
        }
    } else {
        iaCardDisplay.innerHTML = `
            <div class="card-placeholder">
                <i class="fas fa-question"></i>
                <span>Sem carta</span>
            </div>
        `;
        if (iaCardStatus) iaCardStatus.innerHTML = '';
    }
    
    // Atualizar danos
    const playerDamageValue = document.getElementById('player-damage-value');
    const iaDamageValue = document.getElementById('ia-damage-value');
    
    if (playerDamageValue) playerDamageValue.textContent = damageToPlayer;
    if (iaDamageValue) iaDamageValue.textContent = damageToIA;
    
    // Atualizar HP
    const playerHpValue = document.getElementById('player-hp-value');
    const iaHpValue = document.getElementById('ia-hp-value');
    const playerHpMini = document.getElementById('player-hp-mini');
    const iaHpMini = document.getElementById('ia-hp-mini');
    
    const playerHpPercent = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHpPercent = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHpValue) playerHpValue.textContent = gameState.playerHP;
    if (iaHpValue) iaHpValue.textContent = gameState.iaHP;
    if (playerHpMini) playerHpMini.style.width = `${playerHpPercent}%`;
    if (iaHpMini) iaHpMini.style.width = `${iaHpPercent}%`;
    
    // Atualizar mensagem resumo
    const messageElement = document.getElementById('result-message');
    if (messageElement) {
        let message = '';
        
        if (battleType === "ataque_direto") {
            message = "Ataque direto bem-sucedido!";
        } else if (playerDestroyed && iaDestroyed) {
            message = "Ambas cartas foram destruídas!";
        } else if (playerDestroyed) {
            message = "Sua carta foi destruída!";
        } else if (iaDestroyed) {
            message = "Carta da IA destruída!";
        } else {
            message = "Combate concluído!";
        }
        
        messageElement.textContent = message;
    }
}


function updateBattleDetails(playerCards, iaCards, destroyedCards) {
    const battleDetails = document.getElementById('battle-details');
    if (!battleDetails) return;
    
    let html = '';
    
    // Seção: Cartas que Atacaram/Defenderam
    if (playerCards.length > 0 || iaCards.length > 0) {
        html += `<div class="battle-section">
                    <h4><i class="fas fa-swords"></i> COMBATE</h4>`;
        
        // Cartas do jogador
        if (playerCards.length > 0) {
            html += `<div class="player-cards">
                        <div class="side-label">Você:</div>`;
            playerCards.forEach(card => {
                const actionIcon = card.type === 'attack' ? 'fa-sword' : 'fa-shield';
                const actionText = card.type === 'attack' ? 'Atacou' : 'Defendeu';
                const extraClass = card.action === 'break_defense' ? 'break-defense' : '';
                html += `<div class="card-detail ${extraClass}">
                            <i class="fas ${actionIcon}"></i>
                            <span class="card-name">${card.name}</span>
                            <span class="card-action">(${actionText} - ${card.stats})</span>
                        </div>`;
            });
            html += `</div>`;
        }
        
        // Cartas da IA
        if (iaCards.length > 0) {
            html += `<div class="ia-cards">
                        <div class="side-label">IA:</div>`;
            iaCards.forEach(card => {
                const actionIcon = card.type === 'attack' ? 'fa-sword' : 'fa-shield';
                const actionText = card.type === 'attack' ? 'Atacou' : 'Defendeu';
                const extraClass = card.action === 'break_defense' ? 'break-defense' : '';
                html += `<div class="card-detail ${extraClass}">
                            <i class="fas ${actionIcon}"></i>
                            <span class="card-name">${card.name}</span>
                            <span class="card-action">(${actionText} - ${card.stats})</span>
                        </div>`;
            });
            html += `</div>`;
        }
        
        html += `</div>`;
    }
    
    // Seção: Cartas Destruídas
    if (destroyedCards.length > 0) {
        html += `<div class="battle-section destroyed-section">
                    <h4><i class="fas fa-skull-crossbones"></i> DESTRUÍDAS</h4>
                    <div class="destroyed-cards">`;
        
        destroyedCards.forEach(cardName => {
            // Verificar de quem é a carta
            const isPlayerCard = playerCards.some(c => c.name === cardName) || 
                                gameState.playerBoard.m1?.nome === cardName ||
                                gameState.playerBoard.m2?.nome === cardName;
            
            const ownerClass = isPlayerCard ? 'player-card' : 'ia-card';
            const ownerIcon = isPlayerCard ? 'fa-user' : 'fa-robot';
            
            html += `<div class="destroyed-card ${ownerClass}">
                        <i class="fas ${ownerIcon}"></i>
                        <span class="card-name">${cardName}</span>
                        <span class="destroyed-text">DESTRUÍDA</span>
                    </div>`;
        });
        
        html += `</div></div>`;
    }
    
    // Seção: Resumo do Dano
    if (gameState.lastBattleDamage > 0) {
        const damageSide = winner === 'player' ? 'IA' : 'Você';
        html += `<div class="battle-section damage-section">
                    <h4><i class="fas fa-heart-crack"></i> DANO</h4>
                    <div class="damage-info">
                        <div class="damage-amount">
                            ${damageSide} sofreu <span class="damage-value">${gameState.lastBattleDamage}</span> de dano
                        </div>
                    </div>
                </div>`;
    }
    
    battleDetails.innerHTML = html;
}



function createDetailedResultModal() {
    console.log("Criando novo modal de resultado detalhado");
    
    const modalHTML = `
        <div class="mobile-result-modal" id="mobile-result-modal" style="display: none; opacity: 0;">
            <div class="result-content">
                <div class="result-header">
                    <div class="result-icon" id="result-icon">
                        <i class="fas fa-trophy"></i>
                    </div>
                    <h3 id="result-title">Resultado</h3>
                    <p id="result-message" class="result-summary">Resumo da rodada</p>
                </div>
                
                <div class="battle-details-container">
                    <div id="battle-details">
                        <!-- Detalhes da batalha serão inseridos aqui -->
                    </div>
                </div>
                
                <div class="result-stats">
                    <div class="stat">
                        <span><i class="fas fa-heart"></i> HP:</span>
                        <strong>4000 / 4000</strong>
                    </div>
                    <div class="stat">
                        <span><i class="fas fa-flag"></i> Rodada:</span>
                        <strong>1</strong>
                    </div>
                </div>
                
                <button class="btn-action close-result-btn" onclick="closeResultModal()">
                    <i class="fas fa-check"></i> Continuar
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente se houver
    const existingModal = document.getElementById('mobile-result-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    console.log("Modal de resultado detalhado criado");
}

function createResultModal() {
    console.log("Criando novo modal de resultado");
    
    const modalHTML = `
        <div class="mobile-result-modal" id="mobile-result-modal" style="display: none; opacity: 0;">
            <div class="result-content">
                <div class="result-icon" id="result-icon">
                    <i class="fas fa-trophy"></i>
                </div>
                <h3 id="result-title">Resultado</h3>
                <p id="result-message">Mensagem do resultado</p>
                <div class="result-stats">
                    <div class="stat">
                        <span>HP Atual:</span>
                        <strong>4000 / 4000</strong>
                    </div>
                    <div class="stat">
                        <span>Rodada:</span>
                        <strong>1</strong>
                    </div>
                </div>
                <button class="btn-action close-result-btn" onclick="closeResultModal()">
                    <i class="fas fa-check"></i> Continuar
                </button>
            </div>
        </div>
    `;
    
    // Remover modal existente se houver
    const existingModal = document.getElementById('mobile-result-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    console.log("Modal de resultado criado");
}


// Função para verificar se precisa mostrar resultado
function checkAndShowResult() {
    // Verificar se há logs recentes de batalha
    if (gameState.battleLog.length > 0) {
        const lastLog = gameState.battleLog[gameState.battleLog.length - 1];
        const logTime = new Date().getTime();
        
        // Mostrar resultado se o log for recente e não estiver mostrando outro modal
        if (lastLog && !mobileGameState.isResultModalOpen && 
            !mobileGameState.isStartModalOpen && !mobileGameState.isPositionModalOpen) {
            
            // Verificar se é um log de resultado
            if (lastLog.message.includes("VENCEU") || 
                lastLog.message.includes("EMPATE") ||
                lastLog.message.includes("Dano:") ||
                lastLog.message.includes("venceu")) {
                
                setTimeout(() => {
                    showResultModalMobile();
                }, 800);
            }
        }
    }
}

// Chamar esta função periodicamente
setInterval(checkAndShowResult, 1000);

function createResultModal() {
    const modalHTML = `
        <div class="mobile-result-modal" id="mobile-result-modal">
            <div class="result-content">
                <div class="result-icon" id="result-icon">
                    <i class="fas fa-trophy"></i>
                </div>
                <h3 id="result-title">Resultado</h3>
                <p id="result-message">Mensagem do resultado</p>
                <div class="result-stats">
                    <div class="stat">
                        <span>HP Atual:</span>
                        <strong>${gameState.playerHP} / 4000</strong>
                    </div>
                    <div class="stat">
                        <span>Rodada:</span>
                        <strong>${gameState.roundCount}</strong>
                    </div>
                </div>
                <button class="btn-action close-result-btn" onclick="closeResultModal()">
                    <i class="fas fa-check"></i> Continuar
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
}

function closeResultModal() {
    
    const resultModal = document.getElementById('mobile-result-modal');
    if (resultModal) {
        resultModal.style.display = 'none';
        mobileGameState.isResultModalOpen = false;
    }
}

// ============================================
// ATUALIZAÇÃO DA INTERFACE MOBILE
// ============================================

function updateMobileUI() {
    // Atualizar HP
    const playerHPValue = document.getElementById('mobile-player-hp-value');
    const iaHPValue = document.getElementById('mobile-ia-hp-value');
    const playerHPBar = document.getElementById('mobile-player-hp');
    const iaHPBar = document.getElementById('mobile-ia-hp');
    const roundCount = document.getElementById('mobile-round-count');
    const handCount = document.getElementById('mobile-hand-count');
    
    if (playerHPValue) playerHPValue.textContent = gameState.playerHP;
    if (iaHPValue) iaHPValue.textContent = gameState.iaHP;
    if (roundCount) roundCount.textContent = gameState.roundCount;
    if (handCount) handCount.textContent = gameState.playerHand.length;
    
    const playerHPPct = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHPPct = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHPBar) playerHPBar.style.width = `${playerHPPct}%`;
    if (iaHPBar) iaHPBar.style.width = `${iaHPPct}%`;
    
    // Atualizar contagem de deck
    const deckInfo = document.querySelector('.deck-info-mobile');
    if (!deckInfo) {
        const deckDiv = document.createElement('div');
        deckDiv.className = 'deck-info-mobile';
        deckDiv.style.cssText = `
            position: fixed;
            bottom: 10px;
            right: 10px;
            background: rgba(0,0,0,0.7);
            color: white;
            padding: 8px 12px;
            border-radius: 10px;
            font-size: 0.8rem;
            z-index: 1000;
        `;
        document.getElementById('mobile-overlay').appendChild(deckDiv);
    }
    
    const deckInfoElement = document.querySelector('.deck-info-mobile');
    if (deckInfoElement) {
        deckInfoElement.innerHTML = `
            Deck: ${gameState.playerDeck.length} | Mão: ${gameState.playerHand.length}
        `;
    }
}



function initializeDecks() {
    console.log("Inicializando decks com 28 cartas únicas...");
    
    // Inicializar sistema de cartas
    initializeCardSystem();
    
    // Resetar decks
    gameState.playerDeck = [];
    gameState.iaDeck = [];
    
    // Cada jogador recebe 28 cartas únicas
    for (let i = 0; i < 28; i++) {
        const playerCard = getRandomUniqueCard();
        const iaCard = getRandomUniqueCard();
        
        if (playerCard) {
            gameState.playerDeck.push(playerCard);
        }
        
        if (iaCard) {
            gameState.iaDeck.push(iaCard);
        }
    }
    
    console.log(`Decks criados: Jogador tem ${gameState.playerDeck.length} cartas, IA tem ${gameState.iaDeck.length}`);
    
    // Distribuir 4 cartas iniciais para cada jogador
    distributeInitialCards();
    
    // Inicializar estatísticas
    initializeGameStats();
    
    // Log detalhado
    logDeckDetails();
}


function distributeInitialCards() {
    // Jogador começa com 4 cartas na mão (retiradas do deck de 28)
    gameState.playerHand = [];
    for (let i = 0; i < 4 && gameState.playerDeck.length > 0; i++) {
        const card = gameState.playerDeck.shift();
        initializeCardStats(card);
        gameState.playerHand.push(card);
    }
    
    // IA começa com 4 cartas na mão
    gameState.iaHand = [];
    for (let i = 0; i < 4 && gameState.iaDeck.length > 0; i++) {
        const card = gameState.iaDeck.shift();
        initializeCardStats(card);
        gameState.iaHand.push(card);
    }
    
    console.log(`Mãos distribuídas: Jogador tem ${gameState.playerHand.length} cartas, IA tem ${gameState.iaHand.length}`);
    console.log(`Decks após distribuição: Jogador ${gameState.playerDeck.length}, IA ${gameState.iaDeck.length}`);
}

function initializeCardStats(card) {
    if (!card) return;
    
    card.originalAtk = card.atk;
    card.originalDef = card.def;
    card.currentAtk = card.atk;
    card.currentDef = card.def;
}


function initializeGameStats() {
    gameState.gameStats = {
        playerCardsUsed: 0,
        iaCardsUsed: 0,
        magicCardsUsed: [],
        playerMagicUsed: 0,
        iaMagicUsed: 0,
        duelsHistory: [],
        destroyedCards: {
            player: 0,
            ia: 0
        },
        destructionHistory: [],
        playerCardsDrawn: 4,  // Cartas iniciais
        iaCardsDrawn: 4
    };
    
    gameState.playerDeckExhausted = false;
    gameState.iaDeckExhausted = false;
}


function logDeckDetails() {
    console.log("=== DETALHES DOS DECKS ===");
    console.log("Jogador - Cartas no deck:", gameState.playerDeck.length, "/28");
    console.log("IA - Cartas no deck:", gameState.iaDeck.length, "/28");
    console.log("Jogador - Cartas na mão:", gameState.playerHand.length);
    console.log("IA - Cartas na mão:", gameState.iaHand.length);
    
    // Calcular total de cartas usadas (incluindo as da mão)
    const playerTotalUsed = (gameState.gameStats?.playerCardsDrawn || 4); // 4 iniciais
    const iaTotalUsed = (gameState.gameStats?.iaCardsDrawn || 4);
    
    console.log(`Cartas usadas: Jogador ${playerTotalUsed}/28, IA ${iaTotalUsed}/28`);
    console.log("==========================");
}



function getCardById(id) {
    // Aqui você precisaria ter um array de cartas disponível
    // Por enquanto, retornamos um objeto básico
    return {
        id: id,
        nome: `Carta ${id}`,
        atk: Math.floor(Math.random() * 1000) + 500,
        def: Math.floor(Math.random() * 800) + 300,
        img: `img/card${id}.webp`,
        type: 'common',
        deckId: id
    };
}


function checkDeckExhaustion(side) {
    const deck = side === 'player' ? gameState.playerDeck : gameState.iaDeck;
    const hand = side === 'player' ? gameState.playerHand : gameState.iaHand;
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    
    // Verificar se não há mais cartas no deck, na mão ou no tabuleiro
    const hasCardsInHand = hand.length > 0;
    const hasCardsOnBoard = board.m1 || board.m2;
    
    if (deck.length === 0 && !hasCardsInHand && !hasCardsOnBoard) {
        addBattleLog(`🏁 ${side === 'player' ? 'JOGADOR' : 'IA'} acabou todas as cartas!`, "game_end");
        
        // Marcar que este lado acabou as cartas
        if (side === 'player') {
            gameState.playerDeckExhausted = true;
        } else {
            gameState.iaDeckExhausted = true;
        }
        
        // Verificar se ambos acabaram as cartas
        if (gameState.playerDeckExhausted && gameState.iaDeckExhausted) {
            setTimeout(() => {
                showDeckExhaustionModal();
            }, 1500);
        }
        
        return true;
    }
    
    return false;
}


function showDeckExhaustionModal() {
    console.log("Ambos os jogadores acabaram as cartas! Mostrando modal...");
    
    // Determinar vencedor baseado no HP
    let winner = 'draw';
    let title = 'EMPATE!';
    let message = '';
    let icon = '<i class="fas fa-handshake"></i>';
    
    if (gameState.playerHP > gameState.iaHP) {
        winner = 'player';
        title = 'VITÓRIA!';
        message = `Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP})!`;
        icon = '<i class="fas fa-trophy"></i>';
    } else if (gameState.iaHP > gameState.playerHP) {
        winner = 'ia';
        title = 'DERROTA!';
        message = `IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP})!`;
        icon = '<i class="fas fa-skull-crossbones"></i>';
    } else {
        message = 'Empate! Ambos têm o mesmo HP!';
    }
    
    // Atualizar placar
    if (winner === 'player') {
        gameState.playerWins = (gameState.playerWins || 0) + 1;
    } else if (winner === 'ia') {
        gameState.iaWins = (gameState.iaWins || 0) + 1;
    }
    gameState.totalGames = (gameState.totalGames || 0) + 1;
    
    // Criar modal detalhado
    createDetailedGameOverModal(winner, title, message, icon, 'deck_exhaustion');
}


function createDetailedGameOverModal(winner, title, message, icon, reason) {
    // Remover modal existente
    const existingModal = document.getElementById('detailed-game-over-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Garantir que gameStats existe
    if (!gameState.gameStats) {
        gameState.gameStats = {
            duelsHistory: [],
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            destroyedCards: { player: 0, ia: 0 },
            destructionHistory: []
        };
    }
    
    // Coletar estatísticas
    const stats = gameState.gameStats;
    const playerMagicUsed = stats.magicCardsUsed ? stats.magicCardsUsed.filter(m => m && m.side === 'player') : [];
    const iaMagicUsed = stats.magicCardsUsed ? stats.magicCardsUsed.filter(m => m && m.side === 'ia') : [];
    
    // Coletar histórico de destruições
    const destructionHistory = stats.destructionHistory || [];
    
    // Criar HTML do modal com scroll
    const modalHTML = `
        <div class="detailed-game-over-overlay" id="detailed-game-over-modal">
            <div class="detailed-game-over-modal">
                <!-- Cabeçalho fixo -->
                <div class="game-over-header ${winner}">
                    <div class="game-over-icon">
                        ${icon}
                    </div>
                    <div class="game-over-title">${title}</div>
                    <div class="game-over-message">${message}</div>
                    <div class="game-over-reason">
                        ${reason === 'hp_zero' ? 'Fim por HP zero' : 'Fim por esgotamento de cartas'}
                    </div>
                </div>
                
                <!-- Conteúdo com scroll -->
                <div class="game-over-content-scroll">
                    <!-- Resultado HP -->
                    <div class="hp-result-section">
                        <h3><i class="fas fa-heart"></i> RESULTADO FINAL DE HP</h3>
                        <div class="hp-final-display">
                            <div class="hp-final-player ${winner === 'player' ? 'winner-hp' : ''}">
                                <div class="hp-final-label">VOCÊ</div>
                                <div class="hp-final-value">${gameState.playerHP} HP</div>
                                ${winner === 'player' ? '<div class="hp-winner-badge">🏆 VENCEDOR</div>' : ''}
                            </div>
                            <div class="hp-final-vs">VS</div>
                            <div class="hp-final-ia ${winner === 'ia' ? 'winner-hp' : ''}">
                                <div class="hp-final-label">IA</div>
                                <div class="hp-final-value">${gameState.iaHP} HP</div>
                                ${winner === 'ia' ? '<div class="hp-winner-badge">🏆 VENCEDOR</div>' : ''}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Cartas Destruídas -->
                    <div class="destruction-section">
                        <h3><i class="fas fa-skull-crossbones"></i> CARTAS DESTRUÍDAS</h3>
                        <div class="destruction-stats">
                            <div class="destruction-player">
                                <div class="destruction-title">Suas cartas destruídas:</div>
                                <div class="destruction-count">${stats.destroyedCards?.player || 0}</div>
                            </div>
                            <div class="destruction-ia">
                                <div class="destruction-title">Cartas da IA destruídas:</div>
                                <div class="destruction-count">${stats.destroyedCards?.ia || 0}</div>
                            </div>
                        </div>
                        
                        <!-- Histórico de destruições -->
                        ${destructionHistory.length > 0 ? `
                            <div class="destruction-history">
                                <h4>Histórico de destruições:</h4>
                                <div class="destruction-list">
                                    ${destructionHistory.map(destruction => `
                                        <div class="destruction-item">
                                            <div class="destruction-round">Rodada ${destruction.round}</div>
                                            <div class="destruction-details">
                                                <div class="destroyer ${destruction.destroyerSide === 'player' ? 'player-destroyer' : 'ia-destroyer'}">
                                                    ${destruction.destroyerCard}
                                                </div>
                                                <div class="destruction-icon">
                                                    <i class="fas fa-skull"></i>
                                                </div>
                                                <div class="destroyed ${destruction.destroyedSide === 'player' ? 'player-destroyed' : 'ia-destroyed'}">
                                                    ${destruction.destroyedCard}
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    
                    <!-- Histórico de Duelos -->
                    <div class="duels-section">
                        <h3><i class="fas fa-swords"></i> HISTÓRICO COMPLETO DE DUELOS</h3>
                        <div class="duels-container" id="duels-history-container">
                            <!-- Duelos serão renderizados aqui -->
                        </div>
                    </div>
                    
                    <!-- Cartas Mágicas Usadas -->
                    <div class="magic-section">
                        <h3><i class="fas fa-magic"></i> CARTAS MÁGICAS USADAS</h3>
                        <div class="magic-stats">
                            <div class="player-magic">
                                <div class="magic-title">VOCÊ: ${playerMagicUsed.length} cartas</div>
                                ${playerMagicUsed.length > 0 ? 
                                    `<div class="magic-cards-list">
                                        ${playerMagicUsed.map(magic => magic && magic.card ? `
                                            <div class="magic-card-item">
                                                <div class="magic-card-name">${magic.card.nome || 'Magia'}</div>
                                                <div class="magic-card-turn">Rodada ${magic.turn || '?'}</div>
                                            </div>
                                        ` : '').join('')}
                                    </div>` : 
                                    '<div class="no-magic">Nenhuma carta mágica usada</div>'
                                }
                            </div>
                            <div class="ia-magic">
                                <div class="magic-title">IA: ${iaMagicUsed.length} cartas</div>
                                ${iaMagicUsed.length > 0 ? 
                                    `<div class="magic-cards-list">
                                        ${iaMagicUsed.map(magic => magic && magic.card ? `
                                            <div class="magic-card-item">
                                                <div class="magic-card-name">${magic.card.nome || 'Magia'}</div>
                                                <div class="magic-card-turn">Rodada ${magic.turn || '?'}</div>
                                            </div>
                                        ` : '').join('')}
                                    </div>` : 
                                    '<div class="no-magic">Nenhuma carta mágica usada</div>'
                                }
                            </div>
                        </div>
                    </div>
                    
                    <!-- Estatísticas Gerais -->
                    <div class="stats-section">
                        <h3><i class="fas fa-chart-bar"></i> ESTATÍSTICAS DA PARTIDA</h3>
                        <div class="stats-grid">
                            <div class="stat-item">
                                <div class="stat-label">Rodadas totais</div>
                                <div class="stat-value">${gameState.roundCount || 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Suas cartas usadas</div>
                                <div class="stat-value">${stats.playerCardsUsed || 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas IA usadas</div>
                                <div class="stat-value">${stats.iaCardsUsed || 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas em seu deck</div>
                                <div class="stat-value">${gameState.playerDeck?.length || 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas no deck da IA</div>
                                <div class="stat-value">${gameState.iaDeck?.length || 0}</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Cartas em sua mão</div>
                                <div class="stat-value">${gameState.playerHand?.length || 0}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Placar com Medalhas -->
                    <div class="scoreboard-section">
                        <h3><i class="fas fa-flag"></i> PLACAR GERAL</h3>
                        <div class="scoreboard-with-medals">
                            <div class="score-player">
                                <div class="score-header">
                                    <i class="fas fa-user"></i>
                                    <span class="score-label">VOCÊ</span>
                                </div>
                                <div class="score-value">${gameState.playerWins || 0}</div>
                                <div class="score-medals">
                                    ${gameState.victoryMedals?.player ? 
                                        `<div class="medals-count">
                                            <i class="fas fa-medal" style="color: #ffd700;"></i>
                                            <span>${gameState.victoryMedals.player}</span>
                                        </div>` : 
                                        ''
                                    }
                                </div>
                            </div>
                            <div class="score-vs">VS</div>
                            <div class="score-ia">
                                <div class="score-header">
                                    <span class="score-label">IA</span>
                                    <i class="fas fa-robot"></i>
                                </div>
                                <div class="score-value">${gameState.iaWins || 0}</div>
                                <div class="score-medals">
                                    ${gameState.victoryMedals?.ia ? 
                                        `<div class="medals-count">
                                            <i class="fas fa-medal" style="color: #c0c0c0;"></i>
                                            <span>${gameState.victoryMedals.ia}</span>
                                        </div>` : 
                                        ''
                                    }
                                </div>
                            </div>
                        </div>
                        <div class="total-games">Total de Partidas: ${gameState.totalGames || 0}</div>
                    </div>
                </div>
                
                <!-- Botões fixos -->
                <div class="game-over-buttons">
                    <button class="btn-new-game" onclick="restartGameWithNewDeck()">
                        <i class="fas fa-redo"></i> NOVA PARTIDA
                    </button>
                    <button class="btn-main-menu" onclick="goToMainMenu()">
                        <i class="fas fa-home"></i> MENU PRINCIPAL
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Renderizar histórico de duelos
    setTimeout(() => {
        renderDuelsHistory();
    }, 100);
    
    // Adicionar estilos
    addDetailedModalStylesWithScroll();
}


function registerCardDestruction(destroyerSide, destroyerCard, destroyedSide, destroyedCard, round) {
    if (!gameState.gameStats) {
        gameState.gameStats = {
            destructionHistory: []
        };
    }
    
    if (!gameState.gameStats.destructionHistory) {
        gameState.gameStats.destructionHistory = [];
    }
    
    gameState.gameStats.destructionHistory.push({
        round: round || gameState.roundCount,
        destroyerSide: destroyerSide,
        destroyerCard: destroyerCard.nome || 'Carta Desconhecida',
        destroyedSide: destroyedSide,
        destroyedCard: destroyedCard.nome || 'Carta Desconhecida'
    });
    
    // Atualizar contador de destruições
    if (destroyedSide === 'player') {
        gameState.gameStats.destroyedCards.player = (gameState.gameStats.destroyedCards.player || 0) + 1;
    } else {
        gameState.gameStats.destroyedCards.ia = (gameState.gameStats.destroyedCards.ia || 0) + 1;
    }
}


function renderDuelsHistory() {
    const container = document.getElementById('duels-history-container');
    if (!container) return;
    
    if (!gameState.gameStats || !gameState.gameStats.duelsHistory || gameState.gameStats.duelsHistory.length === 0) {
        container.innerHTML = `
            <div class="no-duels">
                <i class="fas fa-history"></i>
                <span>Nenhum duelo registrado</span>
            </div>
        `;
        return;
    }
    
    const duels = gameState.gameStats.duelsHistory;
    container.innerHTML = '';
    
    duels.forEach((duel, index) => {
        const duelElement = document.createElement('div');
        duelElement.className = 'duel-history-item';
        
        // Determinar resultado do duelo
        let playerStatus = 'normal';
        let iaStatus = 'normal';
        
        if (duel.winner === 'player') {
            playerStatus = 'winner';
            iaStatus = 'loser';
        } else if (duel.winner === 'ia') {
            playerStatus = 'loser';
            iaStatus = 'winner';
        } else if (duel.winner === 'draw') {
            playerStatus = 'draw';
            iaStatus = 'draw';
        }
        
        // Verificar se carta foi destruída neste duelo
        const playerDestroyed = (duel.playerAfterStats && duel.playerAfterStats.atk <= 0 && duel.playerAfterStats.def <= 0);
        const iaDestroyed = (duel.iaAfterStats && duel.iaAfterStats.atk <= 0 && duel.iaAfterStats.def <= 0);
        
        if (playerDestroyed) playerStatus = 'destroyed';
        if (iaDestroyed) iaStatus = 'destroyed';
        
        duelElement.innerHTML = `
            <div class="duel-header">
                <span class="duel-round">Rodada ${duel.round || index + 1}</span>
                <span class="duel-result">
                    ${duel.winner === 'player' ? '🏆 Você venceu' : 
                      duel.winner === 'ia' ? '🤖 IA venceu' : 
                      '🤝 Empate'}
                </span>
            </div>
            <div class="duel-cards-side">
                <!-- Carta do Jogador -->
                <div class="duel-card-display ${playerStatus}">
                    ${duel.playerCard ? `
                        <div class="duel-card-image">
                            <img src="${duel.playerCard.img || 'img/default-card.webp'}" 
                                 alt="${duel.playerCard.nome}"
                                 onerror="this.src='img/default-card.webp'">
                        </div>
                        <div class="duel-card-info">
                            <div class="duel-card-name">${duel.playerCard.nome}</div>
                            <div class="duel-card-stats">
                                <span class="atk-stat">ATK: ${duel.playerAtk || 0}</span>
                                <span class="def-stat">DEF: ${duel.playerDef || 0}</span>
                            </div>
                            ${playerStatus === 'destroyed' ? 
                                '<div class="destroyed-badge"><i class="fas fa-skull"></i> DESTRUÍDA</div>' : 
                                ''}
                        </div>
                    ` : `
                        <div class="no-card">Sem carta</div>
                    `}
                </div>
                
                <!-- VS -->
                <div class="duel-vs-center">
                    <div class="vs-circle">VS</div>
                </div>
                
                <!-- Carta da IA -->
                <div class="duel-card-display ${iaStatus}">
                    ${duel.iaCard ? `
                        <div class="duel-card-image">
                            <img src="${duel.iaCard.img || 'img/default-card.webp'}" 
                                 alt="${duel.iaCard.nome}"
                                 onerror="this.src='img/default-card.webp'">
                        </div>
                        <div class="duel-card-info">
                            <div class="duel-card-name">${duel.iaCard.nome}</div>
                            <div class="duel-card-stats">
                                <span class="atk-stat">ATK: ${duel.iaAtk || 0}</span>
                                <span class="def-stat">DEF: ${duel.iaDef || 0}</span>
                            </div>
                            ${iaStatus === 'destroyed' ? 
                                '<div class="destroyed-badge"><i class="fas fa-skull"></i> DESTRUÍDA</div>' : 
                                ''}
                        </div>
                    ` : `
                        <div class="no-card">Sem carta</div>
                    `}
                </div>
            </div>
        `;
        
        container.appendChild(duelElement);
    });
}


function addDetailedModalStyles() {
    const styles = `
        /* ... (manter todos os estilos anteriores) ... */
        
        /* Estilos para quando não há duelos */
        .no-duels {
            text-align: center;
            padding: 40px 20px;
            color: rgba(255, 255, 255, 0.5);
        }
        
        .no-duels i {
            font-size: 3rem;
            margin-bottom: 15px;
            display: block;
        }
        
        .no-card {
            width: 60px;
            height: 84px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            color: rgba(255, 255, 255, 0.5);
            font-size: 0.8rem;
        }
        
        /* Estilo para cartas perdedoras (preto e branco) */
        .duel-card-item.loser .duel-card-image img {
            filter: grayscale(100%) brightness(0.5);
        }
        
        /* Estilo para cartas vencedoras (coloridas) */
        .duel-card-item.winner .duel-card-image img {
            filter: none;
            border: 2px solid #00ff00;
        }
        
        /* Estilo para empates */
        .duel-card-item.draw .duel-card-image img {
            filter: sepia(100%) hue-rotate(180deg);
            border: 2px solid #9d4edd;
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-detailed-modal-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-detailed-modal-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}

if (typeof getCardById === 'undefined') {
    window.getCardById = function(id) {
        return {
            id: id,
            nome: `Carta ${id}`,
            atk: Math.floor(Math.random() * 1000) + 500,
            def: Math.floor(Math.random() * 800) + 300,
            img: `img/card${id}.webp`,
            type: 'common',
            deckId: id
        };
    };
}


function restartGameWithNewDeck() {
    console.log("Reiniciando jogo com novos decks...");
    
    // Remover modal
    const modal = document.getElementById('detailed-game-over-modal');
    if (modal) {
        modal.remove();
    }
    
    // Resetar estado do jogo
    resetGame();
    
    // Inicializar novos decks (28 cartas únicas)
    initializeDecks();
    
    // Atualizar interface
    updateUI();
    updateMobileUI();
    updateMobileSpecialBars();
    updateVictoryMedalsDisplay();
    
    // Mostrar notificação
    showMobileNotification("Novo jogo iniciado com 28 cartas únicas!");
    
    // Mostrar modal de início
    setTimeout(() => {
        showStartModal();
    }, 500);
}


function addCardDrawAnimationStyles() {
    const styles = `
        @keyframes drawNotificationSlide {
            from {
                opacity: 0;
                transform: translate(-50%, 20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
        
        @keyframes drawNotificationFadeOut {
            from {
                opacity: 1;
                transform: translate(-50%, 0);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -20px);
            }
        }
        
        .card-draw-notification .draw-icon {
            font-size: 2rem;
        }
        
        .card-draw-notification .draw-content {
            text-align: left;
        }
        
        .card-draw-notification .draw-title {
            font-weight: bold;
            font-size: 1rem;
            margin-bottom: 5px;
        }
        
        .card-draw-notification .draw-card-name {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 5px;
        }
        
        .card-draw-notification .draw-card-stats {
            display: flex;
            gap: 10px;
            font-size: 0.9rem;
        }
        
        .card-draw-notification.player .atk-stat {
            color: #00ff88;
        }
        
        .card-draw-notification.player .def-stat {
            color: #0088ff;
        }
        
        .card-draw-notification.ia .atk-stat {
            color: #ff5555;
        }
        
        .card-draw-notification.ia .def-stat {
            color: #ffaa00;
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-card-draw-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-card-draw-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}




function goToMainMenu() {
    // Remover modal
    const modal = document.getElementById('detailed-game-over-modal');
    if (modal) {
        modal.remove();
    }
    
    // Resetar estado do jogo
    resetGame();
    
    // Mostrar menu principal
    showStartModal();
}

// ============================================
// MODIFICAÇÕES NAS FUNÇÕES EXISTENTES
// ============================================

// Modificar função de destruição para usar novo sistema
const originalDestroyCardWithAnimation = destroyCardWithAnimation;
window.destroyCardWithAnimation = function(side, slot, cardName) {
    // Chamar função original para animação
    originalDestroyCardWithAnimation.call(this, side, slot, cardName);
    
    // Encontrar a carta no tabuleiro
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const card = board[slot];
    
    if (card) {
        // Usar nova função de destruição com reposição
        destroyCardWithReplacement(side, slot, card);
    }
};



function recordDuel(playerCard, iaCard, round, winner) {
    // **CORREÇÃO: Garantir que gameStats existe**
    if (!gameState.gameStats) {
        console.log("GameStats não inicializado. Inicializando...");
        gameState.gameStats = {
            duelsHistory: [],
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            destroyedCards: { player: 0, ia: 0 }
        };
    }
    
    // **CORREÇÃO: Garantir que duelsHistory existe**
    if (!gameState.gameStats.duelsHistory) {
        gameState.gameStats.duelsHistory = [];
    }
    
    // Criar objeto de duelo seguro
    const duelRecord = {
        round: round || gameState.roundCount || 0,
        playerCard: null,
        iaCard: null,
        playerAtk: 0,
        playerDef: 0,
        iaAtk: 0,
        iaDef: 0,
        winner: winner || null
    };
    
    // Adicionar informações da carta do jogador se existir
    if (playerCard) {
        duelRecord.playerCard = {
            nome: playerCard.nome || 'Desconhecida',
            img: playerCard.img || 'img/default-card.webp',
            atk: playerCard.atk || 0,
            def: playerCard.def || 0
        };
        duelRecord.playerAtk = playerCard.currentAtk || playerCard.atk || 0;
        duelRecord.playerDef = playerCard.currentDef || playerCard.def || 0;
    }
    
    // Adicionar informações da carta da IA se existir
    if (iaCard) {
        duelRecord.iaCard = {
            nome: iaCard.nome || 'Desconhecida',
            img: iaCard.img || 'img/default-card.webp',
            atk: iaCard.atk || 0,
            def: iaCard.def || 0
        };
        duelRecord.iaAtk = iaCard.currentAtk || iaCard.atk || 0;
        duelRecord.iaDef = iaCard.currentDef || iaCard.def || 0;
    }
    
    // Adicionar ao histórico
    gameState.gameStats.duelsHistory.push(duelRecord);
    
    // Limitar histórico aos últimos 10 duelos
    if (gameState.gameStats.duelsHistory.length > 10) {
        gameState.gameStats.duelsHistory.shift();
    }
    
    console.log(`Duelo registrado: Rodada ${duelRecord.round}, Vencedor: ${winner || 'Empate'}`);
}

// Modificar função de resolução de duelo para registrar
const originalResolveDuel = resolveDuel;
window.resolveDuel = function(playerCard, iaCard, side) {
    const result = originalResolveDuel.call(this, playerCard, iaCard, side);
    
    // Determinar vencedor do duelo
    let winner = null;
    if (result.playerAfterStats.atk <= 0 && result.playerAfterStats.def <= 0) {
        winner = 'ia';
    } else if (result.iaAfterStats.atk <= 0 && result.iaAfterStats.def <= 0) {
        winner = 'player';
    }
    
    // Registrar duelo
    recordDuel(playerCard, iaCard, gameState.roundCount, winner);
    
    return result;
};

// Modificar função de colocar carta para contar uso
const originalPlaceMagicCard = placeMagicCard;
window.placeMagicCard = function(card) {
    // Contar carta usada
    if (gameState.gameStats) {
        gameState.gameStats.playerCardsUsed++;
    }
    
    originalPlaceMagicCard.call(this, card);
};

const originalSetCardPosition = setCardPosition;
window.setCardPosition = function(position) {
    // Contar carta usada
    if (gameState.gameStats) {
        gameState.gameStats.playerCardsUsed++;
    }
    
    originalSetCardPosition.call(this, position);
};

// Modificar função de turno da IA para contar uso de cartas
const originalIaTurnButton = iaTurnButton;
window.iaTurnButton = function() {
    // Contar carta usada pela IA
    if (gameState.gameStats) {
        gameState.gameStats.iaCardsUsed++;
    }
    
    originalIaTurnButton.call(this);
};

// ============================================
// INICIALIZAÇÃO DO SISTEMA
// ============================================

// Sobrescrever função startGame para usar novo sistema de decks
const originalStartGame = startGame;
window.startGame = function(whoStarts) {
    // Inicializar decks (28 cartas únicas)
    initializeDecks();
    
    // Chamar função original
    if (originalStartGame) {
        originalStartGame.call(this, whoStarts);
    } else {
        // Fallback se função original não existir
        gameState.gameActive = true;
        gameState.turn = whoStarts;
        updateUI();
        updateMobileUI();
    }
    
    // Adicionar estilos de animação
    addCardDrawAnimationStyles();
};

// Modificar função resetGame
const originalResetGame = resetGame;
window.resetGame = function() {
    // Manter algumas variáveis
    const playerWins = gameState.playerWins || 0;
    const iaWins = gameState.iaWins || 0;
    const totalGames = gameState.totalGames || 0;
    const victoryMedals = gameState.victoryMedals || { player: 0, ia: 0 };
    
    // Resetar estado do jogo
    gameState = {
        // Manter placar
        playerWins: playerWins,
        iaWins: iaWins,
        totalGames: totalGames,
        victoryMedals: victoryMedals,
        
        // Resetar estado do jogo
        gameActive: false,
        gameEnded: false,
        turn: 'player',
        roundCount: 0,
        cardsUsed: 0,
        playerHP: 4000,
        iaHP: 4000,
        playerMode: 'attack',
        iaMode: 'attack',
        lastBattleWinner: null,
        lastBattleDamage: 0,
        damageLog: [],
        battleLog: [],
        playerHand: [],
        iaHand: [],
        playerDeck: [],
        iaDeck: [],
        playerBoard: { m1: null, m2: null, magic: null },
        iaBoard: { m1: null, m2: null, magic: null },
        playerDeckExhausted: false,
        iaDeckExhausted: false,
        
        // Inicializar gameStats vazio
        gameStats: {
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            playerMagicUsed: 0,
            iaMagicUsed: 0,
            duelsHistory: [],
            destroyedCards: {
                player: 0,
                ia: 0
            },
            destructionHistory: [],
            playerCardsDrawn: 0,
            iaCardsDrawn: 0
        },
        
        // Variáveis de dano
        lastDamageToPlayer: 0,
        lastDamageToIA: 0,
        lastPlayerCardName: '',
        lastIACardName: '',
        
        // Sistema especial
        playerSpecialBar: 0,
        iaSpecialBar: 0,
        playerSpecialReady: false,
        iaSpecialReady: false,
        playerSpecialUsed: false,
        iaSpecialUsed: false,
        nextPlayerAtkZero: false,
        nextIAAtkZero: false
    };
    
    // Chamar função original se existir
    if (originalResetGame) {
        originalResetGame.call(this);
    }
    
    console.log("Jogo resetado com segurança!");
};

function ensureGameStats() {
    if (!gameState.gameStats) {
        gameState.gameStats = {
            playerCardsUsed: 0,
            iaCardsUsed: 0,
            magicCardsUsed: [],
            playerMagicUsed: 0,
            iaMagicUsed: 0,
            duelsHistory: [],
            destroyedCards: {
                player: 0,
                ia: 0
            },
            destructionHistory: [],
            playerCardsDrawn: 0,
            iaCardsDrawn: 0
        };
    }
    
    // Garantir que destroyedCards existe
    if (!gameState.gameStats.destroyedCards) {
        gameState.gameStats.destroyedCards = {
            player: 0,
            ia: 0
        };
    }
    
    return gameState.gameStats;
}



function monitorDecks() {
    const playerDeckCount = gameState.playerDeck ? gameState.playerDeck.length : 0;
    const iaDeckCount = gameState.iaDeck ? gameState.iaDeck.length : 0;
    const playerHandCount = gameState.playerHand ? gameState.playerHand.length : 0;
    const iaHandCount = gameState.iaHand ? gameState.iaHand.length : 0;
    
    // Calcular total de cartas usadas
    const playerTotalUsed = (gameState.gameStats?.playerCardsDrawn || 0);
    const iaTotalUsed = (gameState.gameStats?.iaCardsDrawn || 0);
    
    console.log("=== MONITORAMENTO DE DECK ===");
    console.log(`Jogador: Deck ${playerDeckCount}/28 | Mão ${playerHandCount} | Usadas ${playerTotalUsed}`);
    console.log(`IA: Deck ${iaDeckCount}/28 | Mão ${iaHandCount} | Usadas ${iaTotalUsed}`);
    
    // Atualizar display
    updateDeckCountDisplay();
    
    // Verificar se decks estão ficando baixos
    if (playerDeckCount <= 5 && !gameState.playerDeckExhausted) {
        showMobileNotification(`⚠️ Seu deck está acabando: ${playerDeckCount} cartas restantes`, "warning");
    }
    
    if (iaDeckCount <= 5 && !gameState.iaDeckExhausted) {
        addBattleLog(`⚠️ Deck da IA está acabando: ${iaDeckCount} cartas`, "ia");
    }
    
    // Verificar se acabou completamente
    if (playerDeckCount === 0 && playerHandCount === 0 && 
        !gameState.playerBoard.m1 && !gameState.playerBoard.m2) {
        console.log("Jogador acabou todas as cartas!");
        gameState.playerDeckExhausted = true;
        
        if (!gameState.iaDeckExhausted) {
            showMobileNotification("🏁 Todas suas 28 cartas foram usadas!", "deck_exhausted");
        }
        
        setTimeout(() => {
            checkGameEndByDeckExhaustion();
        }, 1000);
    }
    
    if (iaDeckCount === 0 && iaHandCount === 0 && 
        !gameState.iaBoard.m1 && !gameState.iaBoard.m2) {
        console.log("IA acabou todas as cartas!");
        gameState.iaDeckExhausted = true;
        
        setTimeout(() => {
            checkGameEndByDeckExhaustion();
        }, 1000);
    }
}


function checkGameEndByDeckExhaustion() {
    // Verificar se ambos acabaram as cartas
    if ((gameState.playerDeckExhausted && gameState.iaDeckExhausted) || 
        (!hasAnyCards('player') && !hasAnyCards('ia'))) {
        
        console.log("Fim de jogo por esgotamento total de cartas!");
        gameState.gameActive = false;
        
        // Determinar vencedor baseado no HP
        let winner = 'draw';
        let title = 'EMPATE!';
        let message = `Ambos usaram todas as 28 cartas!`;
        let icon = '<i class="fas fa-handshake"></i>';
        
        if (gameState.playerHP > gameState.iaHP) {
            winner = 'player';
            title = 'VITÓRIA!';
            message = `Você venceu! Todas cartas usadas. HP: ${gameState.playerHP} vs ${gameState.iaHP}`;
            icon = '<i class="fas fa-trophy"></i>';
            
            addVictoryMedal('player');
            
        } else if (gameState.iaHP > gameState.playerHP) {
            winner = 'ia';
            title = 'DERROTA!';
            message = `IA venceu! Todas cartas usadas. HP: ${gameState.iaHP} vs ${gameState.playerHP}`;
            icon = '<i class="fas fa-skull-crossbones"></i>';
            
            addVictoryMedal('ia');
        }
        
        // Atualizar placar
        if (winner === 'player') {
            gameState.playerWins = (gameState.playerWins || 0) + 1;
        } else if (winner === 'ia') {
            gameState.iaWins = (gameState.iaWins || 0) + 1;
        }
        gameState.totalGames = (gameState.totalGames || 0) + 1;
        
        // Mostrar modal detalhado
        setTimeout(() => {
            createDetailedGameOverModal(winner, title, message, icon, 'deck_exhaustion');
        }, 2000);
        
        return true;
    }
    
    return false;
}

function hasAnyCards(side) {
    const deck = side === 'player' ? gameState.playerDeck : gameState.iaDeck;
    const hand = side === 'player' ? gameState.playerHand : gameState.iaHand;
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    
    return deck.length > 0 || 
           hand.length > 0 || 
           board.m1 !== null || 
           board.m2 !== null;
}

function updateDeckCountDisplay(playerCount, iaCount) {
    // Atualizar no mobile UI
    const playerDeckElement = document.getElementById('player-deck-count');
    const iaDeckElement = document.getElementById('ia-deck-count');
    
    if (playerDeckElement) {
        playerDeckElement.textContent = playerCount;
        playerDeckElement.style.color = playerCount <= 5 ? '#ff5555' : '#00b894';
    }
    
    if (iaDeckElement) {
        iaDeckElement.textContent = iaCount;
        iaDeckElement.style.color = iaCount <= 5 ? '#ff5555' : '#e17055';
    }
}

function initializeCompleteDeckSystem() {
    console.log("Inicializando sistema completo de decks (28 cartas únicas)...");
    
    // 1. Inicializar sistema de cartas
    initializeCardSystem();
    
    // 2. Resetar decks
    gameState.playerDeck = [];
    gameState.iaDeck = [];
    
    // 3. Cada jogador recebe 28 cartas únicas
    for (let i = 0; i < 28; i++) {
        const playerCard = getRandomUniqueCard();
        const iaCard = getRandomUniqueCard();
        
        if (playerCard) {
            gameState.playerDeck.push(playerCard);
        }
        
        if (iaCard) {
            gameState.iaDeck.push(iaCard);
        }
    }
    
    console.log(`Decks criados: Jogador tem ${gameState.playerDeck.length} cartas, IA tem ${gameState.iaDeck.length}`);
    
    // 4. Distribuir 4 cartas iniciais para cada jogador (sem repor do deck ainda)
    distributeInitialCards();
    
    // 5. Inicializar estatísticas
    initializeGameStats();
    
    // 6. Log detalhado
    logDeckDetails();
}

function addDeckCountToMobileUI() {
    // Adicionar contadores de deck ao header mobile
    const mobileHeader = document.querySelector('.mobile-header');
    if (!mobileHeader) return;
    
    // Remover contadores existentes
    document.querySelectorAll('.deck-counter').forEach(el => el.remove());
    
    // Adicionar contador do jogador
    const playerDeckCounter = document.createElement('div');
    playerDeckCounter.className = 'deck-counter player-deck';
    playerDeckCounter.id = 'player-deck-count';
    playerDeckCounter.innerHTML = `
        <i class="fas fa-layer-group"></i>
        <span>${gameState.playerDeck?.length || 0}/28</span>
    `;
    playerDeckCounter.style.cssText = `
        position: absolute;
        left: 10px;
        top: 80px;
        background: rgba(0,0,0,0.7);
        padding: 5px 10px;
        border-radius: 15px;
        color: #00b894;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 5px;
        z-index: 1000;
        font-size: 0.9rem;
    `;
    
    // Adicionar contador da IA
    const iaDeckCounter = document.createElement('div');
    iaDeckCounter.className = 'deck-counter ia-deck';
    iaDeckCounter.id = 'ia-deck-count';
    iaDeckCounter.innerHTML = `
        <i class="fas fa-layer-group"></i>
        <span>${gameState.iaDeck?.length || 0}/28</span>
    `;
    iaDeckCounter.style.cssText = `
        position: absolute;
        right: 10px;
        top: 80px;
        background: rgba(0,0,0,0.7);
        padding: 5px 10px;
        border-radius: 15px;
        color: #e17055;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 5px;
        z-index: 1000;
        font-size: 0.9rem;
    `;
    
    mobileHeader.appendChild(playerDeckCounter);
    mobileHeader.appendChild(iaDeckCounter);
}



function updateDeckCountDisplay() {
    const playerDeckCount = gameState.playerDeck ? gameState.playerDeck.length : 0;
    const iaDeckCount = gameState.iaDeck ? gameState.iaDeck.length : 0;
    
    // Atualizar no mobile UI
    const playerDeckElement = document.getElementById('player-deck-count');
    const iaDeckElement = document.getElementById('ia-deck-count');
    
    if (playerDeckElement) {
        playerDeckElement.innerHTML = `<i class="fas fa-layer-group"></i><span>${playerDeckCount}/28</span>`;
        playerDeckElement.style.color = playerDeckCount <= 5 ? '#ff5555' : '#00b894';
    }
    
    if (iaDeckElement) {
        iaDeckElement.innerHTML = `<i class="fas fa-layer-group"></i><span>${iaDeckCount}/28</span>`;
        iaDeckElement.style.color = iaDeckCount <= 5 ? '#ff5555' : '#e17055';
    }
    
    // Log para debug
    console.log(`Decks atualizados: Jogador ${playerDeckCount}/28, IA ${iaDeckCount}/28`);
}


function showCardDrawNotification(card, side) {
    const notification = document.createElement('div');
    notification.className = `card-draw-notification ${side}`;
    
    notification.innerHTML = `
        <div class="draw-icon">
            <i class="fas fa-plus-circle"></i>
        </div>
        <div class="draw-content">
            <div class="draw-title">NOVA CARTA!</div>
            <div class="draw-card-name">${card.nome}</div>
            <div class="draw-card-stats">
                <span class="atk-stat">ATK: ${card.atk}</span>
                <span class="def-stat">DEF: ${card.def}</span>
            </div>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: ${side === 'player' ? '70%' : '30%'};
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, 
            ${side === 'player' ? 'rgba(0, 184, 148, 0.9)' : 'rgba(225, 112, 85, 0.9)'}, 
            ${side === 'player' ? 'rgba(0, 206, 201, 0.9)' : 'rgba(231, 76, 60, 0.9)'});
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        font-family: 'Orbitron', sans-serif;
        z-index: 30000;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
        border: 2px solid ${side === 'player' ? '#00b894' : '#e17055'};
        animation: drawNotificationSlide 0.5s ease-out;
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 80%;
        backdrop-filter: blur(10px);
    `;
    
    document.getElementById('mobile-overlay').appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'drawNotificationFadeOut 0.5s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }
    }, 3000);
}

function forceShowHandWithNewCards() {
    console.log("Forçando exibição da mão com novas cartas...");
    
    // 1. Atualizar visual da mão
    updateMobileHand();
    
    // 2. Abrir a mão se não estiver aberta
    if (!mobileGameState.isHandOpen) {
        const handOverlay = document.getElementById('mobile-hand-overlay');
        if (handOverlay) {
            handOverlay.classList.add('active');
            mobileGameState.isHandOpen = true;
            
            // Adicionar animação especial
            handOverlay.classList.add('new-cards-visible');
            setTimeout(() => {
                handOverlay.classList.remove('new-cards-visible');
            }, 2000);
        }
    }
    
    // 3. Destacar novas cartas
    highlightNewCardsInHand();
}

function highlightNewCardsInHand() {
    const handCards = document.querySelectorAll('.hand-card');
    handCards.forEach((card, index) => {
        if (index === handCards.length - 1) { // Última carta (mais recente)
            card.classList.add('highlight-new');
            setTimeout(() => {
                card.classList.remove('highlight-new');
            }, 3000);
        }
    });
}

function replaceDestroyedCard(side) {
    console.log(`=== REPOSIÇÃO DE CARTA PARA: ${side} ===`);
    console.log(`Deck ${side}:`, gameState[side === 'player' ? 'playerDeck' : 'iaDeck']?.length, "cartas");
    console.log(`Mão ${side}:`, gameState[side === 'player' ? 'playerHand' : 'iaHand']?.length, "cartas");
    
    const deck = side === 'player' ? gameState.playerDeck : gameState.iaDeck;
    const hand = side === 'player' ? gameState.playerHand : gameState.iaHand;
    
    if (!Array.isArray(deck)) {
        console.error(`Deck ${side} não é um array!`);
        gameState[side === 'player' ? 'playerDeck' : 'iaDeck'] = [];
        return false;
    }
    
    if (!Array.isArray(hand)) {
        console.error(`Mão ${side} não é um array!`);
        gameState[side === 'player' ? 'playerHand' : 'iaHand'] = [];
    }
    
    if (deck.length > 0) {
        // Pegar próxima carta do deck
        const newCard = deck.shift();
        
        // Inicializar estatísticas da carta
        initializeCardStats(newCard);
        
        // Adicionar à mão
        hand.push(newCard);
        
        console.log(`${side} recebeu: ${newCard.nome}`);
        console.log(`Deck restante: ${deck.length} cartas`);
        console.log(`Mão agora: ${hand.length} cartas`);
        
        // Atualizar estatísticas
        if (side === 'player') {
            gameState.gameStats.playerCardsDrawn = (gameState.gameStats.playerCardsDrawn || 0) + 1;
            
            // **CRÍTICO: Atualizar a mão VISUALMENTE**
            updateMobileHand();
            
            // Mostrar notificação
            showCardDrawNotification(newCard, 'player');
            
            // Forçar abertura da mão para mostrar nova carta
            if (!mobileGameState.isHandOpen) {
                setTimeout(() => {
                    toggleMobileHand();
                    // Fechar após 3 segundos
                    setTimeout(() => {
                        if (mobileGameState.isHandOpen) {
                            toggleMobileHand();
                        }
                    }, 3000);
                }, 500);
            }
            
        } else {
            gameState.gameStats.iaCardsDrawn = (gameState.gameStats.iaCardsDrawn || 0) + 1;
        }
        
        // Atualizar contador de deck no UI
        updateDeckCountDisplay();
        
        return true;
    } else {
        // Deck vazio
        console.log(`${side}: DECK ESGOTADO!`);
        
        if (side === 'player') {
            gameState.playerDeckExhausted = true;
            addBattleLog("🏁 Seu deck está vazio!", "deck_exhausted");
            
            // Mostrar notificação
            showNoCardsNotification('player');
            
            // Atualizar UI para mostrar que não há mais cartas
            updateMobileHand();
            
        } else {
            gameState.iaDeckExhausted = true;
            addBattleLog("🏁 Deck da IA está vazio!", "deck_exhausted");
        }
        
        // Verificar fim de jogo
        checkDeckExhaustion();
        
        return false;
    }
}

function updateHandCountDisplay() {
    const handCountElement = document.getElementById('mobile-hand-count');
    if (handCountElement) {
        handCountElement.textContent = gameState.playerHand.length;
        
        // Animação quando recebe nova carta
        handCountElement.classList.add('hand-updated');
        setTimeout(() => {
            handCountElement.classList.remove('hand-updated');
        }, 1000);
    }
    
    // Atualizar também no botão de toggle da mão
    const handToggle = document.querySelector('.hand-toggle .count-badge');
    if (handToggle) {
        handToggle.textContent = gameState.playerHand.length;
    }
}

function temporarilyShowHand() {
    // Se a mão já estiver aberta, não fazer nada
    if (mobileGameState.isHandOpen) return;
    
    console.log("Mostrando mão temporariamente para nova carta...");
    
    // Abrir a mão
    toggleMobileHand();
    
    // Fechar automaticamente após 3 segundos
    setTimeout(() => {
        if (mobileGameState.isHandOpen) {
            toggleMobileHand();
        }
    }, 3000);
}

function showNoCardsNotification(side) {
    const notification = document.createElement('div');
    notification.className = `no-cards-notification ${side}`;
    
    notification.innerHTML = `
        <div class="no-cards-icon">
            <i class="fas fa-exclamation-triangle"></i>
        </div>
        <div class="no-cards-content">
            <div class="no-cards-title">DECK ESGOTADO!</div>
            <div class="no-cards-message">
                Todas as 28 cartas foram usadas
            </div>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(255, 85, 85, 0.95), rgba(231, 76, 60, 0.95));
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        font-family: 'Orbitron', sans-serif;
        z-index: 35000;
        text-align: center;
        box-shadow: 0 15px 40px rgba(255, 85, 85, 0.5);
        border: 3px solid #ff5555;
        animation: noCardsPulse 2s ease-out;
        display: flex;
        align-items: center;
        gap: 20px;
        max-width: 90%;
        backdrop-filter: blur(10px);
    `;
    
    document.getElementById('mobile-overlay').appendChild(notification);
    
    // Remover após 4 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'noCardsFadeOut 0.5s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }
    }, 4000);
}

function destroyCardAnimation(side, slot, cardName) {
    const slotId = side === 'player' ? `mobile-player-slot-${slot === 'm1' ? '1' : '2'}` : 
                                     `mobile-ia-slot-${slot === 'm1' ? '1' : '2'}`;
    
    const slotElement = document.getElementById(slotId);
    if (slotElement) {
        slotElement.classList.add('destroying');
        
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const fragment = document.createElement('div');
                fragment.style.cssText = `
                    position: absolute;
                    width: 15px;
                    height: 15px;
                    background: ${i % 2 === 0 ? '#ff5555' : '#ffaa00'};
                    border-radius: 50%;
                    animation: mobileFragment 0.8s ease-out forwards;
                    left: ${Math.random() * 80 + 10}%;
                    top: ${Math.random() * 80 + 10}%;
                    z-index: 10;
                `;
                
                fragment.style.setProperty('--tx', (Math.random() * 2 - 1));
                fragment.style.setProperty('--ty', (Math.random() * 2 - 1));
                
                slotElement.appendChild(fragment);
                
                setTimeout(() => {
                    if (fragment.parentNode) {
                        fragment.remove();
                    }
                }, 800);
            }, i * 100);
        }
        
        setTimeout(() => {
            slotElement.classList.remove('destroying');
            slotElement.innerHTML = `
                <div class="slot-content">+</div>
                <div class="slot-hint">Toque para colocar carta</div>
            `;
            slotElement.classList.add('empty');
            slotElement.classList.add('available');
            
            slotElement.querySelectorAll('.card-in-slot').forEach(el => el.remove());
        }, 1000);
    }
}


function giveRandomMagicCard(side) {
    // Escolher carta mágica aleatória
    const randomIndex = Math.floor(Math.random() * specialMagicCards.length);
    const magicCardId = specialMagicCards[randomIndex];
    
    // Criar carta mágica
    const magicCard = {
        id: magicCardId,
        nome: magicCardDetails[magicCardId]?.name || `Magia Especial ${magicCardId}`,
        effect: magicCardDetails[magicCardId]?.effectType || 'special',
        img: `img/${magicCardId}.webp`,
        type: 'magic',
        deckId: `magic_${magicCardId}`
    };
    
    // Adicionar à mão do jogador ou IA
    if (side === 'player') {
        gameState.playerHand.push(magicCard);
        addBattleLog(`✨ VOCÊ recebeu carta mágica especial: ${magicCard.nome}`, "magic");
        
        // Resetar barra especial
        gameState.playerSpecialBar = 0;
        gameState.playerSpecialReady = false;
        gameState.playerSpecialUsed = false;
    } else {
        gameState.iaHand.push(magicCard);
        addBattleLog(`✨ IA recebeu carta mágica especial: ${magicCard.nome}`, "ia_magic");
        
        // Resetar barra especial
        gameState.iaSpecialBar = 0;
        gameState.iaSpecialReady = false;
        gameState.iaSpecialUsed = false;
    }
    
    // Adicionar às estatísticas
    gameState.gameStats.magicCardsUsed.push({
        side: side,
        card: magicCard,
        turn: gameState.roundCount
    });
    
    // Atualizar barras especiais
    updateMobileSpecialBars();
    
    return magicCard;
}

// ============================================
// MODIFICAÇÃO DA FUNÇÃO DE DESTRUIÇÃO DE CARTAS
// ============================================

function destroyCardWithReplacement(side, slot, card) {
    console.log(`=== DESTRUINDO CARTA ${side} ===`);
    console.log(`Carta: ${card.nome}, Slot: ${slot}`);
    console.log(`Deck ${side} antes:`, gameState[side === 'player' ? 'playerDeck' : 'iaDeck']?.length, "cartas");
    
    // 1. Registrar destruição
    incrementDestroyedCardCount(side);
    
    // 2. Aplicar dano ao HP
    const totalDamage = (card.currentAtk || card.atk) + (card.currentDef || card.def);
    if (side === 'player') {
        gameState.playerHP = Math.max(0, gameState.playerHP - totalDamage);
        addBattleLog(`💥 Você sofreu ${totalDamage} de dano!`, "hp_damage");
        showDamageAnimation('player', totalDamage, slot === 'm1' ? 'left' : 'right');
    } else {
        gameState.iaHP = Math.max(0, gameState.iaHP - totalDamage);
        addBattleLog(`💥 IA sofreu ${totalDamage} de dano!`, "hp_damage");
        showDamageAnimation('ia', totalDamage, slot === 'm1' ? 'left' : 'right');
    }
    
    // 3. Remover do tabuleiro
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    board[slot] = null;
    
    // 4. Verificar HP zero
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => {
            checkGameEndByHP();
        }, 1000);
        return;
    }
    
    // 5. Animar destruição
    destroyCardAnimation(side, slot, card.nome);
    
    // 6. **IMPORTANTE: Para carta destruída NÃO REPOR NA MÃO**
    // Apenas contabilizar como carta usada permanentemente
    console.log(`Carta ${card.nome} destruída permanentemente. Não será reposta.`);
    
    // 7. Atualizar estatísticas
    if (side === 'player') {
        if (gameState.gameStats) {
            // Já foi contabilizado em incrementDestroyedCardCount
        }
        
        // Processar ganho de barra especial para o OPONENTE (IA)
        // porque a IA destruiu sua carta
        processCardDestruction(side, 1);
        
    } else {
        // IA perdeu carta
        processCardDestruction(side, 1);
    }
    
    // 8. Atualizar UI geral
    updateUI();
    updateMobileUI();
    updateDeckCountDisplay();
    
    // 9. Verificar fim de jogo por esgotamento de cartas
    setTimeout(() => {
        checkDeckExhaustion();
    }, 500);
}


function addEnhancedHandStyles() {
    const styles = `
        /* Mensagem para mão vazia */
        .empty-hand-message {
            text-align: center;
            padding: 40px 20px;
            color: rgba(255, 255, 255, 0.7);
        }
        
        .empty-hand-message i {
            font-size: 3rem;
            margin-bottom: 15px;
            color: rgba(255, 255, 255, 0.5);
        }
        
        .empty-hand-text {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 10px;
            color: rgba(255, 255, 255, 0.9);
        }
        
        .empty-hand-subtext {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.6);
        }
        
        /* Highlight para novas cartas */
        .hand-card.highlight-new {
            animation: newCardGlow 2s ease-in-out;
            border: 3px solid #00ff88 !important;
            transform: scale(1.05);
        }
        
        @keyframes newCardGlow {
            0%, 100% {
                box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
            }
            50% {
                box-shadow: 0 0 25px rgba(0, 255, 136, 0.9);
            }
        }
        
        /* Badge "NOVA" */
        .new-card-badge {
            position: absolute;
            top: -8px;
            right: -8px;
            background: #00ff88;
            color: #000;
            padding: 3px 8px;
            border-radius: 10px;
            font-size: 0.7rem;
            font-weight: bold;
            z-index: 10;
            animation: badgePulse 1s infinite;
        }
        
        /* Overlay da mão com animação para novas cartas */
        #mobile-hand-overlay.new-cards-visible {
            border: 3px solid #00ff88;
            box-shadow: 0 0 30px rgba(0, 255, 136, 0.5);
        }
        
        /* Melhor visualização das cartas */
        #mobile-hand-cards {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            gap: 15px;
            padding: 15px;
        }
        
        .hand-card {
            background: rgba(30, 30, 46, 0.9);
            border-radius: 10px;
            overflow: hidden;
            border: 2px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            position: relative;
            cursor: pointer;
            min-height: 160px;
        }
        
        .hand-card:hover {
            transform: translateY(-5px);
            border-color: #00d2ff;
            box-shadow: 0 10px 20px rgba(0, 210, 255, 0.3);
        }
        
        .hand-card.selected {
            border-color: #00b894;
            box-shadow: 0 0 20px rgba(0, 184, 148, 0.5);
        }
        
        .hand-card-img {
            width: 100%;
            height: 120px;
            object-fit: cover;
            display: block;
        }
        
        .card-info-overlay {
            padding: 10px;
            background: rgba(0, 0, 0, 0.8);
        }
        
        .card-name-mobile {
            font-size: 0.8rem;
            font-weight: bold;
            color: white;
            margin-bottom: 5px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .card-stats-mobile {
            display: flex;
            justify-content: space-between;
            font-size: 0.7rem;
        }
        
        .atk-stat {
            color: #ff5555;
            font-weight: bold;
        }
        
        .def-stat {
            color: #5555ff;
            font-weight: bold;
        }
        
        .magic-indicator {
            color: #9d4edd;
            font-weight: bold;
            font-size: 0.7rem;
            text-align: center;
            padding: 3px;
            background: rgba(157, 78, 221, 0.2);
            border-radius: 5px;
        }
        
        .selection-check {
            position: absolute;
            top: 5px;
            right: 5px;
            background: #00b894;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.7rem;
        }
        
        /* Contador de cartas na mão */
        #mobile-hand-count {
            font-weight: bold;
            color: #00ff88;
            animation: countPulse 0.5s ease;
        }
        
        @keyframes countPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-enhanced-hand-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-enhanced-hand-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}


document.addEventListener('DOMContentLoaded', function() {
    console.log("Inicializando sistema de mão do usuário...");
    
    // Adicionar estilos melhorados
    addEnhancedHandStyles();
    
    // Garantir que a mão seja atualizada periodicamente
    setInterval(() => {
        if (gameState.gameActive) {
            // Verificar se há novas cartas não mostradas
            const handContainer = document.getElementById('mobile-hand-cards');
            if (handContainer && handContainer.children.length !== gameState.playerHand.length) {
                console.log("Discrepância detectada! Atualizando mão...");
                updateMobileHand();
            }
        }
    }, 2000);
});

function addCardRepositionStyles() {
    const styles = `
        /* Notificação de reposição de carta */
        .card-draw-notification {
            animation: drawNotificationSlide 0.5s ease-out, drawNotificationFadeOut 0.5s ease 2.5s forwards;
        }
        
        @keyframes drawNotificationSlide {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        
        @keyframes drawNotificationFadeOut {
            from {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
        }
        
        /* Badge para novas cartas na mão */
        .hand-card:last-child {
            position: relative;
        }
        
        .hand-card:last-child::after {
            content: 'NOVA';
            position: absolute;
            top: -8px;
            right: -8px;
            background: #00ff88;
            color: #000;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 0.7rem;
            font-weight: bold;
            z-index: 10;
            animation: newBadgePulse 1s infinite;
        }
        
        @keyframes newBadgePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        /* Contador de deck */
        .deck-counter {
            transition: all 0.3s ease;
        }
        
        .deck-counter.low {
            color: #ff5555 !important;
            animation: deckLowPulse 1s infinite;
        }
        
        @keyframes deckLowPulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }
        
        /* Notificação de deck vazio */
        .deck-empty-notification {
            background: linear-gradient(135deg, rgba(255, 85, 85, 0.95), rgba(231, 76, 60, 0.95)) !important;
            border: 3px solid #ff5555 !important;
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-card-reposition-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-card-reposition-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}

// Chamar a função para adicionar estilos
setTimeout(addCardRepositionStyles, 1000);

window.debugHandSystem = function() {
    console.log("=== DEBUG SISTEMA DE MÃO ===");
    console.log("gameState.playerHand:", gameState.playerHand);
    console.log("Número de cartas:", gameState.playerHand.length);
    console.log("Deck restante:", gameState.playerDeck.length);
    console.log("Mão aberta no mobile?", mobileGameState.isHandOpen);
    
    // Forçar atualização
    updateMobileHand();
    
    // Simular adição de nova carta
    if (gameState.playerDeck.length > 0) {
        const testCard = gameState.playerDeck[0];
        console.log("Testando com carta:", testCard.nome);
    }
    
    console.log("=============================");
};

function addTestButtonToMobile() {
    const testBtn = document.createElement('button');
    testBtn.innerHTML = '<i class="fas fa-bug"></i> TEST';
    testBtn.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 10px;
        background: #ff5555;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        z-index: 9999;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 10px rgba(255,85,85,0.5);
    `;
    testBtn.onclick = debugHandSystem;
    document.body.appendChild(testBtn);
}

// Adicionar botão de teste (apenas para desenvolvimento)
setTimeout(addTestButtonToMobile, 2000);

// ============================================
// ATUALIZAR FUNÇÃO updateMobileHand
// ============================================

// Sobrescrever função updateMobileHand para melhor visualização
const originalUpdateMobileHand = updateMobileHand;
window.updateMobileHand = function() {
    // Chamar função original
    if (originalUpdateMobileHand) {
        originalUpdateMobileHand();
    }
    
    // Adicionar destaque para nova carta
    highlightNewCards();
    
    // Atualizar contador
    updateHandCountDisplay();
};


function highlightNewCards() {
    // Remover destaque anterior
    document.querySelectorAll('.hand-card.new-card').forEach(card => {
        card.classList.remove('new-card');
        card.classList.remove('pulsing');
    });
    
    // Se houver cartas novas (identificadas por timestamp recente)
    const handContainer = document.getElementById('mobile-hand-cards');
    if (!handContainer) return;
    
    const cards = handContainer.querySelectorAll('.hand-card');
    cards.forEach((card, index) => {
        // Marcar a última carta como nova (assumindo que é a mais recente)
        if (index === cards.length - 1 && cards.length > 0) {
            card.classList.add('new-card');
            card.classList.add('pulsing');
            
            // Remover animação após 3 segundos
            setTimeout(() => {
                card.classList.remove('pulsing');
            }, 3000);
        }
    });
}


function addHandCardStyles() {
    const styles = `
        /* Estilo para carta nova na mão */
        .hand-card.new-card {
            position: relative;
            border: 3px solid #00ff88 !important;
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.7) !important;
        }
        
        .hand-card.pulsing {
            animation: cardPulse 1.5s infinite;
        }
        
        @keyframes cardPulse {
            0%, 100% {
                transform: scale(1);
                box-shadow: 0 0 20px rgba(0, 255, 136, 0.7);
            }
            50% {
                transform: scale(1.05);
                box-shadow: 0 0 30px rgba(0, 255, 136, 0.9);
            }
        }
        
        /* Badge de nova carta */
        .new-card-badge {
            position: absolute;
            top: -8px;
            right: -8px;
            background: #00ff88;
            color: #000;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
            z-index: 10;
            animation: badgePulse 1s infinite;
        }
        
        @keyframes badgePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
        
        /* Animação para contador atualizado */
        .hand-updated {
            animation: countBounce 0.5s ease;
        }
        
        @keyframes countBounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.3); }
        }
        
        /* Estilos para notificação sem cartas */
        @keyframes noCardsPulse {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.05);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        @keyframes noCardsFadeOut {
            from {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
        
        /* Botão da mão com badge */
        .hand-toggle .count-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            background: #ff5555;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            font-size: 12px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        /* Estilo para visualização da mão */
        #mobile-hand-overlay.active {
            z-index: 25000 !important;
        }
        
        .hand-card {
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
        }
        
        .hand-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }
        
        .hand-card-img {
            width: 100%;
            height: 120px;
            object-fit: cover;
            border-radius: 8px;
        }
        
        .card-info-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
            padding: 10px;
            color: white;
            border-bottom-left-radius: 8px;
            border-bottom-right-radius: 8px;
        }
        
        .card-name-mobile {
            font-size: 0.8rem;
            font-weight: bold;
            margin-bottom: 5px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .card-stats-mobile {
            display: flex;
            justify-content: space-between;
            font-size: 0.7rem;
        }
        
        .atk-stat {
            color: #ff5555;
            font-weight: bold;
        }
        
        .def-stat {
            color: #5555ff;
            font-weight: bold;
        }
        
        .magic-indicator {
            color: #9d4edd;
            font-weight: bold;
            font-size: 0.7rem;
            text-align: center;
            padding: 2px 5px;
            background: rgba(157, 78, 221, 0.2);
            border-radius: 5px;
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-hand-card-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-hand-card-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}


function recordDestruction(side, slot, card) {
    if (!gameState.gameStats.destructionHistory) {
        gameState.gameStats.destructionHistory = [];
    }
    
    // Tentar identificar quem destruiu a carta
    let destroyerSide = side === 'player' ? 'ia' : 'player';
    let destroyerCard = null;
    
    // Verificar cartas do oponente no tabuleiro
    const opponentBoard = destroyerSide === 'player' ? gameState.playerBoard : gameState.iaBoard;
    if (opponentBoard.m1) destroyerCard = opponentBoard.m1;
    else if (opponentBoard.m2) destroyerCard = opponentBoard.m2;
    
    gameState.gameStats.destructionHistory.push({
        round: gameState.roundCount,
        destroyerSide: destroyerSide,
        destroyerCard: destroyerCard ? destroyerCard.nome : 'Desconhecido',
        destroyedSide: side,
        destroyedCard: card.nome,
        slot: slot,
        damage: (card.currentAtk || card.atk) + (card.currentDef || card.def)
    });
    
    // Limitar histórico aos últimos 10 destruições
    if (gameState.gameStats.destructionHistory.length > 10) {
        gameState.gameStats.destructionHistory.shift();
    }
}


function addDetailedModalStylesWithScroll() {
    const styles = `
        .detailed-game-over-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 60000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            animation: fadeIn 0.5s ease;
        }
        
        .detailed-game-over-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 25px;
            width: 100%;
            max-width: 800px;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            border: 3px solid var(--accent);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9);
        }
        
        .game-over-header {
            padding: 25px;
            text-align: center;
            border-bottom: 2px solid;
            flex-shrink: 0;
        }
        
        .game-over-content-scroll {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            max-height: calc(90vh - 200px);
        }
        
        /* Estilos para seções */
        .hp-result-section,
        .destruction-section,
        .duels-section,
        .magic-section,
        .stats-section,
        .scoreboard-section {
            margin-bottom: 25px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 20px;
        }
        
        /* HP Final Display */
        .hp-final-display {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 20px;
            margin-top: 15px;
        }
        
        .hp-final-player,
        .hp-final-ia {
            flex: 1;
            text-align: center;
            padding: 20px;
            border-radius: 15px;
            background: rgba(0, 0, 0, 0.5);
        }
        
        .hp-final-player.winner-hp {
            border: 3px solid #00b894;
            background: linear-gradient(135deg, rgba(0, 184, 148, 0.2), transparent);
        }
        
        .hp-final-ia.winner-hp {
            border: 3px solid #e17055;
            background: linear-gradient(135deg, rgba(225, 112, 85, 0.2), transparent);
        }
        
        .hp-final-label {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 10px;
            color: rgba(255, 255, 255, 0.9);
        }
        
        .hp-final-value {
            font-size: 2rem;
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            color: white;
        }
        
        .hp-winner-badge {
            margin-top: 10px;
            padding: 5px 15px;
            background: linear-gradient(135deg, #ffd700, #ffaa00);
            color: #000;
            border-radius: 20px;
            font-weight: bold;
            display: inline-block;
            animation: pulse 1.5s infinite;
        }
        
        /* Duelos com cores */
        .duel-cards-side {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 15px;
        }
        
        .duel-card-display {
            flex: 1;
            padding: 15px;
            border-radius: 10px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }
        
        .duel-card-display.winner {
            background: rgba(0, 184, 148, 0.3);
            border: 2px solid #00b894;
        }
        
        .duel-card-display.loser {
            background: rgba(225, 112, 85, 0.3);
            border: 2px solid #e17055;
            filter: grayscale(100%) brightness(0.7);
        }
        
        .duel-card-display.destroyed {
            background: rgba(255, 85, 85, 0.3);
            border: 2px solid #ff5555;
            filter: grayscale(100%) brightness(0.5);
        }
        
        .duel-card-display.draw {
            background: rgba(157, 78, 221, 0.3);
            border: 2px solid #9d4edd;
        }
        
        .duel-card-image {
            width: 100px;
            height: 140px;
            border-radius: 8px;
            overflow: hidden;
        }
        
        .duel-card-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        /* Medalhas no placar */
        .scoreboard-with-medals {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 40px;
            margin: 20px 0;
        }
        
        .score-player,
        .score-ia {
            text-align: center;
        }
        
        .score-header {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            margin-bottom: 10px;
        }
        
        .score-value {
            font-size: 3rem;
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            color: white;
        }
        
        .score-medals {
            margin-top: 10px;
        }
        
        .medals-count {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: rgba(0, 0, 0, 0.5);
            padding: 5px 10px;
            border-radius: 15px;
        }
        
        /* Botões fixos */
        .game-over-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            padding: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            flex-shrink: 0;
        }
        
        @media (max-width: 768px) {
            .game-over-buttons {
                grid-template-columns: 1fr;
            }
            
            .duel-cards-side {
                flex-direction: column;
            }
            
            .hp-final-display {
                flex-direction: column;
            }
            
            .scoreboard-with-medals {
                flex-direction: column;
                gap: 20px;
            }
        }
        
        /* Animações */
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        /* Scrollbar personalizada */
        .game-over-content-scroll::-webkit-scrollbar {
            width: 8px;
        }
        
        .game-over-content-scroll::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
        }
        
        .game-over-content-scroll::-webkit-scrollbar-thumb {
            background: var(--accent);
            border-radius: 10px;
        }
        
        .game-over-content-scroll::-webkit-scrollbar-thumb:hover {
            background: #b5179e;
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-detailed-modal-scroll-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-detailed-modal-scroll-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    
}

window.checkGameEnd = function() {
    // Verificar por HP zero
    if (checkGameEndByHP()) {
        return true;
    }
    
    // Verificar por esgotamento de cartas
    if (checkDeckExhaustion()) {
        return true;
    }
    
    return false;
};

// ============================================
// SISTEMA DE CARTAS MÁGICAS ESPECIAIS
// ============================================

// Array de cartas mágicas especiais (49-55)
const specialMagicCards = [
    49, 50, 51, 52, 53, 54, 55
];


const originalDestroyCardWithReplacement = destroyCardWithReplacement;
window.destroyCardWithReplacement = function(side, slot, card) {
    // Antes de destruir, tentar identificar quem destruiu
    const opponentSide = side === 'player' ? 'ia' : 'player';
    const opponentCards = opponentSide === 'player' ? 
        [gameState.playerBoard.m1, gameState.playerBoard.m2] : 
        [gameState.iaBoard.m1, gameState.iaBoard.m2];
    
    // Procurar carta do oponente que pode ter causado a destruição
    let destroyerCard = null;
    opponentCards.forEach(oppCard => {
        if (oppCard && oppCard.currentAtk > 0) {
            destroyerCard = oppCard;
        }
    });
    
    // Registrar destruição
    if (destroyerCard) {
        registerCardDestruction(
            opponentSide,
            destroyerCard,
            side,
            card,
            gameState.roundCount
        );
    }
    
    // Chamar função original
    originalDestroyCardWithReplacement.call(this, side, slot, card);
};

// ============================================
// INICIALIZAÇÃO DO SISTEMA
// ============================================

// Inicializar medalhas quando o jogo começar
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar medalhas se não existirem
    if (!gameState.victoryMedals) {
        gameState.victoryMedals = {
            player: 0,
            ia: 0
        };
    }
    
    // Adicionar elementos de contagem de medalhas ao mobile UI
    setTimeout(() => {
        addMedalCountersToMobileUI();
    }, 1000);
});


function addMedalCountersToMobileUI() {
    // Adicionar contadores de medalhas ao header mobile
    const mobileHeader = document.querySelector('.mobile-header');
    if (!mobileHeader) return;
    
    // Remover contadores existentes
    document.querySelectorAll('.medal-counter').forEach(el => el.remove());
    
    // Adicionar contador do jogador
    const playerMedalCounter = document.createElement('div');
    playerMedalCounter.className = 'medal-counter player-medals';
    playerMedalCounter.id = 'player-medal-count';
    playerMedalCounter.innerHTML = `
        <i class="fas fa-medal" style="color: #ffd700;"></i>
        <span>${gameState.victoryMedals?.player || 0}</span>
    `;
    playerMedalCounter.style.cssText = `
        position: absolute;
        left: 10px;
        top: 10px;
        background: rgba(0,0,0,0.7);
        padding: 5px 10px;
        border-radius: 15px;
        color: white;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 5px;
        z-index: 1000;
    `;
    
    // Adicionar contador da IA
    const iaMedalCounter = document.createElement('div');
    iaMedalCounter.className = 'medal-counter ia-medals';
    iaMedalCounter.id = 'ia-medal-count';
    iaMedalCounter.innerHTML = `
        <i class="fas fa-medal" style="color: #c0c0c0;"></i>
        <span>${gameState.victoryMedals?.ia || 0}</span>
    `;
    iaMedalCounter.style.cssText = `
        position: absolute;
        right: 10px;
        top: 10px;
        background: rgba(0,0,0,0.7);
        padding: 5px 10px;
        border-radius: 15px;
        color: white;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 5px;
        z-index: 1000;
    `;
    
    mobileHeader.appendChild(playerMedalCounter);
    mobileHeader.appendChild(iaMedalCounter);
}

console.log("Sistema de batalha e medalhas carregado!");


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


// Configurar atualização periódica
setInterval(updateMobileUI, 1000);

function updateMobileHP() {
    const playerHP = document.getElementById('mobile-player-hp-value');
    const iaHP = document.getElementById('mobile-ia-hp-value');
    const playerHPBar = document.getElementById('mobile-player-hp');
    const iaHPBar = document.getElementById('mobile-ia-hp');
    
    if (playerHP) playerHP.textContent = gameState.playerHP;
    if (iaHP) iaHP.textContent = gameState.iaHP;
    
    const playerHPPct = Math.max(0, (gameState.playerHP / 4000) * 100);
    const iaHPPct = Math.max(0, (gameState.iaHP / 4000) * 100);
    
    if (playerHPBar) playerHPBar.style.width = `${playerHPPct}%`;
    if (iaHPBar) iaHPBar.style.width = `${iaHPPct}%`;
}

function updateMobileRound() {
    const roundElement = document.getElementById('mobile-round-count');
    if (roundElement) {
        roundElement.textContent = gameState.roundCount;
    }
}

function updateMobileBoard() {
    // Atualizar slots do jogador
    updatePlayerSlot(1, gameState.playerBoard.m1);
    updatePlayerSlot(2, gameState.playerBoard.m2);
    
    // Atualizar slots da IA
    updateIASlot(1, gameState.iaBoard.m1);
    updateIASlot(2, gameState.iaBoard.m2);
}

function updatePlayerSlot(slotNumber, card) {
    const slotElement = document.getElementById(`mobile-player-slot-${slotNumber}`);
    if (!slotElement) return;
    
    if (!card) {
        slotElement.innerHTML = `
            <div class="slot-content">+</div>
            <div class="slot-hint">Toque para colocar carta</div>
        `;
        slotElement.classList.remove('has-card');
        slotElement.classList.add('empty');
        slotElement.classList.add('available');
        return;
    }
    
    const isAttack = card.position === 'vertical';
    const attackClass = isAttack ? 'attack' : 'defense';
    
    slotElement.innerHTML = `
        <div class="card-in-slot ${attackClass}">
            <img src="${card.img}" class="card-image" alt="${card.nome}">
            <div class="card-stats-overlay">
                <span class="atk-stat">${Math.floor(card.currentAtk || card.atk || 0)}</span>
                <span class="def-stat">${Math.floor(card.currentDef || card.def || 0)}</span>
            </div>
        </div>
        <div class="slot-label">${card.nome.substring(0, 10)}${card.nome.length > 10 ? '...' : ''}</div>
    `;
    
    slotElement.classList.add('has-card');
    slotElement.classList.remove('empty');
    slotElement.classList.remove('available');
}

function updateIASlot(slotNumber, card) {
    const slotElement = document.getElementById(`mobile-ia-slot-${slotNumber}`);
    if (!slotElement) return;
    
    if (!card) {
        slotElement.innerHTML = '<div class="slot-content"></div>';
        slotElement.classList.remove('has-card');
        slotElement.classList.add('empty');
        return;
    }
    
    const isAttack = card.position === 'vertical';
    const attackClass = isAttack ? 'attack' : 'defense';
    
    slotElement.innerHTML = `
        <div class="card-in-slot ${attackClass} ia-card">
            <img src="${card.img}" class="card-image" alt="${card.nome}">
            <div class="card-stats-overlay">
                <span class="atk-stat">${Math.floor(card.currentAtk || card.atk || 0)}</span>
                <span class="def-stat">${Math.floor(card.currentDef || card.def || 0)}</span>
            </div>
        </div>
        <div class="slot-label">${card.nome.substring(0, 10)}${card.nome.length > 10 ? '...' : ''}</div>
    `;
    
    slotElement.classList.add('has-card');
    slotElement.classList.remove('empty');
}

function updateMobileGameStatus() {
    const statusElement = document.getElementById('game-status1');
    if (!statusElement) return;
    
    // Pegar última mensagem do log
    if (gameState.battleLog.length > 0) {
        const lastLog = gameState.battleLog[gameState.battleLog.length - 1];
        statusElement.textContent = lastLog.message;
        
        // Adicionar classe baseada no tipo
        statusElement.className = 'status-message';
        if (lastLog.type) {
            statusElement.classList.add(`status-${lastLog.type}`);
        }
    } else {
        statusElement.textContent = "Prepare-se para a batalha!";
    }
}

function updateMobileTurnIndicator() {
    const turnElement = document.querySelector('.mobile-turn');
    if (!turnElement) return;
    
    if (gameState.turn === 'player') {
        turnElement.textContent = "SUA VEZ";
        turnElement.style.color = "#00b894";
        turnElement.style.borderColor = "#00b894";
    } else if (gameState.turn === 'ia') {
        turnElement.textContent = "VEZ DA IA";
        turnElement.style.color = "#e17055";
        turnElement.style.borderColor = "#e17055";
    } else {
        turnElement.textContent = "SELECIONE";
        turnElement.style.color = "#00d2ff";
        turnElement.style.borderColor = "#00d2ff";
    }
}

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function showMobileNotification(message, type = "info") {
    // Remover notificação anterior se existir
    const existingNotification = document.querySelector('.mobile-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `mobile-notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.getElementById('mobile-overlay').appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

function discardCardMobile() {
    if (mobileGameState.selectedHandIndex === null) {
        showMobileNotification("Selecione uma carta para descartar");
        return;
    }
    
    const card = gameState.playerHand[mobileGameState.selectedHandIndex];
    gameState.playerHand.splice(mobileGameState.selectedHandIndex, 1);
    mobileGameState.selectedHandIndex = null;
    
    // Fechar mão se estiver aberta
    if (mobileGameState.isHandOpen) {
        toggleMobileHand();
    }
    
    showMobileNotification(`${card.nome} descartada`);
    
    updateMobileHand();
    updateUI();
}

function shuffleHandMobile() {
    // Embaralhar mão
    for (let i = gameState.playerHand.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gameState.playerHand[i], gameState.playerHand[j]] = [gameState.playerHand[j], gameState.playerHand[i]];
    }
    
    showMobileNotification("Mão embaralhada!");
    updateMobileHand();
}

// ============================================
// INTEGRAÇÃO COM SISTEMA PRINCIPAL
// ============================================

// Função para ser chamada quando o jogo é atualizado
function onGameUpdate() {
    updateMobileUI();
    
    // Atualizar log se estiver aberto
    if (mobileGameState.isLogOpen) {
        updateBattleLogModal();
    }
    
    // Verificar se precisa mostrar resultado
    if (gameState.lastBattleWinner && !mobileGameState.isResultModalOpen) {
        setTimeout(() => {
            showResultModalMobile();
        }, 500);
    }
}

// Sobrescrever função global para notificar mobile
window.updateUI = (function(original) {
    return function() {
        const result = original.apply(this, arguments);
        setTimeout(onGameUpdate, 0);
        return result;
    };
})(window.updateUI);

// ============================================
// INICIALIZAÇÃO
// ============================================

// Garantir que o mobile UI seja atualizado quando o jogo iniciar
document.addEventListener('DOMContentLoaded', function() {
    // Forçar atualização inicial
    setTimeout(updateMobileUI, 100);
    
    // Adicionar estilos CSS dinâmicos para mobile
    addMobileStyles();
});

function addMobileStyles() {
    const styles = `
        .mobile-notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(26, 26, 46, 0.95);
            color: white;
            padding: 12px 20px;
            border-radius: 12px;
            font-family: 'Roboto', sans-serif;
            font-size: 0.9rem;
            z-index: 20000;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
            border: 2px solid var(--magic-color);
            animation: notificationSlide 0.5s ease;
            max-width: 90%;
            text-align: center;
            display: flex;
            align-items: center;
            gap: 10px;
            backdrop-filter: blur(10px);
        }
        
        .notification-info {
            border-color: #00d2ff;
        }
        
        .notification-warning {
            border-color: #fdcb6e;
        }
        
        .notification-success {
            border-color: #00b894;
        }
        
        .notification-error {
            border-color: #e17055;
        }
        
        @keyframes notificationSlide {
            from {
                opacity: 0;
                transform: translate(-50%, -20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
        
        .position-modal-content {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 20px;
            padding: 10px;
            border: 3px solid #00b894;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
            width: 90%;
            max-width: 400px;
            animation: modalAppear 0.3s ease;
        }
        
        .position-card-preview {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 15px 0;
            padding: 15px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
        }
        
        .card-info-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
            padding: 10px;
            color: white;
            font-size: 0.8rem;
        }
        
        .selection-check {
            position: absolute;
            top: 5px;
            right: 5px;
            background: #00b894;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.7rem;
        }
        
        .ia-card {
            border: 2px solid #e17055 !important;
        }
        
        .status-info { color: #00d2ff; }
        .status-warning { color: #fdcb6e; }
        .status-success { color: #00b894; }
        .status-error { color: #e17055; }
        .status-damage { color: #ff5555; }
        .status-defense { color: #5555ff; }
        .status-magic { color: #9d4edd; }
        .status-ia { color: #e17055; }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

console.log("Mobile functions loaded successfully!");





function addSpecialBarsToMobile() {
    const mobileHeader = document.querySelector('.mobile-header');
    
    if (!mobileHeader) return;
    
    // Remover barras existentes se houver
    const existingBars = mobileHeader.querySelector('.special-bars-mobile');
    if (existingBars) {
        existingBars.remove();
    }
    
    // Criar container para as barras especiais
    const specialBarsDiv = document.createElement('div');
    specialBarsDiv.className = 'special-bars-mobile';
    specialBarsDiv.style.cssText = `
        display: flex;
        justify-content: space-between;
        margin: 10px 0;
        gap: 10px;
    `;
    
    // Barra especial do jogador
    const playerBarContainer = document.createElement('div');
    playerBarContainer.className = 'special-bar-mobile player';
    playerBarContainer.style.cssText = `
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
    `;
    
    const playerBarLabel = document.createElement('div');
    playerBarLabel.className = 'special-bar-label';
    playerBarLabel.innerHTML = '<i class="fas fa-bolt"></i> ESPECIAL';
    playerBarLabel.style.cssText = `
        font-size: 0.7rem;
        color: #ffd700;
        display: flex;
        align-items: center;
        gap: 5px;
        font-weight: bold;
    `;
    
    const playerBar = document.createElement('div');
    playerBar.className = 'special-bar';
    playerBar.style.cssText = `
        width: 100%;
        height: 10px;
        background: rgba(0,0,0,0.5);
        border-radius: 5px;
        overflow: hidden;
        border: 1px solid rgba(255,215,0,0.3);
    `;
    
    const playerBarFill = document.createElement('div');
    playerBarFill.id = 'mobile-player-special-bar';
    playerBarFill.className = 'special-bar-fill';
    playerBarFill.style.cssText = `
        height: 100%;
        background: linear-gradient(90deg, #ff6b6b, #ffd93d);
        width: 0%;
        transition: width 0.5s ease;
        position: relative;
    `;
    
    const playerBarText = document.createElement('span');
    playerBarText.id = 'mobile-player-special-text';
    playerBarText.className = 'special-bar-text';
    playerBarText.textContent = '0%';
    playerBarText.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 8px;
        font-weight: bold;
        color: white;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.8);
    `;
    
    playerBarFill.appendChild(playerBarText);
    playerBar.appendChild(playerBarFill);
    playerBarContainer.appendChild(playerBarLabel);
    playerBarContainer.appendChild(playerBar);
    
    // Barra especial da IA
    const iaBarContainer = document.createElement('div');
    iaBarContainer.className = 'special-bar-mobile ia';
    iaBarContainer.style.cssText = `
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
    `;
    
    const iaBarLabel = document.createElement('div');
    iaBarLabel.className = 'special-bar-label';
    iaBarLabel.innerHTML = '<i class="fas fa-robot"></i> ESPECIAL';
    iaBarLabel.style.cssText = `
        font-size: 0.7rem;
        color: #ff5555;
        display: flex;
        align-items: center;
        gap: 5px;
        font-weight: bold;
    `;
    
    const iaBar = document.createElement('div');
    iaBar.className = 'special-bar';
    iaBar.style.cssText = `
        width: 100%;
        height: 10px;
        background: rgba(0,0,0,0.5);
        border-radius: 5px;
        overflow: hidden;
        border: 1px solid rgba(255,85,85,0.3);
    `;
    
    const iaBarFill = document.createElement('div');
    iaBarFill.id = 'mobile-ia-special-bar';
    iaBarFill.className = 'special-bar-fill';
    iaBarFill.style.cssText = `
        height: 100%;
        background: linear-gradient(90deg, #ff5555, #ff0000);
        width: 0%;
        transition: width 0.5s ease;
        position: relative;
    `;
    
    const iaBarText = document.createElement('span');
    iaBarText.id = 'mobile-ia-special-text';
    iaBarText.className = 'special-bar-text';
    iaBarText.textContent = '0%';
    iaBarText.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 8px;
        font-weight: bold;
        color: white;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.8);
    `;
    
    iaBarFill.appendChild(iaBarText);
    iaBar.appendChild(iaBarFill);
    iaBarContainer.appendChild(iaBarLabel);
    iaBarContainer.appendChild(iaBar);
    
    specialBarsDiv.appendChild(playerBarContainer);
    specialBarsDiv.appendChild(iaBarContainer);
    
    // Adicionar após o mobile-round-info
    const mobileRoundInfo = mobileHeader.querySelector('.mobile-round-info');
    if (mobileRoundInfo) {
        mobileHeader.insertBefore(specialBarsDiv, mobileRoundInfo.nextSibling);
    } else {
        mobileHeader.appendChild(specialBarsDiv);
    }
}


function updateMobileSpecialBars() {
    const playerBar = document.getElementById('mobile-player-special-bar');
    const playerText = document.getElementById('mobile-player-special-text');
    const iaBar = document.getElementById('mobile-ia-special-bar');
    const iaText = document.getElementById('mobile-ia-special-text');
    
    if (playerBar && playerText) {
        playerBar.style.width = `${gameState.playerSpecialBar}%`;
        
        if (gameState.playerSpecialReady) {
            playerText.innerHTML = '<i class="fas fa-bolt"></i> PRONTO!';
            playerText.style.color = '#00ff00';
            playerBar.style.background = 'linear-gradient(90deg, #00b894, #00cec9)';
            playerBar.style.animation = 'pulse-glow 1.5s infinite';
        } else if (gameState.playerSpecialUsed) {
            playerText.innerHTML = '<i class="fas fa-check"></i> USADA';
            playerText.style.color = '#aaaaaa';
            playerBar.style.background = 'linear-gradient(90deg, #666666, #999999)';
            playerBar.style.animation = 'none';
        } else {
            playerText.textContent = `${gameState.playerSpecialBar}%`;
            playerText.style.color = '#ffffff';
            playerBar.style.background = 'linear-gradient(90deg, #ff6b6b, #ffd93d)';
            playerBar.style.animation = 'none';
        }
    }
    
    if (iaBar && iaText) {
        iaBar.style.width = `${gameState.iaSpecialBar}%`;
        
        if (gameState.iaSpecialReady) {
            iaText.innerHTML = '<i class="fas fa-bolt"></i> PRONTO!';
            iaText.style.color = '#00ff00';
            iaBar.style.background = 'linear-gradient(90deg, #00b894, #00cec9)';
            iaBar.style.animation = 'pulse-glow 1.5s infinite';
        } else if (gameState.iaSpecialUsed) {
            iaText.innerHTML = '<i class="fas fa-check"></i> USADA';
            iaText.style.color = '#aaaaaa';
            iaBar.style.background = 'linear-gradient(90deg, #666666, #999999)';
            iaBar.style.animation = 'none';
        } else {
            iaText.textContent = `${gameState.iaSpecialBar}%`;
            iaText.style.color = '#ffffff';
            iaBar.style.background = 'linear-gradient(90deg, #ff5555, #ff0000)';
            iaBar.style.animation = 'none';
        }
    }
}

// Adicionar animação de pulso
const pulseGlowCSS = `
@keyframes pulse-glow {
    0% { box-shadow: 0 0 5px #00b894; }
    50% { box-shadow: 0 0 15px #00cec9; }
    100% { box-shadow: 0 0 5px #00b894; }
}
`;

// Adicionar ao documento
const pulseStyle = document.createElement('style');
pulseStyle.textContent = pulseGlowCSS;
document.head.appendChild(pulseStyle);



function createMagicModalForMobile() {
    // Remover modal existente se houver
    const existingModal = document.getElementById('mobile-magic-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modalHTML = `
        <div class="magic-modal-overlay" id="mobile-magic-modal" style="display: none;">
            <div class="magic-modal">
                <div class="magic-modal-header">
                    <h3><i class="fas fa-magic"></i> Escolha uma Carta Mágica</h3>
                    <button class="close-magic-modal" onclick="closeMobileMagicModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="magic-modal-content" id="mobile-magic-cards">
                    <!-- Cartas mágicas serão inseridas aqui -->
                </div>
                <div class="magic-modal-info">
                    <p id="mobile-magic-description">Selecione uma carta mágica para usar</p>
                </div>
                <div class="magic-modal-footer">
                    <button class="magic-cancel-btn" onclick="closeMobileMagicModal()">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Adicionar estilos
    const modalStyles = `
        .magic-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 30000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .magic-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 20px;
            border: 3px solid var(--magic-color);
            width: 100%;
            max-width: 400px;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
        }
        
        .magic-modal-header {
            padding: 20px;
            border-bottom: 2px solid var(--magic-color);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .magic-modal-header h3 {
            color: var(--magic-color);
            font-family: 'Orbitron', sans-serif;
            font-size: 1.2rem;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .close-magic-modal {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 5px;
        }
        
        .magic-modal-content {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        
        .magic-card-mobile {
            background: linear-gradient(145deg, rgba(30, 30, 46, 0.8), rgba(20, 20, 35, 0.8));
            border-radius: 15px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid var(--magic-color);
            position: relative;
        }
        
        .magic-card-mobile:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 10px 25px rgba(0, 210, 255, 0.5);
        }
        
        .magic-card-mobile.selected {
            border-color: #00ff00;
            box-shadow: 0 0 20px #00ff00;
        }
        
        .magic-card-image {
            width: 100%;
            height: 120px;
            object-fit: cover;
        }
        
        .magic-card-info {
            padding: 10px;
            background: rgba(0, 0, 0, 0.7);
        }
        
        .magic-card-name {
            font-weight: bold;
            font-size: 0.9rem;
            color: var(--magic-color);
            margin-bottom: 5px;
            text-align: center;
        }
        
        .magic-card-effect {
            font-size: 0.75rem;
            color: rgba(255, 255, 255, 0.8);
            text-align: center;
            min-height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .magic-modal-info {
            padding: 15px;
            background: rgba(0, 0, 0, 0.3);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .magic-modal-info p {
            color: white;
            font-size: 0.85rem;
            text-align: center;
            margin: 0;
        }
        
        .magic-modal-footer {
            padding: 15px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .magic-cancel-btn {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            border: none;
            border-radius: 10px;
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s ease;
        }
        
        .magic-cancel-btn:hover {
            background: linear-gradient(135deg, #c0392b, #a93226);
            transform: translateY(-2px);
        }
        
        .no-magic-cards {
            grid-column: 1 / -1;
            text-align: center;
            padding: 40px 20px;
            color: rgba(255, 255, 255, 0.5);
            font-size: 0.9rem;
        }
        
        .no-magic-cards i {
            font-size: 2rem;
            margin-bottom: 10px;
            display: block;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
}


function openMobileMagicModal(targetSlot, userSide = 'player') {
    // Verificar se há cartas mágicas disponíveis
    let magicCards = [];
    
    if (userSide === 'player') {
        magicCards = gameState.playerHand.filter(card => card && card.type === 'magic');
    } else if (userSide === 'ia') {
        magicCards = gameState.iaHand.filter(card => card && card.type === 'magic');
    }
    
    if (magicCards.length === 0) {
        if (userSide === 'player') {
            showMobileNotification("Você não tem cartas mágicas disponíveis!");
        }
        return;
    }
    
    // Guardar informações da seleção
    gameState.mobileMagicSelection = {
        targetSlot: targetSlot,
        userSide: userSide,
        targetCard: userSide === 'player' ? gameState.playerBoard[targetSlot] : gameState.iaBoard[targetSlot]
    };
    
    // Criar ou atualizar modal
    showMagicSelectionModalMobile(magicCards, userSide);
}


function showMagicSelectionModalMobile(magicCards, userSide) {
    // Remover modal existente
    const existingModal = document.getElementById('mobile-magic-selection-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modalHTML = `
        <div class="magic-selection-overlay" id="mobile-magic-selection-modal">
            <div class="magic-selection-modal ${userSide}-modal">
                <div class="magic-selection-header">
                    <h3><i class="fas fa-magic"></i> ${userSide === 'player' ? 'SUAS' : 'IA'} CARTAS MÁGICAS</h3>
                    <button class="close-magic-selection" onclick="closeMagicSelectionModalMobile()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="magic-selection-content" id="mobile-magic-selection-cards">
                    <!-- Cartas serão inseridas aqui -->
                </div>
                <div class="magic-selection-info">
                    <p>Selecione uma carta mágica para usar</p>
                    <div class="target-info">
                        <i class="fas fa-crosshairs"></i>
                        ${gameState.mobileMagicSelection.targetCard ? 
                          `Alvo: ${gameState.mobileMagicSelection.targetCard.nome}` : 
                          'Alvo: Todas as cartas'}
                    </div>
                </div>
                <div class="magic-selection-footer">
                    <button class="magic-selection-cancel" onclick="closeMagicSelectionModalMobile()">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Adicionar estilos específicos
    const modalStyles = `
        .magic-selection-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 40000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .magic-selection-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 20px;
            width: 100%;
            max-width: 400px;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
        }
        
        .player-modal {
            border: 3px solid var(--player-color);
        }
        
        .ia-modal {
            border: 3px solid var(--ia-color);
        }
        
        .magic-selection-header {
            padding: 20px;
            border-bottom: 2px solid;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .player-modal .magic-selection-header {
            border-bottom-color: var(--player-color);
        }
        
        .ia-modal .magic-selection-header {
            border-bottom-color: var(--ia-color);
        }
        
        .magic-selection-header h3 {
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-size: 1.2rem;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .close-magic-selection {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 5px;
        }
        
        .magic-selection-content {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        
        .magic-card-selection {
            background: linear-gradient(145deg, rgba(30, 30, 46, 0.9), rgba(20, 20, 35, 0.9));
            border-radius: 15px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid var(--magic-color);
            position: relative;
        }
        
        .magic-card-selection:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 210, 255, 0.5);
        }
        
        .magic-card-image-selection {
            width: 100%;
            height: 120px;
            object-fit: cover;
        }
        
        .magic-card-info-selection {
            padding: 10px;
            background: rgba(0, 0, 0, 0.8);
        }
        
        .magic-card-name-selection {
            font-weight: bold;
            font-size: 0.9rem;
            color: var(--magic-color);
            margin-bottom: 5px;
            text-align: center;
        }
        
        .magic-card-effect-selection {
            font-size: 0.75rem;
            color: rgba(255, 255, 255, 0.9);
            text-align: center;
            min-height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .magic-selection-info {
            padding: 15px;
            background: rgba(0, 0, 0, 0.3);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            text-align: center;
        }
        
        .magic-selection-info p {
            color: white;
            font-size: 0.85rem;
            margin-bottom: 10px;
        }
        
        .target-info {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 15px;
            background: rgba(0, 0, 0, 0.5);
            border-radius: 20px;
            color: #ffd700;
            font-size: 0.8rem;
            font-weight: bold;
        }
        
        .magic-selection-footer {
            padding: 15px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .magic-selection-cancel {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            border: none;
            border-radius: 10px;
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s ease;
        }
        
        .no-magic-cards-selection {
            grid-column: 1 / -1;
            text-align: center;
            padding: 40px 20px;
            color: rgba(255, 255, 255, 0.5);
            font-size: 0.9rem;
        }
        
        .magic-card-disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .magic-card-disabled:hover {
            transform: none !important;
            box-shadow: none !important;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    
    // Preencher com cartas mágicas
    const cardsContainer = document.getElementById('mobile-magic-selection-cards');
    cardsContainer.innerHTML = '';
    
    magicCards.forEach(card => {
        const cardDetails = magicCardDetails[card.id];
        
        const cardElement = document.createElement('div');
        cardElement.className = 'magic-card-selection';
        cardElement.innerHTML = `
            <img src="${card.img}" class="magic-card-image-selection" alt="${card.nome}">
            <div class="magic-card-info-selection">
                <div class="magic-card-name-selection">${card.nome}</div>
                <div class="magic-card-effect-selection">${cardDetails ? cardDetails.description : 'Efeito mágico'}</div>
            </div>
        `;
        
        cardElement.onclick = () => selectMagicCardMobile(card);
        
        cardsContainer.appendChild(cardElement);
    });
}


function closeMagicSelectionModalMobile() {
    const modal = document.getElementById('mobile-magic-selection-modal');
    if (modal) {
        modal.remove();
    }
    gameState.mobileMagicSelection = null;
}

function selectMagicCardMobile(magicCard) {
    const selection = gameState.mobileMagicSelection;
    if (!selection) return;
    
    // IMPORTANTE: Adicionar animação para jogador também
    showMagicCardAnimation(magicCard, 'player');
    
    // Aplicar efeito mágico após animação
    setTimeout(() => {
        applyMagicEffectMobile(magicCard, selection.targetCard, selection.userSide);
        
        // Fechar modal
        closeMagicSelectionModalMobile();
        
    }, 2500); // 2.5 segundos para a animação completar
}


function showMagicCardAnimation(magicCard, userSide) {
    // Criar elemento de animação
    const animationDiv = document.createElement('div');
    animationDiv.className = 'magic-card-animation';
    animationDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 250px;
        height: 350px;
        z-index: 50000;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 0 50px ${userSide === 'player' ? 'var(--player-color)' : 'var(--ia-color)'};
        animation: magicCardAppear 0.5s ease-out, magicCardFloat 3s ease-in-out;
        border: 5px solid ${userSide === 'player' ? 'var(--player-color)' : 'var(--ia-color)'};
    `;
    
    animationDiv.innerHTML = `
        <div class="magic-animation-content" style="
            width: 100%;
            height: 100%;
            position: relative;
        ">
            <img src="${magicCard.img}" style="
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 15px;
            ">
            <div class="magic-animation-overlay" style="
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(45deg, 
                    ${userSide === 'player' ? 'rgba(76, 201, 240, 0.3)' : 'rgba(247, 37, 133, 0.3)'}, 
                    transparent 50%);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                color: white;
                text-align: center;
                padding: 20px;
            ">
                <div class="magic-animation-title" style="
                    font-family: 'Orbitron', sans-serif;
                    font-size: 1.2rem;
                    font-weight: bold;
                    margin-bottom: 10px;
                    text-shadow: 0 2px 10px rgba(0,0,0,0.8);
                    color: ${userSide === 'player' ? 'var(--player-color)' : 'var(--ia-color)'};
                ">
                    ${magicCard.nome}
                </div>
                <div class="magic-animation-user" style="
                    font-size: 1rem;
                    background: rgba(0,0,0,0.7);
                    padding: 5px 15px;
                    border-radius: 20px;
                    margin-top: 10px;
                ">
                    <i class="fas fa-${userSide === 'player' ? 'user' : 'robot'}"></i>
                    ${userSide === 'player' ? 'VOCÊ USOU!' : 'IA USOU!'}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').appendChild(animationDiv);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (animationDiv.parentNode) {
            animationDiv.style.animation = 'magicCardDisappear 0.5s ease-in forwards';
            setTimeout(() => {
                if (animationDiv.parentNode) {
                    animationDiv.remove();
                }
            }, 500);
        }
    }, 2500); // 2.5 segundos de animação + 0.5 de desaparecimento
}

// Adicionar animações CSS
const magicAnimationCSS = `
@keyframes magicCardAppear {
    0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.5);
    }
    70% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.1);
    }
    100% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
}

@keyframes magicCardFloat {
    0%, 100% {
        transform: translate(-50%, -50%) rotate(0deg);
        box-shadow: 0 0 50px;
    }
    25% {
        transform: translate(-50%, -55%) rotate(-5deg);
        box-shadow: 0 0 60px;
    }
    50% {
        transform: translate(-50%, -50%) rotate(0deg);
        box-shadow: 0 0 50px;
    }
    75% {
        transform: translate(-50%, -55%) rotate(5deg);
        box-shadow: 0 0 60px;
    }
}

@keyframes magicCardDisappear {
    0% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
    100% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.5);
    }
}
`;

const animationStyle = document.createElement('style');
animationStyle.textContent = magicAnimationCSS;
document.head.appendChild(animationStyle);



function checkMobileGameEnd() {
    // Verificar HP
    if (gameState.playerHP <= 0 || gameState.iaHP <= 0) {
        setTimeout(() => showMobileGameOverModal('hp'), 1000);
        return true;
    }
    
    // Verificar cartas esgotadas
    const playerTotalCards = gameState.playerDeck.length + 
                           gameState.playerHand.length + 
                           (gameState.playerBoard.m1 ? 1 : 0) + 
                           (gameState.playerBoard.m2 ? 1 : 0);
    
    const iaTotalCards = gameState.iaDeck.length + 
                        gameState.iaHand.length + 
                        (gameState.iaBoard.m1 ? 1 : 0) + 
                        (gameState.iaBoard.m2 ? 1 : 0);
    
    if (playerTotalCards === 0 || iaTotalCards === 0) {
        setTimeout(() => showMobileGameOverModal('cards'), 1000);
        return true;
    }
    
    return false;
}


function showMobileGameOverModal(reason) {
    // Determinar vencedor
    let winner = 'draw';
    let title = 'EMPATE!';
    let message = '';
    let icon = '<i class="fas fa-handshake"></i>';
    
    if (reason === 'hp') {
        if (gameState.playerHP <= 0) {
            winner = 'ia';
            title = 'DERROTA!';
            message = 'A IA reduziu seu HP a zero!';
            icon = '<i class="fas fa-skull-crossbones"></i>';
        } else if (gameState.iaHP <= 0) {
            winner = 'player';
            title = 'VITÓRIA!';
            message = 'Parabéns! Você derrotou a IA!';
            icon = '<i class="fas fa-trophy"></i>';
        }
    } else if (reason === 'cards') {
        if (gameState.playerHP > gameState.iaHP) {
            winner = 'player';
            title = 'VITÓRIA!';
            message = `Você venceu por ter mais HP (${gameState.playerHP} vs ${gameState.iaHP}) após esgotar as cartas!`;
            icon = '<i class="fas fa-trophy"></i>';
        } else if (gameState.iaHP > gameState.playerHP) {
            winner = 'ia';
            title = 'DERROTA!';
            message = `IA venceu por ter mais HP (${gameState.iaHP} vs ${gameState.playerHP}) após esgotar as cartas!`;
            icon = '<i class="fas fa-skull-crossbones"></i>';
        } else {
            message = 'Empate! Ambos têm o mesmo HP após esgotar as cartas!';
        }
    }
    
    // Atualizar placar
    if (winner === 'player') {
        gameState.playerWins = (gameState.playerWins || 0) + 1;
    } else if (winner === 'ia') {
        gameState.iaWins = (gameState.iaWins || 0) + 1;
    }
    gameState.totalGames = (gameState.totalGames || 0) + 1;
    
    // Criar modal de fim de jogo
    const modalHTML = `
        <div class="mobile-game-over-overlay" id="mobile-game-over-modal">
            <div class="mobile-game-over-modal">
                <div class="game-over-icon">
                    ${icon}
                </div>
                <div class="game-over-title">${title}</div>
                <div class="game-over-message">${message}</div>
                
                <div class="game-over-stats">
                    <div class="stat-row">
                        <div class="stat-label">Rodadas jogadas:</div>
                        <div class="stat-value">${gameState.roundCount}</div>
                    </div>
                    <div class="stat-row">
                        <div class="stat-label">Cartas usadas:</div>
                        <div class="stat-value">${gameState.cardsUsed || 0}</div>
                    </div>
                    <div class="stat-row">
                        <div class="stat-label">HP Final:</div>
                        <div class="stat-value">Você ${gameState.playerHP} - ${gameState.iaHP} IA</div>
                    </div>
                    <div class="stat-row">
                        <div class="stat-label">Cartas restantes:</div>
                        <div class="stat-value">Jogador: ${gameState.playerDeck.length + gameState.playerHand.length}, IA: ${gameState.iaDeck.length + gameState.iaHand.length}</div>
                    </div>
                </div>
                
                <div class="game-over-scoreboard">
                    <div class="score-title">PLACAR ATUAL</div>
                    <div class="score-display">
                        <div class="score-player">
                            <i class="fas fa-user"></i>
                            <span class="score-value">${gameState.playerWins || 0}</span>
                        </div>
                        <div class="score-vs">VS</div>
                        <div class="score-ia">
                            <span class="score-value">${gameState.iaWins || 0}</span>
                            <i class="fas fa-robot"></i>
                        </div>
                    </div>
                    <div class="score-total">Partidas: ${gameState.totalGames || 0}</div>
                </div>
                
                <div class="game-over-buttons">
                    <button class="btn-new-game" onclick="restartMobileGame()">
                        <i class="fas fa-redo"></i> NOVO JOGO
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Adicionar estilos
    const gameOverStyles = `
        .mobile-game-over-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 50000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .mobile-game-over-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 25px;
            padding: 25px;
            width: 100%;
            max-width: 400px;
            border: 3px solid;
            border-color: ${winner === 'player' ? 'var(--player-color)' : 
                          winner === 'ia' ? 'var(--ia-color)' : 'var(--magic-color)'};
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
            text-align: center;
            animation: modalSlideIn 0.5s ease-out;
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .game-over-icon {
            font-size: 4rem;
            margin-bottom: 20px;
            color: ${winner === 'player' ? 'var(--player-color)' : 
                    winner === 'ia' ? 'var(--ia-color)' : 'var(--magic-color)'};
            animation: bounce 1s infinite alternate;
        }
        
        @keyframes bounce {
            from { transform: translateY(0); }
            to { transform: translateY(-10px); }
        }
        
        .game-over-title {
            font-family: 'Orbitron', sans-serif;
            font-size: 2rem;
            font-weight: 900;
            margin-bottom: 15px;
            color: ${winner === 'player' ? 'var(--player-color)' : 
                    winner === 'ia' ? 'var(--ia-color)' : 'var(--magic-color)'};
            text-shadow: 0 0 10px currentColor;
        }
        
        .game-over-message {
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 25px;
            font-size: 1rem;
            line-height: 1.4;
        }
        
        .game-over-stats {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 25px;
            text-align: left;
        }
        
        .stat-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .stat-row:last-child {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
        }
        
        .stat-label {
            color: rgba(255, 255, 255, 0.7);
            font-size: 0.9rem;
        }
        
        .stat-value {
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            color: white;
            font-size: 1rem;
        }
        
        .game-over-scoreboard {
            background: rgba(0, 0, 0, 0.5);
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 25px;
            border: 2px solid var(--accent);
        }
        
        .score-title {
            font-family: 'Orbitron', sans-serif;
            font-size: 1rem;
            color: var(--accent);
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .score-display {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        
        .score-player, .score-ia {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 1.5rem;
            font-weight: bold;
        }
        
        .score-player {
            color: var(--player-color);
        }
        
        .score-ia {
            color: var(--ia-color);
        }
        
        .score-vs {
            color: rgba(255, 255, 255, 0.5);
            font-weight: bold;
        }
        
        .score-total {
            color: rgba(255, 255, 255, 0.7);
            font-size: 0.9rem;
        }
        
        .game-over-buttons {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .btn-new-game {
            padding: 18px;
            background: linear-gradient(135deg, var(--accent), #b5179e);
            border: none;
            border-radius: 15px;
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-size: 1.2rem;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
            transition: all 0.3s ease;
            letter-spacing: 1px;
        }
        
        .btn-new-game:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(233, 69, 96, 0.6);
        }
    `;
    
    const gameOverStyle = document.createElement('style');
    gameOverStyle.textContent = gameOverStyles;
    document.head.appendChild(gameOverStyle);
    
    // Parar música atual e tocar música de fim de jogo
    stopBackgroundMusic();
    
    // Tocar som de vitória/derrota
    if (typeof playWinGameSound === 'function') {
        playWinGameSound(winner);
    }
}

function restartMobileGame() {
    // Remover modal de fim de jogo
    const gameOverModal = document.getElementById('mobile-game-over-modal');
    if (gameOverModal) {
        gameOverModal.remove();
    }
    
    // Remover modal de magia se existir
    const magicModal = document.getElementById('mobile-magic-selection-modal');
    if (magicModal) {
        magicModal.remove();
    }
    
    // Alterar música de fundo
    changeBackgroundMusic();
    
    // Reiniciar estado do jogo
    resetGame();
    
    // Mostrar modal de início
    const startModal = document.getElementById('mobile-start-modal');
    if (startModal) {
        startModal.style.display = 'flex';
    }
    
    // Atualizar interface
    updateMobileUI();
    updateMobileSpecialBars();
}

// ================================
// SISTEMA DE MÚSICA DINÂMICA
// ================================

let musicTrackIndex = 0;
const musicTracks = [
    'audio/bg1.mp3',
    'audio/bg2.mp3',
    'audio/bg3.mp3'
];

function changeBackgroundMusic() {
    musicTrackIndex = (musicTrackIndex + 1) % musicTracks.length;
    
    if (typeof playBackgroundMusic === 'function') {
        playBackgroundMusic();
    }
}



// ================================
// INTEGRAÇÃO COM O JOGO EXISTENTE
// ================================



// Modificar função de rodada para verificar fim de jogo
if (typeof playRoundMobile === 'function') {
    const originalPlayRoundMobile = playRoundMobile;
    window.playRoundMobile = function() {
        originalPlayRoundMobile();
        
        // Verificar fim de jogo após rodada
        setTimeout(() => {
            checkMobileGameEnd();
        }, 1000);
    };
}

// Modificar função de turno da IA
const originalIaTurnMobile = window.iaTurnMobile;
window.iaTurnMobile = function() {
    originalIaTurnMobile();
    
    // IA usa cartas mágicas especiais com modal
    setTimeout(() => {
        iaUseMagicCardsMobileWithModal();
    }, 1500);
};

function iaUseMagicCardsMobileWithModal() {
    if (!gameState.gameActive || gameState.turn !== 'ia') return;
    
    // Verificar se a IA tem cartas mágicas especiais
    const specialMagicCards = gameState.iaHand.filter(card => 
        card && card.type === 'magic' && 
        card.uniqueId && card.uniqueId.includes('_special_')
    );
    
    if (specialMagicCards.length === 0) return;
    
    addBattleLog("🤖 IA está analisando suas cartas mágicas especiais...", "ia");
    
    // IA escolhe uma carta mágica para usar
    for (const magicCard of specialMagicCards) {
        if (shouldIAUseMagicMobile(magicCard)) {
            const target = getBestMagicTargetMobile(magicCard);
            
            if (target) {
                // Primeiro mostrar modal da carta mágica
                showIAMagicCardModal(magicCard, target);
                break; // Usar apenas uma por turno
            }
        }
    }
}



function showIAMagicCardModal(magicCard, target) {
    // Criar modal para mostrar a carta mágica que a IA vai usar
    const modalHTML = `
        <div class="ia-magic-modal-overlay" id="ia-magic-modal-overlay" style="display: flex;">
            <div class="ia-magic-modal">
                <div class="ia-magic-modal-header">
                    <h3><i class="fas fa-robot"></i> IA USA CARTA MÁGICA!</h3>
                </div>
                
                <div class="ia-magic-card-display">
                    <div class="ia-magic-card">
                        <img src="${magicCard.img}" class="ia-magic-card-image" alt="${magicCard.nome}">
                        <div class="ia-magic-card-overlay">
                            <div class="ia-magic-card-name">${magicCard.nome}</div>
                            <div class="ia-magic-card-effect">${magicCardDetails[magicCard.id]?.description || 'Efeito mágico especial'}</div>
                        </div>
                    </div>
                </div>
                
                <div class="ia-magic-target">
                    <div class="target-icon">
                        <i class="fas fa-crosshairs"></i>
                    </div>
                    <div class="target-text">
                        ${getMagicTargetDescription(target)}
                    </div>
                </div>
                
                <div class="ia-magic-timer">
                    <div class="timer-bar">
                        <div class="timer-fill"></div>
                    </div>
                    <div class="timer-text">IA preparando efeito...</div>
                </div>
            </div>
        </div>
    `;
    
    // Remover modal existente
    const existingModal = document.getElementById('ia-magic-modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.getElementById('mobile-overlay').insertAdjacentHTML('beforeend', modalHTML);
    
    // Adicionar estilos
    const iaMagicModalStyles = `
        .ia-magic-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 50000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            backdrop-filter: blur(10px);
            animation: iaMagicOverlayAppear 0.5s ease;
        }
        
        @keyframes iaMagicOverlayAppear {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .ia-magic-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 25px;
            padding: 25px;
            width: 100%;
            max-width: 400px;
            border: 3px solid var(--ia-color);
            box-shadow: 0 20px 50px rgba(225, 112, 85, 0.5);
            animation: iaMagicModalAppear 0.5s ease-out;
        }
        
        @keyframes iaMagicModalAppear {
            from {
                opacity: 0;
                transform: scale(0.8) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
        
        .ia-magic-modal-header {
            text-align: center;
            margin-bottom: 25px;
        }
        
        .ia-magic-modal-header h3 {
            color: var(--ia-color);
            font-family: 'Orbitron', sans-serif;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
            text-shadow: 0 0 10px rgba(225, 112, 85, 0.5);
        }
        
        .ia-magic-card-display {
            margin-bottom: 25px;
        }
        
        .ia-magic-card {
            background: linear-gradient(145deg, rgba(30, 30, 46, 0.9), rgba(20, 20, 35, 0.9));
            border-radius: 20px;
            overflow: hidden;
            border: 3px solid var(--magic-color);
            box-shadow: 0 10px 30px rgba(0, 210, 255, 0.4);
            position: relative;
            animation: cardGlow 2s infinite alternate;
        }
        
        @keyframes cardGlow {
            from { box-shadow: 0 10px 30px rgba(0, 210, 255, 0.4); }
            to { box-shadow: 0 10px 40px rgba(0, 210, 255, 0.7); }
        }
        
        .ia-magic-card-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
            filter: brightness(1.1) contrast(1.1);
        }
        
        .ia-magic-card-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.95), transparent);
            padding: 20px;
            color: white;
        }
        
        .ia-magic-card-name {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.2rem;
            font-weight: bold;
            color: var(--magic-color);
            margin-bottom: 8px;
        }
        
        .ia-magic-card-effect {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.9);
            line-height: 1.4;
        }
        
        .ia-magic-target {
            background: rgba(225, 112, 85, 0.2);
            border-radius: 15px;
            padding: 15px;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 15px;
            border: 2px solid var(--ia-color);
        }
        
        .target-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, var(--ia-color), #c0392b);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            color: white;
            flex-shrink: 0;
        }
        
        .target-text {
            color: white;
            font-size: 0.9rem;
            line-height: 1.4;
        }
        
        .ia-magic-timer {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 15px;
        }
        
        .timer-bar {
            height: 10px;
            background: rgba(0, 0, 0, 0.5);
            border-radius: 5px;
            overflow: hidden;
            margin-bottom: 10px;
        }
        
        .timer-fill {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, var(--ia-color), #e74c3c);
            border-radius: 5px;
            animation: timerFill 3s linear forwards;
        }
        
        @keyframes timerFill {
            0% { width: 0%; }
            100% { width: 100%; }
        }
        
        .timer-text {
            text-align: center;
            color: rgba(255, 255, 255, 0.7);
            font-size: 0.8rem;
            font-family: 'Orbitron', sans-serif;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = iaMagicModalStyles;
    document.head.appendChild(styleSheet);
    
    // Após 3 segundos, aplicar o efeito e remover modal
    setTimeout(() => {
        // Aplicar efeito mágico
        applyIAMagicEffect(magicCard, target);
        
        // Remover modal
        const modal = document.getElementById('ia-magic-modal-overlay');
        if (modal) {
            modal.style.animation = 'iaMagicOverlayDisappear 0.5s ease forwards';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.remove();
                }
            }, 500);
        }
    }, 3000);
}


function getMagicTargetDescription(target) {
    if (!target) return "Efeito global";
    
    if (target.includes('player_')) {
        const slot = target.split('_')[1];
        const card = gameState.playerBoard[slot];
        return card ? `Alvo: SUA carta ${card.nome}` : `Alvo: Seu slot ${slot}`;
    } else if (target.includes('ia_')) {
        const slot = target.split('_')[1];
        const card = gameState.iaBoard[slot];
        return card ? `Alvo: CARTA DA IA ${card.nome}` : `Alvo: Slot da IA ${slot}`;
    } else if (target === 'global') {
        return "Efeito global em todas as cartas";
    }
       else if (target === 'global') {
        // Para as cartas 54 e 55
        return "Efeito global: Próximo ataque adversário será ZERO";
    }
    
    return "Efeito mágico especial";
}


function applyIAMagicEffect(magicCard, target) {
    // Determinar qual é o alvo
    let targetCard = null;
    let userSide = 'ia';
    
    if (target.includes('player_')) {
        const slot = target.split('_')[1];
        targetCard = gameState.playerBoard[slot];
    } else if (target.includes('ia_')) {
        const slot = target.split('_')[1];
        targetCard = gameState.iaBoard[slot];
    }
    
    // Primeiro mostrar animação da carta mágica
    showMagicCardAnimation(magicCard, 'ia');
    
    // Aplicar efeito após animação
    setTimeout(() => {
        applyMagicEffectMobile(magicCard, targetCard, 'ia');
        
        // Remover da mão da IA
        const index = gameState.iaHand.findIndex(card => 
            card && card.id === magicCard.id
        );
        if (index > -1) {
            gameState.iaHand.splice(index, 1);
        }
        
        // Atualizar interface
        updateMobileUI();
        
        // Mostrar notificação
        showMobileNotification(`🤖 IA usou ${magicCard.nome}!`, "ia");
        
    }, 2500);
}

// ============================================
// ANIMAÇÃO DE DISAPPEAR PARA MODAL DA IA
// ============================================

const iaMagicDisappearCSS = `
@keyframes iaMagicOverlayDisappear {
    from {
        opacity: 1;
    }
    to {
        opacity: 0;
    }
}
`;

const disappearStyle = document.createElement('style');
disappearStyle.textContent = iaMagicDisappearCSS;
document.head.appendChild(disappearStyle);

// ============================================
// MODIFICAÇÕES NAS FUNÇÕES EXISTENTES
// ============================================

// Modificar a função iaUseMagicCardsMobile original para usar o novo sistema
const originalIaUseMagicCardsMobile = window.iaUseMagicCardsMobile;
window.iaUseMagicCardsMobile = function() {
    // Não fazer nada aqui - o novo sistema gerencia isso
    // A função iaUseMagicCardsMobileWithModal é chamada diretamente
};

function setupIAMagicObserver() {
    // Armazenar estado anterior das cartas da IA
    let lastIAMagicCount = gameState.iaHand.filter(c => c && c.type === 'magic').length;
    
    // Verificar periodicamente se a IA usou uma carta mágica
    setInterval(() => {
        const currentIAMagicCount = gameState.iaHand.filter(c => c && c.type === 'magic').length;
        
        // Se o número de cartas mágicas da IA diminuiu
        if (currentIAMagicCount < lastIAMagicCount && gameState.turn === 'ia') {
            // A IA provavelmente usou uma carta mágica
            console.log("IA usou carta mágica detectada!");
            
            // Podemos tentar detectar qual carta foi usada comparando os arrays
            // Mas por enquanto, apenas logamos
        }
        
        lastIAMagicCount = currentIAMagicCount;
    }, 1000);
}

// Inicializar observador
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(setupIAMagicObserver, 2000);
});


function showDamageAnimation(side, amount, position = 'center') {
    const damageElement = document.createElement('div');
    damageElement.className = `damage-popup ${side}-damage`;
    damageElement.textContent = `-${amount}`;
    
    // Posicionar baseado no parâmetro
    let top = '50%';
    let left = '50%';
    
    if (position === 'player') {
        top = '60%';
        left = '30%';
    } else if (position === 'ia') {
        top = '40%';
        left = '70%';
    }
    
    damageElement.style.cssText = `
        position: fixed;
        top: ${top};
        left: ${left};
        transform: translate(-50%, -50%);
        font-family: 'Orbitron', sans-serif;
        font-size: ${Math.min(40, 20 + amount/100)}px;
        font-weight: 900;
        color: ${side === 'player' ? '#ff5555' : '#00b894'};
        z-index: 20000;
        text-shadow: 0 0 20px ${side === 'player' ? 'rgba(255,85,85,0.8)' : 'rgba(0,184,148,0.8)'};
        animation: damageFloat 1.5s ease-out forwards;
        pointer-events: none;
    `;
    
    document.getElementById('mobile-overlay').appendChild(damageElement);
    
    // Remover após animação
    setTimeout(() => {
        if (damageElement.parentNode) {
            damageElement.remove();
        }
    }, 1500);
}

// Adicionar animação CSS
const damageAnimationCSS = `
@keyframes damageFloat {
    0% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
    50% {
        opacity: 1;
        transform: translate(-50%, -80%) scale(1.2);
    }
    100% {
        opacity: 0;
        transform: translate(-50%, -120%) scale(0.8);
    }
}
`;

const damageAnimationStyle = document.createElement('style');
damageAnimationStyle.textContent = damageAnimationCSS;
document.head.appendChild(damageAnimationStyle);

// ============================================
// INICIALIZAÇÃO DO SISTEMA
// ============================================

// Inicializar quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema de modais de dano e magia da IA inicializado!");
    
    // Testar (opcional)
    // setTimeout(() => {
    //     showRoundDamageModal({
    //         damageToPlayer: 500,
    //         damageToIA: 800,
    //         playerCardName: "Dragão Azul",
    //         iaCardName: "Guerreiro Robótico",
    //         winner: 'player',
    //         destroyedCards: ['ia'],
    //         roundNumber: 1
    //     });
    // }, 2000);
});


function playIAMagicSound() {
    try {
        const audio = document.getElementById('magic-sound');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log("Não foi possível tocar som de magia");
    }
}

// Atualizar função de animação para incluir som
const originalShowMagicCardAnimation = showMagicCardAnimation;
window.showMagicCardAnimation = function(magicCard, userSide) {
    // Tocar som de magia
    playIAMagicSound();
    
    // Chamar animação original
    originalShowMagicCardAnimation.call(this, magicCard, userSide);
};

function showIAMagicAnimation(card, target) {
    // Mostrar notificação que IA está usando magia
    showMobileNotification(`🤖 IA está usando ${card.nome}!`);
    
    // Chamar a função de animação
    showMagicCardAnimation(card, 'ia');
}


function processCardDestruction(sideDestroyed, cardsDestroyedCount = 1) {
    console.log(`💀 Carta(s) destruída(s): ${sideDestroyed}, Quantidade: ${cardsDestroyedCount}`);
    
    // Determinar quem ganha pontos na barra especial
    // Se cartas da IA foram destruídas, JOGADOR ganha pontos
    // Se cartas do jogador foram destruídas, IA ganha pontos
    const sideThatGains = sideDestroyed === 'ia' ? 'player' : 'ia';
    
    // Calcular porcentagem ganha (25% por carta, 50% se destruiu 2 cartas de uma vez)
    const percentageGained = cardsDestroyedCount === 2 ? 50 : 25;
    
    // Atualizar barra especial
    updateSpecialBarOnDestruction(sideThatGains, percentageGained);
    
    // Mostrar notificação visual
    showDestructionSpecialNotification(sideThatGains, percentageGained, sideDestroyed, cardsDestroyedCount);
}

function updateSpecialBar(side, percentage) {
    if (side === 'player') {
        gameState.playerSpecialBar = Math.min(100, (gameState.playerSpecialBar || 0) + percentage);
        
        if (gameState.playerSpecialBar >= 100 && !gameState.playerSpecialUsed) {
            gameState.playerSpecialReady = true;
            giveRandomMagicCard('player');
        }
    } else {
        gameState.iaSpecialBar = Math.min(100, (gameState.iaSpecialBar || 0) + percentage);
        
        if (gameState.iaSpecialBar >= 100 && !gameState.iaSpecialUsed) {
            gameState.iaSpecialReady = true;
            giveRandomMagicCard('ia');
        }
    }
}


function removeDestroyedCards() {
    // Verificar cartas do jogador
    const playerCards = getPlayerCardsWithPositions();
    Object.values(playerCards).forEach(cardData => {
        if (cardData.card && (cardData.card.currentAtk <= 0 && cardData.card.currentDef <= 0)) {
            destroyCardWithAnimation('player', cardData.slot, cardData.card.nome);
            gameState.playerBoard[cardData.slot] = null;
        }
    });
    
    // Verificar cartas da IA
    const iaCards = getIACardsWithPositions();
    Object.values(iaCards).forEach(cardData => {
        if (cardData.card && (cardData.card.currentAtk <= 0 && cardData.card.currentDef <= 0)) {
            destroyCardWithAnimation('ia', cardData.slot, cardData.card.nome);
            gameState.iaBoard[cardData.slot] = null;
        }
    });
}

function showCombatResultModal() {
    if (combatState.attacksThisTurn.length === 0) {
        return;
    }
    
    console.log("Mostrando resultado do combate...");
    
    // Criar conteúdo do modal
    let modalContent = `
        <div class="combat-result-modal">
            <div class="combat-header">
                <h3><i class="fas fa-swords"></i> RESULTADO DA RODADA ${gameState.roundCount}</h3>
                <div class="combat-turn">Turno iniciado por: ${combatState.currentTurn === 'player' ? 'VOCÊ' : 'IA'}</div>
            </div>
            
            <div class="combat-details">
    `;
    
    // Adicionar detalhes de cada combate
    combatState.attacksThisTurn.forEach((result, index) => {
        const attackerColor = result.attackerSide === 'player' ? '#00b894' : '#e17055';
        const defenderColor = result.defenderSide === 'player' ? '#00b894' : '#e17055';
        
        modalContent += `
            <div class="combat-item">
                <div class="combat-row">
                    <div class="combat-side attacker" style="border-color: ${attackerColor}">
                        <div class="side-label">${result.attackerSide === 'player' ? 'VOCÊ' : 'IA'}</div>
                        <div class="card-name">${result.attackerCard.nome}</div>
                        <div class="card-position">Posição: ${result.attackerPosition === 'left' ? 'ESQUERDA' : 'DIREITA'}</div>
                    </div>
                    
                    <div class="combat-vs">
                        <div class="vs-icon">⚔️</div>
                        <div class="vs-text">VS</div>
                    </div>
                    
                    <div class="combat-side defender" style="border-color: ${defenderColor}">
                        <div class="side-label">${result.defenderSide === 'player' ? 'VOCÊ' : 'IA'}</div>
                        <div class="card-name">${result.defenderCard.nome}</div>
                        <div class="card-position">Posição: ${result.defenderPosition === 'left' ? 'ESQUERDA' : 'DIREITA'}</div>
                    </div>
                </div>
                
                <div class="combat-result">
                    <div class="result-message">${result.message}</div>
                    
                    <div class="result-damage">
        `;
        
        if (result.damageToDefender > 0) {
            modalContent += `
                <div class="damage-info">
                    <i class="fas fa-heart-crack"></i>
                    <span>Dano: ${result.damageToDefender}</span>
                </div>
            `;
        }
        
        if (result.defenderDestroyed) {
            modalContent += `
                <div class="destroyed-info">
                    <i class="fas fa-skull"></i>
                    <span>DESTRUÍDA</span>
                </div>
            `;
        }
        
        if (result.attackerDestroyed) {
            modalContent += `
                <div class="destroyed-info">
                    <i class="fas fa-skull"></i>
                    <span>DESTRUÍDA</span>
                </div>
            `;
        }
        
        modalContent += `
                    </div>
                </div>
            </div>
        `;
    });
    
    // Adicionar resumo de danos
    modalContent += `
            </div>
            
            <div class="combat-summary">
                <h4><i class="fas fa-heart"></i> DANO TOTAL</h4>
                <div class="damage-summary">
                    <div class="damage-player">
                        <div class="damage-label">VOCÊ:</div>
                        <div class="damage-value">${calculatePlayerDamage()} HP</div>
                    </div>
                    <div class="damage-ia">
                        <div class="damage-label">IA:</div>
                        <div class="damage-value">${calculateIADamage()} HP</div>
                    </div>
                </div>
                
                <h4><i class="fas fa-bolt"></i> BARRA ESPECIAL</h4>
                <div class="special-summary">
                    <div class="special-player">
                        <div class="special-label">Você:</div>
                        <div class="special-value">+${calculatePlayerSpecial()}%</div>
                    </div>
                    <div class="special-ia">
                        <div class="special-label">IA:</div>
                        <div class="special-value">+${calculateIASpecial()}%</div>
                    </div>
                </div>
            </div>
            
            <button class="btn-close-combat" onclick="closeCombatResultModal()">
                <i class="fas fa-check"></i> CONTINUAR
            </button>
        </div>
    `;
    
    // Remover modal existente
    const existingModal = document.getElementById('combat-result-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Criar overlay
    const overlay = document.createElement('div');
    overlay.id = 'combat-result-modal';
    overlay.className = 'combat-result-overlay';
    overlay.innerHTML = modalContent;
    
    document.getElementById('mobile-overlay').appendChild(overlay);
    
    // Adicionar estilos
    addCombatResultStyles();
}


function calculatePlayerDamage() {
    let total = 0;
    combatState.attacksThisTurn.forEach(result => {
        if (result.defenderSide === 'player' && result.defenderDestroyed) {
            total += result.damageToDefender;
        }
        if (result.attackerSide === 'player' && result.attackerDestroyed) {
            total += result.damageToAttacker;
        }
    });
    return total;
}


function calculateIADamage() {
    let total = 0;
    combatState.attacksThisTurn.forEach(result => {
        if (result.defenderSide === 'ia' && result.defenderDestroyed) {
            total += result.damageToDefender;
        }
        if (result.attackerSide === 'ia' && result.attackerDestroyed) {
            total += result.damageToAttacker;
        }
    });
    return total;
}


function calculatePlayerSpecial() {
    let total = 0;
    combatState.attacksThisTurn.forEach(result => {
        if (result.defenderDestroyed && result.attackerSide === 'player') {
            total += result.specialBarGain;
        }
        if (result.attackerDestroyed && result.defenderSide === 'player') {
            total += result.specialBarGain;
        }
    });
    return total;
}


function calculateIASpecial() {
    let total = 0;
    combatState.attacksThisTurn.forEach(result => {
        if (result.defenderDestroyed && result.attackerSide === 'ia') {
            total += result.specialBarGain;
        }
        if (result.attackerDestroyed && result.defenderSide === 'ia') {
            total += result.specialBarGain;
        }
    });
    return total;
}

function closeCombatResultModal() {
    const modal = document.getElementById('combat-result-modal');
    if (modal) {
        modal.remove();
    }
}



function addCombatResultStyles() {
    const styles = `
        .combat-result-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 50000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            animation: fadeIn 0.3s ease;
        }
        
        .combat-result-modal {
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            border-radius: 20px;
            padding: 25px;
            width: 100%;
            max-width: 500px;
            max-height: 90vh;
            overflow-y: auto;
            border: 3px solid var(--accent);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
            animation: slideUp 0.5s ease-out;
        }
        
        .combat-header {
            text-align: center;
            margin-bottom: 25px;
            border-bottom: 2px solid var(--accent);
            padding-bottom: 15px;
        }
        
        .combat-header h3 {
            color: var(--accent);
            font-family: 'Orbitron', sans-serif;
            font-size: 1.3rem;
            margin-bottom: 10px;
        }
        
        .combat-turn {
            color: rgba(255, 255, 255, 0.8);
            font-size: 0.9rem;
            font-weight: bold;
        }
        
        .combat-details {
            margin-bottom: 25px;
        }
        
        .combat-item {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 15px;
            margin-bottom: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .combat-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            margin-bottom: 10px;
        }
        
        .combat-side {
            flex: 1;
            padding: 12px;
            border-radius: 10px;
            border: 2px solid;
            text-align: center;
            background: rgba(0, 0, 0, 0.5);
        }
        
        .side-label {
            font-weight: bold;
            font-size: 0.9rem;
            margin-bottom: 5px;
        }
        
        .card-name {
            font-weight: bold;
            font-size: 1rem;
            color: white;
            margin-bottom: 5px;
        }
        
        .card-position {
            font-size: 0.8rem;
            color: rgba(255, 255, 255, 0.7);
        }
        
        .combat-vs {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 5px;
        }
        
        .vs-icon {
            font-size: 1.5rem;
        }
        
        .vs-text {
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            color: var(--accent);
        }
        
        .combat-result {
            margin-top: 10px;
        }
        
        .result-message {
            color: rgba(255, 255, 255, 0.9);
            font-size: 0.9rem;
            text-align: center;
            margin-bottom: 10px;
            font-style: italic;
        }
        
        .result-damage {
            display: flex;
            justify-content: center;
            gap: 20px;
        }
        
        .damage-info, .destroyed-info {
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: bold;
        }
        
        .damage-info {
            background: rgba(255, 85, 85, 0.3);
            color: #ff5555;
        }
        
        .destroyed-info {
            background: rgba(255, 85, 85, 0.5);
            color: white;
        }
        
        .combat-summary {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 25px;
        }
        
        .combat-summary h4 {
            color: var(--accent);
            font-family: 'Orbitron', sans-serif;
            font-size: 1.1rem;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .damage-summary, .special-summary {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
        }
        
        .damage-player, .damage-ia, .special-player, .special-ia {
            flex: 1;
            text-align: center;
            padding: 10px;
            border-radius: 10px;
        }
        
        .damage-player, .special-player {
            background: rgba(0, 184, 148, 0.2);
            border: 1px solid #00b894;
        }
        
        .damage-ia, .special-ia {
            background: rgba(225, 112, 85, 0.2);
            border: 1px solid #e17055;
        }
        
        .damage-label, .special-label {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.8);
            margin-bottom: 5px;
        }
        
        .damage-value, .special-value {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.5rem;
            font-weight: bold;
            color: white;
        }
        
        .btn-close-combat {
            width: 100%;
            padding: 15px;
            background: linear-gradient(135deg, var(--accent), #b5179e);
            border: none;
            border-radius: 15px;
            color: white;
            font-family: 'Orbitron', sans-serif;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            transition: all 0.3s ease;
        }
        
        .btn-close-combat:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(233, 69, 96, 0.6);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @media (max-width: 768px) {
            .combat-row {
                flex-direction: column;
            }
            
            .damage-summary, .special-summary {
                flex-direction: column;
                gap: 15px;
            }
        }
    `;
    
    // Adicionar estilos se não existirem
    if (!document.querySelector('style[data-combat-styles]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-combat-styles', 'true');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}

function updateSpecialBarOnDestruction(side, percentage) {
    if (side === 'player') {
        // Jogador ganhou pontos na barra
        const newValue = Math.min(100, (gameState.playerSpecialBar || 0) + percentage);
        gameState.playerSpecialBar = newValue;
        
        // Verificar se atingiu 100%
        if (newValue >= 100 && !gameState.playerSpecialUsed) {
            gameState.playerSpecialReady = true;
            // Dar carta mágica especial
            giveRandomMagicCard('player');
            showMobileNotification(`🎉 BARRA ESPECIAL CHEIA! Você ganhou uma carta mágica especial!`);
        }
    } else if (side === 'ia') {
        // IA ganhou pontos na barra
        const newValue = Math.min(100, (gameState.iaSpecialBar || 0) + percentage);
        gameState.iaSpecialBar = newValue;
        
        // Verificar se atingiu 100%
        if (newValue >= 100 && !gameState.iaSpecialUsed) {
            gameState.iaSpecialReady = true;
            // Dar carta mágica especial para IA
            giveRandomMagicCard('ia');
            // Notificar jogador
            showMobileNotification(`⚠️ IA: Barra especial cheia! IA ganhou carta mágica!`);
        }
    }
    
    // Atualizar visual das barras
    updateMobileSpecialBars();
}

function showDestructionSpecialNotification(sideGained, percentage, sideDestroyed, cardsCount) {
    const sideText = sideGained === 'player' ? 'VOCÊ' : 'IA';
    const destroyedText = sideDestroyed === 'player' ? 'suas cartas' : 'cartas da IA';
    const cardsText = cardsCount > 1 ? 'ambas as cartas' : 'uma carta';
    
    // Criar notificação especial
    const notification = document.createElement('div');
    notification.className = `special-gain-notification ${sideGained}`;
    notification.style.cssText = `
        position: fixed;
        top: ${sideGained === 'player' ? '30%' : '40%'};
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, 
            ${sideGained === 'player' ? 'rgba(0, 184, 148, 0.9)' : 'rgba(225, 112, 85, 0.9)'}, 
            ${sideGained === 'player' ? 'rgba(0, 206, 201, 0.9)' : 'rgba(231, 76, 60, 0.9)'});
        color: white;
        padding: 20px 30px;
        border-radius: 20px;
        font-family: 'Orbitron', sans-serif;
        font-weight: bold;
        z-index: 30000;
        text-align: center;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.7);
        border: 3px solid ${sideGained === 'player' ? '#00b894' : '#e17055'};
        animation: specialGainPulse 0.8s ease-in-out;
        max-width: 80%;
        backdrop-filter: blur(10px);
    `;
    
    notification.innerHTML = `
        <div class="special-gain-icon">
            <i class="fas ${sideGained === 'player' ? 'fa-bolt' : 'fa-robot'}"></i>
        </div>
        <div class="special-gain-text">
            <div class="gain-title">${sideText} +${percentage}% BARRA ESPECIAL!</div>
            <div class="gain-details">
                <i class="fas fa-skull-crossbones"></i>
                Destruiu ${cardsText} ${destroyedText}
            </div>
        </div>
    `;
    
    document.getElementById('mobile-overlay').appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'specialGainFadeOut 0.5s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }
    }, 3000);
}


function drawCardsMobile(n) {
    if (gameState.turn !== 'player') {
        showMobileNotification("Aguarde sua vez para comprar cartas!");
        return;
    }
    
    drawCards(n);
    
    // Verificar se acabaram cartas
    setTimeout(() => {
        checkMobileGameEnd();
    }, 500);
}

function addBattleLogMobile(message) {
    // Adicionar ao log principal se existir
    if (typeof addBattleLog === 'function') {
        addBattleLog(message);
    }
    
    // Mostrar notificação mobile
    showMobileNotification(message);
}


function removeMagicCardAfterUseMobile(magicCard, userSide) {
    if (userSide === 'player') {
        const index = gameState.playerHand.findIndex(card => card && card.id === magicCard.id);
        if (index > -1) {
            gameState.playerHand.splice(index, 1);
        }
    } else if (userSide === 'ia') {
        const index = gameState.iaHand.findIndex(card => card && card.id === magicCard.id);
        if (index > -1) {
            gameState.iaHand.splice(index, 1);
        }
    }
    
    // Atualizar interface
    updateMobileUI();
}

function setupMobileMagicClicks() {
    // Configurar cliques nas cartas do tabuleiro do jogador
    const playerSlots = document.querySelectorAll('.player-field .slot');
    
    playerSlots.forEach(slot => {
        slot.removeAttribute('onclick');
        
        slot.addEventListener('click', function() {
            const slotId = this.getAttribute('data-slot');
            if (!slotId) return;
            
            // Verificar se há carta neste slot
            const cardInSlot = gameState.playerBoard[slotId];
            
            if (cardInSlot) {
                // Se o jogador tem cartas mágicas, abrir modal
                const hasMagicCards = gameState.playerHand.some(card => card.type === 'magic');
                
                if (hasMagicCards && gameState.turn === 'player') {
                    openMobileMagicModal(slotId, 'player');
                } else if (!hasMagicCards) {
                    showMobileNotification("Você não tem cartas mágicas!");
                } else {
                    showMobileNotification("Aguarde sua vez!");
                }
            } else {
                // Slot vazio - comportamento normal
                const originalOnClick = this.getAttribute('data-original-onclick');
                if (originalOnClick) {
                    eval(originalOnClick);
                }
            }
        });
    });
}


function initializeMobileSystemComplete() {
    // Adicionar barras especiais
    addSpecialBarsToMobile();
    
    // Configurar cliques para cartas mágicas
    setupMobileMagicClicks();
    
    // Atualizar barras especiais
    updateMobileSpecialBars();
    
    console.log("Sistema mobile completo inicializado!");
}

// Inicializar quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeMobileSystemComplete, 1000);
});


// Fechar modal de cartas mágicas
function closeMobileMagicModal() {
    const modal = document.getElementById('mobile-magic-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    gameState.mobileMagicTarget = null;
}

// Selecionar carta mágica no mobile
function selectMobileMagicCard(magicCard, targetSlot) {
    // Verificar qual carta está no slot alvo
    const targetCard = gameState.playerBoard[targetSlot];
    if (!targetCard) {
        showMobileNotification("Slot vazio! Escolha uma carta no tabuleiro.");
        closeMobileMagicModal();
        return;
    }
    
    // Determinar o alvo baseado no tipo de magia
    let target = '';
    
    if (['atk_boost', 'def_boost', 'mix_boost'].includes(magicCard.effect)) {
        // Magias de boost: carta aliada
        target = `player_${targetSlot}`;
    } else if (['vampire', 'strip_def'].includes(magicCard.effect)) {
        // Magias ofensivas: precisa de carta inimiga
        // Encontrar uma carta da IA para atacar
        if (gameState.iaBoard.m1) {
            target = `ia_m1`;
        } else if (gameState.iaBoard.m2) {
            target = `ia_m2`;
        } else {
            showMobileNotification("Nenhuma carta inimiga disponível para esta magia!");
            closeMobileMagicModal();
            return;
        }
    } else if (magicCard.effect === 'negate_atk') {
        // Magia global
        target = 'global';
    }
    
    // Aplicar efeito mágico
    applyMagicEffect(magicCard, target);
    
    // Fechar modal
    closeMobileMagicModal();
    
    // Atualizar interface
    updateMobileUI();
}

// ================================
// DETECÇÃO DE CLIQUE EM CARTAS DO TABULEIRO
// ================================

function setupMobileCardClicks() {
    // Adicionar eventos de clique às cartas do tabuleiro do jogador
    const playerSlots = document.querySelectorAll('.player-field .slot');
    
    playerSlots.forEach(slot => {
        // Remover eventos antigos
        slot.removeAttribute('onclick');
        
        slot.addEventListener('click', function() {
            const slotId = this.getAttribute('data-slot');
            if (!slotId) return;
            
            // Verificar se há uma carta neste slot
            const cardInSlot = gameState.playerBoard[slotId];
            
            if (cardInSlot) {
                // Se o jogador tem cartas mágicas, abrir modal
                const hasMagicCards = gameState.playerHand.some(card => card.type === 'magic');
                
                if (hasMagicCards) {
                    openMobileMagicModal(slotId);
                } else {
                    showMobileNotification("Você não tem cartas mágicas!");
                }
            } else {
                // Slot vazio - comportamento normal (colocar carta)
                selectSlot(slotId === 'm1' ? 1 : 2);
            }
        });
    });
}

// ================================
// INTEGRAÇÃO COM O SISTEMA EXISTENTE
// ================================

// Sobrescrever a função de atualização de barras especiais
const originalUpdateSpecialBars = window.updateSpecialBars;
window.updateSpecialBars = function(winner) {
    // Chamar função original
    if (originalUpdateSpecialBars) {
        originalUpdateSpecialBars.call(this, winner);
    }
    
    // Atualizar barras no mobile
    updateMobileSpecialBars();
};

// Sobrescrever a função de dar carta mágica
const originalGiveRandomMagicCard = window.giveRandomMagicCard;
window.giveRandomMagicCard = function(side) {
    const card = originalGiveRandomMagicCard.call(this, side);
    
    if (card && side === 'player') {
        // Notificar no mobile
        showMobileNotification(`✨ Barra especial cheia! Você ganhou: ${card.nome}`);
    }
    
    return card;
};

// ================================
// FUNÇÕES AUXILIARES MOBILE
// ================================

// Mostrar notificação mobile
function showMobileNotification(message) {
    // Remover notificação existente
    const existingNotification = document.getElementById('mobile-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.id = 'mobile-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #1a1a2e, #16213e);
        border: 2px solid var(--magic-color);
        border-radius: 15px;
        padding: 15px 25px;
        color: white;
        font-family: 'Orbitron', sans-serif;
        font-weight: bold;
        z-index: 20000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
        animation: notificationSlide 0.5s ease;
        max-width: 90%;
        text-align: center;
        font-size: 0.9rem;
        backdrop-filter: blur(10px);
    `;
    
    notification.textContent = message;
    
    document.getElementById('mobile-overlay').appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'notificationSlideOut 0.5s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }
    }, 3000);
}

// Animação para notificação
const notificationAnimationCSS = `
@keyframes notificationSlide {
    from {
        opacity: 0;
        transform: translate(-50%, -30px);
    }
    to {
        opacity: 1;
        transform: translate(-50%, 0);
    }
}

@keyframes notificationSlideOut {
    from {
        opacity: 1;
        transform: translate(-50%, 0);
    }
    to {
        opacity: 0;
        transform: translate(-50%, -30px);
    }
}
`;

const notificationStyle = document.createElement('style');
notificationStyle.textContent = notificationAnimationCSS;
document.head.appendChild(notificationStyle);

// ================================
// ATUALIZAÇÃO DA IA PARA USO AUTOMÁTICO DE CARTAS MÁGICAS
// ================================

// Sobrescrever função da IA para usar cartas mágicas automaticamente
function iaUseMagicCardsMobile() {
    if (!gameState.gameActive || gameState.turn !== 'ia') return;
    
    // Verificar se a IA tem cartas mágicas ESPECIAIS (da barra)
    const specialMagicCards = gameState.iaHand.filter(card => 
        card && card.type === 'magic' && 
        card.uniqueId && card.uniqueId.includes('_special_')
    );
    
    if (specialMagicCards.length === 0) return;
    
    addBattleLog("🤖 IA analisando cartas mágicas especiais...", "ia");
    
    // Tentar usar até 1 carta mágica especial por turno
    for (const magicCard of specialMagicCards) {
        if (shouldIAUseMagicMobile(magicCard)) {
            const target = getBestMagicTargetMobile(magicCard);
            
            if (target) {
                addBattleLog(`🤖 IA usando carta especial: ${magicCard.nome}`, "ia");
                
                // IMPORTANTE: Adicionar a animação antes de aplicar o efeito
                showMagicCardAnimation(magicCard, 'ia');
                
                // Pequeno delay para visualizar a animação
                setTimeout(() => {
                    // Determinar qual é o alvo (carta específica ou global)
                    let targetCard = null;
                    
                    if (target.includes('player_')) {
                        // É uma carta do jogador
                        const slot = target.split('_')[1];
                        targetCard = gameState.playerBoard[slot];
                    } else if (target.includes('ia_')) {
                        // É uma carta da IA
                        const slot = target.split('_')[1];
                        targetCard = gameState.iaBoard[slot];
                    }
                    
                    // Aplicar efeito mágico COM ANIMAÇÃO
                    applyMagicEffectMobile(magicCard, targetCard, 'ia');
                    
                    // Remover da mão da IA
                    const index = gameState.iaHand.findIndex(card => 
                        card && card.id === magicCard.id
                    );
                    if (index > -1) {
                        gameState.iaHand.splice(index, 1);
                    }
                    
                    // Atualizar interface
                    updateMobileUI();
                    
                }, 2500); // 2.5 segundos para a animação completar
                
                break; // Usar apenas uma por turno
            }
        }
    }
}

// Decidir se a IA deve usar magia no mobile
function shouldIAUseMagicMobile(magicCard) {
    if (!magicCard || !magicCard.effect) return false;
    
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
            // Boost: usar se IA tem cartas e está em desvantagem
            return hasIACards && Math.random() > 0.3;

              case 'negate_atk':
        // IA deve usar se o jogador está atacando fortemente
        // OU se a IA está em desvantagem
        const playerTotalAtk = calculateTotalAtk('player');
        const iaTotalAtk = calculateTotalAtk('ia');
        
        return (gameState.playerMode === 'attack' && playerTotalAtk > iaTotalAtk) ||
               Math.random() > 0.7; // 30% chance de usar proativamente
            
        case 'vampire':
            // Vampiro: usar se jogador tem carta forte
            return hasPlayerCards && playerCards.some(card => 
                (card.currentAtk || card.atk || 0) > 800
            );
            
        case 'strip_def':
            // Strip Def: usar se jogador tem defesa forte
            return hasPlayerCards && playerCards.some(card => 
                (card.currentDef || card.def || 0) > 800
            );
            
        case 'negate_atk':
            // Negate Atk: usar se jogador está atacando fortemente
            return gameState.playerMode === 'attack' && 
                   calculateTotalAtk('player') > 1500;
            
        default:
            return Math.random() > 0.5;
    }
}

// Obter melhor alvo para magia da IA
function getBestMagicTargetMobile(magicCard) {
    if (!magicCard || !magicCard.effect) return null;
    
    const playerCards = [
        {card: gameState.playerBoard.m1, slot: 'm1'},
        {card: gameState.playerBoard.m2, slot: 'm2'}
    ].filter(c => c.card);
    
    const iaCards = [
        {card: gameState.iaBoard.m1, slot: 'm1'},
        {card: gameState.iaBoard.m2, slot: 'm2'}
    ].filter(c => c.card);
    
    // Para IA, ela sempre é a usuária das magias
    const userSide = 'ia';
    const enemySide = 'player';
    
    switch(magicCard.effect) {
        case 'atk_boost':
        case 'def_boost':
        case 'mix_boost':
            // Magias de boost: IA deve escolher suas próprias cartas
            if (iaCards.length === 0) return null;
            
            if (magicCard.effect === 'def_boost') {
                // Para def_boost: escolher carta de defesa da IA
                const defCards = iaCards.filter(c => c.card.position === 'horizontal');
                if (defCards.length === 0) {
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
        case 'strip_def':
            // Magias ofensivas: IA deve escolher cartas do jogador
            if (playerCards.length === 0) return null;
            
            // Escolher carta do jogador mais forte
            const strongestPlayerCard = playerCards.reduce((best, current) => {
                const currentPower = Math.max(
                    current.card.currentAtk || current.card.atk || 0,
                    current.card.currentDef || current.card.def || 0
                );
                const bestPower = Math.max(
                    best.card.currentAtk || best.card.atk || 0,
                    best.card.currentDef || best.card.def || 0
                );
                return currentPower > bestPower ? current : best;
            });
            return `player_${strongestPlayerCard.slot}`;
            
        case 'negate_atk':
            return 'global';
            
        default:
            return null;
    }
}

// ================================
// INICIALIZAÇÃO DO SISTEMA MOBILE
// ================================

// Função para inicializar o sistema mobile
function initializeMobileSystem() {
    // Adicionar barras especiais
    addSpecialBarsToMobile();
    
    // Criar modal de cartas mágicas
    createMagicModalForMobile();
    
    // Configurar cliques em cartas
    setupMobileCardClicks();
    
    // Inicializar barras especiais
    updateMobileSpecialBars();
    
    console.log("Sistema de cartas mágicas mobile inicializado!");
}

// Adicionar à função de atualização do mobile existente
if (typeof updateMobileUI === 'function') {
    const originalUpdateMobileUI = updateMobileUI;
    window.updateMobileUI = function() {
        originalUpdateMobileUI();
        updateMobileSpecialBars();
    };
}

// Inicializar quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeMobileSystem, 1000);
});

// Sobrescrever função de play round mobile para incluir sistema especial
const originalPlayRoundMobile = window.playRoundMobile;
window.playRoundMobile = function() {
    // Chamar função original
    originalPlayRoundMobile();
    
    // Coletar dados da última batalha
    setTimeout(() => {
        const damageData = collectLastBattleDamageData();
        if (damageData) {
            // Pequeno delay para efeito dramático
            setTimeout(() => {
                showRoundDamageModal(damageData);
            }, 800);
        }
    }, 1500);
};

// Sobrescrever função de turno da IA no mobile
if (typeof iaTurnMobile === 'function') {
    const originalIaTurnMobile = iaTurnMobile;
    window.iaTurnMobile = function() {
        originalIaTurnMobile();
        
        // IA usa cartas mágicas especiais
        setTimeout(iaUseMagicCardsMobile, 1500);
    };
}



function collectLastBattleDamageData() {
    // Tentar extrair informações dos logs de batalha
    const lastLogs = gameState.battleLog.slice(-5).reverse();
    
    let damageToPlayer = 0;
    let damageToIA = 0;
    let playerCardName = '';
    let iaCardName = '';
    let winner = null;
    let destroyedCards = [];
    
    // Analisar logs para encontrar informações
    lastLogs.forEach(log => {
        const message = log.message;
        
        // Extrair danos
        if (message.includes("sofreu") && message.includes("dano")) {
            if (message.includes("Jogador")) {
                const match = message.match(/Jogador sofreu (\d+) de dano/);
                if (match) damageToPlayer = parseInt(match[1]);
            } else if (message.includes("IA")) {
                const match = message.match(/IA sofreu (\d+) de dano/);
                if (match) damageToIA = parseInt(match[1]);
            }
        }
        
        // Extrair destruição de cartas
        if (message.includes("foi destruído") || message.includes("foi destruída")) {
            if (message.includes("sua carta")) {
                destroyedCards.push('player');
            } else if (message.includes("carta da IA")) {
                destroyedCards.push('ia');
            }
        }
        
        // Extrair vencedor
        if (message.includes("venceu") || message.includes("VENCEU")) {
            if (message.includes("Jogador") || message.includes("VOCÊ")) {
                winner = 'player';
            } else if (message.includes("IA")) {
                winner = 'ia';
            } else if (message.includes("Empate")) {
                winner = 'draw';
            }
        }
        
        // Extrair nomes de cartas
        if (message.includes("usando") && message.includes("contra")) {
            const match = message.match(/usando (.+?) contra/);
            if (match) playerCardName = match[1];
        }
    });
    
    // Se não encontrou dados suficientes nos logs, usar dados do estado do jogo
    if (damageToPlayer === 0 && damageToIA === 0) {
        damageToPlayer = gameState.lastDamageToPlayer || 0;
        damageToIA = gameState.lastDamageToIA || 0;
    }
    
    return {
        damageToPlayer,
        damageToIA,
        playerCardName,
        iaCardName,
        winner,
        destroyedCards,
        roundNumber: gameState.roundCount,
        battleType: damageToPlayer > 0 && damageToIA > 0 ? 'combate' : 'ataque_direto'
    };
}


// Cartas Mágicas 

const magicCardDetails = {
    49: {
        name: "Golfinho Mágico",
        description: "Aumenta o ATK de uma carta aliada em 200 pontos",
        effectType: "ally_boost",
        stats: { atk: 200, def: 0 }
    },
    50: {
        name: "Golfinho Magic",
        description: "Aumenta a DEF de uma carta aliada em 200 pontos",
        effectType: "ally_boost",
        stats: { atk: 0, def: 200 }
    },
    51: {
        name: "Golfinho Mágico III",
        description: "Aumenta ATK e DEF de TODAS as cartas aliadas em 150 pontos",
        effectType: "ally_mass_boost",
        stats: { atk: 150, def: 150 }
    },
    52: {
        name: "Cobra Vampiro",
        description: "Rouba 50% do ATK de uma carta inimiga e adiciona à sua carta",
        effectType: "vampire",
        stats: { percentage: 0.5 }
    },
    53: {
        name: "Macaco Dorminhoco",
        description: "Remove TODA a DEFESA das cartas inimigas no tabuleiro",
        effectType: "mass_strip_def",
        stats: { percentage: 1.0 }
    },
     54: {
        name: "Bicho-Preguiça Dormindo",
        description: "Próximo ataque do ADVERSÁRIO será ZERO nesta rodada",
        effectType: "negate_next_attack",
        stats: {}
    },
    55: {
        name: "Preguiça Dormindo",
        description: "Próximo ataque do ADVERSÁRIO será ZERO nesta rodada",
        effectType: "negate_next_attack",
        stats: {}
    }
};



function applyMagicEffectMobile(magicCard, targetCard, userSide) {
    const enemySide = userSide === 'player' ? 'ia' : 'player';
    
    // IMPORTANTE: A animação agora é chamada ANTES de entrar nesta função
    // Não chamar showMagicCardAnimation aqui novamente para evitar duplicação
    
    // Aplicar efeito baseado no ID da carta
    switch(magicCard.id) {
        case 49: // Golfinho Mágico - Aumenta ATK aliado em 200
            if (targetCard && userSide === 'player') {
                targetCard.currentAtk = (targetCard.currentAtk || targetCard.atk) + 200;
                addBattleLogMobile(`✨ ${magicCard.nome} aumentou ATK de ${targetCard.nome} em 200!`);
                updateMobileUI();
            } else if (userSide === 'ia') {
                // IA usa em suas próprias cartas
                const iaCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
                if (iaCards.length > 0) {
                    const target = targetCard || iaCards[Math.floor(Math.random() * iaCards.length)];
                    target.currentAtk = (target.currentAtk || target.atk) + 200;
                    addBattleLogMobile(`🤖 IA usou ${magicCard.nome} em ${target.nome}! (+200 ATK)`);
                }
            }
            break;
            
        case 50: // Golfinho Magic - Aumenta DEF aliado em 200
            if (targetCard && userSide === 'player') {
                targetCard.currentDef = (targetCard.currentDef || targetCard.def) + 200;
                addBattleLogMobile(`✨ ${magicCard.nome} aumentou DEF de ${targetCard.nome} em 200!`);
                updateMobileUI();
            } else if (userSide === 'ia') {
                const iaCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
                if (iaCards.length > 0) {
                    const target = targetCard || iaCards[Math.floor(Math.random() * iaCards.length)];
                    target.currentDef = (target.currentDef || target.def) + 200;
                    addBattleLogMobile(`🤖 IA usou ${magicCard.nome} em ${target.nome}! (+200 DEF)`);
                }
            }
            break;
            
        case 51: // Golfinho Mágico III - Aumenta ATK e DEF de TODAS as cartas aliadas em 150
            if (userSide === 'player') {
                // Aumentar todas as cartas do jogador
                if (gameState.playerBoard.m1) {
                    gameState.playerBoard.m1.currentAtk = (gameState.playerBoard.m1.currentAtk || gameState.playerBoard.m1.atk) + 150;
                    gameState.playerBoard.m1.currentDef = (gameState.playerBoard.m1.currentDef || gameState.playerBoard.m1.def) + 150;
                }
                if (gameState.playerBoard.m2) {
                    gameState.playerBoard.m2.currentAtk = (gameState.playerBoard.m2.currentAtk || gameState.playerBoard.m2.atk) + 150;
                    gameState.playerBoard.m2.currentDef = (gameState.playerBoard.m2.currentDef || gameState.playerBoard.m2.def) + 150;
                }
                addBattleLogMobile(`✨ ${magicCard.nome} aumentou ATK e DEF de todas suas cartas em 150!`);
            } else if (userSide === 'ia') {
                // IA usa em suas cartas
                if (gameState.iaBoard.m1) {
                    gameState.iaBoard.m1.currentAtk = (gameState.iaBoard.m1.currentAtk || gameState.iaBoard.m1.atk) + 150;
                    gameState.iaBoard.m1.currentDef = (gameState.iaBoard.m1.currentDef || gameState.iaBoard.m1.def) + 150;
                }
                if (gameState.iaBoard.m2) {
                    gameState.iaBoard.m2.currentAtk = (gameState.iaBoard.m2.currentAtk || gameState.iaBoard.m2.atk) + 150;
                    gameState.iaBoard.m2.currentDef = (gameState.iaBoard.m2.currentDef || gameState.iaBoard.m2.def) + 150;
                }
                addBattleLogMobile(`🤖 IA usou ${magicCard.nome}! Todas cartas da IA ganharam +150 ATK/DEF`);
            }
            updateMobileUI();
            break;
            
        case 52: // Cobra Vampiro - Rouba 50% ATK inimigo para aliado
            if (targetCard && userSide === 'player') {
                // Verificar se há carta inimiga selecionada
                const enemyCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
                if (enemyCards.length === 0) {
                    showMobileNotification("Nenhuma carta inimiga para vampirizar!");
                    return;
                }
                
                const enemyCard = enemyCards[Math.floor(Math.random() * enemyCards.length)];
                const stolenAtk = Math.floor((enemyCard.currentAtk || enemyCard.atk) * 0.5);
                
                if (stolenAtk > 0) {
                    // Reduzir ATK da carta inimiga
                    enemyCard.currentAtk = Math.max(0, (enemyCard.currentAtk || enemyCard.atk) - stolenAtk);
                    
                    // Adicionar ATK à carta aliada
                    targetCard.currentAtk = (targetCard.currentAtk || targetCard.atk) + stolenAtk;
                    
                    addBattleLogMobile(`🩸 ${magicCard.nome} roubou ${stolenAtk} ATK da IA para ${targetCard.nome}!`);
                }
            } else if (userSide === 'ia') {
                // IA usa vampire nas cartas do jogador
                const playerCards = [gameState.playerBoard.m1, gameState.playerBoard.m2].filter(c => c);
                const iaCards = [gameState.iaBoard.m1, gameState.iaBoard.m2].filter(c => c);
                
                if (playerCards.length > 0 && iaCards.length > 0) {
                    const playerCard = targetCard || playerCards[Math.floor(Math.random() * playerCards.length)];
                    const iaCard = iaCards[Math.floor(Math.random() * iaCards.length)];
                    
                    const stolenAtk = Math.floor((playerCard.currentAtk || playerCard.atk) * 0.5);
                    
                    if (stolenAtk > 0) {
                        playerCard.currentAtk = Math.max(0, (playerCard.currentAtk || playerCard.atk) - stolenAtk);
                        iaCard.currentAtk = (iaCard.currentAtk || iaCard.atk) + stolenAtk;
                        
                        addBattleLogMobile(`🩸 IA usou ${magicCard.nome}! Roubou ${stolenAtk} ATK de ${playerCard.nome}!`);
                    }
                }
            }
            updateMobileUI();
            break;
            
        case 53: // Macaco Dorminhoco - Remove 100% DEF inimigo
            if (userSide === 'player') {
                // Remover DEF das cartas da IA
                if (gameState.iaBoard.m1) {
                    gameState.iaBoard.m1.currentDef = 0;
                }
                if (gameState.iaBoard.m2) {
                    gameState.iaBoard.m2.currentDef = 0;
                }
                addBattleLogMobile(`🔪 ${magicCard.nome} removeu TODA a defesa das cartas da IA!`);
            } else if (userSide === 'ia') {
                // IA remove DEF das cartas do jogador
                if (gameState.playerBoard.m1) {
                    gameState.playerBoard.m1.currentDef = 0;
                }
                if (gameState.playerBoard.m2) {
                    gameState.playerBoard.m2.currentDef = 0;
                }
                addBattleLogMobile(`🔪 IA usou ${magicCard.nome}! Suas cartas perderam toda a defesa!`);
            }
            updateMobileUI();
            break;
            
        case 54: // Bicho-Preguiça Dormindo
       case 55: // Preguiça Dormindo - AMBAS TÊM O MESMO EFEITO
        if (userSide === 'player') {
            // Jogador usa -> próximo ataque da IA será ZERO
            gameState.nextIAAtkZero = true;
            addBattleLogMobile(`⛔ ${magicCard.nome}: Próximo ataque da IA será ZERO!`);
        } else if (userSide === 'ia') {
            // IA usa -> próximo ataque do jogador será ZERO
            gameState.nextPlayerAtkZero = true;
            addBattleLogMobile(`⛔ IA usou ${magicCard.nome}! Seu próximo ataque será ZERO!`);
        }
        break;
    }
    
    // Remover carta mágica da mão após uso
    removeMagicCardAfterUseMobile(magicCard, userSide);
    
    // Atualizar barras especiais
    updateMobileSpecialBars();
}


function destroyCardWithAnimation(side, slot, cardName) {
    const board = side === 'player' ? gameState.playerBoard : gameState.iaBoard;
    const slotId = side === 'player' ? `p-slot-${slot === 'm1' ? '1' : '2'}` : 
                                     `ia-slot-${slot === 'm1' ? '1' : '2'}`;
    
    if (board[slot]) {
        // Marcar carta como destruída
        gameState.cardsDestroyed[side].add(board[slot].id);
        addBattleLog(`💀 ${board[slot].nome} foi destruído!`, "destruction");
        
        // Tocar som de destruição
        if (typeof playCardDestroySound === 'function') {
            playCardDestroySound();
        }
        
        // Remover do tabuleiro
        board[slot] = null;
    }
    
    // Animação de destruição (MANTER ESTA PARTE)
    destroyAnimation(slotId, cardName);
    
    // Atualizar modos
    updatePlayerMode();
    updateIAMode();
    updateBattlePanel();
    
    // Verificar se após destruição, o jogador ficou sem cartas
    checkForEmptyBoardAfterDestruction(side);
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

// ================================
// SOBRESCREVER FUNÇÕES EXISTENTES PARA MANTER ANIMAÇÕES
// ================================

// Sobrescrever função destroyCard original
if (typeof destroyCard === 'function') {
    const originalDestroyCard = destroyCard;
    window.destroyCard = function(side, slot, card) {
        // Chamar função original mas garantir animação
        destroyCardWithAnimation(side, slot, card);
    };
}

// Sobrescrever função destroyExhaustedCard
if (typeof destroyExhaustedCard === 'function') {
    const originalDestroyExhaustedCard = destroyExhaustedCard;
    window.destroyExhaustedCard = function(card) {
        // Procurar a carta no tabuleiro do jogador
        if (gameState.playerBoard.m1 === card) {
            gameState.playerBoard.m1 = null;
            destroyAnimation('p-slot-1', card.nome);
        } else if (gameState.playerBoard.m2 === card) {
            gameState.playerBoard.m2 = null;
            destroyAnimation('p-slot-2', card.nome);
        }
        
        // Procurar a carta no tabuleiro da IA
        if (gameState.iaBoard.m1 === card) {
            gameState.iaBoard.m1 = null;
            destroyAnimation('ia-slot-1', card.nome);
        } else if (gameState.iaBoard.m2 === card) {
            gameState.iaBoard.m2 = null;
            destroyAnimation('ia-slot-2', card.nome);
        }
        
        // Atualizar modos
        updatePlayerMode();
        updateIAMode();
    };
}


function addDestructionStyles() {
    const destructionStyles = `
        /* Efeitos de destruição de cartas */
        .card-fragment {
            position: absolute;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            opacity: 0.8;
            animation: fragmentExplode 0.8s ease-out forwards;
            pointer-events: none;
            z-index: 15;
        }
        
        @keyframes fragmentExplode {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(
                    calc(var(--tx, 0) * 100px),
                    calc(var(--ty, 0) * 100px)
                ) scale(0);
                opacity: 0;
            }
        }
        
        .fragmenting {
            position: relative;
            overflow: hidden;
        }
        
        .fragmenting .card-container {
            animation: shakeDestroy 0.8s ease-out;
        }
        
        @keyframes shakeDestroy {
            0% { transform: translate(0, 0); }
            25% { transform: translate(-5px, 0); }
            50% { transform: translate(5px, 0); }
            75% { transform: translate(-5px, 0); }
            100% { transform: translate(0, 0); }
        }
        
        .destroyed-text {
            font-size: 12px;
            color: #ff5555;
            text-align: center;
            margin-top: 5px;
            font-weight: bold;
            animation: destroyedTextPulse 2s infinite;
        }
        
        @keyframes destroyedTextPulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }
        
        /* Para mobile */
        .slot .card-container {
            transition: transform 0.3s ease;
        }
        
        .slot.destroying .card-container {
            animation: mobileShake 0.5s ease;
        }
        
        @keyframes mobileShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    
    // Verificar se os estilos já existem
    const existingStyles = document.querySelector('style[data-destruction-styles]');
    if (!existingStyles) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-destruction-styles', 'true');
        styleSheet.textContent = destructionStyles;
        document.head.appendChild(styleSheet);
    }
}


function destroyCardMobile(side, slot, cardName) {
    const slotId = side === 'player' ? `mobile-player-slot-${slot === 'm1' ? '1' : '2'}` : 
                                       `mobile-ia-slot-${slot === 'm1' ? '1' : '2'}`;
    
    // Encontrar o elemento do slot
    const slotElement = document.getElementById(slotId);
    if (!slotElement) {
        // Tentar encontrar pelo seletor de classe
        const selector = `.${side}-field .slot[data-slot="${slot}"]`;
        slotElement = document.querySelector(selector);
    }
    
    if (slotElement) {
        // Adicionar classe de destruição
        slotElement.classList.add('destroying');
        
        // Adicionar fragmentos de destruição
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const fragment = document.createElement('div');
                fragment.style.cssText = `
                    position: absolute;
                    width: 15px;
                    height: 15px;
                    background: ${i % 2 === 0 ? '#ff5555' : '#ffaa00'};
                    border-radius: 50%;
                    animation: mobileFragment 0.8s ease-out forwards;
                    left: ${Math.random() * 80 + 10}%;
                    top: ${Math.random() * 80 + 10}%;
                    z-index: 10;
                `;
                
                // Definir direção aleatória para fragmentos
                fragment.style.setProperty('--tx', (Math.random() * 2 - 1));
                fragment.style.setProperty('--ty', (Math.random() * 2 - 1));
                
                slotElement.appendChild(fragment);
                
                // Remover fragmento após animação
                setTimeout(() => {
                    if (fragment.parentNode) {
                        fragment.remove();
                    }
                }, 800);
            }, i * 100);
        }
        
        // Remover carta após animação
        setTimeout(() => {
            slotElement.classList.remove('destroying');
            
            // Limpar slot
            slotElement.innerHTML = `
                <div class="slot-content">+</div>
                <div class="slot-hint">Toque para colocar carta</div>
            `;
            slotElement.classList.add('empty');
            slotElement.classList.add('available');
            
            // Remover qualquer carta que ainda esteja lá
            slotElement.querySelectorAll('.card-in-slot').forEach(el => el.remove());
        }, 1000);
    }
    
    // Adicionar ao log
    addBattleLogMobile(`💀 ${cardName} foi destruído!`);
}

// Animação de fragmentos para mobile
const mobileFragmentCSS = `
@keyframes mobileFragment {
    0% {
        opacity: 1;
        transform: translate(0, 0) scale(1);
    }
    100% {
        opacity: 0;
        transform: translate(
            calc(var(--tx, 0) * 50px),
            calc(var(--ty, 0) * 50px)
        ) scale(0);
    }
}
`;


if (!document.querySelector('style[data-fragment-styles]')) {
    const fragmentStyle = document.createElement('style');
    fragmentStyle.setAttribute('data-fragment-styles', 'true');
    fragmentStyle.textContent = mobileFragmentCSS;
    document.head.appendChild(fragmentStyle);
}

// ============================================
// INICIALIZAR SISTEMA QUANDO O JOGO COMEÇAR
// ============================================

console.log("Sistema de decks e estatísticas carregado!");

// Adicionar estilos de fragmentos mobile
const mobileFragmentStyle = document.createElement('style');
mobileFragmentStyle.textContent = mobileFragmentCSS;
document.head.appendChild(mobileFragmentStyle);

// ================================
// INTEGRAR ANIMAÇÕES DE DESTRUIÇÃO NO SISTEMA DE BATALHA
// ================================

// Sobrescrever função resolveSingleCombat para garantir animações
if (typeof resolveSingleCombat === 'function') {
    const originalResolveSingleCombat = resolveSingleCombat;
    window.resolveSingleCombat = function(playerCardData, iaCardData, playerAtkModifier, iaAtkModifier) {
        const result = originalResolveSingleCombat.call(this, playerCardData, iaCardData, playerAtkModifier, iaAtkModifier);
        
        // Contador de cartas destruídas nesta batalha
        let playerCardsDestroyed = 0;
        let iaCardsDestroyed = 0;
        
        // Verificar quem destruiu cartas
        if (result.winner === 'player' && iaCardData) {
            iaCardsDestroyed = 1;
            addBattleLog(`💀 ${iaCardData.card.nome} foi destruído! Jogador +25% barra especial`);
        } else if (result.winner === 'ia' && playerCardData) {
            playerCardsDestroyed = 1;
            addBattleLog(`💀 ${playerCardData.card.nome} foi destruído! IA +25% barra especial`);
        } else if (result.winner === null) {
            // Empate - ambas cartas destruídas
            if (playerCardData) playerCardsDestroyed = 1;
            if (iaCardData) iaCardsDestroyed = 1;
            
            if (playerCardData && iaCardData) {
                addBattleLog(`💀 Empate destrutivo! Ambas cartas destruídas!`);
            }
        }
        
        // Processar ganho de barra especial
        if (iaCardsDestroyed > 0) {
            processCardDestruction('ia', iaCardsDestroyed);
        }
        if (playerCardsDestroyed > 0) {
            processCardDestruction('player', playerCardsDestroyed);
        }
        
        // Se houve destruição, garantir animação
        if (result.winner === 'player' && iaCardData) {
            setTimeout(() => {
                destroyCardWithAnimation('ia', iaCardData.slot, iaCardData.card.nome);
            }, 500);
        } else if (result.winner === 'ia' && playerCardData) {
            setTimeout(() => {
                destroyCardWithAnimation('player', playerCardData.slot, playerCardData.card.nome);
            }, 500);
        } else if (result.winner === null) {
            setTimeout(() => {
                if (playerCardData) {
                    destroyCardWithAnimation('player', playerCardData.slot, playerCardData.card.nome);
                }
                if (iaCardData) {
                    destroyCardWithAnimation('ia', iaCardData.slot, iaCardData.card.nome);
                }
            }, 500);
        }
        
        return result;
    };
}

function resolveAttackWithNegation(attackerSide, attackPower) {
    // Verificar se o ataque deve ser zerado
    if (attackerSide === 'player' && gameState.nextPlayerAtkZero) {
        addBattleLog(`⛔ ${magicCard.nome} anulou seu ataque!`);
        gameState.nextPlayerAtkZero = false;
        return 0;
    } else if (attackerSide === 'ia' && gameState.nextIAAtkZero) {
        addBattleLog(`⛔ ${magicCard.nome} anulou ataque da IA!`);
        gameState.nextIAAtkZero = false;
        return 0;
    }
    return attackPower;
}

function setupMobileDestructionEvents() {
    // Observar mudanças no estado do jogo para animações
    const originalGameState = { ...gameState };
    
    // Usar MutationObserver para detectar mudanças no DOM que indicam destruição
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1 && node.classList && 
                        (node.classList.contains('destroyed-text') || 
                         node.textContent.includes('Destruído'))) {
                        // Encontrar o slot pai
                        const slot = node.closest('.slot');
                        if (slot && !slot.classList.contains('fragmenting')) {
                            slot.classList.add('fragmenting');
                            
                            // Adicionar fragmentos após um breve delay
                            setTimeout(() => {
                                for (let i = 0; i < 6; i++) {
                                    const fragment = document.createElement('div');
                                    fragment.className = 'card-fragment';
                                    fragment.style.left = `${Math.random() * 80 + 10}%`;
                                    fragment.style.top = `${Math.random() * 80 + 10}%`;
                                    fragment.style.backgroundColor = i % 2 === 0 ? '#ff5555' : '#ffaa00';
                                    slot.appendChild(fragment);
                                    
                                    setTimeout(() => {
                                        if (fragment.parentNode) {
                                            fragment.remove();
                                        }
                                    }, 800);
                                }
                            }, 100);
                        }
                    }
                });
            }
        });
    });
    
    // Observar slots do tabuleiro
    document.querySelectorAll('.slot').forEach(slot => {
        observer.observe(slot, { 
            childList: true, 
            subtree: true 
        });
    });
}

function updateMobileCardVisuals() {
    // Atualizar cartas do jogador
    updateSlotVisual('mobile-player-slot-1', gameState.playerBoard.m1, 'player');
    updateSlotVisual('mobile-player-slot-2', gameState.playerBoard.m2, 'player');
    
    // Atualizar cartas da IA
    updateSlotVisual('mobile-ia-slot-1', gameState.iaBoard.m1, 'ia');
    updateSlotVisual('mobile-ia-slot-2', gameState.iaBoard.m2, 'ia');
}

function updateSlotVisual(slotId, card, side) {
    const slotElement = document.getElementById(slotId);
    if (!slotElement) return;
    
    if (card) {
        // Verificar se a carta está destruída (poder <= 0)
        const isDestroyed = (card.currentAtk <= 0 && card.currentDef <= 0) || 
                           (card.currentAtk === undefined && card.currentDef === undefined);
        
        if (isDestroyed) {
            // Mostrar animação de destruição
            slotElement.classList.add('destroying');
            slotElement.innerHTML = `
                <div class="slot-content" style="color: #ff5555;">
                    <i class="fas fa-skull-crossbones"></i>
                </div>
                <div class="slot-hint" style="color: #ff5555;">Destruído</div>
            `;
            
            // Remover classe após animação
            setTimeout(() => {
                slotElement.classList.remove('destroying');
            }, 1000);
            
            return;
        }
        
        // Carta normal
        const isAttack = card.position === 'vertical';
        slotElement.classList.remove('empty');
        slotElement.classList.remove('available');
        slotElement.innerHTML = `
            <div class="card-in-slot ${isAttack ? 'attack' : 'defense'}">
                <img src="${card.img}" class="card-image" alt="${card.nome}">
                <div class="card-stats-overlay">
                    <span class="atk-stat">${Math.floor(card.currentAtk || card.atk)}</span>
                    <span class="def-stat">${Math.floor(card.currentDef || card.def)}</span>
                </div>
            </div>
            <div class="card-name-mobile">${card.nome}</div>
        `;
    } else {
        // Slot vazio
        slotElement.classList.add('empty');
        slotElement.classList.add('available');
        slotElement.innerHTML = `
            <div class="slot-content">+</div>
            <div class="slot-hint">Toque para colocar carta</div>
        `;
    }
}

function initializeDestructionAnimations() {
    // Adicionar estilos de destruição
    addDestructionStyles();
    
    // Configurar eventos de destruição
    setupMobileDestructionEvents();
    
    console.log("Sistema de animações de destruição inicializado!");
}

// Inicializar quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeDestructionAnimations, 1500);
});

// ================================
// INTEGRAÇÃO COM FUNÇÕES EXISTENTES DO JOGO
// ================================

// Sobrescrever função updateMobileUI para incluir atualização de cartas
if (typeof updateMobileUI === 'function') {
    const originalUpdateMobileUI = updateMobileUI;
    window.updateMobileUI = function() {
        originalUpdateMobileUI();
        updateMobileCardVisuals();
        updateMobileSpecialBars();
    };
}

// Sobrescrever função applyMagicEffectMobile para não interferir com destruição
const originalApplyMagicEffectMobile = applyMagicEffectMobile;
window.applyMagicEffectMobile = function(magicCard, targetCard, userSide) {
    // Chamar função original
    originalApplyMagicEffectMobile.call(this, magicCard, targetCard, userSide);
    
    // Verificar se alguma carta foi destruída pelos efeitos mágicos
    setTimeout(() => {
        [gameState.playerBoard.m1, gameState.playerBoard.m2, 
         gameState.iaBoard.m1, gameState.iaBoard.m2].forEach((card, index) => {
            if (card && (card.currentAtk <= 0 || card.currentDef <= 0)) {
                // Determinar side e slot
                let side, slot;
                if (index < 2) {
                    side = 'player';
                    slot = index === 0 ? 'm1' : 'm2';
                } else {
                    side = 'ia';
                    slot = index === 2 ? 'm1' : 'm2';
                }
                
                // Destruir carta com animação
                destroyCardWithAnimation(side, slot, card.nome);
            }
        });
    }, 1000);
};

function testDestructionAnimation() {
    console.log("Testando animações de destruição...");
    
    // Testar animação em slot do jogador
    const testSlot = document.getElementById('mobile-player-slot-1') || 
                     document.querySelector('.player-field .slot');
    
    if (testSlot) {
        testSlot.classList.add('fragmenting');
        
        for (let i = 0; i < 4; i++) {
            const fragment = document.createElement('div');
            fragment.className = 'card-fragment';
            fragment.style.left = `${Math.random() * 80 + 10}%`;
            fragment.style.top = `${Math.random() * 80 + 10}%`;
            fragment.style.backgroundColor = i % 2 === 0 ? '#ff5555' : '#ffaa00';
            testSlot.appendChild(fragment);
            
            setTimeout(() => fragment.remove(), 800);
        }
        
        setTimeout(() => {
            testSlot.classList.remove('fragmenting');
        }, 800);
    }
} 