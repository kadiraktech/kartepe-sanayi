/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, Search, Briefcase, Newspaper, Package, Layers, Calendar, 
  Phone, LogIn, PlusCircle, MapPin, PhoneCall, Mail, ExternalLink, 
  ChevronRight, ArrowRight, ShieldCheck, Wrench, Factory, Cpu, 
  Zap, Flame, Truck, Hammer, CheckCircle2, X, Filter, Menu, UserCheck,
  Star, FileText, Info, Compass, MessageSquare, LayoutGrid
} from 'lucide-react';

// Types
type TabType = 'anasayfa' | 'firmalar' | 'haberler' | 'is_ilanlari' | 'urunler' | 'sektorler' | 'etkinlikler' | 'iletisim';

interface Company {
  id: string;
  name: string;
  sector: string;
  city: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  block: string; // A, B, C, D, E, F
  rating: number;
  productsCount: number;
  verified: boolean;
}

interface JobListing {
  id: string;
  company: string;
  title: string;
  sector: string;
  type: string;
  location: string;
  date: string;
  description: string;
}

interface Product {
  id: string;
  company: string;
  name: string;
  sector: string;
  priceInfo: string;
  description: string;
}

interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Genel' | 'Firmalardan Haberler';
  summary: string;
  content: string;
}

interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

// Exact sector list and counts
const EXACT_SECTORS = [
  { id: 'is_makinasi', name: 'İş Makinası', count: 5, icon: Truck, color: 'bg-blue-50 text-[#0D2C54] border-blue-200' },
  { id: 'oto_tamir', name: 'Oto Tamir', count: 1, icon: Wrench, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'talasli_imalat', name: 'Talaşlı İmalat', count: 2, icon: Factory, color: 'bg-slate-100 text-slate-800 border-slate-300' },
  { id: 'elektrik_elektronik', name: 'Elektrik & Elektronik', count: 2, icon: Zap, color: 'bg-blue-50 text-[#0D2C54] border-blue-200' },
  { id: 'alisveris', name: 'Alışveriş', count: 1, icon: Package, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'hizmet', name: 'Hizmet', count: 2, icon: ShieldCheck, color: 'bg-slate-100 text-slate-800 border-slate-300' },
  { id: 'genel', name: 'Genel', count: 209, icon: Building2, color: 'bg-blue-50 text-[#0D2C54] border-blue-200' },
  { id: 'egitim', name: 'Eğitim', count: 1, icon: FileText, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'saglik', name: 'Sağlık', count: 1, icon: Info, color: 'bg-slate-100 text-slate-800 border-slate-300' },
  { id: 'otomobil', name: 'Otomobil', count: 1, icon: Compass, color: 'bg-blue-50 text-[#0D2C54] border-blue-200' },
  { id: 'diger', name: 'Diğer', count: 1, icon: Layers, color: 'bg-amber-50 text-amber-800 border-amber-200' },
];

const RICH_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'Kartepe Hassas Torna ve Makine San.',
    sector: 'İş Makinası',
    city: 'Kartepe',
    description: 'CNC torna, freze ve özel iş makinası parça imalatı alanında 15 yıllık tecrübe ile hizmet vermekteyiz.',
    phone: '+90 (262) 371 12 34',
    email: 'info@kartepetorna.com',
    address: 'Köseköy Sanayi Sitesi A Blok No:14',
    block: 'A',
    rating: 4.8,
    productsCount: 12,
    verified: true,
  },
  {
    id: '2',
    name: 'Öz-İş Çelik Konstrüksiyon ve Kaynak',
    sector: 'Genel',
    city: 'İzmit',
    description: 'Endüstriyel çelik çatı, platform, ağır sanayi konstrüksiyon imalatı ve montajı.',
    phone: '+90 (262) 371 56 78',
    email: 'satis@oziscelik.com',
    address: 'Köseköy Sanayi Sitesi B Blok No:8',
    block: 'B',
    rating: 4.9,
    productsCount: 8,
    verified: true,
  },
  {
    id: '3',
    name: 'Marmara Oto Servis ve Bakım Ltd.',
    sector: 'Oto Tamir',
    city: 'Kartepe',
    description: 'Ağır vasıta ve binek araç motor bakım, şanzıman ve mekanik onarım merkezi.',
    phone: '+90 (262) 372 90 12',
    email: 'iletisim@marmaraoto.com',
    address: 'Köseköy Sanayi Sitesi C Blok No:22',
    block: 'C',
    rating: 4.7,
    productsCount: 24,
    verified: true,
  },
  {
    id: '4',
    name: 'Kartepe Endüstriyel Danışmanlık',
    sector: 'Hizmet',
    city: 'Başiskele',
    description: 'Sanayi işletmeleri için kalite belgelendirme, İSG ve çevre danışmanlık hizmetleri.',
    phone: '+90 (262) 371 33 44',
    email: 'info@kartepehizmet.com',
    address: 'Köseköy Sanayi Sitesi D Blok No:9',
    block: 'D',
    rating: 4.9,
    productsCount: 15,
    verified: true,
  },
  {
    id: '5',
    name: 'Doğu Marmara Mühendislik ve Tasarım',
    sector: 'Genel',
    city: 'Gebze',
    description: 'Endüstriyel tesis projeksiyonu, mekanik tesisat ve otomasyon mühendislik hizmetleri.',
    phone: '+90 (262) 373 11 22',
    email: 'destek@dogumarmaramuh.com',
    address: 'Köseköy Sanayi Sitesi E Blok No:11',
    block: 'E',
    rating: 4.6,
    productsCount: 19,
    verified: true,
  },
  {
    id: '6',
    name: 'Kartepe Özel Donanım ve Teknik Hırdavat',
    sector: 'Diğer',
    city: 'Kartepe',
    description: 'Sanayi tipi el aletleri, iş güvenliği ekipmanları ve hırdavat malzemeleri.',
    phone: '+90 (262) 371 88 99',
    email: 'info@kartepehirdavat.com',
    address: 'Köseköy Sanayi Sitesi F Blok No:3',
    block: 'F',
    rating: 4.8,
    productsCount: 14,
    verified: true,
  },
  {
    id: '7',
    name: 'Kocaeli Hidrolik Pnömatik Sistemler',
    sector: 'İş Makinası',
    city: 'İzmit',
    description: 'Endüstriyel hidrolik silindirler, valfler ve akışkan güç sistemleri üretimi ve revizyonu.',
    phone: '+90 (262) 335 11 20',
    email: 'info@kocaelihidrolik.com',
    address: 'Köseköy Sanayi Sitesi A Blok No:28',
    block: 'A',
    rating: 4.9,
    productsCount: 22,
    verified: true,
  },
  {
    id: '8',
    name: 'Alpur Talaşlı İmalat ve CNC Kesim',
    sector: 'Talaşlı İmalat',
    city: 'Kartepe',
    description: 'Yüksek hassasiyetli CNC freze ve torna işleme merkezi ile fason imalat.',
    phone: '+90 (262) 371 44 55',
    email: 'satis@alpurtalasli.com',
    address: 'Köseköy Sanayi Sitesi B Blok No:16',
    block: 'B',
    rating: 4.7,
    productsCount: 10,
    verified: true,
  },
  {
    id: '9',
    name: 'Kartepe Elektrik Pano Otomasyon',
    sector: 'Elektrik & Elektronik',
    city: 'Gebze',
    description: 'Alçak gerilim panoları, PLC otomasyon sistemleri ve saha montaj hizmetleri.',
    phone: '+90 (262) 646 77 88',
    email: 'destek@kartepeelektrik.com',
    address: 'Köseköy Sanayi Sitesi C Blok No:5',
    block: 'C',
    rating: 4.8,
    productsCount: 16,
    verified: true,
  },
  {
    id: '10',
    name: 'Köseköy Ambalaj ve Oluklu Mukavva',
    sector: 'Alışveriş',
    city: 'Kartepe',
    description: 'Sanayi ürünleri için özel ölçü mukavva koli, palet üstü ambalaj ve koruyucu köpük.',
    phone: '+90 (262) 371 99 00',
    email: 'siparis@kosekoyambalaj.com',
    address: 'Köseköy Sanayi Sitesi D Blok No:12',
    block: 'D',
    rating: 4.5,
    productsCount: 30,
    verified: true,
  },
  {
    id: '11',
    name: 'Kartepe Mesleki Eğitim ve Sertifikasyon',
    sector: 'Eğitim',
    city: 'İzmit',
    description: 'Sanayi personeline yönelik mesleki yeterlilik kursları, kaynakçı ve CNC operatörlük belgelendirme.',
    phone: '+90 (262) 321 44 33',
    email: 'egitim@kartepemesleki.com',
    address: 'Köseköy Sanayi Sitesi E Blok No:4',
    block: 'E',
    rating: 4.9,
    productsCount: 5,
    verified: true,
  },
  {
    id: '12',
    name: 'Marmara İş Sağlığı ve Güvenliği OSGB',
    sector: 'Sağlık',
    city: 'Kartepe',
    description: 'Fabrikalar ve imalathaneler için iş yeri hekimliği, periyodik sağlık taramaları ve İSG uzmanlığı.',
    phone: '+90 (262) 371 22 11',
    email: 'merkez@marmaraosgb.com',
    address: 'Köseköy Sanayi Sitesi F Blok No:19',
    block: 'F',
    rating: 4.9,
    productsCount: 8,
    verified: true,
  }
];

