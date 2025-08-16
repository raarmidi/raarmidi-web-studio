document.addEventListener("DOMContentLoaded", () => {


    const hizmetVerileri = {
        'web-tasarim': {
            baslik: "Kurumsal Web Tasarım & Geliştirme",
            altBaslik: "Dijital dünyadaki en güçlü vitrininizi, modern ve kullanıcı odaklı bir yaklaşımla inşa ediyoruz.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Hizmet Neleri Kapsar?</h3>
                <p>Başarılı bir web sitesi, sadece güzel bir tasarımdan çok daha fazlasıdır. Markanızın hedeflerini, hedef kitlenizin beklentilerini ve en son teknolojiyi bir araya getiren bir strateji gerektirir. Biz, bu üç temel üzerine odaklanıyoruz:</p>
                <ul>
                    <li><strong>Strateji ve Planlama:</strong> Hedeflerinizi anlayarak projenizin yol haritasını çiziyoruz.</li>
                    <li><strong>UI/UX Tasarım:</strong> Kullanıcıların sitenizde keyifli ve kolay bir deneyim yaşamasını sağlayan modern arayüzler tasarlıyoruz.</li>
                    <li><strong>Mobil Uyumlu Geliştirme:</strong> Sitenizin tüm cihazlarda (telefon, tablet, masaüstü) kusursuz çalışmasını sağlıyoruz.</li>
                    <li><strong>Performans Optimizasyonu:</strong> Hızlı açılan sayfalarla hem kullanıcı memnuniyetini hem de SEO puanınızı artırıyoruz.</li>
                    <li><strong>Yönetim Paneli Entegrasyonu:</strong> Sitenizin içeriğini kolayca güncelleyebileceğiniz (WordPress, Strapi veya özel) bir yönetim paneli kuruyoruz.</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Neden Önemli?</h3>
                <p>Web siteniz, potansiyel müşterilerinizin sizinle tanıştığı ilk yerdir. Profesyonel, hızlı ve güvenilir bir site, marka imajınızı güçlendirir ve size yeni iş fırsatları yaratır.</p>
            `
        },
        'ozel-yazilim': {
            baslik: "Özel Yazılım & Otomasyon",
            altBaslik: "Tekrarlayan ve zaman alan işlerinizi, size özel geliştirdiğimiz yazılımlarla otomatize ediyoruz.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Hizmet Neleri Kapsar?</h3>
                <p>Standart yazılımların yetersiz kaldığı noktada, işletmenizin benzersiz ihtiyaçlarına yönelik çözümler üretiyoruz. Verimliliğinizi artırmak ve maliyetlerinizi düşürmek için yanınızdayız.</p>
                <ul>
                    <li><strong>İhtiyaç Analizi:</strong> İş akışlarınızı detaylıca analiz ederek otomasyon fırsatlarını belirliyoruz.</li>
                    <li><strong>Özel CRM/ERP Sistemleri:</strong> Müşteri ve kaynak yönetiminizi tek bir yerden yapmanızı sağlayan platformlar geliştiriyoruz.</li>
                    <li><strong>API Entegrasyonları:</strong> Kullandığınız farklı yazılımların (muhasebe, e-ticaret vb.) birbiriyle konuşmasını sağlıyoruz.</li>
                    <li><strong>Raporlama Panelleri:</strong> İşletmenizle ilgili önemli verileri anlık olarak takip edebileceğiniz size özel paneller tasarlıyoruz.</li>
                    <li><strong>Ölçeklenebilir Mimari:</strong> Yazılımınızın, işletmeniz büyüdükçe ihtiyaçlarınıza cevap verebilecek esnek bir yapıda olmasını sağlıyoruz.</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Size Ne Kazandırır?</h3>
                <p>Özel yazılımlar, manuel işlemlere harcanan zamanı ortadan kaldırır, insan hatası riskini azaltır ve çalışanlarınızın daha stratejik işlere odaklanmasını sağlar.</p>
            `
        },
        'seo': {
            baslik: "Teknik SEO & Optimizasyon",
            altBaslik: "Potansiyel müşterilerinizin sizi Google'da bulabilmesi için web sitenizin teknik temelini sağlamlaştırıyoruz.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Hizmet Neleri Kapsar?</h3>
                <p>Arama motoru optimizasyonu, sadece anahtar kelimelerden ibaret değildir. Başarı, sitenizin teknik altyapısının ne kadar sağlam olduğuyla başlar.</p>
                <ul>
                    <li><strong>Teknik Site Analizi:</strong> Sitenizin hızını, mobil uyumunu ve taranabilirliğini etkileyen tüm teknik sorunları tespit ediyoruz.</li>
                    <li><strong>Hız Optimizasyonu:</strong> Görsel sıkıştırma, kod minimizasyonu ve önbellekleme (caching) teknikleriyle sayfa açılış hızınızı artırıyoruz.</li>
                    <li><strong>Yapısal Veri (Schema) Entegrasyonu:</strong> Google'ın sitenizin içeriğini daha iyi anlamasını ve arama sonuçlarında zengin snippet'ler göstermesini sağlıyoruz.</li>
                    <li><strong>Site Haritası ve Robots.txt Yönetimi:</strong> Arama motoru botlarının sitenizi en verimli şekilde taraması için gerekli yönlendirmeleri yapıyoruz.</li>
                    <li><strong>Sürekli İzleme ve Raporlama:</strong> Sitenizin SEO performansını düzenli olarak takip ediyor ve size anlaşılır raporlar sunuyoruz.</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Neden Yatırım Yapmalısınız?</h3>
                <p>Organik trafik, en değerli ve en sürdürülebilir müşteri kazanma kanalıdır. Sağlam bir teknik SEO, bu kanalın kapılarını sizin için aralar.</p>
            `
        }
      
    };

   
    const urlParams = new URLSearchParams(window.location.search);
    const hizmetKey = urlParams.get('hizmet');

    
    const secilenHizmet = hizmetVerileri[hizmetKey];

    
    const hizmetBasligiEl = document.getElementById('hizmet-basligi');
    const hizmetAltbasligiEl = document.getElementById('hizmet-altbasligi');
    const hizmetDetayAciklamasiEl = document.getElementById('hizmet-detay-aciklamasi');
    const formHizmetAdiEl = document.getElementById('form-hizmet-adi');

    if (secilenHizmet && hizmetBasligiEl) {
        
        document.title = `${secilenHizmet.baslik} | Raarmidi Web Studio`;
        hizmetBasligiEl.textContent = secilenHizmet.baslik;
        hizmetAltbasligiEl.textContent = secilenHizmet.altBaslik;
        hizmetDetayAciklamasiEl.innerHTML = secilenHizmet.aciklama;
        
        
        if (formHizmetAdiEl) {
            formHizmetAdiEl.value = secilenHizmet.baslik;
        }

    } else if (hizmetBasligiEl) {
        
        hizmetBasligiEl.textContent = "Hizmet Bulunamadı";
        hizmetAltbasligiEl.textContent = "Lütfen ana sayfadan bir hizmet seçerek tekrar deneyin.";
        hizmetDetayAciklamasiEl.innerHTML = `<p>Aradığınız hizmet detay sayfasına ulaşılamadı. <a href="index.html">Ana sayfaya dönmek için tıklayın.</a></p>`;
    }
    
    const form = document.getElementById('teklif-formu');
    const formDurum = document.getElementById('form-durum');

    if (form) {
        form.addEventListener("submit", function(event) {
            
            event.preventDefault();

            const data = new FormData(form);
            const action = event.target.action;
            const submitButton = form.querySelector('button[type="submit"]');

           
            submitButton.disabled = true;
            submitButton.textContent = 'Gönderiliyor...';
            
            fetch(action, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                 
                    formDurum.innerHTML = `
                        <div class="form-message success">
                            <svg class="success-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                                <circle class="success-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                                <path class="success-checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                            </svg>
                            <div>
                                <strong>Teşekkürler!</strong> Mesajınız başarıyla gönderildi. En kısa sürede size geri dönüş yapacağız.
                            </div>
                        </div>
                    `;
                    form.reset(); 
                } else {
                    
                    return response.json().then(data => {
                        let errorMessage = "Bir hata oluştu. Lütfen daha sonra tekrar deneyin.";
                        if (data && data.errors) {
                            errorMessage = data.errors.map(error => error.message).join(", ");
                        }
                        throw new Error(errorMessage);
                    })
                }
            }).catch(error => {
                
                formDurum.innerHTML = `
                    <div class="form-message error">
                        <i class="bi bi-exclamation-triangle-fill"></i>
                        <div><strong>Hata!</strong> ${error.message}</div>
                    </div>
                `;
            }).finally(() => {
                
                submitButton.disabled = false;
                submitButton.textContent = 'Teklifi Gönder';
            });
        });
    }

}); 
