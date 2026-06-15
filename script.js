document.addEventListener("DOMContentLoaded", () => {
    const btnYes = document.getElementById("btnYes");
    const btnNo = document.getElementById("btnNo");
    const envelopePage = document.getElementById("envelopePage");
    const letterPage = document.getElementById("letterPage");
    const typedTextElement = document.getElementById("typedText");
    const countdownBox = document.getElementById("countdownBox");
    const timerSeconds = document.getElementById("timerSeconds");
    const btnRestart = document.getElementById("btnRestart");
    const audio = document.getElementById("romanticMusic");
    
    // Konfigurasi Canvas Partikel
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    
    let particles = [];
    let particleType = "star"; 
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Objek Partikel Lembut
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = particleType === "star" ? Math.random() * canvas.height : -10; 
            this.size = Math.random() * 3 + 1.5;
            this.speedY = particleType === "star" ? Math.random() * 0.4 + 0.1 : Math.random() * 0.8 + 0.5; 
            this.speedX = Math.sin(Math.random() * 2) * 0.3;
            this.opacity = Math.random() * 0.7 + 0.3;
            this.color = particleType === "star" ? "#ffffff" : `hsl(${Math.random() * 15 + 340}, 100%, 78%)`;
        }

        update() {
            if (particleType === "heart") {
                this.y += this.speedY; 
                if (this.y > canvas.height) {
                    this.y = -10;
                    this.x = Math.random() * canvas.width;
                }
            } else {
                this.y -= this.speedY; 
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }
            }
            this.x += this.speedX;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            if (particleType === "heart") {
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.bezierCurveTo(this.x - this.size/2, this.y - this.size/2, this.x - this.size, this.y + this.size/3, this.x, this.y + this.size);
                ctx.bezierCurveTo(this.x + this.size, this.y + this.size/3, this.x + this.size/2, this.y - this.size/2, this.x, this.y);
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    function initParticles(count) {
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    initParticles(40);

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ===== FUNGSI TOMBOL 'TIDAK' MENJAUH DAN MENGECIL =====
    function moveButton(button) {
        const padding = 35;
        const maxX = window.innerWidth - button.offsetWidth - padding;
        const maxY = window.innerHeight - button.offsetHeight - padding;
        
        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));
        
        let currentScale = button.style.transform ? parseFloat(button.style.transform.replace('scale(', '').replace(')', '')) : 1;
        if (currentScale > 0.35) {
            currentScale -= 0.15;
        }
        
        button.style.position = "fixed";
        button.style.left = `${randomX}px`;
        button.style.top = `${randomY}px`;
        button.style.transform = `scale(${currentScale})`;
    }

    btnNo.addEventListener("mouseenter", () => moveButton(btnNo));
    btnNo.addEventListener("touchstart", (e) => {
        e.preventDefault(); 
        moveButton(btnNo);
    });

    // ===== AKSI TOMBOL 'IYA ❤️' DITEKAN =====
    const isiSurat = [
        "Selamat ulang tahun ayang ❤️",
        "Semoga panjang umur, sehat selalu.",
        "Makasih udah mau sama aku sampai sekarang.",
        "Maaf ngasihnya telat, aku baru ngasih sekarang.",
        "Maafin kalau aku ada salah. ❤️"
    ];

    let timerInterval;
    let secondsElapsed = 0;

    btnYes.addEventListener("click", () => {
        audio.play().catch(() => console.log("Musik siap dimainkan"));

        envelopePage.classList.add("hidden");
        
        setTimeout(() => {
            letterPage.classList.remove("hidden");
            
            // Mengubah tipe partikel menjadi hati berguguran
            particleType = "heart";
            initParticles(60);

            startTypingEffect(isiSurat);
        }, 600);
    });

    // Efek Mengetik Otomatis
    function startTypingEffect(lines) {
        let lineIndex = 0;
        let charIndex = 0;
        typedTextElement.innerHTML = "";
        
        function type() {
            if (lineIndex < lines.length) {
                if (charIndex < lines[lineIndex].length) {
                    typedTextElement.innerHTML += lines[lineIndex].charAt(charIndex);
                    charIndex++;
                    setTimeout(type, 65); 
                } else {
                    typedTextElement.innerHTML += "\n";
                    lineIndex++;
                    charIndex = 0;
                    setTimeout(type, 650); 
                }
            } else {
                countdownBox.classList.remove("hidden");
                btnRestart.classList.remove("hidden");
                startCountdown();
            }
        }
        type();
    }

    // Penghitung Durasi Waktu
    function startCountdown() {
        if(timerInterval) clearInterval(timerInterval);
        secondsElapsed = 0;
        timerSeconds.textContent = secondsElapsed;
        
        timerInterval = setInterval(() => {
            secondsElapsed++;
            timerSeconds.textContent = secondsElapsed;
        }, 1000);
    }

    btnRestart.addEventListener("click", () => {
        countdownBox.classList.add("hidden");
        btnRestart.classList.add("hidden");
        startTypingEffect(isiSurat);
    });
});