const RICH_JOBS: JobListing[] = [
  {
    id: 'j1',
    company: 'Kartepe Hassas Torna ve Makine San.',
    title: 'CNC Freze Operatörü',
    sector: 'İş Makinası',
    type: 'Tam Zamanlı',
    location: 'Kartepe / Kocaeli',
    date: '05 Aralık 2026',
    description: 'Fanuc ve Siemens kontrol üniteli CNC freze tezgahlarını programlayabilecek ve yönetebilecek tecrübeli operatör aranıyor.'
  },
  {
    id: 'j2',
    company: 'Marmara Oto Servis ve Bakım Ltd.',
    title: 'Oto Mekanik Usta Yardımcısı',
    sector: 'Oto Tamir',
    type: 'Tam Zamanlı',
    location: 'Kartepe / Kocaeli',
    date: '04 Aralık 2026',
    description: 'Otomotiv servisimizde görev alacak, araç bakım ve onarım süreçlerinde yetişmek üzere usta yardımcısı aranmaktadır.'
  },
  {
    id: 'j3',
    company: 'Alpur Talaşlı İmalat ve CNC Kesim',
    title: 'CNC Torna Tezgah Operatörü',
    sector: 'Talaşlı İmalat',
    type: 'Tam Zamanlı',
    location: 'Kartepe / Kocaeli',
    date: '03 Aralık 2026',
    description: 'Talaşlı imalat atölyemizde C axis CNC torna tezgahlarını kullanabilen, ölçüm aletlerine hakim vardiyalı personel.'
  },
  {
    id: 'j4',
    company: 'Kartepe Elektrik Pano Otomasyon',
    title: 'Elektrik Pano Montaj Teknisyeni',
    sector: 'Elektrik & Elektronik',
    type: 'Tam Zamanlı',
    location: 'Gebze / Kocaeli',
    date: '02 Aralık 2026',
    description: 'Endüstriyel elektrik projelerini okuyabilen, dahili ve harici tip pano kablolaması yapabilen teknisyenler aranıyor.'
  },
  {
    id: 'j5',
    company: 'Öz-İş Çelik Konstrüksiyon ve Kaynak',
    title: 'Gazaltı (MIG/MAG) Kaynakçısı',
    sector: 'Genel',
    type: 'Tam Zamanlı',
    location: 'İzmit / Kocaeli',
    date: '01 Aralık 2026',
    description: 'Çelik konstrüksiyon imalatında en az 3 yıl deneyimli, şantiye ve fabrika içi montaj yapabilecek kaynak ustası.'
  },
  {
    id: 'j6',
    company: 'Köseköy Ambalaj ve Oluklu Mukavva',
    title: 'Depo Sevk ve Lojistik Sorumlusu',
    sector: 'Alışveriş',
    type: 'Tam Zamanlı',
    location: 'Kartepe / Kocaeli',
    date: '30 Kasım 2026',
    description: 'Mamul depo yönetimi, sevkiyat planlaması ve forklift ehliyetine sahip deneyimli depo elemanı.'
  }
];

const RICH_PRODUCTS: Product[] = [
  {
    id: 'p1',
    company: 'Kartepe Hassas Torna ve Makine San.',
    name: 'Hassas Özel İş Makinası Dişli Mili',
    sector: 'İş Makinası',
    priceInfo: 'Kurumsal Teklif Alın',
    description: 'Yüksek mukavemetli ısıl işlem görmüş çelikten imal edilmiş özel ölçü iş makinası mili.'
  },
  {
    id: 'p2',
    company: 'Kartepe Özel Donanım ve Teknik Hırdavat',
    name: 'Endüstriyel İş Güvenliği Seti',
    sector: 'Diğer',
    priceInfo: 'Toplu Alım İndirimi',
    description: 'CE belgeli baret, çelik burunlu iş ayakkabısı ve koruyucu ekipman paketi.'
  },
  {
    id: 'p3',
    company: 'Kocaeli Hidrolik Pnömatik Sistemler',
    name: 'Ağır Hizmet Hidrolik Pres Silindiri',
    sector: 'İş Makinası',
    priceInfo: 'Özel Ölçü / Teklif',
    description: '350 bar çalışma basıncına dayanıklı honlanmış çelik borulu endüstriyel silindir.'
  },
  {
    id: 'p4',
    company: 'Alpur Talaşlı İmalat ve CNC Kesim',
    name: 'CNC Alüminyum Flanş ve Bağlantı Parçaları',
    sector: 'Talaşlı İmalat',
    priceInfo: 'Seri Üretim Teklifi',
    description: 'Havacılık ve otomotiv standartlarında eloksal kaplamalı özel alüminyum parçalar.'
  },
  {
    id: 'p5',
    company: 'Kartepe Elektrik Pano Otomasyon',
    name: 'Dahili Tip Kompanzasyon Panosu',
    sector: 'Elektrik & Elektronik',
    priceInfo: 'Projeye Özel Fiyat',
    description: 'Fabrikalar için harmonik filtreli yüksek kaliteli şalt malzemeli güç kompanzasyon panosu.'
  },
  {
    id: 'p6',
    company: 'Köseköy Ambalaj ve Oluklu Mukavva',
    name: 'Üç Katlı Oluklu Mukavva Koli (500 Adet)',
    sector: 'Alışveriş',
    priceInfo: 'Toptan Fiyat',
    description: 'Ağır sanayi parçaları sevkiyatına dayanıklı çift dopel kraft koli.'
  },
  {
    id: 'p7',
    company: 'Öz-İş Çelik Konstrüksiyon ve Kaynak',
    name: 'Modüler Sanayi Merdiven ve Platformu',
    sector: 'Genel',
    priceInfo: 'Keşif ve Teklif',
    description: 'Sıcak daldırma galvaniz kaplı paslanmaz çelik fabrika içi bakım merdiven sistemi.'
  },
  {
    id: 'p8',
    company: 'Marmara Oto Servis ve Bakım Ltd.',
    name: 'Ağır Vasıta Rot ve Balans Kit',
    sector: 'Oto Tamir',
    priceInfo: 'Stoktan Teslim',
    description: 'Tır ve kamyonet grupları için profesyonel ön takım rot kolu ve başlıkları seti.'
  }
];

