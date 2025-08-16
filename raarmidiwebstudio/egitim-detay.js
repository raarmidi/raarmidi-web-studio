document.addEventListener("DOMContentLoaded", () => {

    const egitimVerileri = {
        'html': {
            baslik: "HTML5: Web'in Temelleri",
            altBaslik: "Web geliştirmenin başlangıç noktası olan HTML'i, en güncel ve en doğru pratiklerle öğrenin.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Eğitimde Neler Öğreneceksiniz?</h3>
                <p>Bu bire bir eğitim, size web sayfalarının temel iskeletini nasıl oluşturacağınızı, içerikleri nasıl anlamlandıracağınızı ve modern web standartlarına uygun kod yazmayı öğretecektir.</p>
                <ul>
                    <li>HTML etiketlerinin doğru ve semantik kullanımı</li>
                    <li>Formlar, tablolar ve medya etiketleri</li>
                    <li>SEO dostu HTML yapısı oluşturma</li>
                    <li>HTML5'in yeni özellikleri ve en iyi pratikler</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Kimler İçin Uygun?</h3>
                <p>Web geliştirmeye sıfırdan başlamak isteyen veya HTML bilgisini tazelemek ve güçlendirmek isteyen herkes için idealdir.</p>
            `
        },
        'css': {
            baslik: "CSS3: Modern Web Tasarımı",
            altBaslik: "Web sitelerinize hayat veren stil kurallarını, modern teknikler ve animasyonlarla öğrenin.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Eğitimde Neler Öğreneceksiniz?</h3>
                <p>Bu eğitimde, statik bir HTML sayfasını nasıl canlı, dinamik ve estetik bir tasarıma dönüştüreceğinizi öğreneceksiniz. Flexbox ve Grid gibi modern layout sistemlerine hakim olacaksınız.</p>
                <ul>
                    <li>Renkler, fontlar ve kutu modeli (box model)</li>
                    <li>Flexbox ve Grid ile karmaşık tasarımlar oluşturma</li>
                    <li>Responsive (Mobil Uyumlu) tasarım teknikleri</li>
                    <li>Transition ve Keyframe animasyonları ile interaktiflik katma</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Kimler İçin Uygun?</h3>
                <p>Temel HTML bilgisine sahip olan ve tasarımlarını bir sonraki seviyeye taşımak isteyenler için tasarlanmıştır.</p>
            `
        },
        'bootstrap': {
            baslik: "Bootstrap 5: Hızlı ve Profesyonel Tasarım",
            altBaslik: "Endüstri standardı bir framework ile projelerinizi haftalar yerine günler içinde hayata geçirin.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Eğitimde Neler Öğreneceksiniz?</h3>
                <p>Bootstrap'in güçlü grid sistemi ve hazır bileşenleri sayesinde, mobil uyumlu ve profesyonel görünümlü web sitelerini çok hızlı bir şekilde nasıl oluşturabileceğinizi öğreneceksiniz.</p>
                <ul>
                    <li>Bootstrap grid sisteminin derinlemesine anlaşılması</li>
                    <li>Navbar, kartlar, formlar gibi hazır bileşenlerin kullanımı ve özelleştirilmesi</li>
                    <li>Utility sınıfları ile hızlı stil düzenlemeleri yapma</li>
                    <li>Bootstrap'in JavaScript bileşenlerini (modal, dropdown vb.) kullanma</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Kimler İçin Uygun?</h3>
                <p>HTML ve CSS bilgisi olan, ancak projelerini daha verimli ve standartlara uygun bir şekilde geliştirmek isteyenler için mükemmel bir adımdır.</p>
            `
        },
        'js': {
            baslik: "JavaScript: İnteraktifliğin Gücü",
            altBaslik: "Web sitelerinizi statik olmaktan çıkarıp, kullanıcıyla etkileşime geçen dinamik uygulamalara dönüştürün.",
            aciklama: `
                <h3 class="fw-bold mb-3">Bu Eğitimde Neler Öğreneceksiniz?</h3>
                <p>Bu eğitim, programlamanın temellerinden başlayarak, JavaScript'in web'deki gücünü nasıl kullanacağınızı pratik örneklerle öğretir.</p>
                <ul>
                    <li>Değişkenler, döngüler ve koşullu ifadeler gibi temel programlama kavramları</li>
                    <li>DOM manipülasyonu ile HTML ve CSS'i dinamik olarak değiştirme</li>
                    <li>Olay dinleyicileri (event listeners) ile kullanıcı etkileşimlerini yakalama</li>
                    <li>API'lerden veri çekme (fetch) ve sayfa üzerinde gösterme</li>
                </ul>
                <h3 class="fw-bold mt-4 mb-3">Kimler İçin Uygun?</h3>
                <p>Programlama dünyasına adım atmak veya mevcut frontend bilgisine dinamizm katmak isteyen herkes için temel bir eğitimdir.</p>
            `
        },
    

    'paket': {
        baslik: "Web Uzmanlığı Eğitim Paketi",
        altBaslik: "HTML, CSS, Bootstrap ve JavaScript eğitimlerinin tamamını içeren bu kapsamlı paketle sıfırdan uzmanlığa adım atın.",
        aciklama: `
            <h3 class="fw-bold mb-3">Neden Bu Paket?</h3>
            <p>Tek tek eğitim almak yerine, tüm temel frontend teknolojilerini bir arada, bütünleşik bir müfredatla öğrenmek, size hem zaman hem de maliyet avantajı sağlar. Bu paket, sizi modern web geliştirme dünyasına tam donanımlı bir şekilde hazırlamak için tasarlanmıştır.</p>
            <h3 class="fw-bold mt-4 mb-3">Paket İçeriği:</h3>
            <ul>
                <li><strong>HTML5: Web'in Temelleri:</strong> Web sayfalarının sağlam ve semantik iskeletini oluşturmayı öğreneceksiniz.</li>
                <li><strong>CSS3: Modern Web Tasarımı:</strong> Flexbox, Grid ve animasyonlar gibi modern tekniklerle etkileyici tasarımlar yapacaksınız.</li>
                <li><strong>Bootstrap 5: Hızlı ve Profesyonel Tasarım:</strong> Endüstri standardı bir framework ile projelerinizi rekor sürede tamamlayacaksınız.</li>
                <li><strong>JavaScript: İnteraktifliğin Gücü:</strong> Web sitelerinizi dinamik ve kullanıcıyla etkileşim kuran uygulamalara dönüştüreceksiniz.</li>
            </ul>
            <h3 class="fw-bold mt-4 mb-3">Kimler İçin Uygun?</h3>
            <p>Kariyerine web geliştirici olarak başlamak veya mevcut bilgilerini bir araya getirerek "Full-Stack" olma yolunda ilk adımı atmak isteyen herkes için mükemmel bir başlangıç noktasıdır.</p>
        `
    }
};

    
    const urlParams = new URLSearchParams(window.location.search);
    const egitimKey = urlParams.get('egitim') || 'html'; 

    const secilenEgitim = egitimVerileri[egitimKey];

   
    const egitimBasligiEl = document.getElementById('egitim-basligi');
    const egitimAltbasligiEl = document.getElementById('egitim-altbasligi');
    const egitimDetayAciklamasiEl = document.getElementById('egitim-detay-aciklamasi');
    const formEgitimAdiEl = document.getElementById('form-egitim-adi');

    if (secilenEgitim && egitimBasligiEl) {
        document.title = `${secilenEgitim.baslik} | Raarmidi Web Studio`;
        egitimBasligiEl.textContent = secilenEgitim.baslik;
        egitimAltbasligiEl.textContent = secilenEgitim.altBaslik;
        egitimDetayAciklamasiEl.innerHTML = secilenEgitim.aciklama;
        if (formEgitimAdiEl) {
            formEgitimAdiEl.value = secilenEgitim.baslik;
        }
    }

    
    const form = document.getElementById('basvuru-formu');
    const formDurum = document.getElementById('form-durum');

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            const data = new FormData(form);
            const action = event.target.action;
            const submitButton = form.querySelector('button[type="submit"]');

            submitButton.disabled = true;
            submitButton.textContent = 'Gönderiliyor...';
            
            fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
            .then(response => {
                if (response.ok) {
                    formDurum.innerHTML = `
                        <div class="form-message success">
                            <svg class="success-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                                <circle class="success-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                                <path class="success-checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                            </svg>
                            <div><strong>Başvurunuz Alındı!</strong> En kısa sürede size geri dönüş yapacağız.</div>
                        </div>
                    `;
                    form.reset();
                } else {
                    return response.json().then(data => {
                        let errorMessage = "Bir hata oluştu.";
                        if (data && data.errors) { errorMessage = data.errors.map(error => error.message).join(", "); }
                        throw new Error(errorMessage);
                    })
                }
            }).catch(error => {
                formDurum.innerHTML = `<div class="form-message error"><i class="bi bi-exclamation-triangle-fill"></i><div><strong>Hata!</strong> ${error.message}</div></div>`;
            }).finally(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'Başvuruyu Gönder';
            });
        });
    }

});