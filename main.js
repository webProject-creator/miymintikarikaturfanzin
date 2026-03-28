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

// 5. SÜRPRİZ KARAKTER
setTimeout(() => {
    const karakter = document.getElementById('surpriz-karakter');
    if(karakter) karakter.classList.add('aktif');
}, 3000);
