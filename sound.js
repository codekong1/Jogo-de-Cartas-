// sound.js - versão corrigida

const audioConfig = {
    musicEnabled: true,
    sfxEnabled: true,
    sfxVolume: 0.5,        // Volume dos efeitos sonoros
    musicVolume: 0.3,      // Volume da música de fundo (MAIS BAIXO)
    currentMusic: false,
    soundsLoaded: false,
    
    // URLs das músicas de fundo (descomente quando tiver os arquivos)
    backgroundMusic: [
         'sounds/music/01.mp3',
         'sounds/music/02.mp3',
         'sounds/music/03.mp3',
         'sounds/music/04.mp3',
         'sounds/music/05.mp3',
          'sounds/music/06.mp3',
         'sounds/music/07.mp3',
         'sounds/music/08.mp3',
         'sounds/music/09.mp3'
         
       
    ],
    
    // Sons com caminhos corrigidos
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
        'ia-win-game': 'sounds/ia-win.mp3'
    }
};

// Inicializar áudios
function initializeAudio() {
    console.log("Inicializando sistema de áudio...");
    
    // Criar elementos de áudio para todos os sons de uma vez
    createAllAudioElements();
    
    // Setup dos controles
    setupAudioControls();
    
    // Adicionar evento para carregar sons após interação
    document.addEventListener('click', loadSoundsOnInteraction, { once: true });
    
    // Iniciar música de fundo se habilitada
    if (audioConfig.musicEnabled && audioConfig.backgroundMusic.length > 0) {
        setTimeout(() => playBackgroundMusic(), 1000);
    }
}

function createAllAudioElements() {
    console.log("Criando elementos de áudio para todos os sons...");
    
    // Criar elemento para música de fundo
    if (!document.getElementById('bg-music')) {
        const bgMusic = document.createElement('audio');
        bgMusic.id = 'bg-music';
        bgMusic.loop = true;
        bgMusic.preload = 'auto';
        bgMusic.volume = audioConfig.musicVolume; // Definir volume baixo para música
        document.body.appendChild(bgMusic);
    }
    
    // Criar elementos para TODOS os efeitos sonoros
    Object.keys(audioConfig.soundEffects).forEach(soundName => {
        const audioId = `${soundName}-sound`;
        if (!document.getElementById(audioId)) {
            const audio = document.createElement('audio');
            audio.id = audioId;
            audio.preload = 'auto';
            audio.volume = audioConfig.sfxVolume; // Definir volume normal para efeitos
            document.body.appendChild(audio);
        }
    });
    
    console.log("Elementos de áudio criados");
}

function loadSoundsOnInteraction() {
    if (audioConfig.soundsLoaded) return;
    
    console.log("Carregando sons após interação do usuário...");
    
    // Carregar src para todos os elementos de áudio
    Object.keys(audioConfig.soundEffects).forEach(soundName => {
        const audioId = `${soundName}-sound`;
        const audio = document.getElementById(audioId);
        if (audio && !audio.src) {
            audio.src = audioConfig.soundEffects[soundName];
            audio.volume = audioConfig.sfxVolume; // Garantir volume correto
            audio.load();
        }
    });
    
    audioConfig.soundsLoaded = true;
    console.log("Sons carregados!");
}

