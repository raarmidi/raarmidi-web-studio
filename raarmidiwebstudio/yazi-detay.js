document.addEventListener("DOMContentLoaded", () => {

   
    const yaziVerileri = {
        'web-tasarim-trendleri-2024': {
            baslik: "2025'in Öne Çıkan Web Tasarım Trendleri",
            meta: "15 Mayıs 2025 • WEB TASARIM",
            gorsel: "https://cdn.pixabay.com/photo/2021/08/04/13/06/software-developer-6521720_1280.jpg",
            metin: `
                <p>2024, dijital dünyada kullanıcı deneyiminin her zamankinden daha fazla ön planda olduğu bir yıl. İşte bu yıl sıkça karşılaşacağımız ve projelerimizde dikkate almamız gereken bazı önemli trendler:</p>
                <h3>1. Karanlık Mod ve Kişiselleştirme</h3>
                <p>Kullanıcılara arayüzü kişiselleştirme imkanı sunmak, modern bir web sitesinin olmazsa olmazı haline geldi. Özellikle göz yormayan ve estetik bir görünüm sunan karanlık mod, popülerliğini koruyor.</p>
                <h3>2. 3D Elemanlar ve İllüstrasyonlar</h3>
                <p>Statik görsellerin yerini, kullanıcıyla etkileşime giren, derinlik hissi veren 3D objeler ve markaya özel illüstrasyonlar alıyor. Bu, markanın kimliğini güçlendiren ve akılda kalıcılığı artıran bir yöntem.</p>
                <blockquote>Bu trendleri uygularken sitenin performansını ve açılış hızını olumsuz etkilememeye özen göstermek kritik öneme sahiptir.</blockquote>
                <h3>3. Minimalizm ve "Brutalism" Akımı</h3>
                <p>Gereksiz her türlü görselden arındırılmış, odağı tamamen içeriğe ve tipografiye veren minimalist tasarımlar yükselişte. Cesur fontlar, net sınırlar ve ham bir estetik sunan "brutalism" akımı da niş projelerde kendine yer buluyor.</p>
            `
        },
        'kucuk-isletme-seo': {
            baslik: "Küçük İşletmeler İçin Bütçe Dostu SEO Rehberi",
            meta: "10 Mayıs 2025 • SEO",
            gorsel: "https://cdn.pixabay.com/photo/2015/05/08/14/47/seo-758264_1280.jpg",
            metin: `
            <p>Küçük işletmelerin dijital ortamda rekabet edebilmesi için SEO (Arama Motoru Optimizasyonu) artık bir seçenek değil, zorunluluk. Doğru stratejilerle, düşük bütçelerle bile arama motorlarında üst sıralara çıkmak mümkün.</p>
<h3>1. Anahtar Kelime Araştırması</h3>
<p>Hedef kitlenizin aradığı kelimeleri belirlemek, SEO çalışmalarının temelini oluşturur. Bu kelimeleri başlık, alt başlık ve metin içinde doğal bir şekilde kullanmak görünürlüğünüzü artırır.</p>
<h3>2. Mobil Uyumluluk ve Hız</h3>
<p>Mobil cihazlardan gelen trafik, masaüstünü geride bıraktı. Bu nedenle web sitenizin mobil uyumlu olması ve hızlı yüklenmesi, hem kullanıcı deneyimi hem de Google sıralaması için kritik önem taşır.</p>
<h3>3. Yerel SEO</h3>
<p>Google My Business kaydı oluşturmak, yerel anahtar kelimeler kullanmak ve müşteri yorumlarını yönetmek, küçük işletmelerin lokal aramalarda öne çıkmasını sağlar.</p>
<blockquote>SEO bir maraton gibidir, sonuçlar zamanla ortaya çıkar. Sabırlı ve istikrarlı olmak başarıya giden yoldur.</blockquote>
`
        },
        'teknoloji-secimi': {
            baslik: "Projeniz İçin Doğru Teknoloji Nasıl Seçilir?",
            meta: "05 Mayıs 2025 • YAZILIM",
            gorsel: "https://cdn.pixabay.com/photo/2024/05/02/09/16/web-development-8734249_1280.png",
            metin: `<p>Bir projede kullanılacak teknolojiyi seçmek, projenin başarısını doğrudan etkileyen kritik bir adımdır. Yanlış seçim, zaman ve maliyet kaybına yol açabilir. Doğru teknoloji seçimi için bazı temel kriterler vardır.</p>
<h3>1. Proje İhtiyaçlarını Belirleme</h3>
<p>Öncelikle projenin hedeflerini, kapsamını ve teknik gereksinimlerini netleştirmek gerekir. Bu, hangi dil, framework veya altyapının uygun olacağını anlamanın ilk adımıdır.</p>
<h3>2. Topluluk ve Destek</h3>
<p>Seçilecek teknolojinin geniş bir topluluk ve güçlü bir destek ağına sahip olması, karşılaşılan sorunların daha hızlı çözülmesini sağlar. Bu aynı zamanda uzun vadede sürdürülebilirlik anlamına gelir.</p>
<h3>3. Ölçeklenebilirlik</h3>
<p>İşiniz büyüdükçe, kullandığınız teknolojinin de sizinle birlikte büyüyebilmesi gerekir. Ölçeklenebilir çözümler, gelecekte büyük revizyonlar yapma ihtiyacını ortadan kaldırır.</p>
<blockquote>Doğru teknoloji seçimi, uzun vadede hem teknik hem de ekonomik avantaj sağlar.</blockquote>
</p>`
        }
    };

    
    const urlParams = new URLSearchParams(window.location.search);
    const yaziKey = urlParams.get('yazi');

    const secilenYazi = yaziVerileri[yaziKey];

    const yaziBasligiEl = document.getElementById('yazi-basligi');
    const yaziMetaEl = document.getElementById('yazi-meta');
    const yaziGorseliEl = document.getElementById('yazi-gorseli');
    const yaziMetniEl = document.getElementById('yazi-metni');

    if (secilenYazi && yaziBasligiEl) {
        
        document.title = `${secilenYazi.baslik} | Raarmidi Web Studio Blog`;
        yaziBasligiEl.textContent = secilenYazi.baslik;
        yaziMetaEl.textContent = secilenYazi.meta;
        yaziGorseliEl.src = secilenYazi.gorsel;
        yaziGorseliEl.alt = secilenYazi.baslik;
        yaziMetniEl.innerHTML = secilenYazi.metin;
    } else if(yaziBasligiEl) {
       
        yaziBasligiEl.textContent = "Yazı Bulunamadı";
        yaziMetniEl.innerHTML = `<p>Aradığınız yazıya ulaşılamadı. <a href="blog.html">Tüm yazılara göz atmak için tıklayın.</a></p>`;
    }
});