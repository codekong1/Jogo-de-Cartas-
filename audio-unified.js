// audio-unified.js - Sistema de Áudio Unificado PC/Mobile

const audioConfig = {
    musicEnabled: true,
    sfxEnabled: true,
    musicVolume: 0.3,
    sfxVolume: 0.5,
    currentMusic: null,
    soundsLoaded: false,
    
    // URLs das músicas de fundo
    backgroundMusic: [
        'sounds/music/01.mp3',
        'sounds/music/02.mp3',
        'sounds/music/03.mp3',
        'sounds/music/04.mp3',
        'sounds/music/05.mp3',
        'sounds/music/06.mp3',
        'sounds/music/07.mp3',
        'sounds/music/08.mp3',
        'sounds/music/09.mp3',
         'sounds/music/10.mp3',
        'sounds/music/11.mp3',
        'sounds/music/12.mp3',
        'sounds/music/13.mp3',
        'sounds/music/14.mp3',
        'sounds/music/15.mp3',
        'sounds/music/16.mp3',
        'sounds/music/17.mp3'
        
    ],
    
    // Sons com caminhos
    soundEffects: {
        'click': 'sounds/select.mp3',
        'play-round': 'sounds/round.mp3',
        'pass-turn': 'sounds/turn.mp3',
        'ia-turn': 'sounds/select.mp3',
        'card-select': 'sounds/select1.mp3',
        'card-attack': 'sounds/atack.mp3',
        'card-defense': 'sounds/defense.mp3',
        'card-place': 'sounds/place.mp3',
        'card-destroy': 'sounds/destroy.mp3',
        'magic-atk-boost': 'sounds/magic-atk.mp3',
        'magic-def-boost': 'sounds/magic-def.mp3',
        'magic-mix-boost': 'sounds/magic-mix.mp3',
        'magic-vampire': 'sounds/vampire.mp3',
        'magic-strip-def': 'sounds/strip.mp3',
        'magic-negate-atk': 'sounds/negate-atk.mp3',
        'player-damage': 'sounds/score-player.mp3',
        'ia-damage': 'sounds/damage-ia.mp3',
        'player-win-round': 'sounds/player.mp3',
        'ia-win-round': 'sounds/ia-win.mp3',
        'card-hover': 'sounds/hover.mp3',
        'player-win-game': 'sounds/win-player.mp3',
        'magic-modal': 'sounds/modal-magic.mp3',
        'ia-win-game': 'sounds/ia-win.mp3'
    }
};

// Cache de elementos de áudio
const audioElements = {};

// Inicializar sistema de áudio
function initializeUnifiedAudio() {
    console.log("Inicializando sistema de áudio unificado...");
    
    // Verificar se estamos no mobile ou desktop
    const isMobile = window.innerWidth <= 768 || 
                     /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        console.log("Dispositivo: Mobile - Configurando áudio mobile");
        setupMobileAudio();
    } else {
        console.log("Dispositivo: Desktop - Configurando áudio desktop");
        setupDesktopAudio();
    }
    
    // Criar todos os elementos de áudio
    createAllAudioElements();
    
    // Configurar controles
    setupAudioControls();
    
    // Adicionar evento para carregar sons após interação
    document.addEventListener('click', loadSoundsOnInteraction, { once: true });
}

// Configurar áudio para desktop
function setupDesktopAudio() {
    // Criar elemento para música de fundo
    if (!document.getElementById('bg-music')) {
        const bgMusic = document.createElement('audio');
        bgMusic.id = 'bg-music';
        bgMusic.loop = true;
        bgMusic.preload = 'auto';
        bgMusic.volume = audioConfig.musicVolume;
        document.body.appendChild(bgMusic);
    }
}

// Configurar áudio para mobile
function setupMobileAudio() {
    // Para mobile, vamos usar o Web Audio API para melhor performance
    try {
        if (!window.AudioContext && !window.webkitAudioContext) {
            console.log("Web Audio API não suportada neste dispositivo");
            return;
        }
        
        // Criar context de áudio
        audioConfig.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Configurar volume
        if (audioConfig.audioContext) {
            audioConfig.musicGainNode = audioConfig.audioContext.createGain();
            audioConfig.sfxGainNode = audioConfig.audioContext.createGain();
            audioConfig.musicGainNode.gain.value = audioConfig.musicVolume;
            audioConfig.sfxGainNode.gain.value = audioConfig.sfxVolume;
        }
    } catch (error) {
        console.log("Erro ao configurar Web Audio API:", error);
    }
}

