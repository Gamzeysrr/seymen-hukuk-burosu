import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gizlilik ve Çerez Bilgilendirmesi",
  description: "Seymen Hukuk Bürosu internet sitesinin gizlilik, çerez ve üçüncü taraf hizmet bilgilendirmesi.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap legal-copy">
        <p className="eyebrow"><span />YASAL BİLGİLENDİRME</p>
        <h1 className="section-title">Gizlilik ve Çerez Bilgilendirmesi</h1>
        <p>Bu sayfa, internet sitemizi kullanırken gizliliğinizin nasıl korunduğunu açıklar. Kişisel verilerinizin işlenmesine ve haklarınıza ilişkin ayrıntılar <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’nde yer alır.</p>

        <h2>Siteyi ziyaret ettiğinizde</h2>
        <p>Siteyi üye olmadan ve bilgi vermeden gezebilirsiniz. Sitenin güvenli biçimde sunulması için barındırma hizmeti sağlayıcımız Cloudflare, IP adresi, tarayıcı bilgisi ve erişim zamanı gibi teknik kayıtları işleyebilir.</p>

        <h2>Çerezler</h2>
        <p>Sitemiz kendi çerezini kullanmaz; ziyaretçi ölçümü, reklam veya sosyal medya takip aracı içermez. İleride böyle bir araç eklenirse bu sayfa önceden güncellenir ve gerekli hâllerde onayınız istenir.</p>

        <h2>Google Haritalar</h2>
        <p>İletişim sayfamızda büromuzun konumunu göstermek için Google Haritalar kullanılır. Harita yüklendiğinde tarayıcınız Google sunucularına bağlanır; Google, IP adresiniz gibi bilgileri işleyebilir ve çerez kullanabilir. Bu işlemler Google’ın kendi gizlilik politikasına tabidir. Çerezleri tarayıcınızın ayarlarından silebilir veya engelleyebilirsiniz.</p>

        <h2>İletişim formu</h2>
        <p>Formda paylaştığınız ad, e-posta, telefon ve mesaj bilgileri ile eklediğiniz dosyalar yalnızca talebinizi değerlendirmek ve size dönüş yapmak için kullanılır. Mesajlar ve dosyalar, e-posta hizmeti sağlayıcıları aracılığıyla büromuza iletilir. Lütfen form üzerinden hassas veya gizli nitelikte hukuki bilgi paylaşmayın.</p>
        <p>Form göndermek veya bizimle iletişime geçmek, tek başına avukat–müvekkil ilişkisi kurmaz.</p>

        <h2>Dış bağlantılar</h2>
        <p>Sitemizdeki yol tarifi bağlantısı gibi bazı bağlantılar sizi başka sitelere yönlendirir. Bu sitelerin gizlilik uygulamalarından ilgili siteler sorumludur.</p>

        <h2>Değişiklikler ve iletişim</h2>
        <p>Bu metin gerektiğinde güncellenebilir; güncel hâli her zaman bu sayfada yayımlanır. Sorularınız için <Link href="/iletisim">İletişim</Link> sayfamızdaki bilgilerden bize ulaşabilirsiniz.</p>
      </div>
    </section>
  );
}
