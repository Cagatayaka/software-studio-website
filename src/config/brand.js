const name = 'KolaycaSoftware';
const phone = '';
const international = phone ? '9' + phone.replaceAll(' ', '') : '';
const email = 'hello@example.invalid';
export const message = `Merhaba, ${name} ürünleri ve hizmetleri hakkında bilgi almak istiyorum.`;
export const whatsapp = (text = message) => `https://wa.me/${international}?text=${encodeURIComponent(text)}`;

export const BRAND = {
  studioName: name,
  studioTagline: 'İşinizi kolaylaştıran yazılımlar.',
  description: 'İşletmelerin günlük işlerini kolaylaştıran, zaman kazandıran ve kullanımı pratik dijital çözümler geliştiriyoruz.',
  contactEmail: email,
  web3formsAccessKey: '',
  contact: [

    { label: email, href: `mailto:${email}` },
    { label: 'WhatsApp', href: whatsapp() },
  ],
  navigation: [
    ['Ana Sayfa', '#top'], ['Ürünlerimiz', '#urunler'], ['Hizmetlerimiz', '#hizmetler'],
    ['Hakkımızda', '#yaklasimimiz'], ['İletişim', '#fikrini-paylas'],
  ],
  products: {
    hesapMasamda: {
      name: 'HesapMasamda',
      url: '#fikrini-paylas',
      playStoreUrl: '',
      description: 'Restoran ve kafelerde QR menüden sipariş alın, garson çağrılarını ve masalara göre hesapları tek ekrandan takip edin.',
      features: ['QR menü ve sipariş', 'Hesap bölüşme', 'Kasa takibi'],
    },
    randevuSistemi: {
      name: 'Randevu Sistemi',
      url: 'https://github.com/Cagatayaka/salon-booking-platform',
      description: 'Berber, kuaför, güzellik salonu ve randevuyla çalışan tüm işletmeler için müşteri randevularını ve ekip takvimini bir arada yönetin.',
      features: ['Online randevu', 'Otomatik hatırlatma', 'Müşteri geçmişi'],
    },
  },
  services: [
    ['İşletmelere Özel Yazılım', 'Ekibinizin çalışma şekline uygun araçlarla sipariş, stok ve müşteri takibini kolaylaştırıyoruz.'],
    ['Web Sitesi ve Yönetim Paneli', 'İşletmenizi tanıtan, içeriklerini ve müşteri taleplerini kolayca yönetebileceğiniz siteler hazırlıyoruz.'],
    ['Mobil Uygulama Geliştirme', 'Müşterilerinizin hizmetlerinize telefonlarından ulaşabileceği mobil uygulamalar geliştiriyoruz.'],
    ['İş Süreçleri ve Otomasyon', 'Tekrarlanan veri girişi, bildirim ve raporlama işlerini otomatikleştirerek ekibinize zaman kazandırıyoruz.'],
  ],
  categories: ['Genel bilgi', 'HesapMasamda', 'Randevu Sistemi', 'Özel yazılım talebi', 'Bir fikrim var'],
};
export default BRAND;
