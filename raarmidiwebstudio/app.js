
document.addEventListener("DOMContentLoaded", () => {
    
   
    
   const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = '<i class="bi bi-sun-fill"></i>';
    const moonIcon = '<i class="bi bi-moon-fill"></i>';

    // Sayfa yüklendiğinde kullanıcının önceki seçimini veya sistem tercihini kontrol et
    const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : 
                         (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = sunIcon;
    }

    // Butona tıklandığında temayı değiştir
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            let theme = 'light';
            if (document.body.classList.contains('dark-mode')) {
                theme = 'dark';
                themeToggleBtn.innerHTML = sunIcon;
            } else {
                themeToggleBtn.innerHTML = moonIcon;
            }
            // Kullanıcının seçimini hafızaya kaydet
            localStorage.setItem('theme', theme);
        });
    }
    const logo = document.getElementById('logo-text');
    if (logo) {
        const originalText = logo.innerText;
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
        let interval = null;

        logo.addEventListener('mouseover', () => {
            let iteration = 0;
            
            clearInterval(interval); 
            
            interval = setInterval(() => {
                logo.innerText = originalText
                    .split("")
                    .map((letter, index) => {
                       
                        if(index < iteration) {
                            return originalText[index];
                        }
                        
                        if(originalText[index] === ' ') {
                            return ' ';
                        }
                        
                        return letters[Math.floor(Math.random() * letters.length)]
                    })
                    .join("");
                
                
                if(iteration >= originalText.length){ 
                    clearInterval(interval);
                }
                
                
                iteration += 1 / 3;
            }, 30); 
        });

      
        logo.addEventListener('mouseout', () => {
            clearInterval(interval);
            logo.innerText = originalText;
        });
    }
    
    if (!window.gsap || !window.Swiper) {
        console.error("Hata: Gerekli kütüphanelerden biri (GSAP veya SwiperJS) yüklenemedi. Lütfen HTML dosyasındaki script etiketlerini kontrol edin.");
        return; 
    }

  
    gsap.registerPlugin(ScrollTrigger);

   
    // 1. GİRİŞ ANİMASYONU 
    
    const heroTimeline = gsap.timeline({ delay: 0.2 });
    heroTimeline.to('.hero-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
              .to('.animated-divider', { scaleX: 1, duration: 0.8, ease: 'power2.out' }, "-=0.5")
              .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
              .to('.hero .btn', { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");

   

              
    // 2. GENEL KAYDIRMA ANİMASYONLARI 
  
    const animatedElements = document.querySelectorAll('[data-anim="fade-up"]');
    animatedElements.forEach(el => {
        const delay = el.dataset.animDelay || 0;
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: parseFloat(delay),
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    });

    // app.js -> Mevcut paralaks kodunu silip, bunu yapıştır

// ===================================================================
// İŞLEV X: GÖRSEL PARALAKS EFEKTİ (Düzeltilmiş ve Çalışan Versiyon)
// ===================================================================
const parallaxWrapper = document.querySelector('.why-us-image-wrapper');
if (parallaxWrapper) {
    const parallaxImage = parallaxWrapper.querySelector('img');

    // Animasyonu başlat
    gsap.fromTo(parallaxImage, 
        { 
            y: "-10%" // Başlangıçta %10 aşağıda başlasın
        }, 
        {
            y: "10%", // Bitişte %10 yukarıda olsun
            ease: "none",
            scrollTrigger: {
                trigger: parallaxWrapper, // Sarmalayıcıyı tetikleyici olarak kullan
                scrub: 1, // Kaydırmayı 1 saniyelik bir gecikmeyle takip et (daha yumuşak)
                // markers: true // Hata ayıklama için bu satırı açabilirsin
            }
        }
    );
}
    
    // 3. SAYI SAYACI ANİMASYONU
    
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const targetValue = parseInt(counter.dataset.target, 10);
        let countObject = { value: 0 }; 

        gsap.to(countObject, {
            value: targetValue,
            duration: 2,
            ease: "power1.out",
            scrollTrigger: {
                trigger: counter,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            onUpdate: () => {
               
                counter.textContent = Math.ceil(countObject.value).toLocaleString('tr-TR');
            }
        });
    });

    
    // 4. MÜŞTERİ YORUMLARI SLIDER'I (SwiperJS)

    new Swiper('.testimonials-slider', {
        loop: true,
        autoplay: {
            delay: 5000, 
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });

    
    // 5. 'BAŞA DÖN' BUTONU İŞLEVSELLİĞİ
    
    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
        
        const toggleBackToTop = () => {
            if (window.scrollY > 200) { 
                backToTopButton.classList.add('active');
            } else {
                backToTopButton.classList.remove('active');
            }
        };

        
        window.addEventListener('scroll', toggleBackToTop);

        
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


// İŞLEV 7: PORTFOLYO FİLTRELEME 

const portfolioGrid = document.querySelector('.portfolio-grid');
if (portfolioGrid) {
   
    const initIsotope = () => {
        const iso = new Isotope(portfolioGrid, {
            itemSelector: '.portfolio-grid-item',
            layoutMode: 'fitRows',
            percentPosition: true,
            transitionDuration: '0.6s'
        });

        
        gsap.to(portfolioGrid, { opacity: 1, visibility: 'visible', duration: 0.5 });

        
        const filterButtons = document.querySelectorAll('.portfolio-filters button');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });
            });
        });
    };
    
    
    window.addEventListener('load', initIsotope);
}// app.js -> DOMContentLoaded'in en altına, kapanıştan önce ekle

    // ===================================================================
    // İŞLEV 10: ÇEREZ ONAY BANNER'I YÖNETİMİ
    // ===================================================================
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAcceptBtn = document.getElementById('cookie-accept-btn');

    // Kullanıcının daha önce çerezleri kabul edip etmediğini kontrol et
    const cookiesAccepted = localStorage.getItem('cookies_accepted');

    if (cookieBanner && cookieAcceptBtn && !cookiesAccepted) {
        // Eğer daha önce kabul etmediyse, banner'ı göster
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 2000); // Sayfa açıldıktan 2 saniye sonra göster (daha az rahatsız edici)

        // "Kabul Et" butonuna tıklandığında
        cookieAcceptBtn.addEventListener('click', () => {
            // Banner'ı gizle
            cookieBanner.classList.remove('show');

            // Kullanıcının tercihini hafızaya kaydet
            localStorage.setItem('cookies_accepted', 'true');
        });
    }
