const gojuonData = [
    { r: 'a', h: 'あ', k: 'ア' }, { r: 'i', h: 'い', k: 'イ' }, { r: 'u', h: 'う', k: 'ウ' }, { r: 'e', h: 'え', k: 'エ' }, { r: 'o', h: 'お', k: 'オ' },
    { r: 'ka', h: 'か', k: 'カ' }, { r: 'ki', h: 'き', k: 'キ' }, { r: 'ku', h: 'く', k: 'ク' }, { r: 'ke', h: 'け', k: 'ケ' }, { r: 'ko', h: 'こ', k: 'コ' },
    { r: 'sa', h: 'さ', k: 'サ' }, { r: 'shi', h: 'し', k: 'シ' }, { r: 'su', h: 'す', k: 'ス' }, { r: 'se', h: 'せ', k: 'セ' }, { r: 'so', h: 'そ', k: 'ソ' },
    { r: 'ta', h: 'た', k: 'タ' }, { r: 'chi', h: 'ち', k: 'チ' }, { r: 'tsu', h: 'つ', k: 'ツ' }, { r: 'te', h: 'て', k: 'テ' }, { r: 'to', h: 'と', k: 'ト' },
    { r: 'na', h: 'な', k: 'ナ' }, { r: 'ni', h: 'に', k: 'ニ' }, { r: 'nu', h: 'ぬ', k: 'ヌ' }, { r: 'ne', h: 'ね', k: 'ネ' }, { r: 'no', h: 'の', k: 'ノ' },
    { r: 'ha', h: 'は', k: 'ハ' }, { r: 'hi', h: 'ひ', k: 'ヒ' }, { r: 'fu', h: 'ふ', k: 'フ' }, { r: 'he', h: 'へ', k: 'ヘ' }, { r: 'ho', h: 'ほ', k: 'ホ' },
    { r: 'ma', h: 'ま', k: 'マ' }, { r: 'mi', h: 'み', k: 'ミ' }, { r: 'mu', h: 'む', k: 'ム' }, { r: 'me', h: 'め', k: 'メ' }, { r: 'mo', h: 'も', k: 'モ' },
    { r: 'ya', h: 'や', k: 'ヤ' }, { r: '', h: '', k: '' }, { r: 'yu', h: 'ゆ', k: 'ユ' }, { r: '', h: '', k: '' }, { r: 'yo', h: 'よ', k: 'ヨ' },
    { r: 'ra', h: 'ら', k: 'ラ' }, { r: 'ri', h: 'り', k: 'リ' }, { r: 'ru', h: 'る', k: 'ル' }, { r: 're', h: 'れ', k: 'レ' }, { r: 'ro', h: 'ろ', k: 'ロ' },
    { r: 'wa', h: 'わ', k: 'ワ' }, { r: '', h: '', k: '' }, { r: '', h: '', k: '' }, { r: '', h: '', k: '' }, { r: 'wo', h: 'を', k: 'ヲ' },
    { r: 'n', h: 'ん', k: 'ン' }, { r: '', h: '', k: '' }, { r: '', h: '', k: '' }, { r: '', h: '', k: '' }, { r: '', h: '', k: '' }
];

let currentMode = 'h'; 

function initGojuon() {
    const grid = document.getElementById('gojuon-grid');
    grid.innerHTML = '';
    
    gojuonData.forEach((item, index) => {
        const charBox = document.createElement('div');
        charBox.className = 'char-box';
        // Add a slight stagger effect to the entry animation
        charBox.style.animation = `fadeIn 0.5s ease backwards ${(index%5) * 0.04 + Math.floor(index/5) * 0.04}s`;
        
        if (item.r === '') {
            charBox.classList.add('empty');
        } else {
            const charSpan = document.createElement('span');
            charSpan.className = 'character';
            charSpan.textContent = currentMode === 'h' ? item.h : item.k;
            
            const romajiSpan = document.createElement('span');
            romajiSpan.className = 'romaji';
            romajiSpan.textContent = item.r;
            
            charBox.appendChild(charSpan);
            charBox.appendChild(romajiSpan);
            
            charBox.addEventListener('click', () => {
                playAudio(item.h, charBox);
            });
        }
        grid.appendChild(charBox);
    });
}

function playAudio(char, element) {
    // Visual feedback
    element.style.transform = 'scale(0.9)';
    setTimeout(() => {
        element.style.transform = '';
    }, 150);

    // Audio text to speech
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(char);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.85; 
        window.speechSynthesis.speak(utterance);
    } else {
        console.warn("Text-to-speech not supported in this browser.");
    }
}

function createSakura() {
    const container = document.getElementById('sakura-container');
    const petalCount = 45;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        const size = Math.random() * 12 + 8;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 6 + 5; // 5-11s
        const animationDelay = Math.random() * 10;
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}vw`;
        petal.style.animationDuration = `${animationDuration}s, ${animationDuration*0.7}s`;
        petal.style.animationDelay = `${animationDelay}s, ${animationDelay}s`;
        
        container.appendChild(petal);
    }
}

document.getElementById('btn-hiragana').addEventListener('click', (e) => {
    if (currentMode === 'h') return;
    currentMode = 'h';
    updateButtons();
    initGojuon();
});

document.getElementById('btn-katakana').addEventListener('click', (e) => {
    if (currentMode === 'k') return;
    currentMode = 'k';
    updateButtons();
    initGojuon();
});

function updateButtons() {
    document.getElementById('btn-hiragana').classList.toggle('active', currentMode === 'h');
    document.getElementById('btn-katakana').classList.toggle('active', currentMode === 'k');
}

// Add a simple fade-in keyframe dynamically 
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(styleSheet);

// Initialize application
createSakura();
initGojuon();