// Criar todos os elementos de áudio
function createAllAudioElements() {
    console.log("Criando elementos de áudio para todos os sons...");
    
    // Criar elementos para TODOS os efeitos sonoros
    Object.keys(audioConfig.soundEffects).forEach(soundName => {
        const audioId = `${soundName}-sound`;
        
        if (!document.getElementById(audioId)) {
            const audio = document.createElement('audio');
            audio.id = audioId;
            audio.preload = 'auto';
            audio.volume = audioConfig.sfxVolume;
            
            // Para mobile, adicionar atributos especiais
            if (isMobileDevice()) {
                audio.setAttribute('playsinline', '');
                audio.setAttribute('webkit-playsinline', '');
            }
            
            document.body.appendChild(audio);
            audioElements[soundName] = audio;
        }
    });
    
    console.log("Elementos de áudio criados");
}

// Carregar sons após interação do usuário
function loadSoundsOnInteraction() {
    if (audioConfig.soundsLoaded) return;
    
    console.log("Carregando sons após interação do usuário...");
    
    // Carregar src para todos os elementos de áudio
    Object.keys(audioConfig.soundEffects).forEach(soundName => {
        const audio = document.getElementById(`${soundName}-sound`);
        if (audio && !audio.src) {
            audio.src = audioConfig.soundEffects[soundName];
            audio.volume = audioConfig.sfxVolume;
            
            // Carregar o áudio
            const loadPromise = audio.load();
            if (loadPromise && loadPromise.catch) {
                loadPromise.catch(e => {
                    console.log(`Erro ao carregar som ${soundName}:`, e);
                });
            }
        }
    });
    
    audioConfig.soundsLoaded = true;
    console.log("Sons carregados!");
}

// Setup dos controles de áudio
function setupAudioControls() {
    // Controles desktop
    const toggleMusicBtn = document.getElementById('toggle-music');
    const toggleSfxBtn = document.getElementById('toggle-sfx');
    
    if (toggleMusicBtn) {
        toggleMusicBtn.addEventListener('click', () => {
            audioConfig.musicEnabled = !audioConfig.musicEnabled;
            toggleMusicBtn.classList.toggle('muted', !audioConfig.musicEnabled);
            
            if (audioConfig.musicEnabled) {
                playBackgroundMusic();
            } else {
                stopBackgroundMusic();
            }
            
            playSound('click');
        });
    }
    
    if (toggleSfxBtn) {
        toggleSfxBtn.addEventListener('click', () => {
            audioConfig.sfxEnabled = !audioConfig.sfxEnabled;
            toggleSfxBtn.classList.toggle('muted', !audioConfig.sfxEnabled);
            playSound('click');
        });
    }
    
    // Controles mobile
    const mobileMusicToggle = document.querySelector('.music-toggle');
    if (mobileMusicToggle) {
        mobileMusicToggle.addEventListener('click', () => {
            audioConfig.musicEnabled = !audioConfig.musicEnabled;
            audioConfig.sfxEnabled = !audioConfig.sfxEnabled;
            
            if (audioConfig.musicEnabled) {
                playBackgroundMusic();
                mobileMusicToggle.innerHTML = '<i class="fas fa-music"></i><span>Som</span>';
            } else {
                stopBackgroundMusic();
                mobileMusicToggle.innerHTML = '<i class="fas fa-music-slash"></i><span>Som</span>';
            }
            
            playSound('click');
        });
    }
}

// Tocar música de fundo
function playBackgroundMusic() {
    if (!audioConfig.musicEnabled || audioConfig.backgroundMusic.length === 0) return;
    
    // Verificar se já temos um elemento de música
    let bgMusic = document.getElementById('bg-music');
    
    if (!bgMusic) {
        bgMusic = document.createElement('audio');
        bgMusic.id = 'bg-music';
        bgMusic.loop = true;
        bgMusic.volume = audioConfig.musicVolume;
        document.body.appendChild(bgMusic);
    }
    
    // Escolher música aleatória
    const randomIndex = Math.floor(Math.random() * audioConfig.backgroundMusic.length);
    audioConfig.currentMusic = audioConfig.backgroundMusic[randomIndex];
    
    // Definir volume
    bgMusic.volume = audioConfig.musicVolume;
    
    // Só definir src se for diferente
    if (bgMusic.src !== audioConfig.currentMusic && audioConfig.currentMusic) {
        bgMusic.src = audioConfig.currentMusic;
    }
    
    // Tentar tocar
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise.catch(e => {
            console.log("Música bloqueada pelo navegador. O usuário precisa interagir primeiro.");
            // Tentar novamente após interação
            document.addEventListener('click', () => {
                bgMusic.play().catch(e => console.log("Ainda bloqueado:", e));
            }, { once: true });
        });
    }
}