// app.js -> Mevcut initAIChat fonksiyonunu silip, bunu yapıştır

// ===================================================================
// İŞLEV 11: YAPAY ZEKA SOHBET ARAYÜZÜ YÖNETİMİ (GÜVENLİ VERSİYON)
// ===================================================================
try {
    const chatContainer = document.getElementById('ai-chat-container');
    const toggleBtn = document.getElementById('chat-toggle-btn');
    const closeBtn = document.getElementById('chat-close-btn');
    const chatWindow = document.getElementById('chat-window');
    
    // Gerekli HTML elemanlarının hepsi var mı diye kontrol et
    if (chatContainer && toggleBtn && closeBtn && chatWindow) {

        // Sohbeti açma
        toggleBtn.addEventListener('click', () => {
            console.log("Sohbet butonu tıklandı!"); // Konsolda bu mesajı görüyor musun?
            chatWindow.classList.add('open');
        });

        // Sohbeti kapatma
        closeBtn.addEventListener('click', () => {
            chatWindow.classList.remove('open');
        });

        // Diğer sohbet mantığı (form gönderme vb.) daha sonra eklenecek.
        // Önce görünürlüğü çözelim.
        
    } else {
        console.warn("Sohbet arayüzü için gerekli HTML elemanları bulunamadı.");
    }

} catch (error) {
    console.error("Sohbet arayüzü başlatılırken bir hata oluştu:", error);
}

// app.js -> Mevcut sohbet kodunu silip, bununla değiştir

