// ================================
// FUNÇÕES DE ÁUDIO PARA MOBILE
// ================================

// Função para tocar som do turno da IA no mobile
function playMobileIATurnSound() {
    try {
        const audio = document.getElementById('ia-turn-sound');
        if (audio && audioConfig && audioConfig.sfxEnabled) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log("Erro ao tocar som do turno da IA:", error);
    }
}

// Função para tocar som de clique no mobile
function playMobileClickSound() {
    try {
        const audio = document.getElementById('click-sound');
        if (audio && audioConfig && audioConfig.sfxEnabled) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log("Erro ao tocar som de clique:", error);
    }
}

// Função para tocar som de rodada no mobile
function playMobileRoundSound() {
    try {
        const audio = document.getElementById('play-round-sound');
        if (audio && audioConfig && audioConfig.sfxEnabled) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log("Erro ao tocar som de rodada:", error);
    }
}

// Função para tocar som de carta mágica no mobile
function playMobileMagicSound(effectType) {
    try {
        let soundId;
        
        switch(effectType) {
            case 'atk_boost':
                soundId = 'magic-atk-boost-sound';
                break;
            case 'def_boost':
                soundId = 'magic-def-boost-sound';
                break;
            case 'mix_boost':
                soundId = 'magic-mix-boost-sound';
                break;
            case 'vampire':
                soundId = 'magic-vampire-sound';
                break;
            case 'strip_def':
                soundId = 'magic-strip-def-sound';
                break;
            case 'negate_atk':
                soundId = 'magic-negate-atk-sound';
                break;
            default:
                soundId = 'click-sound';
        }
        
        const audio = document.getElementById(soundId);
        if (audio && audioConfig && audioConfig.sfxEnabled) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log("Erro ao tocar som mágico:", error);
    }
}




function setupMobileAudioControls() {
    // Botão de música
    const musicToggle = document.querySelector('.music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', function() {
            audioConfig.musicEnabled = !audioConfig.musicEnabled;
            
            const bgMusic = document.getElementById('bg-music');
            if (bgMusic) {
                if (audioConfig.musicEnabled) {
                    bgMusic.volume = audioConfig.volume;
                    bgMusic.play().catch(e => console.log("Autoplay bloqueado:", e));
                    this.innerHTML = '<i class="fas fa-music"></i><span>Som ON</span>';
                } else {
                    bgMusic.pause();
                    this.innerHTML = '<i class="fas fa-music-slash"></i><span>Som OFF</span>';
                }
            }
            
            // Salvar preferência
            localStorage.setItem('musicEnabled', audioConfig.musicEnabled);
        });
    }
    
    // Verificar estado salvo
    const savedMusic = localStorage.getItem('musicEnabled');
    if (savedMusic !== null) {
        audioConfig.musicEnabled = savedMusic === 'true';
    }
}

// ================================
// INTEGRAÇÃO COM SISTEMA DE SOM EXISTENTE
// ================================

// Se houver funções de som no script principal, usá-las
function playSoundMobile(soundName) {
    // Tentar usar função do script principal
    if (typeof playSound === 'function') {
        playSound(soundName);
        return;
    }
    
    // Fallback para mobile
    try {
        const audio = document.getElementById(`${soundName}-sound`);
        if (audio && audioConfig && audioConfig.sfxEnabled) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Som bloqueado:", e));
        }
    } catch (error) {
        console.log(`Erro ao tocar som ${soundName}:`, error);
    }
}

// ================================
// FUNÇÃO DE INICIALIZAÇÃO DE ÁUDIO MOBILE
// ================================

function initializeMobileAudio() {
    console.log("Inicializando sistema de áudio mobile...");
    
    // Adicionar funções de som mobile ao escopo global
    window.playMobileIATurnSound = playMobileIATurnSound;
    window.playMobileClickSound = playMobileClickSound;
    window.playMobileRoundSound = playMobileRoundSound;
    window.playMobileMagicSound = playMobileMagicSound;
    window.playSoundMobile = playSoundMobile;
    
    // Configurar controles
    setupMobileAudioControls();
    
    // Iniciar música de fundo se habilitada
    if (audioConfig.musicEnabled) {
        setTimeout(() => {
            const bgMusic = document.getElementById('bg-music');
            if (bgMusic) {
                bgMusic.volume = audioConfig.volume;
                bgMusic.play().catch(e => console.log("Autoplay bloqueado:", e));
            }
        }, 1000);
    }
    
    console.log("Sistema de áudio mobile inicializado!");
}


function fixLine97Error() {
    // Encontrar onde está sendo chamada a função não definida
    // e substituir por uma chamada segura
    
    // Se você tiver acesso ao código exato da linha 97,
    // substitua diretamente:
    
    // ANTES (linha 97):
    // playMobileIATurnSound();
    
    // DEPOIS:
    if (typeof playMobileIATurnSound !== 'undefined' && typeof playMobileIATurnSound === 'function') {
        playMobileIATurnSound();
    } else {
        // Usar alternativa
        playSoundMobile('ia-turn');
    }
}

// ================================
// VERIFICAÇÃO DE FUNÇÕES EXISTENTES
// ================================

// Verificar se funções de som já existem
function checkExistingAudioFunctions() {
    const existingFunctions = [
        'playSound',
        'playClickSound',
        'playCardSelectSound',
        'playCardDestroySound',
        'playDamageSound',
        'playWinGameSound',
        'playWinRoundSound'
    ];
    
    existingFunctions.forEach(funcName => {
        if (typeof window[funcName] === 'function') {
            console.log(`Função ${funcName} já existe, usando-a`);
        }
    });
}

// ================================
// EXECUTAR CORREÇÕES AO CARREGAR
// ================================

document.addEventListener('DOMContentLoaded', function() {
    // Verificar funções existentes
    checkExistingAudioFunctions();
    
    // Inicializar áudio mobile
    initializeMobileAudio();
    
    // Executar correção para a linha 97
    setTimeout(fixLine97Error, 500);
    
    // Adicionar fallback global para chamadas de som
    window.playMobileIATurnSound = window.playMobileIATurnSound || function() {
        playSoundMobile('ia-turn');
    };
});

// ================================
// FALLBACK GLOBAL
// ================================

// Adicionar fallback global para prevenir erros
if (typeof playMobileIATurnSound === 'undefined') {
    window.playMobileIATurnSound = function() {
        console.log("playMobileIATurnSound chamada via fallback");
        playSoundMobile('ia-turn');
    };
}

// Se ainda houver erro, adicionar este polyfill
window.addEventListener('error', function(event) {
    if (event.message.includes('playMobileIATurnSound is not defined')) {
        console.log("Erro de playMobileIATurnSound capturado, aplicando correção...");
        
        // Definir a função imediatamente
        window.playMobileIATurnSound = function() {
            playSoundMobile('ia-turn');
        };
        
        // Tentar novamente
        setTimeout(() => {
            try {
                window.playMobileIATurnSound();
            } catch (e) {
                console.log("Ainda não foi possível corrigir:", e);
            }
        }, 100);
        
        // Prevenir propagação do erro
        event.preventDefault();
    }
});