// Parar música de fundo
function stopBackgroundMusic() {
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
}

// Função principal para tocar sons
function playSound(soundName) {
    // Verificar se o sistema de áudio está inicializado
    if (typeof audioConfig === 'undefined') {
        console.log("Sistema de áudio não inicializado");
        return;
    }
    
    if (!audioConfig.sfxEnabled) {
        return;
    }
    
    try {
        // Verificar se o som existe no config
        if (!audioConfig.soundEffects[soundName]) {
            console.warn(`Som "${soundName}" não configurado`);
            
            // Tentar usar som padrão se disponível
            if (audioConfig.soundEffects['click']) {
                soundName = 'click'; // Fallback para click
            } else {
                return;
            }
        }
        
        const audioElement = document.getElementById(`${soundName}-sound`);
        
        if (!audioElement) {
            // Tentar criar o elemento dinamicamente
            console.log(`Criando elemento de áudio para: ${soundName}`);
            createAudioElement(soundName);
            
            // Tentar novamente após criar
            setTimeout(() => playSound(soundName), 100);
            return;
        }
        
        // Se o áudio ainda não tem src, definir agora
        if (!audioElement.src && audioConfig.soundEffects[soundName]) {
            audioElement.src = audioConfig.soundEffects[soundName];
            audioElement.volume = audioConfig.sfxVolume;
            
            // Carregar o áudio
            audioElement.load();
        }
        
        // Reset e play
        audioElement.currentTime = 0;
        audioElement.volume = audioConfig.sfxVolume;
        
        // Usar promessa corretamente
        const playPromise = audioElement.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Ignorar erros de autoplay bloqueado
                if (error.name !== 'NotAllowedError') {
                    console.log(`Erro ao tocar som ${soundName}:`, error);
                }
                
                // Tentar tocar em caso de erro silenciosamente
                try {
                    audioElement.currentTime = 0;
                    audioElement.play().catch(() => {});
                } catch (e) {
                    // Silenciar qualquer erro
                }
            });
        }
        
    } catch (error) {
        console.log(`Erro geral ao tocar som ${soundName}:`, error);
        // Não propagar o erro para não quebrar o jogo
    }
}

// Criar elemento de áudio dinamicamente
function createAudioElement(soundName) {
    if (!audioConfig.soundEffects[soundName]) return;
    
    const audioId = `${soundName}-sound`;
    if (document.getElementById(audioId)) return; // Já existe
    
    const audio = document.createElement('audio');
    audio.id = audioId;
    audio.preload = 'auto';
    audio.src = audioConfig.soundEffects[soundName];
    audio.volume = audioConfig.sfxVolume;
    
    // Para mobile
    if (isMobileDevice()) {
        audio.setAttribute('playsinline', '');
        audio.setAttribute('webkit-playsinline', '');
    }
    
    document.body.appendChild(audio);
    audioElements[soundName] = audio;
}

