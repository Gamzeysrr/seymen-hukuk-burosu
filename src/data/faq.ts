// Yanıtlar kurucu ortaklar tarafından onaylanmıştır. Süre ve şart içeren yanıtlar mevzuat değiştikçe gözden geçirilmelidir.
export const faqGroups = [
  { id: "genel", title: "Genel", items: [
    { question: "İlk görüşmeye gelirken hangi belgeleri getirmeliyim?", answer: "Konuyla ilgili elinizdeki sözleşme, yazışma, tebligat ve resmî belgeleri getirmeniz yeterlidir. Tebligat aldıysanız zarfını da saklayın; tebliğ tarihi, sürelerin hesaplanması için önemlidir." },
    { question: "Avukata vekâletname nasıl verilir?", answer: "Kimlik belgenizle bir notere giderek vekâletname çıkarabilirsiniz. Avukatın adı, barosu ve kimlik ya da sicil bilgileri gerekir; bunları size önceden iletiriz. Boşanma gibi bazı işlemler için özel yetki ve fotoğraf istenir. Yurt dışındaysanız Türk konsolosluğuna başvurabilirsiniz." },
    { question: "Avukatlık ücreti nasıl belirlenir?", answer: "Ücret; işin niteliğine, kapsamına ve gerektirdiği emeğe göre avukatla müvekkil arasında kararlaştırılır. Türkiye Barolar Birliği’nin her yıl yenilenen asgari ücret tarifesinin altında ücret belirlenemez. Harç ve bilirkişi ücreti gibi yargılama giderleri avukatlık ücretinden ayrıdır." },
  ] },
  { id: "is-hukuku", title: "İş Hukuku", items: [
    { question: "Kıdem tazminatına kimler hak kazanır?", answer: "Kural olarak aynı işverene bağlı en az bir yıl çalışmış olmak ve işten ayrılışın kanunda sayılan nedenlerden birine dayanması gerekir. Kendi isteğiyle istifa eden işçi genellikle kıdem tazminatı alamaz. Haklı nedenle fesih, askerlik ve emeklilik gibi durumlarda ise bu hak doğabilir." },
    { question: "İşe iade davası için süre var mı?", answer: "Evet. Fesih bildiriminin size ulaşmasından itibaren bir ay içinde arabulucuya başvurmanız gerekir. Anlaşma olmazsa son tutanak tarihinden itibaren iki hafta içinde dava açılır. Ayrıca kural olarak iş yerinde en az 30 işçi çalışması, en az altı aylık kıdem ve belirsiz süreli sözleşme aranır." },
  ] },
  { id: "aile-hukuku", title: "Aile Hukuku", items: [
    { question: "Anlaşmalı boşanmanın şartları nelerdir?", answer: "Evliliğin en az bir yıl sürmüş olması ve eşlerin birlikte başvurması ya da birinin diğerinin davasını kabul etmesi gerekir. Eşler, boşanmanın mali sonuçları ve çocukların durumu konusunda anlaşmalıdır. Hâkim tarafları bizzat dinler ve anlaşmayı uygun bulursa boşanmaya karar verir." },
    { question: "Velayet neye göre belirlenir?", answer: "Temel ölçüt çocuğun üstün yararıdır. Hâkim; çocuğun yaşını, eğitimini, sağlığını, ebeveynleriyle ilişkisini ve yaşam koşullarını birlikte değerlendirir. Yeterli olgunluktaki çocuğun görüşü de alınır. Koşullar değişirse velayetin yeniden düzenlenmesi istenebilir." },
  ] },
  { id: "gayrimenkul-hukuku", title: "Gayrimenkul Hukuku", items: [
    { question: "Kiracı hangi durumlarda tahliye edilebilir?", answer: "Kiracı ancak kanunda sayılan nedenlerle tahliye edilebilir. Kiranın ödenmemesi, ev sahibinin konut ihtiyacı, geçerli bir yazılı tahliye taahhüdü ve on yıllık uzama süresinin dolması bunlardandır. Her nedenin süresi ve bildirim şartı farklıdır. Tahliye davasından önce kural olarak arabulucuya başvurmak zorunludur." },
    { question: "Tapu devrinden önce neler kontrol edilmelidir?", answer: "Tapu kaydında ipotek, haciz, şerh veya intifa hakkı bulunup bulunmadığına bakılmalıdır. Satıcının malik ya da yetkili temsilci olduğu, taşınmazın imar durumu, yapı kullanma izni ve varsa kiracısı da kontrol edilmelidir. Ödeme, devirle güvenli biçimde eşleştirilmelidir." },
  ] },
  { id: "icra-ve-iflas-hukuku", title: "İcra ve İflas Hukuku", items: [
    { question: "Ödeme emri gelince ne yapmalıyım?", answer: "Önce tebliğ tarihini not edin ve zarfı saklayın; süreler bu tarihten itibaren işler. Alacaklıyı, tutarı ve takibin türünü kontrol edin. Borcun tamamına veya bir kısmına itirazınız varsa süreyi kaçırmamanız önemlidir. Aksi hâlde takip kesinleşebilir ve haciz aşamasına geçilebilir." },
    { question: "Ödeme emrine nasıl itiraz edilir?", answer: "Genel haciz yoluyla ilamsız takipte, tebliğden itibaren yedi gün içinde icra dairesine dilekçeyle veya sözlü olarak itiraz edilir. Süresinde yapılan itiraz takibi durdurur. Çek ve senede dayalı takiplerde ise süre beş gündür ve itiraz icra mahkemesine yapılır." },
  ] },
  { id: "ceza-hukuku", title: "Ceza Hukuku", items: [
    { question: "İfadeye çağrıldığımda avukat bulundurabilir miyim?", answer: "Evet. Şüpheli, soruşturmanın her aşamasında avukat yardımından yararlanabilir ve ifade sırasında avukatını yanında bulundurabilir. Avukat seçebilecek durumda değilse barodan görevlendirme isteyebilir. Şüphelinin, kendisine yöneltilen suçlama hakkında susma hakkı da vardır." },
    { question: "Şikâyetimi geri çekersem dava düşer mi?", answer: "Bu, suçun şikâyete bağlı olup olmamasına göre değişir. Şikâyete bağlı suçlarda vazgeçme, sanık da kabul ederse kural olarak davayı düşürür. Şikâyete bağlı olmayan suçlarda ise yargılama devam eder." },
  ] },
  { id: "ticaret-hukuku", title: "Ticaret Hukuku", items: [
    { question: "Ticari sözleşme imzalamadan önce nelere bakılmalı?", answer: "İmzalayan kişinin şirketi temsile yetkili olduğu kontrol edilmelidir. Tarafların yükümlülükleri, ödeme koşulları, teslim süreleri, cezai şart, fesih ve gizlilik hükümleri açık olmalıdır. Uyuşmazlıkta hangi mahkemenin yetkili olacağı veya tahkim şartı da önceden değerlendirilmelidir." },
  ] },
  { id: "idare-hukuku", title: "İdare Hukuku", items: [
    { question: "Bir idari işleme karşı dava açma süresi ne kadar?", answer: "Özel kanunlarda farklı bir süre yoksa idare mahkemelerinde 60, vergi mahkemelerinde 30 gündür. Süre, yazılı bildirimi izleyen gün başlar. Bazı işlemlerde daha kısa süreler uygulanır; bu nedenle bildirimin tarihi ve üzerindeki açıklamalar dikkatle incelenmelidir." },
  ] },
];
