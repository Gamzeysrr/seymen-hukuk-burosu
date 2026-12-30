import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Seymen Hukuk Bürosu internet sitesi ziyaretçileri için kişisel verilerin korunması aydınlatma metni.",
};

export default function KvkkPage() {
  return (
    <section className="section">
      <div className="wrap legal-copy">
        <p className="eyebrow"><span />YASAL BİLGİLENDİRME</p>
        <h1 className="section-title">KVKK Aydınlatma Metni</h1>

        <h2>Veri sorumlusu</h2>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“Kanun”) kapsamında kişisel verileriniz, veri sorumlusu olarak Seymen Hukuk Bürosu (Av. Fatma Nur Seymen ve Av. Beyza Nur Seymen) tarafından işlenir.</p>

        <h2>Hangi verileri, neden işliyoruz?</h2>
        <ul>
          <li><strong>İletişim bilgileriniz ve mesajınız:</strong> Form veya telefonla ilettiğiniz ad, e-posta, telefon ve mesaj bilgilerini ve isteğe bağlı eklediğiniz dosyaları, talebinizi değerlendirmek ve size dönüş yapmak için işleriz. Hukuki sebep, hizmet taleplerinde sözleşmenin kurulması (Kanun m. 5/2-c), diğer başvurularda meşru menfaattir (Kanun m. 5/2-f).</li>
          <li><strong>Teknik kayıtlar:</strong> IP adresi, tarayıcı bilgisi ve erişim zamanını, sitenin güvenli çalışması için meşru menfaat sebebiyle (Kanun m. 5/2-f) işleriz.</li>
        </ul>
        <p>Form verileri ve teknik kayıtlar otomatik yollarla, telefonla verdiğiniz bilgiler sizin aktarmanızla toplanır.</p>

        <h2>Kimlere aktarıyoruz?</h2>
        <p>Verileriniz, sitenin yayınlanması ve mesajların iletilmesi için barındırma ve e-posta hizmeti sağlayıcılarına (Cloudflare, Resend ve Google), hukuki yükümlülük hâlinde ise yetkili kurumlara aktarılabilir. Hizmet sağlayıcıların sunucuları yurt dışında bulunabilir.</p>

        <h2>Haklarınız</h2>
        <p>Kanun’un 11. maddesi uyarınca verilerinizin işlenip işlenmediğini, işlenme amacını ve kimlere aktarıldığını öğrenebilir; düzeltilmesini, silinmesini ve bu işlemlerin aktarılan kişilere bildirilmesini isteyebilirsiniz. Ayrıca yalnızca otomatik analizle aleyhinize çıkan sonuçlara itiraz edebilir, kanuna aykırı işleme nedeniyle uğradığınız zararın giderilmesini talep edebilirsiniz.</p>
        <p>Başvurunuzu Sakarya Mahallesi, Kıbrıs Şehitleri Caddesi, Çatak İş Merkezi, No: 9, Kat: 1, Daire: 1 Osmangazi Bursa adresine yazılı olarak veya mevzuattaki diğer yöntemlerle iletebilirsiniz; en geç otuz gün içinde yanıtlanır.</p>
        <p>Çerezler için <Link href="/gizlilik">Gizlilik ve Çerez Bilgilendirmesi</Link> sayfasına bakabilirsiniz.</p>
      </div>
    </section>
  );
}
