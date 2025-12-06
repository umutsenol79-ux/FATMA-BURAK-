// --- ŞİFRE VE TARİH AYARLARI ---
const correctPassword = "2401"; 
const startDate = new Date("2025-01-24T00:00:00"); 
const endDate = new Date("2025-12-12T00:00:00");
// ---------------------------------

// HTML Elemanlarını Seçelim
const passwordScreen = document.getElementById('passwordScreen');
const questionScreen = document.getElementById('questionScreen');
const knewItScreen = document.getElementById('knewItScreen');
const resultScreen = document.getElementById('resultScreen');
const finalMessageScreen = document.getElementById('finalMessageScreen'); // Yeni Ekran

// Butonlar ve Girdiler
const loginBtn = document.getElementById('loginBtn');
const passwordInput = document.getElementById('passwordInput');
const errorMsg = document.getElementById('errorMsg');

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const msgBtn = document.getElementById('msgBtn');
const finalBtn = document.getElementById('finalBtn'); 

// 1. ŞİFRE KONTROL FONKSİYONU
loginBtn.addEventListener('click', checkPassword);

// Enter tuşuna basınca da giriş yapsın
passwordInput.addEventListener('keyup', function(event) {
    if (event.key === "Enter") {
        checkPassword();
    }
});

function checkPassword() {
    if (passwordInput.value === correctPassword) {
        // Doğru şifre:
        passwordScreen.style.display = 'none'; // Şifreyi gizle
        questionScreen.style.display = 'block'; // Soruyu göster
    } else {
        // Yanlış şifre:
        errorMsg.style.display = 'block'; // Hata mesajını göster
        passwordInput.style.border = "2px solid red"; // Kutuyu kırmızı yap
    }
}

// 2. "Hayır" Butonu Kaçma Fonksiyonu
function moveNoButton() {
    const containerRect = questionScreen.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const i = Math.floor(Math.random() * (containerRect.width - btnRect.width));
    const j = Math.floor(Math.random() * (containerRect.height - btnRect.height));
    
    noBtn.style.left = i + 'px';
    noBtn.style.top = j + 'px';
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveNoButton(); });

// 3. "Evet" Butonuna Tıklanınca
yesBtn.addEventListener('click', () => {
    questionScreen.style.display = 'none';
    knewItScreen.style.display = 'block';
});

// 4. "Mesaj Var" Butonuna Tıklanınca (Özür Ekranına Geçiş)
msgBtn.addEventListener('click', () => {
    knewItScreen.style.display = 'none'; 
    resultScreen.style.display = 'block'; 
    
    // Çiçekleri ve sayacı başlat
    createFlowers();
    setInterval(updateCounter, 1000);
    updateCounter();
});

// 5. SON BUTON İŞLEMİ (YENİ EKLENDİ - Final Mesajına Geçiş)
finalBtn.addEventListener('click', () => {
    // Mevcut özür ekranını gizle
    resultScreen.style.display = 'none';
    
    // Yeni mesaj ekranını göster
    finalMessageScreen.style.display = 'block';
});


// 6. Çiçek Efekti
function createFlowers() {
    const flowerArray = ['🌸', '🌹', '🌺', '🌻', '🌷', '💐', '❤️'];
    const container = document.body;
    
    setInterval(() => {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.innerText = flowerArray[Math.floor(Math.random() * flowerArray.length)];
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.animationDuration = Math.random() * 3 + 2 + 's';
        flower.style.fontSize = Math.random() * 20 + 20 + 'px';
        container.appendChild(flower);
        setTimeout(() => { flower.remove(); }, 5000);
    }, 200);
}

// 7. Sayaç Hesaplama
function updateCounter() {
    let now = new Date();
    
    if (now > endDate) {
        now = endDate;
    }

    const diff = now - startDate;

    if (diff < 0) {
        document.getElementById('timer').innerText = "Henüz başlamadı...";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('timer').innerText = 
        `${days} Gün ${hours} Saat ${minutes} Dakika ${seconds} Saniye`;
}