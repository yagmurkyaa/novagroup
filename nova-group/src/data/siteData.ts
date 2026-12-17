export const IMAGES = {
  heroIstanbul: '/src/assets/images/hero_istanbul_architecture_1797508469996.jpg',
  aboutBoardroom: '/src/assets/images/about_boardroom_office_1797508472086.jpg',
  projectAtrium: '/src/assets/images/project_corporate_atrium_1797508471919.jpg',
  projectStrategy: '/src/assets/images/project_strategy_studio_1797508476308.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  outcomeMetric: string;
  featuredOnHome?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'Kurumsal Gelişim' | 'Teknoloji' | 'Stratejik Proje';
  year: string;
  client: string;
  duration: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  impactContext: string;
  image?: string;
  imageAlt?: string;
}

export interface ReferenceItem {
  id: string;
  number: string;
  name: string;
  sector: 'Teknoloji' | 'İnşaat & Gayrimenkul' | 'Holding & Finans' | 'Danışmanlık';
  partnershipSince: string;
  scope: string;
  result: string;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface NewsItem {
  id: string;
  number: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
}

export const COMPANY_METRICS = [
  {
    value: '120+',
    label: 'Tamamlanan Kurumsal Proje',
    detail: '2012–2026 dönem aralığında teslim edilen çalışmalar',
  },
  {
    value: '14 Yıl',
    label: 'Yönetim ve Strateji Deneyimi',
    detail: 'İstanbul merkezli çok sektörlü danışmanlık birikimi',
  },
  {
    value: '%96',
    label: 'İş Ortağı Devamlılığı',
    detail: 'Çok yıllı kurumsal iş birliklerinde yenileme oranı',
  },
  {
    value: '40+',
    label: 'Aktif Kurumsal İş Ortağı',
    detail: 'Finans, inşaat, teknoloji ve sanayi grupları',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'kurumsal-yonetim',
    number: '01',
    title: 'Kurumsal Yönetim',
    shortDescription:
      'Şirketlerin yönetim süreçlerini, karar alma mekanizmalarını ve organizasyon yapısını sürdürülebilir hale getiriyoruz.',
    description:
      'Şirketlerin yönetim süreçlerini geliştiren, şeffaf raporlama ve ölçülebilir performans kültürü kazandıran profesyonel kurumsal yönetim çözümleri sunuyoruz.',
    deliverables: [
      'Organizasyon ve yetki matrisi tasarımı',
      'Yönetim kurulu raporlama standartları',
      'İç kontrol ve operasyonel yönetişim modeli',
    ],
    outcomeMetric: 'Ortalama 90 günde ölçülebilir yönetişim uyumu',
    featuredOnHome: true,
  },
  {
    id: 'proje-gelistirme',
    number: '02',
    title: 'Proje Geliştirme',
    shortDescription:
      'Yatırım ve büyüme fikirlerini fizibilite, takvim ve bütçe disipliniyle planlı projelere dönüştürüyoruz.',
    description:
      'Fikir aşamasından teslimata kadar fizibilite analizi, kaynak planlaması ve saha koordinasyonuyla projelerinizi zamanında ve bütçe dahilinde hayata geçiriyoruz.',
    deliverables: [
      'Teknik ve finansal fizibilite etüdü',
      'Faz bazlı proje takvimi ve risk yönetimi',
      'Uçtan uca PMO (Proje Yönetim Ofisi) koordinasyonu',
    ],
    outcomeMetric: 'Planlanan takvime %94 oranında tam uyum',
    featuredOnHome: true,
  },
  {
    id: 'is-danismanligi',
    number: '03',
    title: 'İş Danışmanlığı',
    shortDescription:
      'Doğru stratejiler ve saha verileriyle işletmenizin rekabet gücünü ve kârlılığını artırıyoruz.',
    description:
      'İşletmelerin sürdürülebilir büyümesine yardımcı olan, operasyonel darboğazları gideren ve yeni pazar fırsatlarını somut yol haritalarına dönüştüren stratejik danışmanlık.',
    deliverables: [
      'Pazar konumu ve rekabet analizi',
      'Gelir modeli ve maliyet optimizasyonu',
      'Operasyonel verimlilik yol haritası',
    ],
    outcomeMetric: 'İlk 6 ayda %18–%32 operasyonel maliyet iyileşmesi',
    featuredOnHome: true,
  },
  {
    id: 'dijital-cozumler',
    number: '04',
    title: 'Dijital Çözümler',
    shortDescription:
      'İş süreçlerini hızlandıran, veri odaklı karar almayı destekleyen modern teknoloji mimarileri kuruyoruz.',
    description:
      'İşletmelere özel modern teknoloji çözümleri, süreç otomasyonu ve entegre yönetim panelleri ile kurumsal dijital dönüşümünüzü güvenle yönetiyoruz.',
    deliverables: [
      'Süreç otomasyonu ve ERP/CRM entegrasyonu',
      'Yönetici karar destek ve raporlama panelleri',
      'Kurumsal veri güvenliği ve bulut geçiş planı',
    ],
    outcomeMetric: 'Raporlama ve onay süreçlerinde 3 kat hız artışı',
    featuredOnHome: true,
  },
  {
    id: 'yatirim-danismanligi',
    number: '05',
    title: 'Yatırım Danışmanlığı',
    shortDescription:
      'Sermaye tahsisi ve büyüme fırsatlarını objektif finansal modelleme ile değerlendiriyoruz.',
    description:
      'Doğru fırsatları değerlendirmek, risk-getiri dengesini sağlıklı kurmak ve kurumsal yatırım süreçlerini yapılandırmak için profesyonel destek sağlıyoruz.',
    deliverables: [
      'Yatırım fizibilitesi ve nakit akışı modelleme',
      'Ön inceleme (due diligence) koordinasyonu',
      'Sermaye ve portföy dağılım stratejisi',
    ],
    outcomeMetric: 'Şeffaf senaryo analizleriyle kontrollü sermaye yönetimi',
  },
  {
    id: 'stratejik-planlama',
    number: '06',
    title: 'Stratejik Planlama',
    shortDescription:
      'Orta ve uzun vadeli kurumsal hedeflerinizi ölçülebilir performans göstergelerine bağlıyoruz.',
    description:
      'Şirketlerin 3 ve 5 yıllık büyüme hedeflerini somut kilometre taşlarına bölerek tüm birimlerin aynı vizyon etrafında hizalanmasını sağlıyoruz.',
    deliverables: [
      '3–5 yıllık kurumsal büyüme stratejisi',
      'Birim bazlı OKR ve KPI hedef mimarisi',
      'Çeyreklik strateji gözden geçirme mekanizması',
    ],
    outcomeMetric: 'Birim hedeflerinde %90 üzerinde yıllık izlenebilirlik',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kurumsal-merkez-projesi',
    number: '01',
    title: 'Kurumsal Merkez Projesi',
    category: 'Kurumsal Gelişim',
    year: '2026',
    client: 'Future Holding',
    duration: '14 Ay',
    summary:
      'Çok iştirakli grup yapısının tek merkezli yönetişim, bütçe ve performans modeline geçiş çalışması.',
    challenge:
      'Altı farklı iştirakte birbirinden kopuk raporlama formatları ve uzayan onay zincirleri, üst yönetimin hızlı karar almasını zorlaştırıyordu.',
    solution:
      'Tüm grup şirketleri için ortak yönetişim çerçevesi, standart finansal raporlama takvimi ve merkezi proje yönetim ofisi (PMO) kuruldu.',
    impactMetric: '%38 Daha Hızlı Karar Süreci',
    impactContext: '12 ay içinde tüm iştiraklerde standartlaştırılan yönetim raporlaması',
    image: IMAGES.projectAtrium,
    imageAlt: 'NOVA GROUP Kurumsal Merkez Projesi modern şirket atriyumu',
  },
  {
    id: 'dijital-donusum',
    number: '02',
    title: 'Dijital Dönüşüm Programı',
    category: 'Teknoloji',
    year: '2026',
    client: 'ABC Teknoloji',
    duration: '9 Ay',
    summary:
      'Operasyonel iş akışlarının uçtan uca dijitalleştirilmesi ve gerçek zamanlı yönetim göstergelerinin kurulması.',
    challenge:
      'Manuel yürütülen tedarik, teklif ve saha takip süreçleri yüksek hata oranına ve haftalık veri gecikmelerine yol açıyordu.',
    solution:
      'Mevcut sistemler tek veri katmanında birleştirildi, onay akışları otomatikleştirildi ve yöneticiler için anlık takip ekranları devreye alındı.',
    impactMetric: '3.2x Raporlama Hızı',
    impactContext: 'Manuel veri işleme süresinde haftalık 42 saat tasarruf',
    image: IMAGES.projectStrategy,
    imageAlt: 'NOVA GROUP Dijital Dönüşüm Programı strateji çalışma masası',
  },
  {
    id: 'yeni-nesil-is-modeli',
    number: '03',
    title: 'Yeni Nesil İş Modeli',
    category: 'Stratejik Proje',
    year: '2026',
    client: 'Modern Group',
    duration: '11 Ay',
    summary:
      'Bölgesel büyüme hedefleyen grup şirketi için çok kanallı gelir modeli ve kurumsal ortaklık mimarisi.',
    challenge:
      'Tek pazara bağımlı gelir yapısı, dönemsel dalgalanmalarda büyüme istikrarını sınırlıyordu.',
    solution:
      'Üç yeni iş kolu için fizibilite modelleri oluşturuldu, pilot lansman takvimi yönetildi ve performans odaklı iş ortağı ekosistemi kuruldu.',
    impactMetric: '+%27 Yıllık Gelir Çeşitliliği',
    impactContext: 'İlk 2 çeyrekte devreye alınan iki yeni kurumsal hizmet hattı',
    image: IMAGES.aboutBoardroom,
    imageAlt: 'NOVA GROUP Yeni Nesil İş Modeli yönetici toplantı odası',
  },
  {
    id: 'operasyonel-mukemmellik',
    number: '04',
    title: 'Operasyonel Mükemmellik Dönüşümü',
    category: 'Kurumsal Gelişim',
    year: '2025',
    client: 'Global İnşaat',
    duration: '10 Ay',
    summary:
      'Büyük ölçekli saha projelerinde maliyet kontrolü, taşeron yönetimi ve kalite standartlarının yeniden yapılandırılması.',
    challenge:
      'Eş zamanlı yürütülen şantiyelerde bütçe sapmalarının geç fark edilmesi proje kârlılığını baskılıyordu.',
    solution:
      'Haftalık saha maliyet izleme protokolü ve erken uyarı bütçe kontrol sistemi tüm aktif projelere entegre edildi.',
    impactMetric: '%14 Bütçe Sapması Azalımı',
    impactContext: '8 eş zamanlı büyük ölçekli şantiye projesinde uygulandı',
  },
  {
    id: 'yatirim-portfoy-mimarisi',
    number: '05',
    title: 'Yatırım Portföyü Yeniden Yapılandırma',
    category: 'Stratejik Proje',
    year: '2025',
    client: 'Prime Solutions',
    duration: '7 Ay',
    summary:
      'Orta vadeli sermaye planlaması, risk dağılımı ve öncelikli yatırım değerlendirme çerçevesinin oluşturulması.',
    challenge:
      'Büyüyen yatırım portföyünde önceliklendirme kriterlerinin standart olmaması kaynak dağılımını zorlaştırıyordu.',
    solution:
      'Dört aşamalı yatırım değerlendirme komitesi ve senaryo tabanlı nakit akışı analiz modeli kuruldu.',
    impactMetric: '%22 Sermaye Verimliliği Artışı',
    impactContext: 'Yıllık yatırım değerlendirme döngüsünde ölçümlenen iyileşme',
  },
  {
    id: 'veri-odakli-tedarik-agi',
    number: '06',
    title: 'Veri Odaklı Tedarik Ağı Entegrasyonu',
    category: 'Teknoloji',
    year: '2025',
    client: 'Elite Danışmanlık',
    duration: '8 Ay',
    summary:
      'Kurumsal satın alma ve sözleşme yaşam döngüsünün dijital platform üzerinden uçtan uca izlenmesi.',
    challenge:
      'Sözleşme yenileme tarihleri ve tedarikçi performans skorları farklı birimlerde dağınık dosyalarda tutuluyordu.',
    solution:
      'Merkezi tedarikçi portalı ve otomatik yenileme/uyum hatırlatma mekanizması devreye alınarak tam izlenebilirlik sağlandı.',
    impactMetric: '%99 Sözleşme Uyum Oranı',
    impactContext: '180+ aktif tedarikçi sözleşmesi tek platformda konsolide edildi',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'abc-teknoloji',
    number: '01',
    name: 'ABC Teknoloji',
    sector: 'Teknoloji',
    partnershipSince: '2023',
    scope: 'Dijital Dönüşüm & Süreç Otomasyonu',
    result: 'Raporlama döngüsü 5 günden anlık takibe indirildi.',
    quote: {
      text: 'NOVA GROUP ekibi yalnızca rapor hazırlayan bir danışman değil, saha süreçlerimizi birlikte dönüştüren gerçek bir iş ortağı oldu. İlk 6 ayda karar alma hızımız belirgin biçimde arttı.',
      author: 'Kerem Aydın',
      role: 'Genel Müdür Yardımcısı, ABC Teknoloji',
    },
  },
  {
    id: 'global-insaat',
    number: '02',
    name: 'Global İnşaat',
    sector: 'İnşaat & Gayrimenkul',
    partnershipSince: '2021',
    scope: 'Proje Yönetim Ofisi & Maliyet Kontrolü',
    result: '8 aktif şantiyede bütçe sapmaları %14 oranında düşürüldü.',
    quote: {
      text: 'Büyük ölçekli projelerimizde bütçe ve takvim disiplinini standartlaştırmamızda NOVA GROUP’un sistematik yaklaşımı kritik rol oynadı.',
      author: 'Selin Karahan',
      role: 'Operasyon Direktörü, Global İnşaat',
    },
  },
  {
    id: 'modern-group',
    number: '03',
    name: 'Modern Group',
    sector: 'Holding & Finans',
    partnershipSince: '2022',
    scope: 'Yeni Nesil İş Modeli & Büyüme Stratejisi',
    result: 'İki yeni hizmet hattı 2 çeyrek içinde kârlı operasyona geçti.',
  },
  {
    id: 'future-holding',
    number: '04',
    name: 'Future Holding',
    sector: 'Holding & Finans',
    partnershipSince: '2020',
    scope: 'Kurumsal Yönetim & İştirak Raporlama Mimarisi',
    result: '6 grup şirketinde ortak yönetim kurulu raporlama standardı kuruldu.',
    quote: {
      text: 'Tüm iştiraklerimizi tek bir şeffaf yönetişim dilinde buluşturduk. Bugün yönetim kurulu toplantılarımız veriyle çok daha verimli ilerliyor.',
      author: 'Murat Demirtaş',
      role: 'Yönetim Kurulu Üyesi, Future Holding',
    },
  },
  {
    id: 'elite-danismanlik',
    number: '05',
    name: 'Elite Danışmanlık',
    sector: 'Danışmanlık',
    partnershipSince: '2024',
    scope: 'Sözleşme Yaşam Döngüsü & Tedarik Dijitalleşmesi',
    result: '180+ aktif sözleşmede %99 zamanında uyum sağlandı.',
  },
  {
    id: 'prime-solutions',
    number: '06',
    name: 'Prime Solutions',
    sector: 'Teknoloji',
    partnershipSince: '2023',
    scope: 'Yatırım Danışmanlığı & Stratejik Planlama',
    result: '3 yıllık büyüme yol haritası ve sermaye tahsis modeli devreye alındı.',
  },
];

export const NEWS_ARTICLES: NewsItem[] = [
  {
    id: 'yeni-donem-2026',
    number: '01',
    date: '11 Aralık 2026',
    category: 'Kurumsal Duyuru',
    readTime: '3 dk okuma',
    title: 'NOVA GROUP Yeni Döneme Hazırlanıyor',
    summary:
      'Yeni dönem stratejik hedeflerimiz, genişleyen danışmanlık kadromuz ve sürdürülebilir proje portföyümüzle büyümeye devam ediyoruz.',
    body: [
      'NOVA GROUP olarak 2027 dönemine girerken kurumsal yönetim, dijital dönüşüm ve stratejik proje geliştirme alanlarındaki uzmanlık kapasitemizi genişletiyoruz.',
      'Geride bıraktığımız yılda farklı sektörlerden 40’ın üzerinde kurumsal iş ortağımızla ölçülebilir sonuçlar üreten projeler tamamladık. Yeni dönemde özellikle veri odaklı yönetişim modelleri ve orta ölçekli şirketlerin kurumsallaşma süreçlerine odaklanan yeni programlarımızı devreye alıyoruz.',
      'İstanbul merkez ofisimizde genişleyen kıdemli danışman kadromuzla, uzun vadeli ve şeffaf iş ortaklığı anlayışımızı kararlılıkla sürdürmeye devam edeceğiz.',
    ],
  },
  {
    id: 'yeni-is-birlikleri',
    number: '02',
    date: '05 Aralık 2026',
    category: 'İş Birlikleri',
    readTime: '2 dk okuma',
    title: 'Stratejik Teknoloji ve Yatırım İş Birlikleri',
    summary:
      'Güçlü iş ortaklıklarıyla kurumsal müşterilerimize uçtan uca çözüm sunan ekosistemimizi genişletiyoruz.',
    body: [
      'Kurumsal dönüşüm projelerinin başarısı, strateji ile uygulamanın aynı çatı altında kusursuz biçimde buluşmasına dayanır.',
      'Bu anlayışla teknoloji altyapısı, finansal modelleme ve saha proje yönetimi alanlarında uzman çözüm ortaklarıyla yeni stratejik iş birliği anlaşmaları imzaladık.',
      'Yeni ortaklık yapımız sayesinde müşterilerimiz, analiz aşamasından canlı sisteme geçişe kadar tüm süreci tek muhatap ve tek sorumluluk güvencesiyle yönetebilecek.',
    ],
  },
  {
    id: 'kurumsal-gelisim',
    number: '03',
    date: '20 Kasım 2026',
    category: 'Sürdürülebilirlik',
    readTime: '4 dk okuma',
    title: 'Kurumsal Gelişim ve Kalite Standartlarımız Yenilendi',
    summary:
      'Hizmet kalitemizi ve proje teslim metodolojimizi uluslararası yönetişim ilkeleri doğrultusunda güncelledik.',
    body: [
      'NOVA GROUP bünyesinde tüm danışmanlık ve proje geliştirme süreçlerimizde uygulanan iç kalite standartlarını 2026 değerlendirme dönemimiz kapsamında yeniledik.',
      'Güncellenen dört aşamalı metodolojimiz; ön tanı, somut hedef tasarımı, sahada birlikte uygulama ve çeyreklik etki ölçümü adımlarını şeffaf biçimde belgeliyor.',
      'Bu yaklaşım, projelerin yalnızca teslim anında değil, teslimattan sonraki yıllarda da kurum içinde kalıcı değer üretmesini güvence altına alıyor.',
    ],
  },
  {
    id: 'yonetim-zirvesi',
    number: '04',
    date: '04 Kasım 2026',
    category: 'Etkinlik',
    readTime: '3 dk okuma',
    title: 'İstanbul Kurumsal Yönetişim Buluşması Gerçekleştirildi',
    summary:
      'İş ortaklarımızın üst düzey yöneticileriyle 2027 ekonomik görünümü ve dijital verimlilik başlıklarını değerlendirdik.',
    body: [
      'NOVA GROUP ev sahipliğinde düzenlenen kapalı oturumda finans, inşaat ve teknoloji sektörlerinden 30’u aşkın yönetici bir araya geldi.',
      'Toplantıda belirsizlik dönemlerinde sermaye disiplini, yapay zekâ destekli karar süreçleri ve sürdürülebilir büyüme metrikleri üzerine gerçek saha örnekleri paylaşıldı.',
      'Katılımcıların katkılarıyla hazırlanan özet değerlendirme raporu tüm iş ortaklarımızla paylaşıldı.',
    ],
  },
];

export const CONTACT_INFO = {
  email: 'info@novagroup.com',
  phone: '+90 212 000 00 00',
  address: 'Büyükdere Cad. No: 185, Levent, İstanbul, Türkiye',
  hours: 'Pazartesi – Cuma · 09:00 – 18:00',
} as const;