// ===================================================================
// İŞLEV 11: YAPAY ZEKA SOHBET ARAYÜZÜ (BACKEND BAĞLANTISI İLE)
// ===================================================================
const toggleBtn = document.getElementById('chat-toggle-btn');
const closeBtn = document.getElementById('chat-close-btn');
const chatWindow = document.getElementById('chat-window');
const messagesEl = document.getElementById('chat-messages');
const formEl = document.getElementById('chat-form');
const inputEl = document.getElementById('chat-input');

// Gerekli elemanlar var mı diye kontrol et
if (toggleBtn && closeBtn && chatWindow && messagesEl && formEl && inputEl) {

    let conversationHistory = []; // Sohbet geçmişini saklamak için

    // Sohbeti açma
    toggleBtn.addEventListener('click', () => {
        chatWindow.classList.add('is-open');
        toggleBtn.classList.add('is-hidden');
        // Pencere açıldığında, eğer hiç mesaj yoksa, başlangıç mesajını ekle
        if (messagesEl.children.length === 0) {
            addMessage("Merhaba! Ben Raarmidi'nin dijital asistanıyım. Size nasıl yardımcı olabilirim?", "assistant");
        }
    });

    // Sohbeti kapatma
    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('is-open');
        toggleBtn.classList.remove('is-hidden');
    });

    // Form gönderildiğinde (BU BÖLÜM GEMINI'YE BAĞLANIYOR)
    formEl.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = inputEl.value.trim();
        if (userMessage === '') return;

        // 1. Kullanıcının mesajını ekrana ekle
        addMessage(userMessage, 'user');
        inputEl.value = '';
        inputEl.focus();

        // 2. Sohbet geçmişine kullanıcının mesajını ekle
        conversationHistory.push({ role: 'user', parts: [{ text: userMessage }] });
        
        // 3. "Asistan yazıyor..." animasyonunu göster
        const typingIndicator = addMessage('<div class="typing-indicator"><span></span><span></span><span></span></div>', 'assistant', true);
        
        try {
            // 4. Backend'deki Python fonksiyonuna istek gönder
            const response = await fetch('/.netlify/functions/gemini-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    history: conversationHistory 
                })
            });
            
            // Cevabı işle
            const data = await response.json();

            // Eğer backend bir hata döndürdüyse (örn: API anahtarı yanlış)
            if (!response.ok) {
                throw new Error(data.error || 'API sunucusundan bir hata döndü.');
            }

            const aiReply = data.reply;

            // 5. "Yazıyor..." animasyonunu kaldır
            typingIndicator.remove();
            
            // 6. Gemini'nin cevabını ekrana ekle
            addMessage(aiReply, 'assistant');

            // 7. Sohbet geçmişine Gemini'nin cevabını ekle
            conversationHistory.push({ role: 'model', parts: [{ text: aiReply }] });

        } catch (error) {
            // Bir hata oluşursa...
            typingIndicator.remove();
            addMessage('Üzgünüm, bir sorun oluştu. Lütfen daha sonra tekrar deneyin veya doğrudan bizimle iletişime geçin.', 'assistant-error');
            console.error('Sohbet hatası:', error);
        }
    });

    // Ekrana yeni mesaj ekleyen yardımcı fonksiyon
    function addMessage(text, sender, isHtml = false) {
        const messageEl = document.createElement('div');
        messageEl.classList.add('chat-message', `message-${sender}`);
        
        if (isHtml) {
            messageEl.innerHTML = text; // "Yazıyor..." animasyonu gibi HTML içerikler için
        } else {
            messageEl.textContent = text; // Güvenlik için kullanıcı ve AI mesajlarını metin olarak ekle
        }
        
        messagesEl.appendChild(messageEl);
        messagesEl.scrollTop = messagesEl.scrollHeight; // Otomatik olarak en alta kaydır
        return messageEl;
    }

} else {
    console.error("Sohbet arayüzü elemanları HTML'de tam olarak bulunamadı. Lütfen tüm ID'leri kontrol edin.");
}
});