// Verificar se é dispositivo mobile
function isMobileDevice() {
    return window.innerWidth <= 768 || 
           /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Funções específicas de som - com fallback seguro
function safePlaySound(soundName) {
    try {
        playSound(soundName);
    } catch (error) {
        console.log(`Erro ao tocar ${soundName}, usando fallback`, error);
        
        // Fallback: usar um som básico se disponível
        if (soundName !== 'click') {
            try {
                playSound('click');
            } catch (e) {
                // Silenciar se nem o fallback funciona
            }
        }
    }
}

// Funções específicas de som (para compatibilidade)
function playClickSound() { safePlaySound('click'); }
function playCardHoverSound() { safePlaySound('card-hover'); }
function playCardSelectSound() { safePlaySound('card-select'); }
function playCardPositionSound(position) {
    if (position === 'vertical') {
        safePlaySound('card-attack');
    } else {
        safePlaySound('card-defense');
    }
}
function playCardPlaceSound() { safePlaySound('card-place'); }
function playCardDestroySound() { safePlaySound('card-destroy'); }
function playMagicSound(effect) {
    switch(effect) {
        case 'atk_boost': safePlaySound('magic-atk-boost'); break;
        case 'def_boost': safePlaySound('magic-def-boost'); break;
        case 'mix_boost': safePlaySound('magic-mix-boost'); break;
        case 'vampire': safePlaySound('magic-vampire'); break;
        case 'strip_def': safePlaySound('magic-strip-def'); break;
        case 'negate_atk': safePlaySound('magic-negate-atk'); break;
    }
}
function playDamageSound(side) {
    if (side === 'player') {
        safePlaySound('player-damage');
    } else {
        safePlaySound('ia-damage');
    }
}
function playWinRoundSound(winner) {
    if (winner === 'player') {
        safePlaySound('player-win-round');
    } else {
        safePlaySound('ia-win-round');
    }
}
function playWinGameSound(winner) {
    if (winner === 'player') {
        safePlaySound('player-win-game');
    } else {
        safePlaySound('ia-win-game');
    }
}

// Funções específicas para mobile (para compatibilidade)
function playMobileClickSound() { safePlaySound('click'); }
function playMobileIATurnSound() { safePlaySound('ia-turn'); }
function playMobileCardSelectSound() { safePlaySound('card-select'); }
function playMobileCardPlaceSound() { safePlaySound('card-place'); }
function playMobileCardDestroySound() { safePlaySound('card-destroy'); }

// Funções para controle de volume
function setMusicVolume(volume) {
    if (volume >= 0 && volume <= 1) {
        audioConfig.musicVolume = volume;
        const bgMusic = document.getElementById('bg-music');
        if (bgMusic) {
            bgMusic.volume = volume;
        }
    }
}

function setSfxVolume(volume) {
    if (volume >= 0 && volume <= 1) {
        audioConfig.sfxVolume = volume;
        // Atualizar volume de todos os elementos de áudio
        Object.values(audioElements).forEach(audio => {
            if (audio) {
                audio.volume = volume;
            }
        });
    }
}

// Função para tocar som de magia da IA (especial para mobile)
function playIAMagicSound() {
    safePlaySound('magic-mix-boost'); // Usar som genérico de magia
}

// Tornar funções globais
window.audioConfig = audioConfig;
window.playSound = playSound;
window.playClickSound = playClickSound;
window.playCardSelectSound = playCardSelectSound;
window.playCardPositionSound = playCardPositionSound;
window.playCardPlaceSound = playCardPlaceSound;
window.playCardDestroySound = playCardDestroySound;
window.playMagicSound = playMagicSound;
window.playDamageSound = playDamageSound;
window.playWinRoundSound = playWinRoundSound;
window.playWinGameSound = playWinGameSound;
window.playBackgroundMusic = playBackgroundMusic;
window.stopBackgroundMusic = stopBackgroundMusic;
window.setMusicVolume = setMusicVolume;
window.setSfxVolume = setSfxVolume;

// Funções específicas mobile
window.playMobileClickSound = playMobileClickSound;
window.playMobileIATurnSound = playMobileIATurnSound;
window.playMobileCardSelectSound = playMobileCardSelectSound;
window.playMobileCardPlaceSound = playMobileCardPlaceSound;
window.playMobileCardDestroySound = playMobileCardDestroySound;
window.playIAMagicSound = playIAMagicSound;

// Inicializar áudio quando o documento carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeUnifiedAudio, 500);
});

console.log("Sistema de áudio unificado carregado!");



//-----------------------Sons Mobile


// No final do arquivo sound.js, antes das exportações

// Funções específicas para interações de cartas e slots
function playSlotClickSound() {
    safePlaySound('click');
}

function playCardClickSound() {
    safePlaySound('card-select');
}

function playMagicCardSound(isPlayer = true) {
    safePlaySound('magic-mix-boost');
}

function playIATurnSound() {
    safePlaySound('ia-turn');
}

function playIACardPlaceSound() {
    safePlaySound('card-place');
}

function playIAMagicUseSound() {
    safePlaySound('magic-mix-boost');
}


function playMagicModalSound() {
    safePlaySound('magic-modal');
}


function playMagicCardSelectSound() {
    safePlaySound('card-select'); 
}

// Adicionar às exportações globais
window.playMagicModalSound = playMagicModalSound;
window.playMagicCardSelectSound = playMagicCardSelectSound;

// Adicionar às exportações globais
window.playSlotClickSound = playSlotClickSound;
window.playCardClickSound = playCardClickSound;
window.playMagicCardSound = playMagicCardSound;
window.playIATurnSound = playIATurnSound;
window.playIACardPlaceSound = playIACardPlaceSound;
window.playIAMagicUseSound = playIAMagicUseSound;