const RICH_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Kartepe Küçük Sanayi Kooperatifi 2026 Yılı Olağan Genel Kurulu Gerçekleşti',
    date: '02 Aralık 2026',
    category: 'Genel',
    summary: 'Kooperatifimizin 2026 yılı faaliyet raporu ve yeni dönem yatırım planları üyelerimizin geniş katılımıyla onaylandı.',
    content: 'S.S. Kartepe Küçük Sanayi Hizmet ve İşletme Kooperatifi 2026 yılı olağan genel kurul toplantısı kooperatif konferans salonunda yoğun katılım ile gerçekleştirildi.'
  },
  {
    id: 'n2',
    title: 'Üye Firmamız Marmara Oto Servis Yeni Şubesini Açtı',
    date: '28 Kasım 2026',
    category: 'Firmalardan Haberler',
    summary: 'Kooperatif üyelerimizden Marmara Oto Servis, C Blok içerisindeki yeni modern servis atölyesinin kapılarını açtı.',
    content: 'Sanayi sitemizin öncü firmalarından Marmara Oto Servis, son teknoloji rot balans ve arıza tespit cihazlarıyla donatılmış yeni atölyesini üyelerimizin katılımıyla hizmete açtı.'
  },
  {
    id: 'n3',
    title: 'Sanayi Sitemizde Fiber Altyapı ve Akıllı Güvenlik Projesi Tamamlandı',
    date: '24 Kasım 2026',
    category: 'Genel',
    summary: 'Tüm cadde ve sokaklarımızda yüksek hızlı fiber internet ve yapay zeka destekli plaka tanıma güvenlik sistemi devreye alındı.',
    content: 'Üyelerimizin üretim ve ihracat süreçlerini hızlandırmak amacıyla başlatılan yüksek hızlı fiber optik altyapı çalışmaları tamamlandı.'
  },
  {
    id: 'n4',
    title: 'Alpur Talaşlı İmalat Şirketinden Yeni CNC Yatırımı',
    date: '20 Kasım 2026',
    category: 'Firmalardan Haberler',
    summary: 'B Blok üyesi Alpur Talaşlı İmalat, üretim kapasitesini %50 artıran 2 yeni 5 eksen CNC tezgahını bünyesine kattı.',
    content: 'Bölge sanayimizin gururu Alpur Talaşlı İmalat, Avrupa standartlarında hassas parça üretimi için yaptığı yatırımla istihdamını da genişletti.'
  },
  {
    id: 'n5',
    title: 'KOSGEB ve Doğu Marmara Kalkınma Ajansı Destekleri Bilgilendirme Toplantısı',
    date: '15 Kasım 2026',
    category: 'Genel',
    summary: 'KOBİ’lerimizin yeşil dönüşüm ve imalat sanayi dijitalleşme hibelerinden yararlanması için seminer düzenlendi.',
    content: 'Kooperatifimiz ev sahipliğinde düzenlenen toplantıda, sanayicilerimize yönelik Ar-Ge ve yeşil mutabakat uyum hibeleri anlatıldı.'
  },
  {
    id: 'n6',
    title: 'Kartepe Elektrik Pano Firmasından İhracat Atılımı',
    date: '10 Kasım 2026',
    category: 'Firmalardan Haberler',
    summary: 'C Blok üyesi Kartepe Elektrik Pano, Orta Doğu ve Balkan ülkelerine gerçekleştirdiği elektrik panosu ihracatını artırdı.',
    content: 'Ülke ekonomimize döviz girdisi sağlayan Kartepe Elektrik Pano, kalite belgeleriyle uluslararası alanda adından söz ettiriyor.'
  }
];

