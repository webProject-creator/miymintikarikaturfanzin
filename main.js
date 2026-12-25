// 1. DOKUNMATİK VE MOUSE DESTEKLİ ÇİZİM
const tuval = document.getElementById('karalama-tuvali');
const ctx = tuval.getContext('2d');
let ciziyorMu = false;
let sonX = 0, sonY = 0;

ctx.strokeStyle = '#000000';
ctx.lineJoin = 'round';
ctx.lineCap = 'round';
ctx.lineWidth = 3;

function getPos(e) {
    const rect = tuval.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return [clientX - rect.left, clientY - rect.top];
}

function basla(e) {
    ciziyorMu = true;
    [sonX, sonY] = getPos(e);
}

function ciz(e) {
    if (!ciziyorMu) return;
    if (e.cancelable) e.preventDefault(); // Sayfa kaymasını engelle
    const [x, y] = getPos(e);
    ctx.beginPath();
    ctx.moveTo(sonX, sonY);
    ctx.lineTo(x, y);
    ctx.stroke();
    [sonX, sonY] = [x, y];
}

function durdur() { ciziyorMu = false; }

// Mouse & Touch Olayları
tuval.addEventListener('mousedown', basla);
tuval.addEventListener('mousemove', ciz);
window.addEventListener('mouseup', durdur);
tuval.addEventListener('touchstart', basla, { passive: false });
tuval.addEventListener('touchmove', ciz, { passive: false });
tuval.addEventListener('touchend', durdur);

function tuvaliTemizle() { ctx.clearRect(0, 0, tuval.width, tuval.height); }

// 2. MOBİL MENÜ
// Sayfa yüklendiğinde menünün kapalı olduğundan emin ol
window.addEventListener('load', () => {
    const navLinks = document.getElementById('nav-listesi');
    if (navLinks) {
        navLinks.classList.remove('aktif');
    }
});

const menuBtn = document.getElementById('menu-ac-kapa');
const navLinks = document.getElementById('nav-listesi');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', (e) => {
        // Tıklamanın diğer elementlere yayılmasını engelle
        e.stopPropagation();
        // Varsa siler, yoksa ekler
        navLinks.classList.toggle('aktif');
    });

    // Sayfada başka bir yere tıklandığında menüyü kapat
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('aktif');
        }
    });
}
// 3. MAİL GÖNDERME VE KOPYALAMA
function cizimiGonder() {
    const mailAdresi = "Miymintidergisi@gmail.com";
    const resimVerisi = tuval.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = 'miyminti-taslak.png';
    link.href = resimVerisi;
    link.click();

    navigator.clipboard.writeText(mailAdresi);
    alert("Çizim indi ve mail adresi kopyalandı! Gmail'e yapıştırabilirsin. 🚀");
    window.location.href = `mailto:${mailAdresi}?subject=Çöp Kutusundan Çizim!&body=Ektedir.`;
}

// 4. BAŞVURU MAİL KOPYALAMA
function mailKopyala() {
    const mailAdresi = "Miymintidergisi@gmail.com";
    const buton = document.getElementById('basvuru-butonu');
    navigator.clipboard.writeText(mailAdresi).then(() => {
        const eskiMetin = buton.innerHTML;
        buton.innerHTML = "Adres Kopyalandı! ✨";
        setTimeout(() => {
            window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + mailAdresi, '_blank');
            buton.innerHTML = eskiMetin;
        }, 1500);
    });
}
const layer = document.getElementById('festiveLayer');
const confettiColors = ['#FFD60A', '#FF8500', '#6C63FF', '#FFFFFF']; // Mıymıntı paleti

// Kar taneleri
for (let i = 0; i < 18; i++) {
  const flake = document.createElement('span');
  flake.className = 'particle snowflake';
  flake.textContent = Math.random() > 0.5 ? '❄' : '•';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.setProperty('--size', `${8 + Math.random() * 10}px`);
  flake.style.setProperty('--drift', `${(Math.random() - 0.5) * 60}px`);
  flake.style.animationDuration = `${7 + Math.random() * 7}s`;
  flake.style.animationDelay = `${Math.random() * -12}s`;
  layer.appendChild(flake);
}

// Konfetiler
for (let i = 0; i < 14; i++) {
  const conf = document.createElement('span');
  conf.className = 'particle confetti';
  conf.style.left = `${Math.random() * 100}%`;
  conf.style.setProperty('--w', `${4 + Math.random() * 4}px`);
  conf.style.setProperty('--h', `${8 + Math.random() * 6}px`);
  conf.style.setProperty('--color', confettiColors[Math.floor(Math.random() * confettiColors.length)]);
  conf.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);
  conf.style.animationDuration = `${6 + Math.random() * 6}s`;
  conf.style.animationDelay = `${Math.random() * -10}s`;
  layer.appendChild(conf);
}

// 5. SÜRPRİZ KARAKTER
setTimeout(() => {
    const karakter = document.getElementById('surpriz-karakter');
    if(karakter) karakter.classList.add('aktif');
}, 3000);
