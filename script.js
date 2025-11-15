// Menunggu sampai seluruh konten HTML dimuat
document.addEventListener("DOMContentLoaded", function() {
    
    // =============================================
    // 1. Logika untuk Hero Slider
    // =============================================
    
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;

    function nextSlide() {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        slides[0].classList.add('active');
        setInterval(nextSlide, 5000);
    }

    
    // =============================================
    // 2. Logika untuk Musik & Splash Screen
    // =============================================
    
    const splashScreen = document.getElementById('splash-screen');
    const playButton = document.getElementById('play-music-button');
    const backgroundMusic = document.getElementById('background-music');

    if (playButton && backgroundMusic && splashScreen) {
        playButton.addEventListener('click', function() {
            backgroundMusic.play().then(() => {
                // Berhasil memutar musik
            }).catch(error => {
                console.error("Musik gagal diputar:", error);
            });

            splashScreen.style.opacity = '0';
            setTimeout(() => {
                splashScreen.style.display = 'none';
            }, 1000);

            window.scrollTo(0, 0);
        });
    }

    
    // =============================================
    // 3. Logika untuk Countdown Timer
    // =============================================

    // !! PENTING: Ganti tanggal & waktu di bawah ini
    // Format: "NamaBulan Tanggal, Tahun Jam:Menit:Detik"
    // Contoh untuk 09 Desember 2025, jam 8 pagi:
    const weddingDate = "December 09, 2025 08:00:00"; // <--- Ini adalah tanggal yang Anda minta
    
    // ----------------------------------------------------
    // Anda tidak perlu mengubah kode di bawah ini
    // ----------------------------------------------------

    const countdownDate = new Date(weddingDate).getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownContainer = document.querySelector('.countdown-container');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        // Jika waktu sudah lewat
        if (distance < 0) {
            clearInterval(countdownInterval); // Hentikan hitung mundur
            if(countdownContainer) {
                // Ganti tampilan countdown dengan teks "Acaranya telah berlangsung!"
                // Gunakan class script-font untuk teks heading
                countdownContainer.innerHTML = "<h3 class='script-font' style='color: white; text-shadow: 1px 1px 3px rgba(0,0,0,0.7);'>Acaranya telah berlangsung!</h3>";
                countdownContainer.style.display = 'block'; // Pastikan display-nya block agar h3 muncul
            }
            return; // Hentikan fungsi
        }

        // Perhitungan waktu
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Tampilkan ke HTML (tambah '0' jika angka < 10)
        if(daysEl) daysEl.innerText = days < 10 ? '0' + days : days;
        if(hoursEl) hoursEl.innerText = hours < 10 ? '0' + hours : hours;
        if(minutesEl) minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
        if(secondsEl) secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
    }

    // Jalankan fungsi setiap 1 detik
    const countdownInterval = setInterval(updateCountdown, 1000);

    // Jalankan juga sekali saat halaman dimuat
    updateCountdown();

    const copyButton = document.getElementById('copy-rekening-button');
    const rekeningNumber = document.getElementById('nomor-rekening');

    if (copyButton && rekeningNumber) {
        copyButton.addEventListener('click', function() {
            // Ambil teks nomor rekening (tanpa spasi jika ada)
            const textToCopy = rekeningNumber.innerText.replace(/\s/g, '');

            // Gunakan navigator.clipboard API
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Berhasil disalin
                const originalText = copyButton.innerHTML; // Simpan teks asli
                
                // Ubah teks tombol
                copyButton.innerHTML = '<i class="fas fa-check"></i> Berhasil disalin!';
                copyButton.classList.add('copied'); // Tambah kelas untuk ganti warna

                // Kembalikan ke teks semula setelah 2 detik
                setTimeout(() => {
                    copyButton.innerHTML = originalText;
                    copyButton.classList.remove('copied'); // Hapus kelas
                }, 2000);

            }).catch(err => {
                // Gagal menyalin
                console.error('Gagal menyalin teks: ', err);
                alert('Gagal menyalin nomor rekening.'); // Fallback
            });
        });
    }

});