const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'Kartepe Sanayi B2B İkili İş Görüşmeleri Zirvesi',
    date: '18 Aralık 2026',
    time: '10:00 - 16:30',
    location: 'Kartepe Sanayi Konferans Salonu',
    description: 'Bölge sanayicileri ve tedarikçilerin bir araya gelerek yeni iş birlikleri kuracağı geleneksel B2B buluşması.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('anasayfa');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Search & Filter state for Hero Search Bar
  const [heroSearchText, setHeroSearchText] = useState('');
  const [heroSearchCity, setHeroSearchCity] = useState('Tümü');
  const [heroSearchSector, setHeroSearchSector] = useState('Tümü');

  // General filter state for Firmalar tab
  const [selectedSectorFilter, setSelectedSectorFilter] = useState('Tümü');
  const [selectedNewsSubTab, setSelectedNewsSubTab] = useState<'Hepsi' | 'Genel' | 'Firmalardan Haberler'>('Hepsi');

  // Interactive Modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAddCompanyOpen, setIsAddCompanyOpen] = useState(false);
  const [isBlockGuideOpen, setIsBlockGuideOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedBlockFilter, setSelectedBlockFilter] = useState<string | null>(null);

  const [selectedCompanyDetail, setSelectedCompanyDetail] = useState<Company | null>(null);
  const [selectedNewsDetail, setSelectedNewsDetail] = useState<NewsItem | null>(null);
  
  // Persistent State with localStorage
  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem('kartepe_companies');
    return saved ? JSON.parse(saved) : RICH_COMPANIES;
  });

  const [jobs, setJobs] = useState<JobListing[]>(() => {
    const saved = localStorage.getItem('kartepe_jobs');
    return saved ? JSON.parse(saved) : RICH_JOBS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kartepe_products');
    return saved ? JSON.parse(saved) : RICH_PRODUCTS;
  });

  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('kartepe_news');
    return saved ? JSON.parse(saved) : RICH_NEWS;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('kartepe_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  useEffect(() => {
    localStorage.setItem('kartepe_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('kartepe_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('kartepe_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kartepe_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('kartepe_events', JSON.stringify(events));
  }, [events]);

  // Form states
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanySector, setNewCompanySector] = useState('İş Makinası');
  const [newCompanyCity, setNewCompanyCity] = useState('Kartepe');
  const [newCompanyBlock, setNewCompanyBlock] = useState('A');
  const [newCompanyDesc, setNewCompanyDesc] = useState('');
  const [newCompanyPhone, setNewCompanyPhone] = useState('');
  const [newCompanyEmail, setNewCompanyEmail] = useState('');
  const [newCompanyAddress, setNewCompanyAddress] = useState('');

  // Contact / Management message form
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgText, setMsgText] = useState('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAddCompanySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newCompanyPhone) {
      showToast('Lütfen zorunlu alanları doldurun.');
      return;
    }
    const newComp: Company = {
      id: String(Date.now()),
      name: newCompanyName,
      sector: newCompanySector,
      city: newCompanyCity,
      description: newCompanyDesc || 'Kartepe Sanayi Kooperatifi üye işletmesi.',
      phone: newCompanyPhone,
      email: newCompanyEmail || 'iletisim@kurtulus.com',
      address: newCompanyAddress || `Köseköy Sanayi Sitesi ${newCompanyBlock} Blok`,
      block: newCompanyBlock,
      rating: 5.0,
      productsCount: 1,
      verified: false
    };
    setCompanies([newComp, ...companies]);
    setIsAddCompanyOpen(false);
    setNewCompanyName('');
    setNewCompanyDesc('');
    setNewCompanyPhone('');
    setNewCompanyEmail('');
    setNewCompanyAddress('');
    showToast('Firma / Üye kaydınız başarıyla eklendi ve kaydedildi!');
  };

  const handleManagementMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgName || !msgText) {
      showToast('Lütfen adınızı ve mesajınızı yazın.');
      return;
    }
    setIsContactModalOpen(false);
    setMsgName('');
    setMsgEmail('');
    setMsgText('');
    showToast('Yönetime mesajınız başarıyla iletildi ve kaydedildi.');
  };

  const handleHeroSearchAction = () => {
    setSelectedSectorFilter(heroSearchSector);
    setActiveTab('firmalar');
  };

  const renderSectorIconCover = (sectorName: string) => {
    let IconComp = Factory;
    if (sectorName === 'İş Makinası') IconComp = Truck;
    else if (sectorName === 'Oto Tamir') IconComp = Wrench;
    else if (sectorName === 'Talaşlı İmalat') IconComp = Hammer;
    else if (sectorName === 'Elektrik & Elektronik') IconComp = Zap;
    else if (sectorName === 'Alışveriş') IconComp = Package;
    else if (sectorName === 'Hizmet') IconComp = ShieldCheck;
    else if (sectorName === 'Eğitim') IconComp = FileText;
    else if (sectorName === 'Sağlık') IconComp = Info;
    else if (sectorName === 'Otomobil') IconComp = Compass;
    else if (sectorName === 'Diğer') IconComp = Layers;

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0D2C54] via-[#163c6e] to-[#0D2C54] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F5B82E_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="w-16 h-16 rounded-2xl bg-[#F5B82E]/20 border border-[#F5B82E]/40 flex items-center justify-center text-[#F5B82E] mb-3 shadow-lg group-hover:rotate-6 transition-transform">
          <IconComp className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold tracking-wider text-[#F5B82E] uppercase">S.S. Kartepe Sanayi</span>
        <span className="text-sm font-semibold text-white/90 mt-1 text-center truncate max-w-[90%]">{sectorName}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-[#F5B82E] selection:text-[#0D2C54] overflow-x-hidden">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#0D2C54] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-[#F5B82E]/40 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#F5B82E] shrink-0" />
          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}

      {/* Top Utility Bar */}
      <div className="bg-[#0D2C54] text-white/90 text-xs py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" />
              Köseköy Mah. Sanayi Sitesi Kartepe / Kocaeli
            </span>
            <span className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" />
              +90 (262) 371 00 41
            </span>
          </div>
          <div className="flex items-center justify-center gap-4">
            <span className="bg-[#F5B82E]/20 text-[#F5B82E] px-2.5 py-0.5 rounded-full font-medium text-[11px]">
              ISO 9001 Kalite Sertifikalı Bölge
            </span>
            <span className="text-white/65 hidden sm:inline">|</span>
            <span className="text-white/90 font-medium hidden sm:inline">180+ Üye Firma</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-45 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-6">
          
          {/* Logo */}
          <button 
            onClick={() => setActiveTab('anasayfa')}
            className="flex items-center group focus:outline-none shrink-0"
          >
            <img 
              src="/public/assets/aistudio/image_371be2e1.png" 
              alt="S.S. Kartepe Küçük Sanayi Kooperatifi" 
              className="h-12 sm:h-14 w-auto object-contain group-hover:opacity-95 transition-opacity"
            />
          </button>

          {/* Navigation Links with animated hover underline */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            {[
              { id: 'anasayfa', label: 'Anasayfa' },
              { id: 'firmalar', label: 'Firmalar' },
              { id: 'haberler', label: 'Haberler' },
              { id: 'is_ilanlari', label: 'İş İlanları' },
              { id: 'urunler', label: 'Ürünler' },
              { id: 'sektorler', label: 'Sektörler' },
              { id: 'etkinlikler', label: 'Etkinlikler' },
              { id: 'iletisim', label: 'İletişim' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)}
                className={`whitespace-nowrap shrink-0 transition-colors py-2 relative font-medium group ${
                  activeTab === item.id 
                    ? 'text-[#0D2C54] font-semibold' 
                    : 'text-slate-600 hover:text-[#0D2C54]'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-[#F5B82E] transition-all duration-300 rounded-full ${
                  activeTab === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsLoginOpen(true)}
              className="px-4 py-2.5 text-xs font-semibold text-[#0D2C54] bg-slate-100 hover:bg-slate-200 rounded-xl transition-all duration-300 hover:scale-[1.02] whitespace-nowrap"
            >
              <LogIn className="w-4 h-4 inline-block mr-1.5" />
              Giriş Yap
            </button>
            <button
              onClick={() => setIsAddCompanyOpen(true)}
              className="px-4 py-2.5 text-xs font-semibold text-[#0D2C54] bg-[#F5B82E] hover:bg-[#e4a720] rounded-xl shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4 inline-block mr-1.5" />
              Firma Ekle
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-[#0D2C54] hover:bg-slate-200 transition-colors focus:outline-none"
            aria-label="Menüyü Aç"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl py-4 px-6 space-y-3 animate-fade-in z-50">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              {[
                { id: 'anasayfa', label: 'Anasayfa' },
                { id: 'firmalar', label: 'Firmalar' },
                { id: 'haberler', label: 'Haberler' },
                { id: 'is_ilanlari', label: 'İş İlanları' },
                { id: 'urunler', label: 'Ürünler' },
                { id: 'sektorler', label: 'Sektörler' },
                { id: 'etkinlikler', label: 'Etkinlikler' },
                { id: 'iletisim', label: 'İletişim' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as TabType);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === item.id 
                      ? 'bg-[#0D2C54] text-[#F5B82E]' 
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={() => {
                  setIsLoginOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 text-xs font-semibold text-[#0D2C54] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Giriş Yap
              </button>
              <button
                onClick={() => {
                  setIsAddCompanyOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 text-xs font-semibold text-[#0D2C54] bg-[#F5B82E] hover:bg-[#e4a720] rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                Firma Ekle
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* ==================== ANASAYFA ==================== */}
        {activeTab === 'anasayfa' && (
          <div className="space-y-16 pb-20">
            
            {/* Hero Section */}
            <section className="relative bg-[#0D2C54] text-white overflow-hidden">
              <div className="absolute inset-0 z-0 opacity-25 mix-blend-overlay">
                <img 
                  src="/src/assets/images/kartepe_sanayi_hero_1796571032940.jpg" 
                  alt="Kartepe Sanayi" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D2C54] via-[#0D2C54]/90 to-transparent z-0" />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 lg:py-28 relative z-10 space-y-8">
                <div className="max-w-3xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B82E]/20 text-[#F5B82E] text-xs font-semibold tracking-wide border border-[#F5B82E]/30">
                    <ShieldCheck className="w-4 h-4" />
                    Kocaeli'nin Üreten Kalbi
                  </div>
                  
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                    S.S. Kartepe Küçük Sanayi Hizmet ve İşletme Kooperatifi
                  </h1>
                  
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                    180’den fazla yenilikçi imalatçı firmamız, güçlü altyapımız ve nitelikli iş gücümüzle Türk sanayisine değer katıyoruz.
                  </p>
                </div>

                {/* Advanced Hero Search Bar (Cleanly separated from bottom-left button) */}
                <div className="bg-white p-3 rounded-2xl shadow-2xl max-w-5xl grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                  <div className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input 
                      type="text" 
                      placeholder="Firma adını yazınız..." 
                      value={heroSearchText}
                      onChange={(e) => setHeroSearchText(e.target.value)}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <select
                      value={heroSearchCity}
                      onChange={(e) => setHeroSearchCity(e.target.value)}
                      className="w-full bg-transparent text-slate-900 text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="Tümü">Tüm Bölgeler</option>
                      <option value="Kartepe">Kartepe</option>
                      <option value="İzmit">İzmit</option>
                      <option value="Başiskele">Başiskele</option>
                      <option value="Gebze">Gebze</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <Layers className="w-4 h-4 text-slate-400 shrink-0" />
                    <select
                      value={heroSearchSector}
                      onChange={(e) => setHeroSearchSector(e.target.value)}
                      className="w-full bg-transparent text-slate-900 text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="Tümü">Tüm Sektörler</option>
                      {EXACT_SECTORS.map(sec => (
                        <option key={sec.id} value={sec.name}>{sec.name}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={handleHeroSearchAction}
                    className="bg-[#0D2C54] hover:bg-[#163c6e] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-md w-full"
                  >
                    <span>Sonuçları Göster</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B82E]" />
                  </button>
                </div>
              </div>
            </section>

            {/* Sektör Kartları (Micro-animations: hover:-translate-y-1.5, shadow-xl, hover:border-[#F5B82E]) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C54] tracking-tight">
                    Sektörler ve Faaliyet Alanları
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Küçük sanayi sitemizde kayıtlı tam sektör dağılımı ve firma sayıları.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('sektorler')}
                  className="text-sm font-semibold text-[#0D2C54] hover:text-[#163c6e] flex items-center gap-1.5 self-start md:self-auto"
                >
                  <span>Tüm Sektörleri İncele</span>
                  <ChevronRight className="w-4 h-4 text-[#F5B82E]" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {EXACT_SECTORS.map((sec) => {
                  const IconComp = sec.icon;
                  return (
                    <div
                      key={sec.id}
                      onClick={() => {
                        setSelectedSectorFilter(sec.name);
                        setActiveTab('firmalar');
                      }}
                      className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${sec.color} font-bold group-hover:bg-[#0D2C54] group-hover:text-[#F5B82E] transition-colors`}>
                          <IconComp className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-base group-hover:text-[#0D2C54] transition-colors">
                            {sec.name}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {sec.count} Firma
                          </p>
                        </div>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0D2C54]">
                        <span>Firmaları Gör</span>
                        <ArrowRight className="w-4 h-4 text-[#F5B82E] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Örnek Üye Firmalar */}
            <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C54] tracking-tight">
                    Örnek Üye Firmalarımızdan Seçmeler
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Bölgemizin önde gelen üretim ve hizmet tesisleri.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('firmalar')}
                  className="text-sm font-semibold text-[#0D2C54] hover:text-[#163c6e] flex items-center gap-1.5"
                >
                  <span>Tüm Firmaları Listele ({companies.length})</span>
                  <ChevronRight className="w-4 h-4 text-[#F5B82E]" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.slice(0, 6).map((comp) => (
                  <div
                    key={comp.id}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        {renderSectorIconCover(comp.sector)}
                        <div className="absolute top-3 left-3 bg-[#0D2C54]/90 backdrop-blur-md text-[#F5B82E] px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 z-10">
                          <Factory className="w-3.5 h-3.5" />
                          {comp.sector}
                        </div>
                        <div className="absolute top-3 right-3 bg-white text-slate-900 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm z-10">
                          Blok {comp.block}
                        </div>
                      </div>
                      
                      <div className="p-6 space-y-3">
                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0D2C54] transition-colors">
                          {comp.name}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {comp.description}
                        </p>
                        
                        <div className="space-y-1.5 pt-2 text-xs text-slate-500">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{comp.address} ({comp.city})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{comp.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span>{comp.rating} Puan</span>
                      </div>
                      <button
                        onClick={() => setSelectedCompanyDetail(comp)}
                        className="px-4 py-2 bg-slate-100 hover:bg-[#0D2C54] hover:text-white text-[#0D2C54] rounded-xl text-xs font-semibold transition-colors"
                      >
                        Detaylar & İletişim
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Yan Yana İki Kompakt Özet Blok */}
            <section className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Son İş İlanları Özet Blok */}
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#0D2C54] flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-[#F5B82E]" />
                      Son İş İlanları
                    </h3>
                    <button
                      onClick={() => setActiveTab('is_ilanlari')}
                      className="text-xs font-semibold text-[#0D2C54] hover:text-[#163c6e] flex items-center gap-1 group"
                    >
                      <span>Tümünü Gör ({jobs.length})</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {jobs.slice(0, 3).map(j => (
                      <div key={j.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-[#0D2C54] hover:shadow-md transition-all space-y-1">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="font-semibold text-[#0D2C54] bg-[#F5B82E]/20 px-2.5 py-0.5 rounded">{j.sector}</span>
                          <span className="text-slate-400">{j.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900">{j.title}</h4>
                        <p className="text-xs text-slate-600 font-medium">{j.company}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('is_ilanlari')}
                  className="w-full py-3 bg-[#0D2C54] hover:bg-[#163c6e] text-white rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-[1.02]"
                >
                  Tüm İş İlanlarını İncele ve Başvur
                </button>
              </div>

              {/* Son Haberler Özet Blok */}
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#0D2C54] flex items-center gap-2">
                      <Newspaper className="w-5 h-5 text-[#F5B82E]" />
                      Son Haberler & Duyurular
                    </h3>
                    <button
                      onClick={() => setActiveTab('haberler')}
                      className="text-xs font-semibold text-[#0D2C54] hover:text-[#163c6e] flex items-center gap-1 group"
                    >
                      <span>Tümünü Gör ({news.length})</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {news.slice(0, 3).map(n => (
                      <div 
                        key={n.id} 
                        onClick={() => setSelectedNewsDetail(n)}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 hover:border-[#0D2C54] hover:shadow-md transition-all space-y-1 cursor-pointer"
                      >
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded">{n.category}</span>
                          <span className="text-slate-400">{n.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{n.title}</h4>
                        <p className="text-xs text-slate-600 line-clamp-1">{n.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('haberler')}
                  className="w-full py-3 bg-[#0D2C54] hover:bg-[#163c6e] text-white rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-[1.02]"
                >
                  Tüm Haberleri ve Duyuruları Oku
                </button>
              </div>

            </section>

          </div>
        )}

        {/* ==================== FIRMALAR ==================== */}
        {activeTab === 'firmalar' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-[#0D2C54]">Üye Firmalar Rehberi ({companies.length})</h1>
                <p className="text-sm text-slate-600 mt-1">
                  S.S. Kartepe Küçük Sanayi Kooperatifi üye işletmeleri ve blok bilgileri.
                </p>
              </div>
              <button
                onClick={() => setIsAddCompanyOpen(true)}
                className="px-5 py-3 bg-[#F5B82E] hover:bg-[#e4a720] text-[#0D2C54] font-bold text-sm rounded-xl shadow-sm flex items-center gap-2 self-start transition-all hover:scale-[1.02]"
              >
                <PlusCircle className="w-4 h-4" />
                Yeni Firma Kaydı Ekle
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 w-full flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Firma adı, unvanı veya anahtar kelime yazın..."
                  value={heroSearchText}
                  onChange={(e) => setHeroSearchText(e.target.value)}
                  className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
              </div>

              <div className="w-full md:w-72">
                <select
                  value={selectedSectorFilter}
                  onChange={(e) => setSelectedSectorFilter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 font-medium focus:outline-none focus:border-[#0D2C54]"
                >
                  <option value="Tümü">Tüm Sektörler ({EXACT_SECTORS.reduce((acc, s) => acc + s.count, 0)})</option>
                  {EXACT_SECTORS.map((sec) => (
                    <option key={sec.id} value={sec.name}>{sec.name} ({sec.count})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Companies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies
                .filter(comp => {
                  const matchSearch = comp.name.toLowerCase().includes(heroSearchText.toLowerCase()) ||
                                      comp.description.toLowerCase().includes(heroSearchText.toLowerCase()) ||
                                      comp.sector.toLowerCase().includes(heroSearchText.toLowerCase());
                  const matchSector = selectedSectorFilter === 'Tümü' || comp.sector === selectedSectorFilter;
                  const matchCity = heroSearchCity === 'Tümü' || comp.city === heroSearchCity;
                  const matchBlock = !selectedBlockFilter || comp.block === selectedBlockFilter;
                  return matchSearch && matchSector && matchCity && matchBlock;
                })
                .map((comp) => (
                  <div
                    key={comp.id}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        {renderSectorIconCover(comp.sector)}
                        <div className="absolute top-3 left-3 bg-[#0D2C54]/90 backdrop-blur-md text-[#F5B82E] px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 z-10">
                          <Factory className="w-3.5 h-3.5" />
                          {comp.sector}
                        </div>
                        <div className="absolute top-3 right-3 bg-white text-slate-900 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm z-10">
                          Blok {comp.block}
                        </div>
                      </div>
                      
                      <div className="p-6 space-y-3">
                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0D2C54] transition-colors">
                          {comp.name}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {comp.description}
                        </p>
                        
                        <div className="space-y-1.5 pt-2 text-xs text-slate-500">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{comp.address} ({comp.city})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{comp.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span>{comp.rating} Puan</span>
                      </div>
                      <button
                        onClick={() => setSelectedCompanyDetail(comp)}
                        className="px-4 py-2 bg-slate-100 hover:bg-[#0D2C54] hover:text-white text-[#0D2C54] rounded-xl text-xs font-semibold transition-colors"
                      >
                        Detaylar & İletişim
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==================== HABERLER ==================== */}
        {activeTab === 'haberler' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-[#0D2C54]">Haberler ve Duyurular ({news.length})</h1>
                <p className="text-sm text-slate-600 mt-1">
                  Kooperatifimizden en güncel duyurular ve üye firmalardan haberler.
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-200/70 p-1.5 rounded-xl">
                {(['Hepsi', 'Genel', 'Firmalardan Haberler'] as const).map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedNewsSubTab(sub)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                      selectedNewsSubTab === sub 
                        ? 'bg-[#0D2C54] text-[#F5B82E] shadow-sm' 
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news
                .filter(item => selectedNewsSubTab === 'Hepsi' || item.category === selectedNewsSubTab)
                .map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedNewsDetail(item)}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#0D2C54] bg-[#F5B82E]/20 px-3 py-1 rounded-full">
                          {item.category}
                        </span>
                        <span className="text-slate-400">{item.date}</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0D2C54] transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0D2C54]">Haberin Devamı</span>
                      <ArrowRight className="w-4 h-4 text-[#F5B82E] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==================== İŞ İLANLARI ==================== */}
        {activeTab === 'is_ilanlari' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-[#0D2C54]">İş İlanları ve Kariyer ({jobs.length})</h1>
                <p className="text-sm text-slate-600 mt-1">
                  Kartepe Küçük Sanayi üye firmalarımızın açık pozisyonları. Başvurularınız anında kaydedilir.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {jobs.map((job) => (
                <div 
                  key={job.id}
                  className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#F5B82E] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="bg-[#0D2C54] text-white font-semibold px-2.5 py-1 rounded-md">
                        {job.sector}
                      </span>
                      <span className="bg-amber-100 text-amber-800 font-semibold px-2.5 py-1 rounded-md">
                        {job.type}
                      </span>
                      <span className="text-slate-400">• {job.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0D2C54] transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#0D2C54] flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#F5B82E]" />
                      {job.company}
                    </p>
                    <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        showToast(`"${job.title}" pozisyonu için iş başvurunuz başarıyla kaydedildi!`);
                      }}
                      className="px-5 py-2.5 bg-[#F5B82E] hover:bg-[#e4a720] text-[#0D2C54] font-bold text-xs rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-xs"
                    >
                      Hemen Başvur
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== ÜRÜNLER ==================== */}
        {activeTab === 'urunler' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-[#0D2C54]">Üye Firma Ürünleri ve Çözümleri ({products.length})</h1>
              <p className="text-sm text-slate-600 mt-1">
                Sanayi sitemizde üretilen endüstriyel parça, makine ve ekipmanlar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      {renderSectorIconCover(prod.sector)}
                      <div className="absolute top-3 left-3 bg-[#0D2C54]/90 text-[#F5B82E] px-3 py-1 rounded-full text-xs font-semibold z-10">
                        {prod.sector}
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-3">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block">
                        {prod.company}
                      </span>
                      <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0D2C54] transition-colors">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      {prod.priceInfo}
                    </span>
                    <button
                      onClick={() => showToast(`"${prod.name}" için teklif talebiniz firmaya iletildi.`)}
                      className="px-4 py-2 bg-[#0D2C54] hover:bg-[#163c6e] text-white rounded-xl text-xs font-semibold transition-colors"
                    >
                      Teklif Al
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== SEKTÖRLER ==================== */}
        {activeTab === 'sektorler' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-[#0D2C54]">Sanayi Sektörlerimiz</h1>
              <p className="text-sm text-slate-600 mt-1">
                Kooperatifimiz bünyesindeki sektör dağılımı ve firma sayıları.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {EXACT_SECTORS.map((sec) => {
                const IconC = sec.icon;
                return (
                  <div
                    key={sec.id}
                    onClick={() => {
                      setSelectedSectorFilter(sec.name);
                      setActiveTab('firmalar');
                    }}
                    className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#F5B82E] transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${sec.color} font-bold group-hover:bg-[#0D2C54] group-hover:text-[#F5B82E] transition-colors`}>
                        <IconC className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xl group-hover:text-[#0D2C54] transition-colors">
                          {sec.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 font-medium">
                          {sec.count} Firma
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0D2C54]">
                      <span>Bu Sektördeki Firmaları Listele</span>
                      <ArrowRight className="w-4 h-4 text-[#F5B82E] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== ETKİNLİKLER ==================== */}
        {activeTab === 'etkinlikler' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-[#0D2C54]">Etkinlikler ve Zirveler</h1>
              <p className="text-sm text-slate-600 mt-1">
                Sanayi sitemizde gerçekleşen B2B buluşmalar ve eğitim seminerleri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((ev) => (
                <div key={ev.id} className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#F5B82E] transition-all duration-300 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#0D2C54]">
                      <span className="bg-[#F5B82E]/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {ev.date}
                      </span>
                      <span>{ev.time}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0D2C54] transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0D2C54]" />
                      {ev.location}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>
                  <button
                    onClick={() => showToast(`"${ev.title}" etkinliği için kaydınız alındı!`)}
                    className="w-full mt-6 py-3 bg-[#0D2C54] hover:bg-[#163c6e] text-white rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-[1.02]"
                  >
                    Etkinliğe Katıl / Yerini Ayır
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== İLETİŞİM ==================== */}
        {activeTab === 'iletisim' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
            <div>
              <h1 className="text-3xl font-bold text-[#0D2C54]">İletişim Bilgileri</h1>
              <p className="text-sm text-slate-600 mt-1">
                S.S. Kartepe Küçük Sanayi Hizmet ve İşletme Kooperatifi yönetim merkezi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
                <h3 className="text-xl font-bold text-[#0D2C54]">Kooperatif İletişim Merkezimiz</h3>
                
                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0D2C54] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Adres</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Köseköy Mahallesi, Sanayi Sitesi A-F Bloklar Kartepe / Kocaeli</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Telefon</h4>
                      <p className="text-xs text-slate-600 mt-0.5">+90 (262) 371 00 41 / +90 (262) 371 00 42</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0D2C54] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">E-Posta</h4>
                      <p className="text-xs text-slate-600 mt-0.5">bilgi@kartepesanayi.koop.tr</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
                <h3 className="text-xl font-bold text-[#0D2C54]">Yönetime Mesaj Gönderin</h3>
                <form onSubmit={handleManagementMessageSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Adınız Soyadınız *</label>
                    <input 
                      type="text" 
                      required
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                      placeholder="Ahmet Yılmaz" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">E-Posta Adresiniz</label>
                    <input 
                      type="email" 
                      value={msgEmail}
                      onChange={(e) => setMsgEmail(e.target.value)}
                      placeholder="ahmet@ornek.com" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mesajınız *</label>
                    <textarea 
                      rows={4} 
                      required
                      value={msgText}
                      onChange={(e) => setMsgText(e.target.value)}
                      placeholder="Görüş, öneri veya talebinizi yazın..." 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-3.5 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-sm rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-sm"
                  >
                    Yönetime Gönder ve Kaydet
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ==================== FIXED FLOATING ACTION BUTTONS (Collision fixed) ==================== */}

      {/* Sol alttaki sabit buton: Sağ alttaki butonlarla hizalandı ve arama çubuğu çakışması önlendi */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <button
          onClick={() => setIsAddCompanyOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0D2C54] hover:bg-[#163c6e] text-white rounded-full shadow-2xl font-bold text-xs border border-white/20 transition-all duration-300 hover:scale-105"
        >
          <PlusCircle className="w-4 h-4 text-[#F5B82E]" />
          <span>Firma Ekle</span>
        </button>
      </div>

      {/* Sağ altta üst üste iki yuvarlak sabit buton */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => setIsBlockGuideOpen(true)}
          title="Site İçi Blok Rehberi"
          className="w-12 h-12 rounded-full bg-[#F5B82E] hover:bg-[#e4a720] text-[#0D2C54] flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 font-bold border border-white/40"
        >
          <LayoutGrid className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsContactModalOpen(true)}
          title="Yönetime Mesaj"
          className="w-12 h-12 rounded-full bg-[#0D2C54] hover:bg-[#163c6e] text-[#F5B82E] flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 font-bold border border-white/20"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-[#0D2C54] text-white mt-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 md:col-span-1">
            <div className="inline-block p-2.5 bg-white rounded-2xl shadow-md border border-slate-200">
              <img 
                src="/public/assets/aistudio/image_371be2e1.png" 
                alt="Logo" 
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kocaeli Kartepe'nin üretim üssü, imalatçıların güvenilir buluşma ve kalkınma merkezi.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-4 text-[#F5B82E]">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><button onClick={() => setActiveTab('anasayfa')} className="hover:text-white">Anasayfa</button></li>
              <li><button onClick={() => setActiveTab('firmalar')} className="hover:text-white">Üye Firmalar</button></li>
              <li><button onClick={() => setActiveTab('sektorler')} className="hover:text-white">Sektörler</button></li>
              <li><button onClick={() => setActiveTab('is_ilanlari')} className="hover:text-white">İş İlanları</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-4 text-[#F5B82E]">Kurumsal</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><button onClick={() => setActiveTab('haberler')} className="hover:text-white">Haberler ve Duyurular</button></li>
              <li><button onClick={() => setActiveTab('etkinlikler')} className="hover:text-white">Etkinlikler</button></li>
              <li><button onClick={() => setIsAddCompanyOpen(true)} className="hover:text-white">Firma Kaydı Ekle</button></li>
              <li><button onClick={() => setActiveTab('iletisim')} className="hover:text-white">İletişim</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-4 text-[#F5B82E]">İletişim & Konum</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Köseköy Mah. Sanayi Sitesi A-F Bloklar Kartepe / Kocaeli<br />
              Tel: +90 (262) 371 00 41<br />
              Email: bilgi@kartepesanayi.koop.tr
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 border-t border-white/10 text-center text-xs text-slate-400">
          <p>© 2026 S.S. Kartepe Küçük Sanayi Hizmet ve İşletme Kooperatifi. Tüm hakları saklıdır.</p>
        </div>
      </footer>

      {/* ==================== MODALS ==================== */}

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 relative shadow-2xl animate-fade-in">
            <button 
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0D2C54] text-[#F5B82E] flex items-center justify-center font-bold">
                <LogIn className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0D2C54]">Üye Girişi</h3>
                <p className="text-xs text-slate-500">Kooperatif üyesi işletme paneline giriş yapın</p>
              </div>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoginOpen(false);
                showToast('Başarıyla giriş yapıldı! Hoş geldiniz.');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Firma E-Posta veya Üye Kodu</label>
                <input 
                  type="text" 
                  required
                  placeholder="ornek@firma.com" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Şifre</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-sm rounded-xl transition-colors shadow-sm"
              >
                Giriş Yap
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Company Modal */}
      {isAddCompanyOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 relative shadow-2xl my-8">
            <button 
              onClick={() => setIsAddCompanyOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F5B82E] text-[#0D2C54] flex items-center justify-center font-bold">
                <PlusCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0D2C54]">Firma Ekle / Üye Başvurusu</h3>
                <p className="text-xs text-slate-500">Kartepe Sanayi Kooperatifi üye rehberine işletmenizi ekleyin</p>
              </div>
            </div>

            <form onSubmit={handleAddCompanySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Firma Ünvanı *</label>
                <input 
                  type="text" 
                  required
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  placeholder="Örn: Kartepe Mekanik ve Otomasyon San." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Sektör *</label>
                  <select
                    value={newCompanySector}
                    onChange={(e) => setNewCompanySector(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  >
                    {EXACT_SECTORS.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Şehir / Bölge *</label>
                  <select
                    value={newCompanyCity}
                    onChange={(e) => setNewCompanyCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  >
                    <option value="Kartepe">Kartepe</option>
                    <option value="İzmit">İzmit</option>
                    <option value="Başiskele">Başiskele</option>
                    <option value="Gebze">Gebze</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Blok *</label>
                  <select
                    value={newCompanyBlock}
                    onChange={(e) => setNewCompanyBlock(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  >
                    <option value="A">Blok A</option>
                    <option value="B">Blok B</option>
                    <option value="C">Blok C</option>
                    <option value="D">Blok D</option>
                    <option value="E">Blok E</option>
                    <option value="F">Blok F</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Telefon *</label>
                  <input 
                    type="text" 
                    required
                    value={newCompanyPhone}
                    onChange={(e) => setNewCompanyPhone(e.target.value)}
                    placeholder="+90 (262) ..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">E-Posta</label>
                  <input 
                    type="email" 
                    value={newCompanyEmail}
                    onChange={(e) => setNewCompanyEmail(e.target.value)}
                    placeholder="info@firma.com" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Adres / Dükkan No</label>
                  <input 
                    type="text" 
                    value={newCompanyAddress}
                    onChange={(e) => setNewCompanyAddress(e.target.value)}
                    placeholder="Sanayi Sitesi A Blok No:15" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Firma Hakkında Kısa Bilgi</label>
                <textarea 
                  rows={3} 
                  value={newCompanyDesc}
                  onChange={(e) => setNewCompanyDesc(e.target.value)}
                  placeholder="Ürettiğiniz ürünler, verdiğiniz hizmetler..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-sm rounded-xl transition-colors shadow-sm"
              >
                Firma Kaydını Tamamla ve Kaydet
              </button>
            </form>
          </div>
        </div>
      )}

      {/* A-F Block Guide Modal */}
      {isBlockGuideOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 space-y-6 relative shadow-2xl my-8">
            <button 
              onClick={() => setIsBlockGuideOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0D2C54] text-[#F5B82E] flex items-center justify-center font-bold">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0D2C54]">Site İçi Blok Rehberi (A - F Bloklar)</h3>
                <p className="text-xs text-slate-500">Sanayi sitemizdeki blok yerleşimini incelemek için bir bloğa tıklayın</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {['A', 'B', 'C', 'D', 'E', 'F'].map((blockName) => {
                const countInBlock = companies.filter(c => c.block === blockName).length;
                return (
                  <button
                    key={blockName}
                    onClick={() => {
                      setSelectedBlockFilter(blockName);
                      setIsBlockGuideOpen(false);
                      setActiveTab('firmalar');
                      showToast(`Blok ${blockName} firmaları filtrelendi.`);
                    }}
                    className="p-5 rounded-2xl border-2 border-slate-200 hover:border-[#0D2C54] bg-slate-50 hover:bg-blue-50/50 text-left transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xl font-black text-[#0D2C54] group-hover:scale-110 inline-block transition-transform">
                        Blok {blockName}
                      </span>
                      <p className="text-xs text-slate-500 mt-2">
                        {countInBlock} Kayıtlı İşletme
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#0D2C54]">
                      <span>Firmaları Gör</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5B82E]" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-xs text-slate-500">Tüm bloklarda toplam {companies.length} firma bulunmaktadır.</span>
              <button
                onClick={() => {
                  setSelectedBlockFilter(null);
                  setIsBlockGuideOpen(false);
                  setActiveTab('firmalar');
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
              >
                Tüm Firmaları Göster
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact / Management Message Modal */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 relative shadow-2xl animate-fade-in">
            <button 
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0D2C54] text-[#F5B82E] flex items-center justify-center font-bold">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0D2C54]">Yönetime Mesaj Gönder</h3>
                <p className="text-xs text-slate-500">Kooperatif yönetimine doğrudan talebinizi iletin</p>
              </div>
            </div>

            <form onSubmit={handleManagementMessageSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Adınız Soyadınız *</label>
                <input 
                  type="text" 
                  required
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                  placeholder="Ahmet Yılmaz" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">E-Posta Adresiniz</label>
                <input 
                  type="email" 
                  value={msgEmail}
                  onChange={(e) => setMsgEmail(e.target.value)}
                  placeholder="ahmet@ornek.com" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mesajınız *</label>
                <textarea 
                  rows={4} 
                  required
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder="Görüş, öneri veya talebinizi yazın..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0D2C54]"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-3.5 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-sm rounded-xl transition-colors shadow-sm"
              >
                Yönetime Gönder ve Kaydet
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Company Detail Modal */}
      {selectedCompanyDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 space-y-6 relative shadow-2xl my-8">
            <button 
              onClick={() => setSelectedCompanyDetail(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-100">
                {renderSectorIconCover(selectedCompanyDetail.sector)}
                <div className="absolute top-4 left-4 bg-[#0D2C54] text-[#F5B82E] px-3 py-1.5 rounded-xl text-xs font-semibold z-10">
                  {selectedCompanyDetail.sector}
                </div>
                <div className="absolute top-4 right-4 bg-white text-slate-900 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm z-10">
                  Blok {selectedCompanyDetail.block}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">{selectedCompanyDetail.name}</h2>
                  <div className="flex items-center gap-1 text-sm font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-xl">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{selectedCompanyDetail.rating} Puan</span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedCompanyDetail.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div className="space-y-1">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider">İletişim Telefonu</span>
                  <p className="font-bold text-slate-900 text-sm">{selectedCompanyDetail.phone}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider">E-Posta Adresi</span>
                  <p className="font-bold text-slate-900 text-sm">{selectedCompanyDetail.email}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider">Adres / Konum</span>
                  <p className="font-bold text-slate-900 text-sm">{selectedCompanyDetail.address} ({selectedCompanyDetail.city})</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    showToast(`${selectedCompanyDetail.name} firmasına teklif/iletişim mesajınız gönderildi.`);
                    setSelectedCompanyDetail(null);
                  }}
                  className="flex-1 py-3 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-xs rounded-xl transition-colors"
                >
                  Firma ile İletişime Geç
                </button>
                <button
                  onClick={() => setSelectedCompanyDetail(null)}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Detail Modal */}
      {selectedNewsDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 space-y-6 relative shadow-2xl my-8">
            <button 
              onClick={() => setSelectedNewsDetail(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0D2C54] bg-[#F5B82E]/20 px-3 py-1 rounded-full">
                  {selectedNewsDetail.category}
                </span>
                <span className="text-slate-500">{selectedNewsDetail.date}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{selectedNewsDetail.title}</h2>
              <p className="text-sm font-semibold text-slate-700 leading-relaxed">{selectedNewsDetail.summary}</p>
              <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">{selectedNewsDetail.content}</p>

              <button
                onClick={() => setSelectedNewsDetail(null)}
                className="w-full py-3 bg-[#0D2C54] hover:bg-[#163c6e] text-white font-bold text-xs rounded-xl transition-colors mt-4"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
