import { Helmet } from "react-helmet-async";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
  FileText,
  Maximize2,
  PhoneCall
} from "lucide-react";
import { INDONESIA_DISTRICTS } from "../data/regions";

const WA_LINK = "https://wa.me/6289502470657";
const JAKARTA_MAPS_URL = "https://maps.app.goo.gl/MmspQ5pNWGJ8cDQR8";
const PALEMBANG_DISTRICTS = INDONESIA_DISTRICTS["Palembang"] || [];

export default function Palembang() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [calcLength, setCalcLength] = useState("");
  const [calcWidth, setCalcWidth] = useState("");
  const [calcCategory, setCalcCategory] = useState<"sedang" | "tinggi" | "semak">("sedang");
  const [calcImageIndex, setCalcImageIndex] = useState(0);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    district: "",
    service: "Potong Rumput"
  });

  useEffect(() => {
    setCalcImageIndex(0);
  }, [calcCategory]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeImage ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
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
  }, [activeImage]);

  const categoryDetails = {
    sedang: {
      title: "Rumput Sedang",
      desc: "Tinggi ≤40 cm. Tidak ada semak. Mesin bekerja 1x lintasan.",
      images: ["/images/rumput sedang 1.jpg", "/images/rumput sedang 2.jpg", "/images/rumput sedang 3.jpg"]
    },
    tinggi: {
      title: "Rumput Tinggi",
      desc: "Tinggi 40–100 cm. Banyak alang-alang/gulma. Memerlukan beberapa lintasan.",
      images: ["/images/rumput tinggi 1.jpg", "/images/rumput tinggi 2.jpg", "/images/rumput tinggi 3.jpg"]
    },
    semak: {
      title: "Semak Belukar",
      desc: "Rumput >1m / bercampur semak. Memerlukan pisau khusus & waktu lama.",
      images: ["/images/semak belukar 1.jpg", "/images/semak belukar 2.jpg", "/images/semak belukar 3.jpg", "/images/semak belukar 4.jpg"]
    }
  };

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  const handleBooking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    let message = `Halo tebasrumput.com, saya ingin memesan layanan ${formData.service} di Palembang.`;
    if (formData.name || formData.district) {
      const loc = formData.district ? `${formData.district}, Kota Palembang` : "Kota Palembang";
      message = `Halo tebasrumput.com, saya ${formData.name || "Pelanggan"} dari ${loc} ingin memesan layanan ${formData.service}.`;
    }
    window.open(`${WA_LINK}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen font-sans bg-white text-slate-900 selection:bg-primary/15 selection:text-primary overflow-x-clip">
      <Helmet>
        <title>Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat — PT Tebas Rumput Saputra</title>
        <meta
          name="description"
          content="Jasa potong rumput panggilan terdekat &amp; tebang pohon profesional di Kota Palembang (18 Kecamatan) mulai Rp1.000/m². Minimum charge Rp250.000, garansi bersih tuntas dari PT TEBAS RUMPUT SAPUTRA."
        />
        <meta
          name="keywords"
          content="jasa potong rumput palembang, tukang potong rumput palembang, potong rumput panggilan palembang, tebang pohon palembang, pembersihan lahan palembang, potong rumput ilir barat, potong rumput ilir timur, potong rumput sukarami, potong rumput sako, potong rumput alang-alang lebar, potong rumput jakabaring, potong rumput plaju, tebasrumput.com"
        />
        <link rel="canonical" href="https://tebasrumput.com/jasa-potong-rumput-palembang" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tebasrumput.com/jasa-potong-rumput-palembang" />
        <meta property="og:title" content="Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat — Tebasrumput.com" />
        <meta
          property="og:description"
          content="Layanan panggilan potong rumput, babat alang-alang, dan tebang pohon di seluruh 18 kecamatan Kota Palembang. Tarif dasar mulai Rp1.000/m², berbadan hukum resmi."
        />
        <meta property="og:image" content="https://tebasrumput.com/images/rumput%20sedang%201.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat" />
        <meta
          name="twitter:description"
          content="Layanan panggilan potong rumput dan tebang pohon profesional untuk 18 kecamatan di Kota Palembang."
        />
        <meta name="geo.region" content="ID-SS" />
        <meta name="geo.placename" content="Palembang, Sumatera Selatan" />
        <meta name="geo.position" content="-2.9760735;104.7754307" />
        <meta name="ICBM" content="-2.9760735, 104.7754307" />
      </Helmet>

      {/* Navbar */}
      <nav aria-label="Menu Utama Palembang" className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-18 flex items-center justify-between">
          <Link to="/" className="flex flex-col text-left">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              tebasrumput.com
            </span>
            <span className="text-[10px] font-semibold text-slate-500 mt-0.5">
              PT Tebas Rumput Saputra
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Beranda (Jakarta)</Link>
            <a href="#layanan-palembang" onClick={(e) => handleNavClick(e, "layanan-palembang")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Layanan</a>
            <a href="#estimasi-palembang" onClick={(e) => handleNavClick(e, "estimasi-palembang")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Estimasi</a>
            <a href="#kecamatan-palembang" onClick={(e) => handleNavClick(e, "kecamatan-palembang")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">18 Kecamatan</a>
            <a href="#faq-palembang" onClick={(e) => handleNavClick(e, "faq-palembang")} className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">FAQ</a>
            <button onClick={() => handleBooking()} className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2 cursor-pointer">
              <MessageCircle className="w-4 h-4" /> Booking Palembang
            </button>
          </div>

          <button className="md:hidden p-2 text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Buka navigasi menu">
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 flex flex-col gap-3 max-h-[calc(100dvh-4.5rem)] overflow-y-auto animate-smooth-in">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-base font-semibold text-slate-800 py-1">Beranda (Jakarta)</Link>
            <a href="#layanan-palembang" onClick={(e) => handleNavClick(e, "layanan-palembang")} className="text-base font-semibold text-slate-800 py-1">Layanan Palembang</a>
            <a href="#estimasi-palembang" onClick={(e) => handleNavClick(e, "estimasi-palembang")} className="text-base font-semibold text-slate-800 py-1">Estimasi Tarif</a>
            <a href="#kecamatan-palembang" onClick={(e) => handleNavClick(e, "kecamatan-palembang")} className="text-base font-semibold text-slate-800 py-1">18 Kecamatan Palembang</a>
            <a href="#faq-palembang" onClick={(e) => handleNavClick(e, "faq-palembang")} className="text-base font-semibold text-slate-800 py-1">FAQ</a>
            <button onClick={() => { setIsMenuOpen(false); handleBooking(); }} className="btn-primary w-full mt-2 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer">
              <MessageCircle className="w-4 h-4" /> Booking Palembang
            </button>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Palembang */}
        <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 md:px-10 hero-surface border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-12 items-center">
            <div className="flex flex-col items-start text-left space-y-4 sm:space-y-5">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
                <Link to="/" className="hover:text-primary font-semibold">Beranda</Link>
                <span>/</span>
                <span className="text-primary font-bold">Layanan Kota Palembang</span>
              </nav>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#e6f4ea] border border-[#cce8d4] text-[#166534] text-xs font-bold">
                <span>PT TEBAS RUMPUT SAPUTRA • Seluruh 18 Kecamatan Palembang</span>
              </div>

              <h1 className="text-[1.75rem] sm:text-4xl md:text-[2.85rem] font-extrabold text-slate-900 tracking-tight leading-[1.16]">
                Jasa Potong Rumput &amp; Tebang Pohon Panggilan{" "}
                <span className="text-primary">Kota Palembang</span>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                Tukang potong rumput panggilan terdekat untuk rumah tinggal, ruko, perkantoran, kavling, dan pembersihan lahan semak belukar di seluruh 18 kecamatan Kota Palembang. Dikerjakan tim lapangan berpengalaman dengan mesin modern—bersih tuntas hingga pengangkutan sisa potongan.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-1">
                <button
                  onClick={() => handleBooking()}
                  className="btn-primary w-full sm:w-auto text-sm sm:text-base px-6 py-3.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Chat WhatsApp Palembang</span>
                </button>
                <a
                  href="#kecamatan-palembang"
                  onClick={(e) => handleNavClick(e, "kecamatan-palembang")}
                  className="btn-secondary w-full sm:w-auto text-sm sm:text-base px-6 py-3.5 flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Lihat 18 Kecamatan</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-amber-500 font-bold text-xs mb-0.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>4.9 / 5.0</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Layanan Terpercaya</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Same-Day</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Panggilan Cepat</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Rp250.000</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Minimum Charge</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-xs mb-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>18 Kecamatan</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-semibold">Se-Kota Palembang</p>
                </div>
              </div>
            </div>

            {/* Booking Card Palembang */}
            <div id="palembang-form" className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-lg">
              <div className="mb-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Booking Area Palembang</h2>
                  <p className="text-slate-500 text-xs mt-1">Pilih kecamatan Anda di Kota Palembang untuk survei &amp; jadwal cepat.</p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#e6f4ea] text-[#166534] text-[11px] font-bold">
                  Sumatera Selatan
                </span>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Contoh: Hendra Wijaya"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors text-base sm:text-sm font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Kecamatan di Kota Palembang</label>
                  <div className="relative">
                    <select
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-colors appearance-none text-base sm:text-sm font-medium pr-9"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      required
                    >
                      <option value="" disabled>Pilih Kecamatan Palembang</option>
                      {PALEMBANG_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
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

                <button type="submit" className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 mt-1 cursor-pointer">
                  <MessageCircle className="w-4 h-4 text-white" /> Kirim Jadwal via WhatsApp
                </button>
                <p className="text-[11px] text-slate-500 text-center font-medium">Minimum charge panggilan Rp250.000 • Konsultasi gratis</p>
              </form>
            </div>
          </div>
        </section>

        {/* Layanan Palembang */}
        <section id="layanan-palembang" className="section-padding max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">Layanan Palembang</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Jasa Potong Rumput, Babat Semak &amp; Tebang Pohon di Palembang
            </h2>
            <p className="text-slate-600 text-sm">
              Penanganan lengkap untuk halaman perumahan, area kantor, hingga lahan kosong bersemak di wilayah Kota Palembang dan sekitarnya.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Scissors className="w-5 h-5 text-primary" />,
                title: "Potong Rumput Halaman & Taman Palembang",
                tag: "Rumah & Ruko",
                desc: "Pemotongan rapi untuk rumput gajah mini, rumput jepang, hingga rumput liar di perumahan maupun area usaha Palembang.",
                features: [
                  "Trimming rapi pinggiran pagar & paving",
                  "Sapu bersih dan pengumpulan sisa potongan",
                  "Tersedia panggilan satuan maupun bulanan"
                ]
              },
              {
                icon: <Trees className="w-5 h-5 text-primary" />,
                title: "Tebang & Pangkas Pohon Palembang",
                tag: "Safety Pro",
                desc: "Pemangkasan dahan rindang atau penebangan pohon tua yang rawan tumbang saat hujan deras dan angin kencang di Palembang.",
                features: [
                  "Penurunan dahan bertahap dengan tali pengaman",
                  "Peralatan chainsaw modern & tim berpengalaman",
                  "Opsi pemotongan batang dan angkut limbah"
                ]
              },
              {
                icon: <Trash2 className="w-5 h-5 text-primary" />,
                title: "Babat Alang-Alang & Lahan Kosong Palembang",
                tag: "Kavling & Proyek",
                desc: "Pembersihan ilalang tinggi dan semak belukar pada kavling tanah, gudang, atau lahan tidur yang lembap di wilayah Sumatera Selatan.",
                features: [
                  "Mesin babat pisau baja bertenaga tinggi",
                  "Mencegah sarang nyamuk, tikus, dan ular",
                  "Lahan bersih siap bangun atau siap jual"
                ]
              }
            ].map((item, i) => (
              <div key={i} className="card-clean p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#e6f4ea] border border-[#cce8d4] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">{item.tag}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-5">{item.desc}</p>
                  <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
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
                    scrollToSection("palembang-form");
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-slate-50 hover:bg-primary hover:text-white hover:border-primary text-slate-700 text-xs font-bold border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-auto"
                >
                  <span>Pesan Layanan Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Estimasi Tarif Palembang */}
        <section id="estimasi-palembang" className="section-padding bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Estimasi Tarif</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Simulasi Tarif Potong Rumput Palembang
              </h2>
              <p className="text-slate-600 text-sm">Masukkan perkiraan ukuran lahan Anda untuk konsultasi tarif cepat via WhatsApp.</p>
            </div>

            <div className="bg-white p-5 sm:p-8 rounded-2xl border border-slate-200 shadow-md grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              <div className="space-y-6 flex flex-col justify-center">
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
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700">Kondisi Rumput</label>
                  <div className="space-y-2.5">
                    {(Object.keys(categoryDetails) as Array<keyof typeof categoryDetails>).map((key) => (
                      <label
                        key={key}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          calcCategory === key
                            ? "border-primary bg-[#f0f7f2] shadow-xs"
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        <input type="radio" name="calcCategoryPalembang" value={key} className="hidden" checked={calcCategory === key} onChange={() => setCalcCategory(key)} />
                        <div className="pt-0.5">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${calcCategory === key ? "border-primary" : "border-slate-300"}`}>
                            {calcCategory === key && <div className="w-2 h-2 rounded-full bg-primary" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-sm text-slate-900">{categoryDetails[key].title}</h3>
                          <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{categoryDetails[key].desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl flex flex-col overflow-hidden shadow-lg">
                <div
                  className="relative h-60 sm:h-72 group w-full cursor-pointer shrink-0"
                  onDoubleClick={() => setActiveImage(categoryDetails[calcCategory].images[calcImageIndex])}
                >
                  <img
                    key={categoryDetails[calcCategory].images[calcImageIndex]}
                    src={categoryDetails[calcCategory].images[calcImageIndex]}
                    alt={`Contoh jasa potong rumput Palembang ${categoryDetails[calcCategory].title}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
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
                      {calcCategory === "sedang" && (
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
                      const msg = `Halo tebasrumput.com, saya ingin konsultasi layanan potong rumput di Palembang dengan luas lahan ${area}m² (${calcLength || 0}m x ${calcWidth || 0}m) (Kategori: ${categoryDetails[calcCategory].title}).`;
                      window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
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

        {/* 18 Kecamatan Palembang */}
        <section id="kecamatan-palembang" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Jangkauan Layanan</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Melayani Seluruh 18 Kecamatan di Kota Palembang
              </h2>
              <p className="text-slate-600 text-sm">
                Klik kecamatan tempat lokasi Anda untuk langsung mengisi formulir pemesanan jasa potong rumput atau tebang pohon Palembang.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {PALEMBANG_DISTRICTS.map((district) => (
                <button
                  key={district}
                  type="button"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, district }));
                    scrollToSection("palembang-form");
                  }}
                  className="text-left p-4 rounded-xl bg-slate-50 hover:bg-[#e6f4ea] border border-slate-200 hover:border-[#cce8d4] transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2 text-primary font-bold text-xs mb-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>Kota Palembang</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#166534]">
                    Potong Rumput {district}
                  </h3>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Palembang */}
        <section id="faq-palembang" className="section-padding bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10 space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">FAQ Palembang</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Pertanyaan Umum Jasa Potong Rumput Palembang
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: "Kecamatan mana saja yang dilayani di Kota Palembang?",
                  a: "Tim lapangan kami melayani seluruh 18 kecamatan di Kota Palembang: Ilir Barat I, Ilir Barat II, Ilir Timur I, Ilir Timur II, Ilir Timur III, Sukarami, Sako, Kemuning, Kalidoni, Bukit Kecil, Gandus, Kertapati, Plaju, Seberang Ulu I, Seberang Ulu II, Alang-Alang Lebar, Sematang Borang, dan Jakabaring."
                },
                {
                  q: "Berapa tarif dan minimum charge panggilan di Palembang?",
                  a: "Tarif dasar mulai Rp1.000/m² sesuai kondisi rumput dan ketebalan semak, dengan minimum charge panggilan Rp250.000 per kunjungan (sudah termasuk transport/BBM, mesin potong, dan tim lapangan)."
                },
                {
                  q: "Apakah melayani babat semak belukar dan tebang pohon di Palembang?",
                  a: "Ya. Selain jasa potong rumput halaman dan taman, kami melayani pembabatan alang-alang lahan kosong serta pemangkasan maupun penebangan pohon berisiko di Palembang."
                },
                {
                  q: "Bagaimana cara memesan jasa potong rumput Palembang?",
                  a: "Anda cukup klik tombol Chat WhatsApp atau isi formulir di halaman ini, pilih kecamatan Anda di Palembang, lalu kirimkan foto/share location agar tim kami menjadwalkan kedatangan."
                }
              ].map((faq, i) => (
                <details key={i} className="group bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 transition-colors list-none gap-4">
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

        {/* CTA Banner */}
        <section className="px-5 md:px-10 py-14 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto bg-primary rounded-2xl p-8 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white shadow-lg">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight">Butuh Tukang Potong Rumput di Palembang?</h2>
              <p className="text-emerald-50 text-sm md:text-base">Jadwalkan kedatangan tim kami hari ini untuk area rumah, kantor, maupun lahan kosong di Kota Palembang.</p>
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
                <span className="text-lg font-extrabold tracking-tight text-white leading-none">tebasrumput.com</span>
                <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase mt-1">PT TEBAS RUMPUT SAPUTRA</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Layanan profesional perawatan halaman, potong rumput, dan tebang pohon untuk wilayah DKI Jakarta dan Kota Palembang.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300">Tautan Layanan</h3>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Jasa Potong Rumput Jakarta</Link></li>
              <li><a href="#layanan-palembang" onClick={(e) => handleNavClick(e, "layanan-palembang")} className="hover:text-white transition-colors">Layanan Palembang</a></li>
              <li><a href="#estimasi-palembang" onClick={(e) => handleNavClick(e, "estimasi-palembang")} className="hover:text-white transition-colors">Estimasi Tarif</a></li>
              <li><a href="#kecamatan-palembang" onClick={(e) => handleNavClick(e, "kecamatan-palembang")} className="hover:text-white transition-colors">18 Kecamatan Palembang</a></li>
              <li><a href="#faq-palembang" onClick={(e) => handleNavClick(e, "faq-palembang")} className="hover:text-white transition-colors">FAQ Palembang</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300">Legalitas Perusahaan</h3>
            <ul className="space-y-2 text-slate-400 text-xs leading-relaxed">
              <li>SK Kemenkumham RI: <strong className="text-slate-200 block">AHU-A109844.AH.01.30.Tahun 2026</strong></li>
              <li>SKT DJP: <strong className="text-slate-200 block">S-22510/SKT-WP-CT/KPP.2004/2026</strong></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300">Kantor Pusat &amp; Kontak</h3>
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
                <span><strong className="text-white">Area Layanan:</strong> Seluruh 18 Kecamatan Kota Palembang &amp; DKI Jakarta</span>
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
                  <span className="block text-[11px] text-slate-600">Booking Area Palembang</span>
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
            <img src={activeImage} alt="Dokumentasi Pekerjaan Lapangan Jasa Potong Rumput Palembang" className="w-full max-h-[82dvh] object-contain rounded-xl cursor-pointer" onClick={() => setActiveImage(null)} />
          </div>
        </div>
      )}
    </div>
  );
}