// Setup dos controles de áudio
function setupAudioControls() {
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
    
    // Adicionar controle de volume para música
    const musicVolumeBtn = document.getElementById('music-volume');
    if (musicVolumeBtn) {
        musicVolumeBtn.addEventListener('click', () => {
            // Alternar entre volumes baixo/médio
            if (audioConfig.musicVolume === 0.3) {
                audioConfig.musicVolume = 0.5;
                musicVolumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else if (audioConfig.musicVolume === 0.5) {
                audioConfig.musicVolume = 0.2;
                musicVolumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
            } else {
                audioConfig.musicVolume = 0.3;
                musicVolumeBtn.innerHTML = '<i class="fas fa-volume"></i>';
            }
            
            // Aplicar novo volume à música atual
            const bgMusic = document.getElementById('bg-music');
            if (bgMusic) {
                bgMusic.volume = audioConfig.musicVolume;
            }
            
            playSound('click');
        });
    }
}

// Tocar música de fundo com volume mais baixo
function playBackgroundMusic() {
    if (!audioConfig.musicEnabled || audioConfig.backgroundMusic.length === 0) return;
    
    const bgMusic = document.getElementById('bg-music');
    if (!bgMusic) return;
    
    // Escolher música aleatória
    const randomIndex = Math.floor(Math.random() * audioConfig.backgroundMusic.length);
    audioConfig.currentMusic = audioConfig.backgroundMusic[randomIndex];
    
    // Definir volume BAIXO para música
    bgMusic.volume = audioConfig.musicVolume; // 0.3 é mais baixo que 0.5
    
    // Só definir src se for diferente
    if (bgMusic.src !== audioConfig.currentMusic && audioConfig.currentMusic) {
        bgMusic.src = audioConfig.currentMusic;
    }
    
    bgMusic.play().catch(e => {
        console.log("Música bloqueada pelo navegador. O usuário precisa interagir primeiro.");
    });
}

function stopBackgroundMusic() {
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
}

// Função para tocar efeitos sonoros com volume normal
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
            
            // Tentar novamente
            setTimeout(() => playSound(soundName), 100);
            return;
        }
        
        // Se o áudio ainda não tem src, definir agora
        if (!audioElement.src && audioConfig.soundEffects[soundName]) {
            audioElement.src = audioConfig.soundEffects[soundName];
            audioElement.volume = audioConfig.sfxVolume; // Definir volume normal
            audioElement.load();
        }
        
        // Reset e play
        audioElement.currentTime = 0;
        audioElement.volume = audioConfig.sfxVolume; // Usar volume dos efeitos
        
        // Usar promessa corretamente
        const playPromise = audioElement.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Ignorar erros de autoplay bloqueado
                if (error.name !== 'NotAllowedError') {
                    console.log(`Erro ao tocar som ${soundName}:`, error);
                }
            });
        }
        
    } catch (error) {
        console.log(`Erro geral ao tocar som ${soundName}:`, error);
    }
}

function createAudioElement(soundName) {
    if (!audioConfig.soundEffects[soundName]) return;
    
    const audioId = `${soundName}-sound`;
    if (document.getElementById(audioId)) return; // Já existe
    
    const audio = document.createElement('audio');
    audio.id = audioId;
    audio.preload = 'auto';
    audio.src = audioConfig.soundEffects[soundName];
    audio.volume = audioConfig.sfxVolume; // Definir volume normal
    document.body.appendChild(audio);
}

// Funções específicas de som - VERSÃO COM FALLBACK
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

function playClickSound() {
    safePlaySound('click');
}

function playCardHoverSound() {
    safePlaySound('card-hover');
}

function playCardSelectSound() {
    safePlaySound('card-select');
}

function playCardPositionSound(position) {
    if (position === 'vertical') {
        safePlaySound('card-attack');
    } else {
        safePlaySound('card-defense');
    }
}

function playCardPlaceSound() {
    safePlaySound('card-place');
}

function playCardDestroySound() {
    safePlaySound('card-destroy');
}

function playMagicSound(effect) {
    switch(effect) {
        case 'atk_boost':
            safePlaySound('magic-atk-boost');
            break;
        case 'def_boost':
            safePlaySound('magic-def-boost');
            break;
        case 'mix_boost':
            safePlaySound('magic-mix-boost');
            break;
        case 'vampire':
            safePlaySound('magic-vampire');
            break;
        case 'strip_def':
            safePlaySound('magic-strip-def');
            break;
        case 'negate_atk':
            safePlaySound('magic-negate-atk');
            break;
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

// Função para ajustar volumes dinamicamente
function adjustVolumes() {
    // Ajustar volume da música
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
        bgMusic.volume = audioConfig.musicVolume;
    }
    
    // Ajustar volume de todos os efeitos
    Object.keys(audioConfig.soundEffects).forEach(soundName => {
        const audioElement = document.getElementById(`${soundName}-sound`);
        if (audioElement) {
            audioElement.volume = audioConfig.sfxVolume;
        }
    });
}

// Funções para controle de volume público
function setMusicVolume(volume) {
    if (volume >= 0 && volume <= 1) {
        audioConfig.musicVolume = volume;
        adjustVolumes();
    }
}

function setSfxVolume(volume) {
    if (volume >= 0 && volume <= 1) {
        audioConfig.sfxVolume = volume;
        adjustVolumes();
    }
}

// Tornar funções acessíveis globalmente
window.audioConfig = audioConfig;
window.setMusicVolume = setMusicVolume;
window.setSfxVolume = setSfxVolume;
window.adjustVolumes = adjustVolumes;