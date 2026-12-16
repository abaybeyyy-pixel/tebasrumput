import { Helmet } from "react-helmet-async";
import {
  CheckCircle2,
  Scissors,
  ShieldCheck,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  MapPin,
  Leaf,
  Trash2,
  Trees,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  AlertTriangle,
  Check,
  Clock,
  Wallet,
  Briefcase,
  FileText,
  Maximize2,
  Send,
  PhoneCall
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { JAKARTA_CITIES, INDONESIA_DISTRICTS, INDONESIA_REGIONS, INDONESIA_CITIES } from "../data/regions";

const JAKARTA_MAPS_URL = "https://maps.app.goo.gl/MmspQ5pNWGJ8cDQR8";
const PALEMBANG_MAPS_URL = "https://maps.app.goo.gl/wAi9yBwn2bsiaro17";
const JAKARTA_EMBED_URL = "https://maps.google.com/maps?q=-6.2434075,106.9153304&t=&z=17&ie=UTF8&iwloc=&output=embed";
const WA_LINK = "https://wa.me/6289502470657";

const GoogleLogo = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const blogs = [
  {
    title: "Panduan Lengkap Merawat Rumput Gajah Mini di Cuaca Terik Jakarta",
    tags: ["Tips Perawatan", "DKI Jakarta", "Rumput Gajah Mini"],
    date: "26 Mar 2026",
    desc: "Menghadapi cuaca panas perkotaan Jakarta? Pelajari teknik penyiraman, pemupukan, dan perlindungan rumput gajah mini agar tetap hijau dan terawat.",
    source: "https://kumparan.com/jasa-taman/cara-merawat-rumput-gajah-mini",
    content: `
      <h2>Tantangan Menanam Gajah Mini di Wilayah Perkotaan Tropis</h2>
      <p>Wilayah perkotaan padat seperti Jakarta dikenal memiliki indeks UV yang cukup tinggi dan suhu rata-rata yang bisa mencapai 35°C di siang hari. Bagi pemilik rumah di perumahan modern maupun area terbuka, rumput gajah mini adalah pilihan estetis, namun rentan menguning jika salah perawatan.</p>
      
      <h3>1. Teknik Penyiraman 'Deep Watering'</h3>
      <p>Banyak orang melakukan kesalahan dengan menyiram sedikit-sedikit tapi sering. Di wilayah tropis, Anda disarankan menggunakan teknik <em>deep watering</em>.</p>
      <ul>
        <li><strong>Waktu Ideal:</strong> Lakukan penyiraman antara jam 6 hingga 7 pagi. Ini memberikan waktu bagi air untuk meresap ke akar sebelum matahari mulai menyengat.</li>
        <li><strong>Volume Air:</strong> Pastikan air meresap hingga kedalaman 10-15 cm di bawah permukaan tanah.</li>
        <li><strong>Hindari Penyiraman Malam:</strong> Menyiram saat malam hari di cuaca lembap dapat memicu pertumbuhan jamur tanah.</li>
      </ul>

      <h3>2. Nutrisi Tambahan (Pemupukan)</h3>
      <p>Rumput gajah mini membutuhkan asupan Nitrogen yang konsisten. Gunakan pupuk NPK 16-16-16 setiap 2 bulan sekali. Taburkan secara merata dan segera siram agar butiran pupuk hancur dan tidak membakar daun rumput.</p>

      <h3>3. Penyiangan Gulma (Rumput Teki)</h3>
      <p>Masalah utama di taman perkotaan adalah pertumbuhan rumput teki yang sangat cepat. Cabutlah gulma hingga ke akarnya menggunakan pencukil kecil minimal satu minggu sekali agar nutrisi tanah tidak direbut.</p>

      <blockquote>
        <p><strong>Butuh Bantuan?</strong> Jika kesibukan membuat Anda sulit merawat taman secara detail, tim <strong>Tebasrumput.com</strong> siap membantu perawatan rutin dengan tim berpengalaman di seluruh wilayah DKI Jakarta.</p>
      </blockquote>
    `
  },
  {
    title: "Kapan Waktu Terbaik Memotong Rumput di Wilayah Jakarta?",
    tags: ["Jadwal", "Edukasi", "Perawatan Taman"],
    date: "25 Mar 2026",
    desc: "Frekuensi pemotongan rumput sangat dipengaruhi oleh musim dan cuaca ibu kota. Simak panduan jadwal pemangkasan untuk hasil terbaik.",
    source: "https://www.flamboyanasri.com/2021/04/jadwal-memotong-rumput.html",
    content: `
      <h2>Mengapa Jadwal Pemotongan Berbeda-beda?</h2>
      <p>Setiap wilayah memiliki karakteristik tanah dan tingkat kelembapan yang berbeda. Hal ini mengakibatkan pertumbuhan rumput liar dan tanaman hias menjadi lebih cepat pada musim tertentu.</p>
      
      <h3>Strategi Pemotongan Berdasarkan Musim</h3>
      <p>Menjaga kerapian halaman bukan hanya soal estetika, tapi juga soal kenyamanan dan kebersihan lingkungan rumah di perkotaan.</p>
      <ul>
        <li><strong>Musim Penghujan:</strong> Rumput tumbuh 2x lebih cepat. Lakukan pemangkasan setiap <strong>10-14 hari sekali</strong>. Jangan menunggu hingga setinggi lutut karena batang rumput akan mengeras dan sulit dirapikan.</li>
        <li><strong>Musim Kemarau:</strong> Pertumbuhan melambat, namun debu perkotaan sering menempel. Potonglah setiap <strong>3-4 minggu sekali</strong> dengan ketinggian yang sedikit lebih tinggi (sekitar 5 cm) untuk menjaga kelembapan akar.</li>
      </ul>

      <h3>Manfaat Memangkas Secara Konsisten</h3>
      <p>Memotong rumput secara rutin merangsang pertumbuhan tunas baru yang lebih hijau dan lembut. Selain itu, sinar matahari akan lebih mudah masuk ke sela-sela batang rumput, mencegah pertumbuhan lumut dan jamur.</p>

      <p>Tebasrumput.com menyediakan layanan langganan bulanan di seluruh kecamatan se-DKI Jakarta. Hubungi kami untuk info lebih lanjut.</p>
    `
  },
  {
    title: "Tips Perawatan Lahan & Halaman di Wilayah Palembang dan Sekitarnya",
    tags: ["Edukasi", "Palembang", "Pembersihan Lahan"],
    date: "14 Apr 2026",
    desc: "Kondisi tanah dan iklim di Palembang memerlukan penanganan khusus untuk semak liar dan pohon rindang. Simak panduan praktis dari tim Tebasrumput.com.",
    source: "https://tebasrumput.com/",
    content: `
      <h2>Karakteristik Lahan dan Pertumbuhan Rumput di Palembang</h2>
      <p>Kota Palembang dan wilayah Sumatera Selatan memiliki kelembapan tinggi dengan curah hujan tropis yang menyuburkan pertumbuhan berbagai jenis ilalang dan gulma tebal. Jika dibiarkan lebih dari 1 bulan, lahan kosong atau halaman rumah dapat dengan cepat dipenuhi semak belukar.</p>
      
      <h3>1. Pemangkasan Rutin Mencegah Sarang Hama</h3>
      <p>Rumput liar yang lebat dan lembap seringkali menjadi sarang nyamuk, tikus, atau bahkan ular. Rutin memangkas rumput setiap 2–3 minggu sekali memastikan area hunian tetap aman dan higienis bagi keluarga.</p>
      
      <h3>2. Perapihan Dahan dan Tebang Pohon Rindang</h3>
      <p>Saat musim angin kencang atau hujan deras di Palembang, dahan pohon tua yang rapuh berisiko tumbang menimpa atap atau kabel listrik. Pemangkasan dahan secara berkala adalah langkah preventif terbaik.</p>
      
      <blockquote>
        <p><strong>Layanan Tebasrumput.com Hadir di Palembang!</strong> Kami siap melayani panggilan jasa potong rumput dan tebang pohon untuk seluruh 18 kecamatan di Kota Palembang. Hubungi kami untuk survei dan konsultasi cepat.</p>
      </blockquote>
    `
  }
];

const googleReviewsRow1 = [
  { name: "Devina Muljadi", role: "10 bulan lalu", text: "hasilnya selalu memuaskan, komunikasi mudah, harga juga ramah kantong", rating: 5 },
  { name: "Angga Trians", role: "Local Guide • 2 tahun lalu", text: "Saya sudah berlangganan sangat lama, Ownernya ramah harga bersahabat , Hasil kerja cepat rapi memuaskan", rating: 5 },
  { name: "psite se", role: "2 tahun lalu", text: "Pekerjaan pak Agus ini di atas ekspektasi saya. Dan juga komunikasi nya baik sekali. Vicall via WA dengan beliau. Sangat di rekomendasi 👍👍👍", rating: 5 },
  { name: "Armin Putraabah", role: "setahun lalu", text: "Sangat membantu... lahan kosong sy jadi bersih dan pengerjaanya cukup cepat", rating: 5 },
  { name: "Suparman", role: "2 tahun lalu", text: "Hasil memuaskan bersih rapi harga bisa nego bisa melayani disemua wilayah Jakarta", rating: 5 },
  { name: "Priyo Sambadha", role: "2 tahun lalu", text: "Kualitas pekerjaan bagus dengan tarif yang pantas. Recomended.", rating: 5 }
];

const googleReviewsRow2 = [
  { name: "Rian Hidayat", role: "Local Guide • 5 bulan lalu", text: "Sangat puas dengan hasil tebang pohon dan potong rumputnya. Tim datang tepat waktu dan lokasi dibersihkan rapi.", rating: 5 },
  { name: "Siti Rahmawati", role: "8 bulan lalu", text: "Respon admin cepat sekali via WA. Pagi pesan, siang tim sudah datang pengerjaan rapi banget.", rating: 5 },
  { name: "Budi Santoso", role: "Local Guide • 1 tahun lalu", text: "Jasa potong rumput dan tebang pohon terbaik di Jakarta. Pengerjaan cepat, rapi, dan timnya profesional.", rating: 5 },
  { name: "Fajar Nugraha", role: "3 bulan lalu", text: "Sangat profesional! Rumput gajah mini di halaman rumah saya dipotong rapi persis sesuai keinginan.", rating: 5 },
  { name: "Hendra Wijaya", role: "Local Guide • 6 bulan lalu", text: "Pelayanan sangat baik, harga bersahabat dan pekerjaannya cepat selesainya. Recommended!", rating: 5 },
  { name: "Dewi Lestari", role: "4 bulan lalu", text: "Rapi, bersih, dan sangat komunikatif. Terima kasih PT Tebas Rumput Saputra!", rating: 5 }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<"terms" | "privacy" | "quotation" | null>(null);
  const [activeBlog, setActiveBlog] = useState<any>(null);

  const [quotationData, setQuotationData] = useState({
    company: "",
    picName: "",
    phone: "",
    service: "Potong Rumput",
    areaSize: "",
    address: ""
  });

  const handleQuotationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*PERMINTAAN SURAT PENAWARAN (QUOTATION) RESMI*
---------------------------------------
Nama Instansi/Perusahaan: ${quotationData.company || "-"}
Penanggung Jawab (PIC): ${quotationData.picName}
No. WA / Telp: ${quotationData.phone}
Jenis Layanan: ${quotationData.service}
Estimasi Luas / Volume: ${quotationData.areaSize || "-"}
Lokasi Pekerjaan: ${quotationData.address}
---------------------------------------
Mohon untuk dapat diterbitkan Surat Penawaran Resmi dari PT TEBAS RUMPUT SAPUTRA. Terima kasih.`;

    window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, "_blank");
    setActiveModal(null);
  };

  const [calcLength, setCalcLength] = useState<string>("");
  const [calcWidth, setCalcWidth] = useState<string>("");
  const [calcCategory, setCalcCategory] = useState<"sedang" | "tinggi" | "semak">("sedang");
  const [calcImageIndex, setCalcImageIndex] = useState(0);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    setCalcImageIndex(0);
  }, [calcCategory]);

  useEffect(() => {
    const hasOverlay = Boolean(activeModal || activeBlog || activeImage);
    document.body.style.overflow = hasOverlay ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
        setActiveBlog(null);
        setActiveImage(null);
        setIsContactOpen(false);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModal, activeBlog, activeImage]);

  const categoryDetails = {
    sedang: { title: "Rumput Sedang", price: 2000, desc: "Tinggi ≤40 cm. Tidak ada semak. Mesin bekerja 1x lintasan.", images: ["/images/rumput sedang 1.jpg", "/images/rumput sedang 2.jpg", "/images/rumput sedang 3.jpg"] },
    tinggi: { title: "Rumput Tinggi", price: 3000, desc: "Tinggi 40–100 cm. Banyak alang-alang/gulma. Memerlukan beberapa lintasan.", images: ["/images/rumput tinggi 1.jpg", "/images/rumput tinggi 2.jpg", "/images/rumput tinggi 3.jpg"] },
    semak: { title: "Semak Belukar", price: 3500, desc: "Rumput >1m / bercampur semak. Memerlukan pisau khusus & waktu lama.", images: ["/images/semak belukar 1.jpg", "/images/semak belukar 2.jpg", "/images/semak belukar 3.jpg", "/images/semak belukar 4.jpg"] }
  };

  const [formData, setFormData] = useState({
    name: "",
    province: "DKI Jakarta",
    region: "",
    city: "",
    service: "Potong Rumput"
  });

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedJakartaCity, setSelectedJakartaCity] = useState<string>(JAKARTA_CITIES[0]);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const scrollNow = () => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      const navbarOffset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    };
    window.requestAnimationFrame(scrollNow);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  const handleSelectArea = (province: string, region: string, city: string) => {
    setFormData(prev => ({ ...prev, province, region, city }));
    scrollToSection("hero-form");
  };

  const getCitiesForProvince = (province: string) => {
    return INDONESIA_CITIES[province] || [];
  };

  const handleBooking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    let message = `Halo tebasrumput.com, saya ingin memesan layanan ${formData.service}.`;
    if (formData.name || formData.region) {
      const provinceName = formData.province || "";
      const location = formData.city ? `${formData.city}, ${formData.region}, ${provinceName}` : (formData.region ? `${formData.region}, ${provinceName}` : provinceName);
      message = `Halo tebasrumput.com, saya ${formData.name || "Pelanggan"} dari ${location} ingin memesan layanan ${formData.service}.`;
    }

    window.open(`${WA_LINK}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen font-sans bg-white text-slate-900 selection:bg-primary/15 selection:text-primary overflow-x-clip">
      <Helmet>
        <title>Jasa Potong Rumput Jakarta &amp; Palembang Terdekat | Tebang Pohon — Tebasrumput.com</title>
        <meta name="description" content="Jasa potong rumput Jakarta &amp; Palembang panggilan terdekat, tebang pohon, dan babat semak lahan kosong mulai Rp1.000/m² (min. Rp250.000). Garansi bersih tuntas PT Tebas Rumput Saputra." />
        <meta name="keywords" content="jasa potong rumput jakarta, jasa potong rumput jkt, tukang potong rumput jakarta, potong rumput panggilan jakarta, jasa tebang pohon jakarta, pangkas pohon jakarta, bersih lahan kosong jakarta, babat alang-alang jakarta, potong rumput jakarta selatan, potong rumput jakarta barat, potong rumput jakarta timur, potong rumput jakarta pusat, potong rumput jakarta utara, jasa potong rumput palembang, tukang potong rumput palembang, potong rumput panggilan palembang, jasa tebang pohon palembang, pangkas pohon palembang, pembersihan lahan palembang, babat semak palembang, potong rumput ilir barat, potong rumput ilir timur, potong rumput sukarami, potong rumput alang-alang lebar, potong rumput sako, potong rumput jakabaring, potong rumput plaju, jasa potong rumput terdekat, harga potong rumput per meter, tebas rumput saputra, tebasrumput.com" />
        <link rel="canonical" href="https://tebasrumput.com/" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Jasa Potong Rumput &amp; Tebang Pohon Jakarta &amp; Palembang Terdekat — PT Tebas Rumput Saputra" />
        <meta property="og:description" content="Layanan panggilan resmi PT TEBAS RUMPUT SAPUTRA: jasa potong rumput mulai Rp1.000/m², tebang pohon aman, dan pembersihan lahan di seluruh DKI Jakarta &amp; Kota Palembang." />
        <meta property="og:image" content="https://tebasrumput.com/images/rumput%20sedang%201.jpg" />
        <meta property="og:url" content="https://tebasrumput.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content="PT TEBAS RUMPUT SAPUTRA" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Jasa Potong Rumput &amp; Tebang Pohon Jakarta &amp; Palembang Terdekat" />
        <meta name="twitter:description" content="Layanan resmi PT TEBAS RUMPUT SAPUTRA: potong rumput panggilan dan tebang pohon profesional di Jakarta &amp; Palembang." />
        <meta name="twitter:image" content="https://tebasrumput.com/images/rumput%20sedang%201.jpg" />

        {/* Geographic Meta */}
        <meta name="geo.region" content="ID-JK" />
        <meta name="geo.placename" content="Jakarta, Palembang" />
        <meta name="geo.position" content="-6.2434075;106.9153304" />
        <meta name="ICBM" content="-6.2434075, 106.9153304" />
      </Helmet>

      {/* Navbar */}
      <nav aria-label="Menu Utama" className="fixed top-0 left-0 right-0 z-50 bg-white md:bg-white/95 md:backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-18 flex items-center justify-between">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col text-left cursor-pointer"
          >
            <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              tebasrumput.com
            </span>
            <span className="text-[10px] font-semibold text-slate-500 mt-0.5">
              PT Tebas Rumput Saputra
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            <a href="#layanan" onClick={(e) => handleNavClick(e, "layanan")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Layanan</a>
            <a href="#kalkulator" onClick={(e) => handleNavClick(e, "kalkulator")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Estimasi</a>
            <a href="#alur" onClick={(e) => handleNavClick(e, "alur")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Alur</a>
            <a href="#legalitas" onClick={(e) => handleNavClick(e, "legalitas")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Legalitas</a>
            <a href="#testimoni" onClick={(e) => handleNavClick(e, "testimoni")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Testimoni</a>
            <a href="#lokasi" onClick={(e) => handleNavClick(e, "lokasi")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Lokasi</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">FAQ</a>
            <button onClick={() => handleBooking()} className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2 cursor-pointer">
              <MessageCircle className="w-4 h-4" /> Booking
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Buka navigasi menu">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 flex flex-col gap-3 max-h-[calc(100dvh-4.5rem)] overflow-y-auto animate-smooth-in">
            <a href="#layanan" onClick={(e) => handleNavClick(e, "layanan")} className="text-base font-semibold text-slate-800 py-1">Layanan</a>
            <a href="#kalkulator" onClick={(e) => handleNavClick(e, "kalkulator")} className="text-base font-semibold text-slate-800 py-1">Estimasi</a>
            <a href="#alur" onClick={(e) => handleNavClick(e, "alur")} className="text-base font-semibold text-slate-800 py-1">Alur</a>
            <a href="#keunggulan" onClick={(e) => handleNavClick(e, "keunggulan")} className="text-base font-semibold text-slate-800 py-1">Keunggulan</a>
            <a href="#legalitas" onClick={(e) => handleNavClick(e, "legalitas")} className="text-base font-semibold text-slate-800 py-1">Legalitas</a>
            <a href="#testimoni" onClick={(e) => handleNavClick(e, "testimoni")} className="text-base font-semibold text-slate-800 py-1">Testimoni</a>
            <a href="#lokasi" onClick={(e) => handleNavClick(e, "lokasi")} className="text-base font-semibold text-slate-800 py-1">Lokasi</a>
            <a href="#artikel" onClick={(e) => handleNavClick(e, "artikel")} className="text-base font-semibold text-slate-800 py-1">Artikel</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className="text-base font-semibold text-slate-800 py-1">FAQ</a>
            <button onClick={() => { setIsMenuOpen(false); handleBooking(); }} className="btn-primary w-full mt-2 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer">
              <MessageCircle className="w-4 h-4" /> Booking Sekarang
            </button>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 md:px-10 hero-surface border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-12 items-center">
            <div className="min-w-0 flex flex-col items-start text-left space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#e6f4ea] border border-[#cce8d4] text-[#166534] text-xs font-bold">
                <span>PT TEBAS RUMPUT SAPUTRA • Jakarta &amp; Palembang</span>
              </div>

              <h1 className="text-[1.75rem] sm:text-4xl md:text-[2.95rem] font-extrabold text-slate-900 tracking-tight leading-[1.16]">
                Jasa Potong Rumput &amp; Tebang Pohon Panggilan{" "}
                <span className="text-primary">Jakarta &amp; Palembang</span>
              </h1>
              
              <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                Tukang potong rumput panggilan terdekat untuk rumah tinggal, taman, perkantoran, serta babat semak ilalang &amp; tebang pohon di Jakarta dan Palembang. Dikerjakan tim berpengalaman dengan mesin modern—bersih tuntas hingga pengangkutan sisa potongan.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-1">
                <button
                  onClick={() => handleBooking()}
                  className="btn-primary w-full sm:w-auto text-sm sm:text-base px-6 py-3.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" /> 
                  <span>Chat WhatsApp Sekarang</span>
                </button>
                <button
                  onClick={() => setActiveModal("quotation")}
                  className="btn-secondary w-full sm:w-auto text-sm sm:text-base px-6 py-3.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-slate-700" />
                  <span>Minta Surat Penawaran</span>
                </button>
              </div>

              {/* Trust Metric Cards */}
              <div className="pt-4 border-t border-slate-200/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-amber-500 font-bold text-xs mb-0.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>4.9 / 5.0</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">60+ Ulasan Google</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Same-Day</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Panggilan Hari Ini</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Garansi 100%</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Bersih &amp; Rapi Tuntas</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <Wallet className="w-3.5 h-3.5" />
                    <span>Rp250.000</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Min. Charge Panggilan</p>
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div
              id="hero-form"
              className="min-w-0 bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-lg"
            >
              <div className="mb-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Jadwalkan Pengerjaan</h2>
                  <p className="text-slate-500 text-xs mt-1">Pilih wilayah Anda di Jakarta atau Palembang untuk konsultasi langsung.</p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#e6f4ea] text-[#166534] text-[11px] font-bold">
                  Respon Cepat
                </span>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors text-base sm:text-sm font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Wilayah / Provinsi</label>
                  <div className="relative">
                    <select
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors appearance-none text-base sm:text-sm font-medium pr-9"
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value, region: "", city: "" })}
                      required
                    >
                      {INDONESIA_REGIONS.map(reg => (
                        <option key={reg} value={reg}>{reg}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Kota Administrasi</label>
                    <div className="relative">
                      <select
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors appearance-none text-base sm:text-sm font-medium pr-9"
                        value={formData.region}
                        onChange={(e) => setFormData({ ...formData, region: e.target.value, city: "" })}
                        required
                      >
                        <option value="" disabled>Pilih Kota</option>
                        {getCitiesForProvince(formData.province).map(region => (
                          <option key={region} value={region}>{region}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Kecamatan</label>
                    <div className="relative">
                      <select
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors appearance-none text-base sm:text-sm font-medium pr-9 disabled:opacity-60"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        disabled={!formData.region}
                      >
                        <option value="" disabled>{formData.region ? "Pilih Kecamatan" : "Pilih Kota Dulu"}</option>
                        {formData.region && INDONESIA_DISTRICTS[formData.region]?.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Jenis Layanan</label>
                  <div className="relative">
                    <select
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors appearance-none text-base sm:text-sm font-medium pr-9"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      required
                    >
                      <option value="Potong Rumput">Potong Rumput &amp; Perapihan Taman</option>
                      <option value="Tebang Pohon">Tebang Pohon &amp; Pemangkasan Dahan</option>
                      <option value="Pembersihan Lahan Kosong">Pembersihan Lahan Kosong &amp; Alang-Alang</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 mt-1 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" /> Kirim Jadwal via WhatsApp
                </button>
                <p className="text-[11px] text-slate-500 text-center font-medium">Minimum charge panggilan Rp250.000 • Konsultasi gratis</p>
              </form>
            </div>
          </div>
        </section>

        {/* Layanan Kami */}
        <section id="layanan" className="section-padding max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">Layanan Kami</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Solusi Jasa Potong Rumput, Tebang Pohon &amp; Pembersihan Lahan</h2>
            <p className="text-slate-600 text-sm">Pengerjaan rapi dan aman untuk rumah tinggal, perkantoran, ruko, hingga lahan kosong di Jakarta &amp; Palembang.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Scissors className="w-5 h-5 text-primary" />,
                title: "Potong Rumput & Taman",
                tag: "Paling Populer",
                desc: "Pemotongan rumput taman rumah, villa, perumahan, hingga area perkantoran secara rapi dan presisi.",
                features: [
                  "Rumput Gajah Mini, Jepang, Manila, Liar",
                  "Trimming rapi pinggiran tembok & paving",
                  "Termasuk sapu & pembersihan sisa potongan",
                  "Tersedia layanan panggilan & langganan"
                ]
              },
              {
                icon: <Trees className="w-5 h-5 text-primary" />,
                title: "Tebang & Pangkas Pohon",
                tag: "Safety Pro",
                desc: "Penebangan pohon berisiko dan pemangkasan dahan rimbun (pruning) yang mendekati atap atau kabel PLN.",
                features: [
                  "Pohon kecil hingga pohon tinggi besar",
                  "Pemangkasan dahan rawan patah / tumbang",
                  "Peralatan chainsaw & tali pengaman lengkap",
                  "Opsional pemotongan kayu & angkut sampah"
                ]
              },
              {
                icon: <Trash2 className="w-5 h-5 text-primary" />,
                title: "Pembersihan Lahan Kosong",
                tag: "Lahan Luas",
                desc: "Pembabatan alang-alang tebal, semak belukar liar, dan gulma pada kavling tanah atau lahan proyek.",
                features: [
                  "Lahan tidur, kavling tanah, area gudang",
                  "Mesin babat bertenaga tinggi pisau baja",
                  "Babat tuntas semak belukar & pohon liar",
                  "Lahan bersih siap bangun atau siap jual"
                ]
              }
            ].map((item, i) => (
              <div
                key={i}
                className="card-clean p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#e6f4ea] border border-[#cce8d4] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed mb-5">{item.desc}</p>
                  
                  <ul className="space-y-2.5 mb-6 border-t border-slate-100 pt-4">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-600 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setFormData(prev => ({ ...prev, service: item.title.includes("Tebang") ? "Tebang Pohon" : item.title.includes("Lahan") ? "Pembersihan Lahan Kosong" : "Potong Rumput" }));
                    scrollToSection("hero-form");
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-slate-50 hover:bg-primary hover:text-white hover:border-primary text-slate-700 text-xs font-bold border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-auto"
                >
                  <span>Pesan Layanan Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#f0f7f2] border border-[#cce8d4] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Minimum Charge Panggilan: Rp250.000 / Kunjungan
                  </h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white text-[#166534] border border-[#cce8d4]">
                    All-in Transport &amp; Tim
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  Berlaku untuk pengerjaan area kecil agar biaya transport/BBM, mesin potong, dan tenaga tim lapangan tetap terpenuhi secara wajar. Untuk lahan lebih luas, tarif dasar dihitung mulai Rp1.000/m².
                </p>
              </div>
            </div>
            <a
              href="#kalkulator"
              onClick={(e) => handleNavClick(e, "kalkulator")}
              className="btn-primary text-xs px-4 py-2.5 inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Simulasi Tarif</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Calculator Section */}
        <section id="kalkulator" className="section-padding bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Estimasi Layanan</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Simulasi Tarif &amp; Konsultasi Potong Rumput</h2>
              <p className="text-slate-600 text-sm">Masukkan perkiraan ukuran dan pilih kondisi rumput untuk mempermudah konsultasi tarif potong rumput per meter dengan tim kami.</p>
            </div>

            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-slate-200 shadow-md grid md:grid-cols-2 gap-6 lg:gap-12 items-stretch">
              <div className="min-w-0 space-y-6 flex flex-col justify-center">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Ukuran Lahan (Meter)</label>
                  <div className="flex items-center gap-3">
                    <div className="relative w-full">
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="any"
                        placeholder="Panjang"
                        className="w-full pl-3.5 pr-10 py-3 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors text-base sm:text-sm font-semibold"
                        value={calcLength}
                        onChange={(e) => setCalcLength(e.target.value)}
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">m</span>
                    </div>
                    <div className="text-slate-400 font-bold shrink-0 text-sm">×</div>
                    <div className="relative w-full">
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="any"
                        placeholder="Lebar"
                        className="w-full pl-3.5 pr-10 py-3 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors text-base sm:text-sm font-semibold"
                        value={calcWidth}
                        onChange={(e) => setCalcWidth(e.target.value)}
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">m</span>
                    </div>
                  </div>
                  {((parseFloat(calcLength) || 0) * (parseFloat(calcWidth) || 0)) > 0 && (
                    <div className="mt-2 p-3 rounded-lg bg-[#f0f7f2] border border-[#cce8d4] flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-700">
                        Perkiraan Luas: <strong className="text-[#166534]">{((parseFloat(calcLength) || 0) * (parseFloat(calcWidth) || 0)).toLocaleString("id-ID")} m²</strong>
                      </span>
                      <span className="text-[11px] font-bold text-primary">Min. Charge Rp250.000</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700">Kondisi Rumput</label>
                  <div className="space-y-2.5">
                    {(Object.keys(categoryDetails) as Array<keyof typeof categoryDetails>).map((key) => (
                      <label
                        key={key}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          calcCategory === key
                            ? 'border-primary bg-[#f0f7f2] shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <input type="radio" name="calcCategory" value={key} className="hidden" checked={calcCategory === key} onChange={() => setCalcCategory(key)} />
                        <div className="pt-0.5">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${calcCategory === key ? 'border-primary' : 'border-slate-300'}`}>
                            {calcCategory === key && <div className="w-2 h-2 rounded-full bg-primary" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-slate-900">{categoryDetails[key].title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{categoryDetails[key].desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="min-w-0 bg-slate-900 text-white rounded-2xl flex flex-col overflow-hidden shadow-lg">
                {/* Visual Image Slider */}
                <div 
                  className="relative h-60 sm:h-72 group w-full cursor-pointer shrink-0"
                  onDoubleClick={() => setActiveImage(categoryDetails[calcCategory].images[calcImageIndex])}
                >
                  <img 
                    key={categoryDetails[calcCategory].images[calcImageIndex]}
                    src={categoryDetails[calcCategory].images[calcImageIndex]} 
                    alt={`Contoh foto pengerjaan rumput ${categoryDetails[calcCategory].title} Jakarta & Palembang - PT Tebas Rumput Saputra`} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none"></div>
                  
                  <button 
                    type="button"
                    onClick={() => setCalcImageIndex((prev) => prev === 0 ? categoryDetails[calcCategory].images.length - 1 : prev - 1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => setCalcImageIndex((prev) => prev === categoryDetails[calcCategory].images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => setActiveImage(categoryDetails[calcCategory].images[calcImageIndex])}
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                    aria-label="Perbesar foto"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Leaf className="w-3.5 h-3.5 text-emerald-300" /> Contoh {categoryDetails[calcCategory].title}
                    </span>
                    <span className="text-[11px] bg-black/55 text-slate-200 px-2 py-0.5 rounded font-semibold">
                      {calcImageIndex + 1} / {categoryDetails[calcCategory].images.length}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="mb-5 pb-4 border-b border-white/10 space-y-3">
                      {calcCategory === 'sedang' && (
                        <div>
                          <span className="text-slate-300 text-xs font-semibold block mb-1">Estimasi Tarif Dasar</span>
                          <div className="text-2xl sm:text-3xl font-extrabold text-white">
                            Mulai dari <span className="text-emerald-300">Rp1.000/m²</span>
                          </div>
                        </div>
                      )}

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 block">
                            Minimum Charge Panggilan
                          </span>
                          <span className="text-[11px] text-slate-300 leading-snug block mt-0.5">
                            Mencakup transport/BBM, mesin &amp; tenaga tim lapangan
                          </span>
                        </div>
                        <span className="text-base sm:text-lg font-extrabold text-white shrink-0">
                          Rp250.000
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <p className="text-xs text-slate-200 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" /> 
                        <span className="leading-relaxed">Sudah termasuk jasa potong rumput dan perapihan area.</span>
                      </p>
                      <p className="text-xs text-slate-300 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" /> 
                        <span className="leading-relaxed">Pengangkutan sampah keluar lokasi atau kondisi lahan sulit dapat menyesuaikan biaya.</span>
                      </p>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      const area = (parseFloat(calcLength) || 0) * (parseFloat(calcWidth) || 0);
                      const msg = `Halo tebasrumput.com, saya ingin konsultasi layanan potong rumput dengan luas lahan ${area}m² (${calcLength || 0}m x ${calcWidth || 0}m) (Kategori: ${categoryDetails[calcCategory].title}).`;
                      window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, "_blank");
                    }}
                    className="btn-primary w-full py-3.5 px-5 text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" /> Konsultasi &amp; Jadwalkan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flow Section */}
        <section id="alur" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-12 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Alur Kerja</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Cara Pemesanan Jasa Potong Rumput Panggilan</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: <MessageCircle />, title: "Pilih Layanan & Booking", desc: "Hubungi kami via WhatsApp atau isi form penjadwalan." },
                { icon: <Wallet />, title: "Konfirmasi & DP 30%", desc: "Admin mengonfirmasi jadwal, tarif (min. charge Rp250.000/kunjungan), dan DP 30%." },
                { icon: <Briefcase />, title: "Pengerjaan di Lokasi", desc: "Tim lapangan datang tepat waktu dengan peralatan lengkap." },
                { icon: <CheckCircle2 />, title: "Inspeksi & Pelunasan", desc: "Pelunasan dilakukan setelah Anda memeriksa hasil pekerjaan sudah rapi." }
              ].map((step, i) => (
                <div 
                  key={i}
                  className="card-clean p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#e6f4ea] text-primary flex items-center justify-center">
                      {React.cloneElement(step.icon as React.ReactElement, { className: "w-5 h-5" })}
                    </div>
                    <span className="text-xs font-extrabold text-slate-400">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1.5">{step.title}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Keunggulan Section */}
        <section id="keunggulan" className="section-padding bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Mengapa Pilih Kami</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Standar Kerja Rapi &amp; Dapat Dipertanggungjawabkan</h2>
              <p className="text-slate-600 text-sm">Kami mengutamakan ketepatan waktu, kerapian hasil akhir, dan kejelasan biaya sejak awal.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Pengalaman 5+ Tahun", desc: "Tim lapangan terlatih menangani halaman perumahan, perkantoran, hingga lahan proyek." },
                { title: "Respon Cepat & Terjadwal", desc: "Admin aktif setiap hari untuk penjadwalan panggilan maupun survei lokasi." },
                { title: "Peralatan Lengkap & Aman", desc: "Menggunakan mesin potong modern, chainsaw, serta perlengkapan pengaman standar." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#e6f4ea] text-primary flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Guarantee Banner */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/25 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-400/25">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-bold text-white">Komitmen Garansi Layanan 100%</h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    Hasil potongan dipastikan rata dan sisa potongan dikumpulkan rapi. Jika masih ada bagian yang kurang sesuai saat inspeksi, tim kami siap merapikan kembali di tempat.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal("quotation")}
                className="btn-primary px-5 py-3 text-xs sm:text-sm shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" /> Minta Penawaran Resmi
              </button>
            </div>
          </div>
        </section>

        {/* Legalitas Section */}
        <section id="legalitas" className="section-padding bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl mb-12 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Legalitas Resmi</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Kredibilitas &amp; Legalitas Usaha PT Tebas Rumput Saputra</h2>
              <p className="text-slate-600 text-sm">
                PT Tebas Rumput Saputra berbadan hukum resmi dan memenuhi persyaratan administrasi perpajakan untuk kerja sama perorangan maupun instansi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Card 1: SK Kemenkumham */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between group">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="bg-[#e6f4ea] p-2.5 rounded-xl text-primary">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#e6f4ea] text-[#166534]">
                      Terverifikasi Kemenkumham
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">SK Pendirian Badan Hukum</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      Keputusan Menteri Hukum dan Hak Asasi Manusia Republik Indonesia
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl space-y-2.5 border border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                      <span className="text-slate-500">Nomor SK</span>
                      <span className="font-bold text-slate-900 sm:text-right break-all">AHU-A109844.AH.01.30.Tahun 2026</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs border-t border-slate-100 pt-2.5">
                      <span className="text-slate-500">Nama Perseroan</span>
                      <span className="font-bold text-slate-900 sm:text-right break-all">TEBAS RUMPUT SAPUTRA</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[3/4] border border-slate-200 cursor-zoom-in" onClick={() => setActiveImage("/images/sk_pendirian.jpg")}>
                  <img 
                    src="/images/sk_pendirian.jpg" 
                    alt="SK Pendirian Badan Hukum PT TEBAS RUMPUT SAPUTRA - Kemenkumham RI AHU-A109844.AH.01.30.Tahun 2026" 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-3 right-3 sm:inset-0 sm:bg-black/45 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5 font-bold text-xs sm:text-sm bg-black/65 sm:bg-transparent px-3 py-1.5 sm:p-0 rounded-lg sm:rounded-none">
                    <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Perbesar</span>
                  </div>
                </div>
              </div>

              {/* Card 2: SKT DJP */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between group">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="bg-[#e6f4ea] p-2.5 rounded-xl text-primary">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#e6f4ea] text-[#166534]">
                      Terdaftar Resmi DJP
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Surat Keterangan Terdaftar (SKT)</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      Direktorat Jenderal Pajak - Kementerian Keuangan RI
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl space-y-2.5 border border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                      <span className="text-slate-500">Nomor Surat</span>
                      <span className="font-bold text-slate-900 sm:text-right break-all">S-22510/SKT-WP-CT/KPP.2004/2026</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs border-t border-slate-100 pt-2.5">
                      <span className="text-slate-500">NPWP / NIK</span>
                      <span className="font-bold text-slate-900 sm:text-right break-all">1000000010637321</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs border-t border-slate-100 pt-2.5">
                      <span className="text-slate-500">Nama Wajib Pajak</span>
                      <span className="font-bold text-slate-900 sm:text-right break-all">PT TEBAS RUMPUT SAPUTRA</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[3/4] border border-slate-200 cursor-zoom-in" onClick={() => setActiveImage("/images/skt.jpg")}>
                  <img 
                    src="/images/skt.jpg" 
                    alt="Surat Keterangan Terdaftar SKT DJP Kemenkeu RI - PT TEBAS RUMPUT SAPUTRA NPWP 1000000010637321" 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-3 right-3 sm:inset-0 sm:bg-black/45 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5 font-bold text-xs sm:text-sm bg-black/65 sm:bg-transparent px-3 py-1.5 sm:p-0 rounded-lg sm:rounded-none">
                    <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Perbesar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Reviews Marquee */}
        <section id="testimoni" className="py-16 bg-slate-50 border-t border-slate-200/80 overflow-x-clip">
          <div className="max-w-7xl mx-auto px-5 md:px-10 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Ulasan Google Maps</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Apa Kata Pelanggan Kami?</h2>
            </div>
            <p className="text-xs font-semibold text-slate-500">Rating 4.9 / 5.0 berdasarkan ulasan pelanggan Google</p>
          </div>
          
          <div className="space-y-4 relative overflow-x-clip">
            <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10" />
            <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10" />
            {/* Marquee Row 1 */}
            <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] gap-4">
              {[...googleReviewsRow1, ...googleReviewsRow1].map((t, i) => (
                <div key={i} className="w-[240px] sm:w-[270px] md:w-[290px] bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3 shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <GoogleLogo />
                  </div>
                  <p className="text-slate-700 text-xs leading-relaxed line-clamp-3 font-medium">"{t.text}"</p>
                  <div className="flex items-center gap-2.5 pt-2.5 border-t border-slate-200/80">
                    <div className="w-7 h-7 rounded-full bg-[#e6f4ea] text-primary font-bold text-xs flex items-center justify-center shrink-0">
                      {t.name[0]}
                    </div>
                    <div className="truncate">
                      <h4 className="text-slate-900 font-bold text-xs truncate">{t.name}</h4>
                      <p className="text-slate-400 text-[10px] truncate">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Marquee Row 2 */}
            <div className="flex w-fit animate-marquee-reverse hover:[animation-play-state:paused] gap-4">
              {[...googleReviewsRow2, ...googleReviewsRow2].map((t, i) => (
                <div key={i} className="w-[240px] sm:w-[270px] md:w-[290px] bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3 shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <GoogleLogo />
                  </div>
                  <p className="text-slate-700 text-xs leading-relaxed line-clamp-3 font-medium">"{t.text}"</p>
                  <div className="flex items-center gap-2.5 pt-2.5 border-t border-slate-200/80">
                    <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {t.name[0]}
                    </div>
                    <div className="truncate">
                      <h4 className="text-slate-900 font-bold text-xs truncate">{t.name}</h4>
                      <p className="text-slate-400 text-[10px] truncate">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lokasi Kantor Pusat Jakarta & Jangkauan Layanan */}
        <section id="lokasi" className="section-padding bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Kantor Pusat &amp; Jangkauan</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Lokasi Kantor Pusat Jakarta &amp; Layanan Jakarta – Palembang
              </h2>
              <p className="text-slate-600 text-sm">
                Kantor pusat resmi PT TEBAS RUMPUT SAPUTRA berada di Duren Sawit, Jakarta Timur, dengan tim lapangan panggilan untuk seluruh DKI Jakarta dan Kota Palembang.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Map Column */}
              <div className="min-w-0 lg:col-span-7 bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-full h-[290px] sm:h-[360px] md:h-[420px] rounded-xl overflow-hidden relative border border-slate-200">
                  <iframe
                    src={JAKARTA_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps Kantor Pusat Tebasrumput Jakarta"
                    className="w-full h-full"
                  ></iframe>

                  {/* Bottom Address Bar */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white text-slate-900 p-3 rounded-xl border border-slate-200 shadow-md flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span className="truncate font-semibold">
                        Jl. Dua Sembilan No.12, Duren Sawit, Jakarta Timur
                      </span>
                    </div>
                    <a
                      href={JAKARTA_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-bold shrink-0 inline-flex items-center gap-1"
                    >
                      <span>Buka Maps</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Details Column */}
              <div className="min-w-0 lg:col-span-5 space-y-4">
                <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 shadow-xs space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#e6f4ea] text-[#166534]">
                      Kantor Pusat (HQ)
                    </span>
                    <a
                      href={JAKARTA_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline font-bold inline-flex items-center gap-1"
                    >
                      <span>Google Maps</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900">PT TEBAS RUMPUT SAPUTRA — DKI Jakarta</h4>
                    <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">
                      Jl. Dua Sembilan No.12, RT.7/RW.7, Duren Sawit, Kec. Duren Sawit, Kota Jakarta Timur, DKI Jakarta 13440.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block">Jam Operasional</span>
                      <span className="font-bold text-slate-800">Setiap Hari, 06.00 – 21.00</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Telepon / WhatsApp</span>
                      <span className="font-bold text-slate-800">0895 0247 0657</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 shadow-xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 inline-block">
                      Google Bisnis Palembang
                    </span>
                    <a
                      href={PALEMBANG_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline font-bold inline-flex items-center gap-1"
                    >
                      <span>Buka Profil Maps</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 pt-1">Layanan Panggilan Kota Palembang</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Selain area DKI Jakarta, layanan panggilan kami terdaftar resmi di Google Bisnis untuk menjangkau seluruh 18 Kecamatan di Kota Palembang.
                  </p>
                </div>

                {/* Quick Contact & WA Action */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                    <PhoneCall className="w-4 h-4 text-primary" />
                    <span>Konfirmasi Lokasi &amp; Tarif Pengerjaan</span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Kirimkan alamat atau share location via WhatsApp untuk pengecekan jarak serta jadwal armada terdekat hari ini.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      onClick={() => handleBooking()}
                      className="btn-primary text-xs py-3 px-4 flex-1 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-white" />
                      <span>Chat WhatsApp Operasional</span>
                    </button>
                    <a
                      href={JAKARTA_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs py-3 px-4 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Arah Maps HQ</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Regions Section (Jakarta & Palembang) */}
        <section id="wilayah" className="section-padding bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-8 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Cakupan Wilayah</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Melayani Jasa Potong Rumput Jakarta &amp; Palembang</h2>
              <p className="text-slate-600 text-sm">Klik nama kecamatan di DKI Jakarta atau Kota Palembang untuk langsung mengisi formulir pemesanan.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* Card 1: DKI Jakarta */}
              <div className="min-w-0 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">DKI Jakarta</h3>
                    <p className="text-xs text-slate-500 mt-0.5">6 Wilayah Kota/Kabupaten Administrasi</p>
                  </div>
                  <span className="text-[11px] font-semibold text-primary bg-[#e6f4ea] px-2.5 sm:px-3 py-1 rounded-md shrink-0">
                    Jakarta
                  </span>
                </div>

                {/* City Selector Pills */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
                  {JAKARTA_CITIES.map((city) => {
                    const isSelected = selectedJakartaCity === city;
                    const count = INDONESIA_DISTRICTS[city]?.length || 0;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedJakartaCity(city)}
                        className={`min-w-0 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer border flex items-center justify-between sm:justify-start gap-1.5 ${
                          isSelected
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                        }`}
                      >
                        <span className="truncate">{city}</span>
                        <span className={`shrink-0 text-[10px] px-1.5 py-0.5 rounded ${isSelected ? "bg-white/15 text-white" : "bg-white text-slate-500"}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div key={selectedJakartaCity} className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2 animate-smooth-in">
                  {INDONESIA_DISTRICTS[selectedJakartaCity]?.map((district: string) => (
                    <button
                      key={district}
                      type="button"
                      onClick={() => handleSelectArea("DKI Jakarta", selectedJakartaCity, district)}
                      className="min-w-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-slate-50 hover:bg-[#e6f4ea] text-slate-700 hover:text-[#166534] border border-slate-200/90 hover:border-[#cce8d4] text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-left"
                    >
                      <MapPin className="w-3 h-3 text-primary shrink-0" />
                      <span className="truncate">{district}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Card 2: Kota Palembang (Always Visible) */}
              <div className="min-w-0 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">Kota Palembang</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Melayani seluruh {INDONESIA_DISTRICTS["Palembang"]?.length || 0} kecamatan di Palembang
                    </p>
                  </div>
                  <a
                    href={PALEMBANG_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-primary bg-[#e6f4ea] hover:bg-[#dcefe2] px-2.5 sm:px-3 py-1 rounded-md shrink-0 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Google Bisnis</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
                  {INDONESIA_DISTRICTS["Palembang"]?.map((district: string) => (
                    <button
                      key={district}
                      type="button"
                      onClick={() => handleSelectArea("Sumatera Selatan", "Palembang", district)}
                      className="min-w-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-slate-50 hover:bg-[#e6f4ea] text-slate-700 hover:text-[#166534] border border-slate-200/90 hover:border-[#cce8d4] text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-left"
                    >
                      <MapPin className="w-3 h-3 text-primary shrink-0" />
                      <span className="truncate">{district}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-slate-500 leading-relaxed">
              <strong>Area Jangkauan Lengkap:</strong> Layanan panggilan jasa potong rumput dan tebang pohon mencakup Jakarta Selatan, Jakarta Pusat, Jakarta Barat, Jakarta Timur, Jakarta Utara, Kepulauan Seribu, serta 18 kecamatan di Kota Palembang (Ilir Barat I &amp; II, Ilir Timur I–III, Sukarami, Sako, Kemuning, Kalidoni, Bukit Kecil, Gandus, Kertapati, Plaju, Seberang Ulu I &amp; II, Alang-Alang Lebar, Sematang Borang, dan Jakabaring).
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section-padding bg-white border-t border-slate-200/80">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">FAQ</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Pertanyaan Umum Seputar Potong Rumput &amp; Tebang Pohon</h2>
            </div>

            <div className="space-y-3">
              {[
                { q: "Apakah bisa panggilan mendadak?", a: "Tentu. Kami menyediakan slot untuk pengerjaan di hari yang sama (same-day service) jika jadwal masih tersedia, baik di Jakarta maupun Palembang. Sebaiknya hubungi kami di pagi hari." },
                { q: "Area layanan di mana saja?", a: "Kami melayani seluruh wilayah di DKI Jakarta (Jakarta Selatan, Pusat, Barat, Timur, Utara, Kepulauan Seribu) dan Kota Palembang (18 kecamatan termasuk Ilir Barat, Ilir Timur, Sukarami, Sako, Jakabaring, dan sekitarnya)." },
                { q: "Apakah layanan tersedia di Palembang?", a: "Ya. PT Tebas Rumput Saputra melayani panggilan potong rumput dan tebang pohon untuk seluruh 18 kecamatan di Kota Palembang dengan standar kualitas dan pengelolaan pusat yang terkoordinasi." },
                { q: "Apakah peralatan dan mesin sudah disediakan?", a: "Ya, tim kami membawa peralatan lengkap mulai dari mesin potong rumput, gunting tanaman, chainsaw, hingga alat sapu dan pembersih." },
                { q: "Berapa harga jasa potong rumput per meter di Jakarta & Palembang?", a: "Tarif jasa potong rumput Jakarta dan Palembang mulai Rp1.000/m² sesuai ketebalan rumput, dengan minimum charge panggilan Rp250.000 per kunjungan (sudah termasuk mobilitas tim, BBM mesin, dan peralatan). Untuk halaman standar sekitar 50m², pengerjaan memakan waktu 1–2 jam hingga bersih rapi." }
              ].map((faq, i) => (
                <details key={i} className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-100/80 transition-colors list-none gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-7 h-7 rounded-lg bg-[#e6f4ea] text-primary font-bold text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-slate-900">{faq.q}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 sm:pl-15 text-slate-600 text-sm leading-relaxed animate-smooth-in">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Blog & Edukasi Section */}
        <section id="artikel" className="section-padding bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Edukasi &amp; Panduan</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Tips Perawatan Halaman Jakarta &amp; Palembang</h2>
              <p className="text-slate-600 text-sm">Panduan praktis merawat rumput taman, penanganan gulma, dan pemangkasan pohon di lingkungan perkotaan.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {blogs.map((blog, idx) => (
                <article
                  key={idx}
                  onClick={() => setActiveBlog(blog)}
                  className="card-clean p-6 flex flex-col justify-between cursor-pointer group"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {blog.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#e6f4ea] text-[#166534]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {blog.title}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {blog.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {blog.date}
                    </span>
                    <span className="text-primary font-bold flex items-center gap-1">
                      Baca Panduan <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="px-5 md:px-10 py-14 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto bg-primary rounded-2xl p-8 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white shadow-lg">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight">Halaman atau Lahan Butuh Dirapikan?</h3>
              <p className="text-emerald-50 text-sm md:text-base">Konsultasikan kebutuhan potong rumput atau tebang pohon Anda dan jadwalkan kedatangan tim kami di Jakarta maupun Palembang.</p>
            </div>
            <button onClick={() => handleBooking()} className="bg-white text-primary px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-sm">
              <MessageCircle className="w-4 h-4" /> Booking via WhatsApp <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-14 pb-24 sm:pb-10 px-5 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white leading-none">
                  tebasrumput.com
                </span>
                <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase mt-1">
                  PT TEBAS RUMPUT SAPUTRA
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Partner terpercaya untuk perawatan halaman, potong rumput, dan tebang pohon di seluruh wilayah DKI Jakarta dan Kota Palembang.
            </p>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase tracking-wider text-slate-300">Tautan Cepat</h5>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><a href="#layanan" onClick={(e) => handleNavClick(e, "layanan")} className="hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#kalkulator" onClick={(e) => handleNavClick(e, "kalkulator")} className="hover:text-white transition-colors">Estimasi Lahan</a></li>
              <li><a href="#alur" onClick={(e) => handleNavClick(e, "alur")} className="hover:text-white transition-colors">Alur Kerja</a></li>
              <li><a href="#legalitas" onClick={(e) => handleNavClick(e, "legalitas")} className="hover:text-white transition-colors">Legalitas</a></li>
              <li><a href="#testimoni" onClick={(e) => handleNavClick(e, "testimoni")} className="hover:text-white transition-colors">Testimoni</a></li>
              <li><a href="#lokasi" onClick={(e) => handleNavClick(e, "lokasi")} className="hover:text-white transition-colors">Kantor Pusat Jakarta</a></li>
              <li><a href="#wilayah" onClick={(e) => handleNavClick(e, "wilayah")} className="hover:text-white transition-colors">Cakupan Jakarta &amp; Palembang</a></li>
              <li><a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase tracking-wider text-slate-300">Legal</h5>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><button onClick={() => setActiveModal("terms")} className="hover:text-white transition-colors cursor-pointer">Terms &amp; Conditions</button></li>
              <li><button onClick={() => setActiveModal("privacy")} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase tracking-wider text-slate-300">Kantor Pusat &amp; Kontak</h5>
            <ul className="space-y-3.5 text-slate-400 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-1" />
                <span>
                  <strong className="text-white block">Kantor Pusat (DKI Jakarta)</strong>
                  Jl. Dua Sembilan No.12, RT.7/RW.7, Duren Sawit, Jakarta Timur 13440{" "}
                  (<a href={JAKARTA_MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">Google Maps</a>)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Layanan Panggilan:</strong> Seluruh DKI Jakarta &amp; Kota Palembang{" "}
                  (<a href={PALEMBANG_MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">Google Bisnis Palembang</a>)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>0895 0247 0657</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          <p>© 2026 PT TEBAS RUMPUT SAPUTRA (tebasrumput.com). Seluruh hak cipta dilindungi undang-undang.</p>
        </div>
      </footer>

      {/* Modal Legal & Quotation */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <div onClick={() => setActiveModal(null)} className="absolute inset-0 bg-slate-900/65" />
          
          {activeModal === "quotation" ? (
            <div className="relative bg-white w-full max-w-xl p-5 sm:p-8 rounded-2xl overflow-y-auto max-h-[88dvh] shadow-xl border border-slate-200 animate-smooth-in">
              <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"><X className="w-4 h-4 text-slate-600" /></button>
              
              <div className="flex items-center gap-3 mb-2 pr-8">
                <div className="bg-[#e6f4ea] p-2.5 rounded-xl text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">Minta Penawaran Resmi</h2>
                  <p className="text-xs text-slate-500 font-semibold">PT TEBAS RUMPUT SAPUTRA</p>
                </div>
              </div>

              <p className="text-slate-600 text-xs mb-5 leading-relaxed">
                Isi formulir di bawah ini untuk menerbitkan Surat Penawaran (Quotation) resmi perusahaan untuk instansi, kantor, atau perorangan.
              </p>

              <form onSubmit={handleQuotationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Instansi / Perusahaan</label>
                    <input
                      type="text"
                      placeholder="Contoh: PT Maju Bersama / Perorangan"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                      value={quotationData.company}
                      onChange={(e) => setQuotationData({ ...quotationData, company: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Penanggung Jawab (PIC) *</label>
                    <input
                      type="text"
                      placeholder="Contoh: Bpk. Hendra"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                      value={quotationData.picName}
                      onChange={(e) => setQuotationData({ ...quotationData, picName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">No. WhatsApp / HP *</label>
                    <input
                      type="tel"
                      placeholder="Contoh: 081234567890"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                      value={quotationData.phone}
                      onChange={(e) => setQuotationData({ ...quotationData, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Jenis Layanan *</label>
                    <select
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                      value={quotationData.service}
                      onChange={(e) => setQuotationData({ ...quotationData, service: e.target.value })}
                      required
                    >
                      <option value="Potong Rumput">Potong Rumput</option>
                      <option value="Tebang Pohon">Tebang Pohon</option>
                      <option value="Paket Perapihan Lahan Lengkap">Paket Perapihan Lahan Lengkap</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Estimasi Luas Lahan / Jumlah Pohon</label>
                  <input
                    type="text"
                    placeholder="Contoh: 200m² / 2 Pohon Tinggi"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                    value={quotationData.areaSize}
                    onChange={(e) => setQuotationData({ ...quotationData, areaSize: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Alamat Lokasi Pekerjaan *</label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: Jl. Sudirman No.45, Jakarta Selatan / Jl. R. Soekamto, Ilir Timur, Palembang"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-base sm:text-xs"
                    value={quotationData.address}
                    onChange={(e) => setQuotationData({ ...quotationData, address: e.target.value })}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2 mt-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Kirim &amp; Terbitkan Surat Penawaran
                </button>
              </form>
            </div>
          ) : (
            <div className="relative bg-white w-full max-w-2xl p-6 sm:p-8 rounded-2xl overflow-y-auto max-h-[82dvh] shadow-xl border border-slate-200 animate-smooth-in">
              <button onClick={() => setActiveModal(null)} className="absolute top-5 right-5 p-2 rounded-lg hover:bg-slate-100 cursor-pointer"><X className="w-4 h-4 text-slate-600" /></button>
              <h2 className="text-xl font-bold mb-4">{activeModal === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}</h2>
              <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
                {activeModal === 'terms' ? (
                  <>
                    <p className="font-bold text-slate-800">Syarat &amp; Ketentuan Layanan PT TEBAS RUMPUT SAPUTRA:</p>
                    <p>1. Berlaku minimum charge panggilan sebesar Rp250.000 per kunjungan (mencakup operasional transport/BBM, mesin, dan tim lapangan).</p>
                    <p>2. Pembayaran uang muka (DP) sebesar 30% sebagai konfirmasi booking jadwal.</p>
                    <p>3. Pelunasan pembayaran dilakukan setelah klien menyetujui (approve) hasil pekerjaan bahwa seluruh pengerjaan telah sesuai dan rapi.</p>
                    <p>4. Dokumentasi berupa foto/video hasil pengerjaan sebelum (before) dan sesudah (after) akan diberikan sebagai bukti penyelesaian pekerjaan.</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-slate-800">Kebijakan Privasi PT TEBAS RUMPUT SAPUTRA:</p>
                    <p>Kami menjaga kerahasiaan dan privasi data pelanggan kami. Seluruh informasi data pribadi, alamat lokasi lahan, serta kontak WhatsApp yang Anda berikan hanya digunakan secara internal untuk koordinasi operasional tim lapangan dan administrasi layanan PT TEBAS RUMPUT SAPUTRA.</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Blog Article Modal */}
      {activeBlog && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6">
          <div onClick={() => setActiveBlog(null)} className="absolute inset-0 bg-slate-900/65" />
          <div className="relative bg-white w-full max-w-2xl p-5 sm:p-8 rounded-2xl overflow-y-auto max-h-[85dvh] shadow-xl border border-slate-200 animate-smooth-in">
            <button onClick={() => setActiveBlog(null)} className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer">
              <X className="w-4 h-4 text-slate-600" />
            </button>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {activeBlog.tags?.map((t: string, i: number) => (
                <span key={i} className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#e6f4ea] text-[#166534]">
                  {t}
                </span>
              ))}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 leading-tight">{activeBlog.title}</h2>
            <p className="text-xs text-slate-500 mb-5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" /> Dipublikasikan {activeBlog.date} • PT Tebas Rumput Saputra
            </p>
            <div 
              className="prose prose-slate prose-sm text-slate-600 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: activeBlog.content }}
            />
            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => {
                  setActiveBlog(null);
                  handleBooking();
                }}
                className="btn-primary text-xs px-5 py-2.5 flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Konsultasi via WhatsApp
              </button>
              <button
                onClick={() => setActiveBlog(null)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Hubungi Kami CTA */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[90] flex flex-col items-end gap-2">
        {isContactOpen && (
          <div className="w-64 bg-white rounded-2xl border border-slate-200 shadow-xl p-3.5 animate-smooth-in">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
              <div>
                <p className="text-xs font-extrabold text-slate-900">Hubungi Kami</p>
                <p className="text-[11px] text-slate-500">Setiap hari, 06.00 – 21.00 WIB</p>
              </div>
              <button
                type="button"
                onClick={() => setIsContactOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Tutup popup Hubungi Kami"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setIsContactOpen(false);
                  handleBooking();
                }}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#f0f7f2] hover:bg-[#e6f4ea] text-slate-900 border border-[#cce8d4] transition-colors text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-[#166534]">Chat WhatsApp</span>
                  <span className="block text-[11px] text-slate-600">Konsultasi &amp; Booking</span>
                </span>
              </button>

              <a
                href="tel:089502470657"
                onClick={() => setIsContactOpen(false)}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 transition-colors text-left"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-slate-900">Telepon Langsung</span>
                  <span className="block text-[11px] text-slate-600">0895 0247 0657</span>
                </span>
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsContactOpen((prev) => !prev)}
          className="h-11 sm:h-12 pl-3.5 pr-4 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg flex items-center gap-2 transition-colors text-xs font-bold cursor-pointer"
          title="Hubungi Kami"
          aria-expanded={isContactOpen}
          aria-label="Hubungi Kami"
        >
          {isContactOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />}
          <span>Hubungi Kami</span>
        </button>
      </div>

      {/* Lightbox Image */}
      {activeImage && (
        <div onClick={() => setActiveImage(null)} className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 sm:p-8 animate-smooth-in">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl max-h-[90dvh] flex flex-col items-center justify-center">
            <button onClick={() => setActiveImage(null)} className="absolute -top-11 right-0 px-4 py-1.5 text-white bg-white/15 hover:bg-white/25 rounded-lg transition-colors font-semibold text-xs cursor-pointer">
              Tutup
            </button>
            <img src={activeImage} alt="Dokumentasi Pekerjaan Lapangan Jasa Potong Rumput & Tebang Pohon PT Tebas Rumput Saputra" className="w-full max-h-[82dvh] object-contain rounded-xl cursor-pointer" onClick={() => setActiveImage(null)} />
          </div>
        </div>
      )}
    </div>
  );
}
