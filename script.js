document.addEventListener('DOMContentLoaded', () => {
    const startScene = document.getElementById('start-scene');
    const startButton = document.getElementById('start-button');
    const christmasScene = document.getElementById('christmas-scene');
    const snowContainer = document.getElementById('snow-container');
    const saraFlight = document.getElementById('sara-flight');
    const typedMessageSpan = document.getElementById('typed-message');
    const messageContainer = document.getElementById('message-container');
    const finalMessage = document.getElementById('final-message');
    const bgMusic = document.getElementById('background-music');

    // --- PORUKA ---
    const fullMessage = "Срећан Божић моја драга Принцезо,\nТвој BELCONNI ❤️";
    
    // --- TIMING FAZE (U milisekundama) ---
    const SARA_FLIGHT_DURATION = 4000;
    const START_TYPING_DELAY = 1000; 
    const TYPING_SPEED = 100; 
    
    let snowInterval;

    // --- FUNKCIJE ---
    // UKLONJENA FUNKCIJA toggleFullScreen
    /*
    function toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        }
    }
    */

    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.style.left = `${Math.random() * 100}vw`;
        snowflake.style.width = `${Math.random() * 3 + 2}px`; 
        snowflake.style.height = snowflake.style.width;
        snowflake.style.animationDuration = `${Math.random() * 5 + 3}s`; 
        snowflake.style.animationDelay = `${Math.random() * 3}s`; 
        snowflake.style.opacity = `${Math.random() * 0.5 + 0.5}`; 

        snowContainer.appendChild(snowflake);
        setTimeout(() => snowflake.remove(), 8000); 
    }

    function startSnow() {
        if (snowInterval) clearInterval(snowInterval);
        snowInterval = setInterval(createSnowflake, 100); 
    }

    function typeMessage(message, speed) {
        return new Promise(resolve => {
            typedMessageSpan.innerHTML = ''; 
            messageContainer.style.opacity = '1';
            let charIndex = 0;
            
            // Fiksna Funkcija za kucanje (koristi setInterval)
            const typingInterval = setInterval(() => {
                if (charIndex < message.length) {
                    const char = message[charIndex];
                    if (char === '\n') {
                        // Dodajemo <br> za novi red, ali koristimo textContent za ostalo
                        typedMessageSpan.innerHTML += '<br>'; 
                    } else {
                        // Koristimo textContent za dodavanje teksta da bismo očuvali kursor
                        typedMessageSpan.textContent += char; 
                    }
                    charIndex++;
                } else {
                    clearInterval(typingInterval);
                    typedMessageSpan.style.borderRight = 'none'; 
                    resolve();
                }
            }, speed);
        });
    }

    // --- GLAVNA ORKESTRACIJA (ASINHRONA) ---
    async function startMagicShow() {
        
        // 1. Prelaz na Scenu 2
        startScene.classList.add('hidden');
        christmasScene.classList.remove('hidden');
        
        setTimeout(() => {
            christmasScene.style.opacity = '1';
        }, 10);
        
        // UKLONJEN POZIV: toggleFullScreen();
        
        bgMusic.play().catch(e => console.log("Audio play failed: ", e)); 
        
        startSnow();

        // 2. FAZA: LETEĆA SARA
        saraFlight.classList.remove('hidden');
        
        // Čekamo da Sara odleti (4 sekunde + 1 sekunda rezerve)
        await new Promise(resolve => setTimeout(resolve, SARA_FLIGHT_DURATION + START_TYPING_DELAY));

        // 3. FAZA: KUCANJE TEKSTA
        await typeMessage(fullMessage, TYPING_SPEED);

        // 4. FAZA: FINALNA PORUKA (Odmah se prikazuje)
        finalMessage.textContent = ""; 
        setTimeout(() => {
             finalMessage.classList.add('visible');
        }, 1000); 

    }

    // --- INICIJALIZACIJA (Klik na Dugme) ---
    startButton.addEventListener('click', () => {
        bgMusic.currentTime = 0; 
        startMagicShow();
    }, { once: true });
});