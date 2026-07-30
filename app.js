/* ==========================================================================
   BIZ PLATFORM - UNIVERSAL EVERYDAY MARKETPLACE ENGINE
   Author: Mamarajabov Dilmurod (+998 88 979 98 89)
   Email: mamarajabovdddd@gmail.com
   ========================================================================== */

const CURRENCY_RATES = {
    USD: 1,
    UZS: 12800,
    EUR: 0.92,
    RUB: 88.5
};

const BIZ_20_CATEGORIES = [
    { id: "Ta'lim", name: "Ta'lim & Kurslar", icon: "graduation-cap", color: "cat-icon-indigo", desc: "O'quv markazlar, IT, Til maktablari, Repetitorlar" },
    { id: "Kompyuter", name: "Kompyuter & IT", icon: "code", color: "cat-icon-purple", desc: "Dasturchilar, Frilans, SMM, Grafik Dizayn" },
    { id: "Ustalar", name: "Ustalar & Ta'mirlash", icon: "wrench", color: "cat-icon-emerald", desc: "Santexnik, Elektrik, Mebelchi, Qurilish" },
    { id: "Dehqonchilik", name: "Dehqonchilik & Bozor", icon: "apple", color: "cat-icon-amber", desc: "Kartoshka, Piyoz, Ulgurji Meva-Sabzavot, Urug'" },
    { id: "Ish", name: "Ish & Vakansiyalar", icon: "briefcase", color: "cat-icon-cyan", desc: "Kunlik mardikorlar, Vakansiyalar, Rezyume" },
    { id: "Ko'chmas Mulk", name: "Uy & Ko'chmas Mulk", icon: "building-2", color: "cat-icon-rose", desc: "Kvartiralar, Hovli uylar, Ofislar, Ijara" },
    { id: "Avto", name: "Avto & Transport", icon: "car", color: "cat-icon-teal", desc: "Mashinalar, Ehtiyot qismlar, Avtoservis" },
    { id: "Traktor", name: "Traktor & Texnika", icon: "tractor", color: "cat-icon-orange", desc: "Traktorlar, Kombaynlar, Agrotexnika" },
    { id: "Chorva", name: "Chorva & Yem-Xashak", icon: "sprout", color: "cat-icon-emerald", desc: "Qoramol, Qo'y-Echki, Yem-Xashak, Parranda" },
    { id: "Yuk Tashish", name: "Yuk Tashish & Logistika", icon: "truck", color: "cat-icon-indigo", desc: "Yuk taksi, Labo, Porter, Viloyatlararo yuklar" },
    { id: "Elektronika", name: "Elektronika & Jihozlar", icon: "smartphone", color: "cat-icon-purple", desc: "Smartfonlar, Noutbuklar, Maishiy texnika" },
    { id: "Kiyim & Moda", name: "Kiyim-Kechak & Moda", icon: "shirt", color: "cat-icon-rose", desc: "Kiyim-kechak, Poyabzal, Atelye xizmatlari" },
    { id: "Salomatlik & Go'zallik", name: "Salomatlik & Go'zallik", icon: "scissors", color: "cat-icon-cyan", desc: "Sartaroshxona, Kosmetologiya, Tibbiyot" },
    { id: "Oziq-Ovqat", name: "Oziq-Ovqat & Restoran", icon: "utensils", color: "cat-icon-amber", desc: "Tayyor taomlar, Qondolatchilik, Katering" },
    { id: "To'y & Marosim", name: "To'y & Marosimlar", icon: "sparkles", color: "cat-icon-teal", desc: "To'yxonalar, San'atkorlar, Foto & Video" },
    { id: "Mebel & Ro'zg'or", name: "Mebel & Uy-Ro'zg'or", icon: "sofa", color: "cat-icon-orange", desc: "Mebellar, Gilamlar, Idish-tovoq, Bezaklar" },
    { id: "Sport & Hobbiy", name: "Sport & Hobbiy", icon: "trophy", color: "cat-icon-indigo", desc: "Fitnes, Sport anjomlari, Ovchilik, Musiqa" },
    { id: "Bozor Sotuv", name: "Bozor Sotuv & Tovar", icon: "shopping-bag", color: "cat-icon-emerald", desc: "Barcha sotuvdagi tovarlar va buyumlar" },
    { id: "Biznes Texnika", name: "Biznes & Stanoklar", icon: "factory", color: "cat-icon-purple", desc: "Stanoklar, Do'kon uskunalari, Business" },
    { id: "Yuridik & Konsalting", name: "Yuridik & Konsalting", icon: "scale", color: "cat-icon-rose", desc: "Advokatlar, Buxgalteriya, Audit, Tarjima" }
];

const BIZ_SUBCATEGORIES = {
    "Ta'lim": ["Hamma Kurslar", "IT Akademiyalar", "Til Markazlari (IELTS)", "Repetitorlar", "Mental Arifmetika", "Bolalar To'garaklari"],
    "Kompyuter": ["Hamma IT Xizmatlar", "Web & Mobile Dasturchilar", "SMM & Marketing", "Grafik Dizayn", "Kopirayterlik", "Kompyuter Ta'miri"],
    "Ustalar": ["Hamma Ustalar", "Elektrik & Santexnik", "Mebelchi Usta", "Qurilish & Ta'mirlash", "Maishiy Texnika Ta'miri", "Bo'yoqchi & Kafelchi"],
    "Dehqonchilik": ["Hamma Mahsulotlar", "Kartoshka & Piyoz (Ulgurji)", "Meva-Sabzavot", "Urug'lik & O'g'itlar", "Issiqxona Buyumlari"],
    "Ish": ["Hamma Vakansiyalar", "Kunlik Mardikorlik", "Doimiy Ish O'rni", "Rezyumelar", "Haydovchilik", "Ofis Xodimi"],
    "Ko'chmas Mulk": ["Hamma Mulklar", "Kvartiralar", "Hovli & Yer Uchastka", "Tijorat Ofis / Do'kon", "Ijara Uylar", "Dacha & Kottej"],
    "Avto": ["Hamma Avtolar", "Yengil Mashinalar", "Ehtiyot Qismlar", "Avtoservis & Moy", "Avto Ijara", "Tuning & Aksessuar"],
    "Traktor": ["Hamma Texnikalar", "Traktor & Kombayn", "Yer Haydash / Haydash", "Agrotashuv", "Texnika Ijarasi"],
    "Chorva": ["Hamma Chorva", "Qoramol & Sigir", "Qo'y & Echki", "Parrandachilik", "Yem & Samon/Xashak", "Asalarichilik"],
    "Yuk Tashish": ["Hamma Yuk Tashuvchilar", "Labo & Porter (Kichik)", "Kamaz & Isuzu (Katta)", "Evakuator Xizmati", "Viloyatlararo Yuk"],
    "Elektronika": ["Hamma Jihozlar", "Smartfonlar & Telefon", "Noutbuk & Kompyuter", "Televizorlar", "Konditsioner & Muzlatgich"],
    "Kiyim & Moda": ["Hamma Kiyimlar", "Erkaklar Kiyimi", "Ayollar Kiyimi", "Bolalar Kiyimi", "Poyabzallar", "Atelye & Tikuvchilik"],
    "Salomatlik & Go'zallik": ["Hamma Xizmatlar", "Sartaroshxona & Salon", "Kosmetologiya", "Massaj Xizmati", "Tibbiy Markazlar"],
    "Oziq-Ovqat": ["Hamma Taomlar", "Tayyor Taom Yetkazish", "Qondolatchilik & Tortlar", "Katering Xizmati", "Milliy Taomlar"],
    "To'y & Marosim": ["Hamma Xizmatlar", "To'yxona & Restoran", "San'atkor & Boshlovchi", "Foto & Video Tasvir", "To'y Bezatish"],
    "Mebel & Ro'zg'or": ["Hamma Mebellar", "Yotoqxona & Mehmonxona", "Gilamlar & Pardalar", "Idish-Tovoqlar", "Uy Bezaklari"],
    "Sport & Hobbiy": ["Hamma Anjomlar", "Fitnes & Zal", "Sport Buyumlari", "Ovchilik & Baliqchilik", "Musiqa Asboblari"],
    "Bozor Sotuv": ["Hamma Tovar", "Maishiy Buyumlar", "Kanselyariya", "O'yinchoqlar", "Kolleksiya & Qadimgi"],
    "Biznes Texnika": ["Hamma Stanoklar", "Do'kon Uskunalari", "Ishlab Chiqarish", "Tayyor Biznes Sotish", "Restoran Uskunasi"],
    "Yuridik & Konsalting": ["Hamma Xizmatlar", "Advokat & Huquqshunos", "Buxgalteriya Xizmati", "Konsalting & Audit", "Tarjimonlik"]
};

// --- DIVERSE EVERYDAY SERVICES & MARKETPLACE ITEMS (ALL REGIONS) ---
const BIZ_LISTINGS = [
    {
        id: "edu_1",
        title: "IELTS 8.0+ & Zamonaviy IT Dasturlash Akademiyasi",
        district: "Yunusobod",
        region: "Toshkent shahri",
        category: "Ta'lim",
        rooms: 0,
        area: "O'quv Markaz",
        priceUsd: 40,
        dealType: "xizmat",
        isTop: true,
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600",
        images: ["https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600"],
        description: "Intensiv IELTS, Ingliz tili hamda Fullstack Web dasturlash kurslari. Bepul tajriba darsi va sertifikat beriladi.",
        date: "27 Iyul 2026",
        phone: "+998 90 999 11 22",
        seller: "Cambridge Academy",
        lat: 41.3500,
        lng: 69.2900
    },
    {
        id: "it_1",
        title: "Veb-Sayt, Telegram Bot va Mobil Ilovalar Yaratish (IT Frilans)",
        district: "Chilonzor",
        region: "Toshkent shahri",
        category: "Kompyuter",
        rooms: 0,
        area: "Frilans",
        priceUsd: 150,
        dealType: "xizmat",
        isTop: true,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        images: ["https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"],
        description: "Biznesingiz uchun sifatli veb-saytlar, internet do'konlar va avtomatlashtirilgan Telegram botlar yaratib beramiz.",
        date: "27 Iyul 2026",
        phone: "+998 88 979 98 89",
        seller: "BIZ IT Solutions",
        lat: 41.2850,
        lng: 69.2050
    },
    {
        id: "service_1",
        title: "Malakali Elektrik va Santehnik Usta Xizmati",
        district: "Yunusobod",
        region: "Toshkent shahri",
        category: "Ustalar",
        rooms: 0,
        area: "Kafolatli",
        priceUsd: 15,
        dealType: "xizmat",
        isTop: true,
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600",
        images: ["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"],
        description: "Barcha turdagi elektrik va santehnika ishlarini kafolatli bajaraman. Uy, office va binolar simlarini tortish, shit yig'ish, krantlar o'rnatish. 10 yillik tajriba.",
        date: "26 Iyul 2026",
        phone: "+998 88 979 98 89",
        seller: "Dilmurod Usta",
        lat: 41.3654,
        lng: 69.2891
    },
    {
        id: "work_1",
        title: "Kunlik Qurilish va Xo'jalik Ishchilari (Mardikor Usta)",
        district: "Samarqand shahri",
        region: "Samarqand viloyati",
        category: "Ish",
        rooms: 0,
        area: "4 kishi",
        priceUsd: 20,
        dealType: "ish",
        isTop: true,
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600",
        images: ["https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600"],
        description: "Kunlik va haftalik qurilish ishchilari. G'isht terish, beton quyish, yer qazish va yuk tushirish xizmatlari. Halol va chaqqon ishchilar.",
        date: "26 Iyul 2026",
        phone: "+998 90 123 45 67",
        seller: "Samarqand Ishchilar Jamoasi",
        lat: 39.6542,
        lng: 66.9597
    },
    {
        id: "property_1",
        title: "Marg'ilon Markazida 4 Xonali Shinam Hovli Uy Sotiladi",
        district: "Marg'ilon shahri",
        region: "Farg'ona viloyati",
        category: "Ko'chmas Mulk",
        rooms: 4,
        area: "6 sotix",
        priceUsd: 45000,
        dealType: "sotish",
        isTop: true,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
        images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600"],
        description: "Farg'ona Marg'ilon markazida joylashgan 4 xonali shinam hovli sotiladi. Gaz, suv, svet uzluksiz. Hujjatlari to'liq.",
        date: "26 Iyul 2026",
        phone: "+998 93 456 78 90",
        seller: "Ahmadjon",
        lat: 40.4721,
        lng: 71.7245
    },
    {
        id: "market_1",
        title: "Andijon Saralangan Oltin Olma va Kartoshka Ulgurji Sotuvi",
        district: "Asaka tumani",
        region: "Andijon viloyati",
        category: "Dehqonchilik",
        rooms: 0,
        area: "Tonnalab",
        priceUsd: 8,
        dealType: "sotish",
        isTop: false,
        image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=600",
        images: ["https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=600"],
        description: "Andijon bog'larining toza saralangan shirin olmalari, kartoshka va piyoz qishloq xo'jalik mahsulotlari ulgurji sotiladi.",
        date: "26 Iyul 2026",
        phone: "+998 91 234 56 78",
        seller: "Dehqon Bozor",
        lat: 40.6412,
        lng: 72.2391
    },
    {
        id: "agri_1",
        title: "Traktor va Kombayn Xizmati — Yer Shudgorlash va O'rish",
        district: "Chust tumani",
        region: "Namangan viloyati",
        category: "Traktor",
        rooms: 0,
        area: "Gektariga",
        priceUsd: 35,
        dealType: "xizmat",
        isTop: true,
        image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=600",
        images: ["https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=600"],
        description: "Zamonaviy traktorlar va yer ishlovchi kombaynlar bilan yerlarni shudgor qilish, tekislash hamda ekin ekish xizmati.",
        date: "26 Iyul 2026",
        phone: "+998 94 567 89 01",
        seller: "Namangan Agro Texnika",
        lat: 41.0011,
        lng: 71.2312
    },
    {
        id: "livestock_1",
        title: "Zotdor Qorako'l Qo'ylar va Sifatli Yonchqa Yem Sotiladi",
        district: "G'ijduvon tumani",
        region: "Buxoro viloyati",
        category: "Chorva",
        rooms: 0,
        area: "Chorva",
        priceUsd: 180,
        dealType: "sotish",
        isTop: true,
        image: "https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?w=600",
        images: ["https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?w=600"],
        description: "Buxoro G'ijduvondan toza zotdor qo'ylar, so'yimga bop mallalar hamda bog'langan pres yonchqalar arzon sotiladi.",
        date: "26 Iyul 2026",
        phone: "+998 97 654 32 10",
        seller: "G'ijduvon Chorvador",
        lat: 40.1015,
        lng: 64.6754
    },
    {
        id: "transport_1",
        title: "Isuzu va Labo Yuk Tashish Xizmati (O'zbekiston Bo'ylab)",
        district: "Urganch shahri",
        region: "Xorazm viloyati",
        category: "Yuk Tashish",
        rooms: 0,
        area: "5 Tonna",
        priceUsd: 30,
        dealType: "xizmat",
        isTop: false,
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600",
        images: ["https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600"],
        description: "Xorazmdan barcha viloyatlarga hamda Toshkentga yuk tashish, mebel va qurilish mollarini elitib berish xizmati.",
        date: "26 Iyul 2026",
        phone: "+998 99 876 54 32",
        seller: "Urganch Ekspress Logistika",
        lat: 41.5561,
        lng: 60.6314
    },
    {
        id: "machinery_1",
        title: "Payvandlash (Svarshik) Apparatlari va Beton Smeshitel Ijarasi",
        district: "Qarshi shahri",
        region: "Qashqadaryo viloyati",
        category: "Elektronika",
        rooms: 0,
        area: "Kunlik Ijara",
        priceUsd: 12,
        dealType: "xizmat",
        isTop: true,
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600",
        images: ["https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600"],
        description: "Qashqadaryo Qarshida qurilish uchun svarshik apparatlari, generatorlar, betonomeshalka va perfaratorlar ijaraga beriladi.",
        date: "26 Iyul 2026",
        phone: "+998 95 111 22 33",
        seller: "Qarshi Texnika Ijara",
        lat: 38.8606,
        lng: 65.7891
    }
];

let BIZ_VIDEO_SHORTS = [
    {
        id: "vid_1",
        title: "⚡ Malakali Elektrik va Santehnik Usta Xizmatlari Obzori! Barcha ishlar kafolatli bajariladi. #usta #toshkent #biz_reels",
        location: "Yunusobod tumani",
        priceUsd: 15,
        phone: "+998 88 979 98 89",
        seller: "Dilmurod Usta",
        sellerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
        likesCount: 1420,
        isLiked: false,
        isFollowing: false,
        isSaved: false,
        musicTrack: "🎵 Dilmurod Usta - Original Audio",
        comments: [
            { user: "Jasur", text: "Juda tez yetib kelishdi, usta tavsiya etaman! 👍" },
            { user: "Shaxnoza", text: "Narxlari hamyonbop ekan!" }
        ]
    },
    {
        id: "vid_2",
        title: "🚜 Yer Haydash, Shudgorlash va Ekin Maydonlarini Tayyorlash Xizmati! #traktor #qishloq #biz_reels",
        location: "Qibray tumani",
        priceUsd: 40,
        phone: "+998 88 979 98 89",
        seller: "Qishloq Texnika Jamoasi",
        sellerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800",
        likesCount: 890,
        isLiked: false,
        isFollowing: true,
        isSaved: false,
        musicTrack: "🎵 Agro BIZ Sound - Qishloq Avazi",
        comments: [
            { user: "Otabek", text: "1 gektar yer bor edi, bugun kelisha olasizmi?" }
        ]
    },
    {
        id: "vid_3",
        title: "🏡 Samarqand Markazida 4 Xonali Hovli Sotiladi! Barcha qulayliklar va Yevro ta'mir! #uybozor #samarqand",
        location: "Samarqand shahri",
        priceUsd: 85000,
        phone: "+998 90 123 45 67",
        seller: "Samarqand Real Estate",
        sellerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
        likesCount: 2350,
        isLiked: true,
        isFollowing: false,
        isSaved: true,
        musicTrack: "🎵 Luxury Homes - BIZ Real Estate Track",
        comments: [
            { user: "Farrux", text: "Ipateka bor shakllanganmi?" },
            { user: "Gulnora", text: "Hovli judayam chiroyli chiqibdi!" }
        ]
    },
    {
        id: "vid_4",
        title: "📦 Toshkent bo'ylab Tezkor Yuk Tashish va Labo Kirakashlik xizmati 24/7! #labo #yuktashish",
        location: "Chilonzor tumani",
        priceUsd: 12,
        phone: "+998 93 987 65 43",
        seller: "Alisher Labo",
        sellerAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
        likesCount: 640,
        isLiked: false,
        isFollowing: false,
        isSaved: false,
        musicTrack: "🎵 Drive Fast - BIZ Cargo Sound",
        comments: [
            { user: "Bobur", text: "Mebel ko'chirishga ham borasizlarmi?" }
        ]
    }
];

let currentLang = 'uz';
let currentCurrency = 'UZS';
let likedIds = JSON.parse(localStorage.getItem('biz_liked') || '[]');
let leafletMapInstance = null;
let createFormMapInstance = null;
let createFormMarker = null;

// State for new listing form
let uploadedImagesList = [];
let selectedLocationCoords = { lat: 41.2995, lng: 69.2401 };

document.addEventListener('DOMContentLoaded', () => {
    updateLikedBadge();
    renderTopListings();
    renderUtvVideos();
    renderAllListings();
});

function handleCurrencyChange(curr) {
    currentCurrency = curr;
    renderTopListings();
    renderAllListings();
}

function formatPriceDisplay(priceUsd) {
    const rate = CURRENCY_RATES[currentCurrency] || 1;
    const amount = Math.round(priceUsd * rate);

    if (currentCurrency === 'UZS') return amount.toLocaleString('uz-UZ') + " so'm";
    if (currentCurrency === 'USD') return "$" + amount.toLocaleString('en-US');
    if (currentCurrency === 'EUR') return "€" + amount.toLocaleString('de-DE');
    if (currentCurrency === 'RUB') return amount.toLocaleString('ru-RU') + " ₽";
    return "$" + amount.toLocaleString();
}

function toggleLike(id, event) {
    if (event) event.stopPropagation();
    if (likedIds.includes(id)) {
        likedIds = likedIds.filter(i => i !== id);
    } else {
        likedIds.push(id);
    }
    localStorage.setItem('biz_liked', JSON.stringify(likedIds));
    updateLikedBadge();
    renderTopListings();
    renderAllListings();
}

function updateLikedBadge() {
    document.getElementById('likedCount').innerText = likedIds.length;
}

function renderTopListings() {
    const container = document.getElementById('topListingsGrid');
    const topItems = BIZ_LISTINGS.filter(item => item.isTop).slice(0, 4);
    container.innerHTML = topItems.map(item => createCardHtml(item)).join('');
    lucide.createIcons();
}

function slideTopListings(dir) {
    const container = document.getElementById('topListingsGrid');
    container.scrollBy({ left: dir * 300, behavior: 'smooth' });
}

function renderUtvVideos() {
    const container = document.getElementById('utvVideoGrid');
    if (!container) return;
    container.innerHTML = BIZ_VIDEO_SHORTS.map((utv, index) => `
        <div class="utv-card" onclick="openUtvReelsModal(${index})" style="position: relative; border-radius: 16px; overflow: hidden; height: 280px; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.2); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <img src="${utv.image}" alt="${utv.title}" style="width: 100%; height: 100%; object-fit: cover;">
            <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%); padding: 14px; display: flex; flex-direction: column; justify-content: space-between; color: #fff;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 11px; background: linear-gradient(135deg, #e1306c, #fd1d1d); color: #fff; padding: 3px 8px; border-radius: 12px; font-weight: 800;">🎬 REEL</span>
                    <span style="font-size: 11px; background: rgba(0,0,0,0.6); padding: 3px 8px; border-radius: 12px; backdrop-filter: blur(4px);">📍 ${utv.location}</span>
                </div>
                <div style="text-align: center;">
                    <div style="width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,0.25); backdrop-filter: blur(8px); margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 4px 12px rgba(0,0,0,0.4);">
                        ▶️
                    </div>
                </div>
                <div>
                    <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                        <img src="${utv.sellerAvatar}" style="width: 22px; height: 22px; border-radius: 50%; object-fit: cover; border: 1px solid #e1306c;">
                        <span style="font-size: 12px; font-weight: 800;">${utv.seller}</span>
                    </div>
                    <h4 style="font-size: 13px; font-weight: 700; line-height: 1.3; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; margin-bottom: 6px;">${utv.title}</h4>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--primary-gold); font-weight: 900; font-size: 15px;">$${utv.priceUsd.toLocaleString()}</span>
                        <span style="font-size: 11px; color: rgba(255,255,255,0.9); font-weight: 700;">❤️ ${utv.likesCount}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderAllListings() {
    renderFilteredListings(BIZ_LISTINGS);
}

function renderFilteredListings(items) {
    const container = document.getElementById('allListingsGrid');
    const countEl = document.getElementById('totalListingsCount');
    if (countEl) countEl.innerText = items.length;

    if (items.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
                <div style="font-size: 17px; font-weight: 700; color: var(--text-dark); margin-bottom: 6px;">Mos e'lon topilmadi</div>
                <div style="font-size: 13px;">Boshqa so'z yoki kategoriya bilan qayta urining</div>
            </div>`;
    } else {
        container.innerHTML = items.map(item => createCardHtml(item)).join('');
    }
    lucide.createIcons();
}

function createCardHtml(item) {
    const isLiked = likedIds.includes(item.id);
    return `
        <div class="listing-card" onclick="openDetailModal('${item.id}')">
            <div class="card-image-wrap">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                ${item.isTop ? `<div class="top-ribbon">BIZ VIP</div>` : ''}
                <button class="btn-bookmark ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}', event)" title="Saqlash">
                    <i data-lucide="heart" style="width: 16px; height: 16px;"></i>
                </button>
            </div>
            <div class="card-content">
                <div class="card-loc-text"><i data-lucide="map-pin" style="width: 12px; height: 12px;"></i> ${item.region}, ${item.district} tumani</div>
                <h3 class="card-title-text">${item.title}</h3>
                <div style="font-size: 12px; color: var(--text-muted); display: flex; gap: 10px; margin-top: 4px;">
                    <span>${item.category}</span> • <span>${item.date}</span>
                </div>
                <div class="card-price-tag">${formatPriceDisplay(item.priceUsd)}</div>
            </div>
        </div>
    `;
}

// --- MULTIPLE IMAGE PREVIEW HANDLING ---
function handleImagePreview(event) {
    const files = event.target.files;
    const previewGrid = document.getElementById('imagePreviewGrid');

    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const url = e.target.result;
            uploadedImagesList.push(url);
            renderPreviewGrid();
        };
        reader.readAsDataURL(file);
    }
}

function renderPreviewGrid() {
    const previewGrid = document.getElementById('imagePreviewGrid');
    previewGrid.innerHTML = uploadedImagesList.map((url, idx) => `
        <div class="image-preview-item">
            <img src="${url}" alt="Preview ${idx}">
            <button type="button" class="remove-img-btn" onclick="removePreviewImage(${idx})">✕</button>
        </div>
    `).join('');
}

function removePreviewImage(idx) {
    uploadedImagesList.splice(idx, 1);
    renderPreviewGrid();
}

// --- LOCATION GEOLOCATION & MAP PICKER ---
function detectUserLocation() {
    const statusText = document.getElementById('locationCoordsText');
    statusText.innerText = "Aniqlanmoqda... ⏳";

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                selectedLocationCoords = { lat, lng };
                statusText.innerText = `GPS Aniqlandi: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;

                if (createFormMapInstance) {
                    createFormMapInstance.setView([lat, lng], 14);
                    if (createFormMarker) createFormMarker.setLatLng([lat, lng]);
                    else createFormMarker = L.marker([lat, lng]).addTo(createFormMapInstance);
                }
            },
            (error) => {
                statusText.innerText = "GPS Aniqlanmadi (Standart Toshkent saqlandi)";
            }
        );
    } else {
        statusText.innerText = "Brauzeringizda GPS qo'llab-quvvatlanmaydi.";
    }
}

function openCreateModal() {
    openModal('createModal');
    setTimeout(() => {
        if (!createFormMapInstance && window.L) {
            createFormMapInstance = L.map('createModalMap').setView([41.2995, 69.2401], 11);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap'
            }).addTo(createFormMapInstance);

            createFormMarker = L.marker([41.2995, 69.2401]).addTo(createFormMapInstance);

            createFormMapInstance.on('click', (e) => {
                const { lat, lng } = e.latlng;
                selectedLocationCoords = { lat, lng };
                createFormMarker.setLatLng([lat, lng]);
                document.getElementById('locationCoordsText').innerText = `Xaritada tanlandi: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
            });
        } else if (createFormMapInstance) {
            createFormMapInstance.invalidateSize();
        }
    }, 200);
}

function handleCreateListing(e) {
    e.preventDefault();

    const title = document.getElementById('newTitle').value;
    const category = document.getElementById('newCategory').value;
    const district = document.getElementById('newDistrict').value;
    const priceUsd = parseFloat(document.getElementById('newPrice').value) || 10;
    const phone = document.getElementById('newPhone').value;
    const description = document.getElementById('newDescription').value;
    const singleUrl = document.getElementById('newImageUrl').value;

    let finalImages = [...uploadedImagesList];
    if (singleUrl) finalImages.unshift(singleUrl);
    if (finalImages.length === 0) {
        finalImages.push("https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600");
    }

    const newListing = {
        id: "custom_" + Date.now(),
        title: title,
        district: district,
        region: "Toshkent shahri",
        category: category,
        rooms: 0,
        area: "Foydalanuvchi E'loni",
        priceUsd: priceUsd,
        dealType: "sotish",
        isTop: true,
        image: finalImages[0],
        images: finalImages,
        description: description,
        date: "Bugun",
        phone: phone,
        seller: "Mamarajabov Dilmurod",
        lat: selectedLocationCoords.lat,
        lng: selectedLocationCoords.lng
    };

    BIZ_LISTINGS.unshift(newListing);
    renderAllListings();
    renderTopListings();

    // Reset Form
    document.getElementById('createForm').reset();
    uploadedImagesList = [];
    document.getElementById('imagePreviewGrid').innerHTML = '';
    closeModal('createModal');

    alert("✅ E'loningiz tavsif, rasmlar va xaritadagi joylashuvi bilan BIZ platformasiga joylashtirildi!");
}

function openDetailModal(id) {
    const item = BIZ_LISTINGS.find(i => i.id === id);
    if (!item) return;

    const imagesHtml = (item.images && item.images.length > 0 ? item.images : [item.image]).map(img => `
        <img src="${img}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px;">
    `).join('');

    const content = document.getElementById('detailModalContent');
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            <div>
                <div style="display: flex; gap: 10px; overflow-x: auto; margin-bottom: 12px;">
                    ${imagesHtml}
                </div>
                <div style="background: var(--bg-input); padding: 14px; border-radius: 12px; font-size: 13px;">
                    📍 <strong>Koordinata:</strong> ${item.lat ? item.lat.toFixed(4) : '41.2995'}, ${item.lng ? item.lng.toFixed(4) : '69.2401'}
                </div>
            </div>
            <div>
                <h3 style="font-size: 22px; font-weight: 800; font-family: var(--font-heading); margin-bottom: 8px;">${item.title}</h3>
                <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 12px;">${item.region}, ${item.district} tumani</div>
                <div style="font-size: 26px; font-weight: 800; color: var(--primary-emerald-dark); margin-bottom: 16px;">${formatPriceDisplay(item.priceUsd)}</div>
                
                <div style="background: var(--bg-input); padding: 14px; border-radius: 12px; margin-bottom: 16px;">
                    <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 6px;">Batafsil Tavsif:</h4>
                    <p style="font-size: 13.5px; color: var(--text-dark); line-height: 1.5;">${item.description || "Batafsil ma'lumot ko'rsatilgan telefon raqami orqali beriladi."}</p>
                </div>

                <div style="background: var(--bg-input); padding: 14px; border-radius: 16px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 12px; cursor: pointer;" onclick="closeModal('detailModal'); openSellerProfileModal('${item.seller}');">
                        <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, var(--primary-emerald), #059669); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px;">
                            ${item.seller ? item.seller[0] : 'U'}
                        </div>
                        <div>
                            <div style="font-size: 14px; font-weight: 800; color: var(--text-dark);">${item.seller}</div>
                            <div style="font-size: 12px; color: var(--text-muted);">📞 ${item.phone} • 📍 ${item.district}</div>
                        </div>
                    </div>

                    <button type="button" class="btn-submit" onclick="toggleFollowUser('${item.seller}', event)" style="font-size: 12px; padding: 8px 16px; border-radius: 18px; background: linear-gradient(135deg, #e1306c, #fd1d1d);">
                        + Obuna
                    </button>
                </div>

                <a href="tel:${item.phone}" class="btn-submit" style="display: block; text-align: center; text-decoration: none; font-size: 16px; padding: 14px;">
                    📞 Qo'ng'iroq Qilish: ${item.phone}
                </a>
            </div>
        </div>
    `;
    openModal('detailModal');
    lucide.createIcons();
}

function filterByCategory(catName) {
    const categorySelect = document.getElementById('categoryFilter');
    if (categorySelect) categorySelect.value = catName;

    renderSubcategoryPills(catName);

    let filtered = catName === 'all' ? BIZ_LISTINGS : BIZ_LISTINGS.filter(i => i.category === catName);
    renderFilteredListings(filtered);

    const heading = document.getElementById('allListingsHeading');
    if (heading) {
        heading.innerHTML = catName === 'all' 
            ? `Barcha BIZ E'lon va Xizmatlar (<span id="totalListingsCount">${filtered.length}</span> ta)`
            : `${catName} bo'limi e'lonlari (<span id="totalListingsCount">${filtered.length}</span> ta)`;
    }

    window.location.href = '#all-listings-sec';
}

function renderSubcategoryPills(catName) {
    const container = document.getElementById('subCategoryPillsBar');
    if (!container) return;

    const subCats = BIZ_SUBCATEGORIES[catName];
    if (!subCats || subCats.length === 0) {
        container.style.display = 'none';
        container.innerHTML = '';
        return;
    }

    container.style.display = 'flex';
    container.innerHTML = subCats.map((sub, idx) => `
        <button type="button" class="subcat-pill ${idx === 0 ? 'active' : ''}" onclick="filterBySubcategory('${catName}', '${sub}', this)">
            ${sub}
        </button>
    `).join('');
}

function filterBySubcategory(catName, subName, btnEl) {
    document.querySelectorAll('.subcat-pill').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    let filtered = BIZ_LISTINGS.filter(i => i.category === catName);

    if (subName && !subName.startsWith("Hamma")) {
        const keyword = subName.split(' ')[0].toLowerCase();
        filtered = filtered.filter(i => 
            (i.subCategory && i.subCategory === subName) ||
            i.title.toLowerCase().includes(keyword) ||
            (i.description && i.description.toLowerCase().includes(keyword))
        );
    }

    renderFilteredListings(filtered);
}

function filterByDistrict(distName) {
    renderFilteredListings(BIZ_LISTINGS.filter(i => i.district === distName));
    window.location.href = '#all-listings-sec';
}

function filterByTop() {
    const topListings = BIZ_LISTINGS.filter(i => i.isTop);
    renderFilteredListings(topListings);

    const heading = document.getElementById('allListingsHeading');
    if (heading) {
        heading.innerHTML = `✨ Saralangan E'lonlar (<span id="totalListingsCount">${topListings.length}</span> ta)`;
    }

    const targetSection = document.getElementById('all-listings-sec');
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function applyFilters() {
    const searchVal = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const categoryVal = document.getElementById('categoryFilter')?.value || 'all';
    const districtVal = document.getElementById('districtFilter')?.value || 'all';
    const maxPriceVal = parseFloat(document.getElementById('maxPriceFilter')?.value);
    const sortVal = document.getElementById('sortSelect')?.value || 'newest';

    let filtered = BIZ_LISTINGS.filter(item => {
        // Multi-field text search: title, description, district, seller
        if (searchVal) {
            const haystack = [
                item.title || '',
                item.description || '',
                item.district || '',
                item.region || '',
                item.seller || '',
                item.category || ''
            ].join(' ').toLowerCase();
            if (!haystack.includes(searchVal)) return false;
        }
        if (categoryVal !== 'all' && item.category !== categoryVal) return false;
        if (districtVal !== 'all' && item.district !== districtVal) return false;
        if (!isNaN(maxPriceVal) && item.priceUsd > maxPriceVal) return false;
        return true;
    });

    if (sortVal === 'price-asc') filtered.sort((a, b) => a.priceUsd - b.priceUsd);
    else if (sortVal === 'price-desc') filtered.sort((a, b) => b.priceUsd - a.priceUsd);

    renderFilteredListings(filtered);

    // Update heading to show active filter info
    const heading = document.getElementById('allListingsHeading');
    if (heading) {
        let label = '';
        if (categoryVal !== 'all') {
            const opt = document.querySelector(`#categoryFilter option[value="${categoryVal}"]`);
            label = opt ? ` — ${opt.textContent.trim()}` : '';
        }
        if (searchVal) label += (label ? ' & ' : ' — ') + `"${searchVal}"`;
        heading.innerHTML = `🔎 Qidiruv Natijalari${label} <span id="totalListingsCount">${filtered.length}</span> ta`;
    }
}

function openPaymentModal(plan = 'VIP') {
    openModal('paymentModal');
    document.getElementById('paymentStatusInfo').innerText = '';
}

function processPayment(gateway) {
    const info = document.getElementById('paymentStatusInfo');
    info.innerText = `${gateway} to'lov tizimiga yo'naltirilmoqda... ⏳`;
    setTimeout(() => {
        info.innerText = `✅ ${gateway} orqali to'lov bajarildi! Xizmat yoki e'loningiz VIP statusiga ega bo'ldi.`;
    }, 1500);
}

let currentMapMarkersLayer = null;

function toggleMapModal() {
    openModal('mapModal');
    setTimeout(() => {
        if (!leafletMapInstance && window.L) {
            // Default manzil
            let startPos = [41.2995, 69.2401]; 
            leafletMapInstance = L.map('leafletMap').setView(startPos, 10);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors | BIZ Platform'
            }).addTo(leafletMapInstance);

            currentMapMarkersLayer = L.layerGroup().addTo(leafletMapInstance);
            renderMapMarkersAndSidebar('all');

            // Foydalanuvchi turgan joyni aniqlash va xaritani shurga surish (Geolocation)
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition((position) => {
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;
                    
                    // Xaritani mijoz manziliga olib borish (Zoom: 13 kattaligida)
                    leafletMapInstance.setView([userLat, userLng], 13);
                    
                    // Siz shu yerdasiz maxsus markeri
                    const userMarker = L.circleMarker([userLat, userLng], {
                        radius: 8,
                        fillColor: "#0a84ff",
                        color: "#fff",
                        weight: 3,
                        opacity: 1,
                        fillOpacity: 0.9
                    }).addTo(leafletMapInstance);
                    
                    userMarker.bindPopup("<b>📍 Siz shu yerdasiz</b>").openPopup();
                }, (error) => {
                    console.warn("Geolokatsiya olishda xatolik yoki ruxsat berilmadi:", error);
                }, { timeout: 10000 });
            }

        } else if (leafletMapInstance) {
            leafletMapInstance.invalidateSize();
        }
    }, 200);
}

const DISTRICT_COORDS = {
    // === TOSHKENT SHAHRI ===
    "Yunusobod":           [41.3654, 69.2891],
    "Mirzo Ulug'bek":      [41.3275, 69.3312],
    "Uchtepa":             [41.2891, 69.1891],
    "Olmazor":             [41.3411, 69.2211],
    "Shayxontohur":        [41.3211, 69.2411],
    "Yakkasaroy":          [41.3011, 69.2711],
    "Chilonzor":           [41.2721, 69.2045],
    "Sergeli":             [41.2215, 69.2211],
    "Bektemir":            [41.2651, 69.3711],
    "Yashnobod":           [41.2811, 69.3111],
    // === TOSHKENT VILOYATI ===
    "Qibray":              [41.3811, 69.4612],
    "Zangiota":            [41.1811, 69.1612],
    "Angren":              [41.0176, 70.1426],
    "Bekabad":             [40.2214, 69.2412],
    "Bo'stonliq":          [41.5012, 69.6512],
    "Chinoz":              [40.9371, 68.7701],
    "Chirchiq":            [41.4692, 69.5812],
    "Ohangaron":           [40.9112, 69.6412],
    "Olmaliq":             [40.8449, 69.5949],
    "Parkent":             [41.2982, 69.6712],
    "Piskent":             [41.1012, 69.8212],
    "Quyi Chirchiq":       [41.0521, 69.3312],
    "O'rta Chirchiq":      [41.2712, 69.5112],
    "Toshkent tumani":     [41.2112, 69.3012],
    "Yangiyo'l":           [40.9821, 69.0512],
    "Yuqori Chirchiq":     [41.4012, 69.6212],
    // === ANDIJON VILOYATI ===
    "Andijon shahri":      [40.7829, 72.3442],
    "Asaka":               [40.6412, 72.2391],
    "Baliqchi":            [40.4812, 72.0512],
    "Bo'z":                [40.5512, 72.5212],
    "Buloqboshi":          [40.5812, 72.3012],
    "Izboskan":            [40.6712, 72.3612],
    "Jalaquduq":           [40.9012, 72.3412],
    "Marhamat":            [40.5312, 72.3112],
    "Oltinko'l":           [40.5012, 72.2012],
    "Paxtaobod":           [40.7012, 72.5812],
    "Qo'rg'ontepa":        [40.6012, 72.7712],
    "Shahrixon":           [40.7012, 72.0512],
    "Ulug'nor":            [40.8512, 72.6412],
    "Xo'jaobod":           [40.6212, 72.1512],
    // === FARG'ONA VILOYATI ===
    "Farg'ona shahri":     [40.3734, 71.7978],
    "Marg'ilon":           [40.4721, 71.7245],
    "Qo'qon":              [40.5287, 70.9421],
    "Quvasoy":             [40.2712, 71.9712],
    "Bag'dod":             [40.4212, 71.5312],
    "Beshariq":            [40.4512, 71.1212],
    "Buvayda":             [40.2012, 71.8712],
    "Dang'ara":            [40.1212, 71.6712],
    "Furqat":              [40.5012, 71.8512],
    "O'zbekiston":         [40.5512, 71.6812],
    "Oltiariq":            [40.3212, 71.4912],
    "Qo'shtepa":           [40.2712, 71.3812],
    "Rishton":             [40.3562, 71.2812],
    "So'x":                [39.9312, 71.1312],
    "Toshloq":             [40.5312, 71.1012],
    "Uchko'prik":          [40.5812, 71.0512],
    "Yozyovon":            [40.1712, 71.6912],
    // === NAMANGAN VILOYATI ===
    "Namangan shahri":     [41.0011, 71.6723],
    "Chortoq":             [40.8812, 71.8212],
    "Chust":               [41.0011, 71.2312],
    "Kosonsoy":            [41.2612, 71.5512],
    "Mingbuloq":           [40.7512, 71.4712],
    "Namangan tumani":     [41.0512, 71.6012],
    "Norin":               [41.1012, 71.2512],
    "Pap":                 [40.8512, 71.1312],
    "To'raqo'rg'on":       [40.9712, 71.5212],
    "Uychi":               [41.0212, 71.4712],
    "Yangiqo'rg'on":       [40.8012, 71.3812],
    // === SAMARQAND VILOYATI ===
    "Samarqand shahri":    [39.6542, 66.9597],
    "Bulung'ur":           [39.7612, 67.2712],
    "Ishtixon":            [39.9712, 66.4812],
    "Jomboy":              [39.8612, 67.2212],
    "Kattaqo'rg'on":       [39.8951, 66.2512],
    "Narpay":              [39.9712, 67.1212],
    "Nurobod":             [39.5012, 67.5212],
    "Oqdaryo":             [40.1012, 66.9512],
    "Payariq":             [39.7212, 67.1412],
    "Paxtachi":            [39.8012, 66.7412],
    "Pastdarg'om":         [39.7012, 67.0512],
    "Qo'shrabot":          [39.7512, 65.8512],
    "Tayloq":              [39.5512, 66.8512],
    "Urgut":               [39.3912, 67.2512],
    // === BUXORO VILOYATI ===
    "Buxoro shahri":       [39.7745, 64.4286],
    "Buxoro tumani":       [39.7012, 64.3012],
    "G'ijduvon":           [40.1015, 64.6754],
    "Jondor":              [39.9512, 64.2012],
    "Kogon":               [39.7212, 64.5512],
    "Olot":                [39.1012, 63.7512],
    "Peshku":              [39.6012, 63.9512],
    "Qorakul":             [39.5212, 63.7512],
    "Qorovulbozor":        [39.4512, 64.7512],
    "Romitan":             [40.0512, 64.3712],
    "Shofirkon":           [40.1212, 64.5012],
    "Vobkent":             [40.0012, 64.5212],
    // === NAVOIY VILOYATI ===
    "Navoiy shahri":       [40.0843, 65.3791],
    "Navbahor":            [40.0012, 65.0512],
    "Nurota":              [40.5612, 65.6912],
    "Qiziltepa":           [40.4512, 65.8912],
    "Tomdi":               [41.5012, 64.5712],
    "Uchquduq":            [42.1512, 63.5712],
    "Xatirchi":            [40.3012, 65.9512],
    "Karmana":             [40.1312, 65.3612],
    // === QASHQADARYO VILOYATI ===
    "Qarshi shahri":       [38.8606, 65.7891],
    "Chiroqchi":           [38.9512, 66.5512],
    "Dehqonobod":          [38.3512, 66.5312],
    "G'uzor":              [38.6112, 66.2612],
    "Kasbi":               [38.6512, 65.7212],
    "Kitob":               [39.1312, 66.8512],
    "Koson":               [38.5512, 65.5812],
    "Mirishkor":           [38.7512, 65.6212],
    "Muborak":             [39.2712, 65.1512],
    "Nishon":              [38.4512, 65.8312],
    "Qamashi":             [38.9112, 65.8012],
    "Shahrisabz":          [39.0512, 66.8312],
    "Yakkabog'":           [38.9512, 66.7012],
    "Qarshi tumani":       [38.9012, 65.7512],
    // === SURXONDARYO VILOYATI ===
    "Termiz shahri":       [37.2246, 67.2783],
    "Angor":               [37.5012, 67.0512],
    "Bandixon":            [37.6012, 67.5512],
    "Boysun":              [38.2012, 67.1512],
    "Denov":               [38.2712, 67.8712],
    "Jarqo'rg'on":         [37.5212, 67.4012],
    "Kumqo'rg'on":         [37.8512, 67.2012],
    "Muzrabot":            [37.3512, 67.5512],
    "Oltinsoy":            [37.9512, 67.5012],
    "Qiziriq":             [37.4512, 67.8012],
    "Sariosiyo":           [38.4012, 67.8512],
    "Sherobod":            [37.6712, 67.0012],
    "Sho'rchi":            [37.9012, 67.6512],
    "Uzun":                [37.5812, 67.6812],
    // === JIZZAX VILOYATI ===
    "Jizzax shahri":       [40.1158, 67.8422],
    "Arnasoy":             [40.5012, 67.5012],
    "Baxmal":              [40.5712, 68.4512],
    "Do'stlik":            [40.5512, 68.1212],
    "Forish":              [40.6612, 68.0012],
    "G'allaorol":          [40.3012, 68.2012],
    "Sharof Rashidov":     [40.6512, 67.8012],
    "Mirzacho'l":          [40.5012, 68.7512],
    "Paxtakor":            [40.3512, 68.0212],
    "Yangiobod":           [40.6712, 68.2512],
    "Zafarobod":           [40.8512, 68.0512],
    "Zarbdor":             [40.1712, 68.2512],
    "Zomin":               [39.9612, 68.4012],
    // === SIRDARYO VILOYATI ===
    "Guliston shahri":     [40.4892, 68.7742],
    "Boyovut":             [40.4012, 68.0212],
    "Guliston tumani":     [40.5512, 68.8512],
    "Mirzaobod":           [40.5712, 68.6512],
    "Oqoltin":             [40.2712, 68.6512],
    "Sardoba":             [40.7512, 68.5012],
    "Sayxunobod":          [40.2012, 68.5212],
    "Shirin":              [40.6012, 68.9512],
    "Xavos":               [40.4512, 69.0512],
    // === XORAZM VILOYATI ===
    "Urganch shahri":      [41.5561, 60.6314],
    "Bog'ot":              [41.4012, 60.3512],
    "Gurlan":              [41.8512, 60.7512],
    "Xiva":                [41.3776, 60.3597],
    "Xonqa":               [41.5212, 60.8512],
    "Hazorasp":            [41.3012, 61.0712],
    "Qo'shko'pir":         [41.6012, 60.5012],
    "Shovot":              [41.3512, 60.7212],
    "Tuproqqala":          [41.7512, 61.0212],
    "Urganch tumani":      [41.5012, 60.6012],
    "Yangibozor":          [41.2512, 60.9512],
    "Yangiariq":           [41.6512, 60.8712],
    // === QORAQALPOG'ISTON RESPUBLIKASI ===
    "Nukus shahri":        [42.4561, 59.6032],
    "Amudaryo":            [42.4512, 59.9512],
    "Beruniy":             [41.6512, 60.6712],
    "Bo'zatov":            [43.1512, 59.2512],
    "Chimboy":             [42.9512, 59.7712],
    "Ellikqal'a":          [42.0512, 60.7512],
    "Kegeyli":             [42.7512, 59.6012],
    "Mo'ynoq":             [43.7512, 59.0512],
    "Nukus tumani":        [42.5512, 59.6512],
    "Qonliko'l":           [43.6512, 59.6512],
    "Qo'ng'irot":          [43.0712, 58.9012],
    "Qorao'zak":           [42.3512, 61.0112],
    "Shumanay":            [42.5512, 59.3512],
    "Taxtako'pir":         [43.3512, 60.1512],
    "To'rtko'l":           [41.4412, 61.0012],
    "Xo'jayli":            [42.4012, 59.4512],
};

let mapActiveDistrict = 'all';
let mapActiveCategory = 'all';
let mapSearchKeyword = '';
let userGpsMarker = null;
let userGpsCoords = null; // { lat, lng } — GPS muvaffaqiyatli aniqlanganda saqlanadi

// Haversine formula — ikki nuqta orasidagi masofani km da hisoblaydi
function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 +
              Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) *
              Math.sin(dLng/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function formatDistance(km) {
    if (km < 1) return `${Math.round(km * 1000)} m`;
    return `${km.toFixed(1)} km`;
}

function searchNearUserGPS() {
    // Agar xarita hali ochilmagan bo'lsa, avval ochib keyin chaqiramiz
    if (!leafletMapInstance) {
        toggleMapModal();
        setTimeout(() => searchNearUserGPS(), 400);
        return;
    }

    if (!("geolocation" in navigator)) {
        alert("Brauzeringizda GPS mavjud emas.");
        return;
    }

    // Tugmani yuklash holatiga o'tkazish
    const btn = document.querySelector('.btn-geo');
    if (btn) { btn.innerHTML = '<i data-lucide="loader"></i> Aniqlanmoqda...'; btn.disabled = true; lucide.createIcons(); }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude: lat, longitude: lng, accuracy } = pos.coords;
            userGpsCoords = { lat, lng };

            leafletMapInstance.setView([lat, lng], 14, { animate: true });

            if (userGpsMarker) leafletMapInstance.removeLayer(userGpsMarker);

            // Aniqlik doirasi
            L.circle([lat, lng], { radius: Math.min(accuracy, 500), color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.12, weight: 1 })
              .addTo(leafletMapInstance);

            userGpsMarker = L.circleMarker([lat, lng], {
                radius: 10,
                fillColor: '#3b82f6',
                color: '#ffffff',
                weight: 3,
                opacity: 1,
                fillOpacity: 0.95
            }).addTo(leafletMapInstance)
              .bindPopup(`<b>📍 Sizning joylashuvingiz</b><br><small>Aniqlik: ~${Math.round(accuracy)} m</small>`)
              .openPopup();

            // Tugmani tiklash
            if (btn) { btn.innerHTML = '<i data-lucide="crosshair"></i> GPS topildi ✅'; btn.disabled = false; lucide.createIcons(); }

            renderFilteredMapData();
        },
        (err) => {
            if (btn) { btn.innerHTML = '<i data-lucide="crosshair"></i> Hozirgi joylashuvim'; btn.disabled = false; lucide.createIcons(); }
            const msgs = {
                1: "GPS ruxsati berilmagan. Brauzer sozlamalaridan joylashuvga ruxsat bering.",
                2: "GPS signali topilmadi. Ochiq joyda yoki Wi-Fi yoqilgan holda urining.",
                3: "GPS aniqlanish vaqti o'tdi. Qayta urining."
            };
            alert(msgs[err.code] || "GPS xatosi yuz berdi.");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

function searchMapByDistrict(district) {
    mapActiveDistrict = district;
    if (district !== 'all' && DISTRICT_COORDS[district] && leafletMapInstance) {
        leafletMapInstance.setView(DISTRICT_COORDS[district], 13, { animate: true });
    }
    renderFilteredMapData();
}

function searchMapByKeyword(query) {
    mapSearchKeyword = query.toLowerCase().trim();
    renderFilteredMapData();
}

function filterMapCategory(category, btnElement) {
    if (btnElement) {
        document.querySelectorAll('.map-tag-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }
    mapActiveCategory = category;
    renderFilteredMapData();
}

function renderFilteredMapData() {
    if (!leafletMapInstance || !currentMapMarkersLayer) return;

    currentMapMarkersLayer.clearLayers();

    let filteredItems = BIZ_LISTINGS.filter(item => {
        if (mapActiveCategory !== 'all' && item.category !== mapActiveCategory) return false;
        if (mapActiveDistrict !== 'all' && item.district !== mapActiveDistrict) return false;
        if (mapSearchKeyword) {
            const hay = [item.title, item.district, item.category, item.seller || ''].join(' ').toLowerCase();
            if (!hay.includes(mapSearchKeyword)) return false;
        }
        return true;
    });

    // Agar GPS mavjud bo'lsa — masofani hisoblash va saralash
    if (userGpsCoords) {
        filteredItems = filteredItems.map(item => ({
            ...item,
            distanceKm: haversineKm(userGpsCoords.lat, userGpsCoords.lng, item.lat, item.lng)
        })).sort((a, b) => a.distanceKm - b.distanceKm);
    }

    const sidebarContainer = document.getElementById('mapSidebarList');

    if (filteredItems.length === 0) {
        sidebarContainer.innerHTML = `
            <div style="text-align:center; color:var(--text-muted); padding:32px 12px;">
                <div style="font-size:36px;margin-bottom:8px">🗺️</div>
                <div style="font-weight:700;color:var(--text-dark)">Bu atrofda e'lon topilmadi</div>
                <div style="font-size:12px;margin-top:4px">Boshqa kategoriya yoki hudud tanlang</div>
            </div>`;
        return;
    }

    sidebarContainer.innerHTML = filteredItems.map(item => {
        const distBadge = item.distanceKm != null
            ? `<span style="color:#3b82f6;font-size:11px;font-weight:700">📍 ${formatDistance(item.distanceKm)}</span>`
            : '';
        return `
            <div class="map-item-card" onclick="focusMapOnListing('${item.id}', ${item.lat}, ${item.lng})">
                <img src="${item.image}" alt="${item.title}">
                <div class="map-item-info">
                    <span class="map-item-badge">${item.category} • ${item.district}</span>
                    <div class="map-item-title">${item.title}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
                        <div class="map-item-price">${formatPriceDisplay(item.priceUsd)}</div>
                        ${distBadge}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    filteredItems.forEach(item => {
        const distText = item.distanceKm != null ? `<br><small style="color:#3b82f6">📍 ${formatDistance(item.distanceKm)} uzoqda</small>` : '';
        const popupHtml = `
            <div class="map-popup-card">
                <img src="${item.image}" alt="${item.title}">
                <div class="map-popup-body">
                    <span class="map-popup-cat">${item.category} • ${item.district}</span>
                    <div class="map-popup-title">${item.title}</div>
                    <div class="map-popup-price">${formatPriceDisplay(item.priceUsd)}${distText}</div>
                    <a href="#" onclick="openDetailModal('${item.id}'); return false;" class="map-popup-btn">
                        📞 Bog'lanish / Tafsilot
                    </a>
                </div>
            </div>
        `;

        const marker = L.marker([item.lat, item.lng])
            .bindPopup(popupHtml, { maxWidth: 240 });
        currentMapMarkersLayer.addLayer(marker);
    });
}

function focusMapOnListing(id, lat, lng) {
    if (!leafletMapInstance) return;
    leafletMapInstance.setView([lat, lng], 15, { animate: true });

    // Eng yaqin markerni toping va popup oching
    let found = false;
    currentMapMarkersLayer.eachLayer(layer => {
        if (!found && layer.getLatLng) {
            const ll = layer.getLatLng();
            if (Math.abs(ll.lat - lat) < 0.0001 && Math.abs(ll.lng - lng) < 0.0001) {
                layer.openPopup();
                found = true;
            }
        }
    });
}


// ==========================================================================
// TELEGRAM-STYLE CHAT ENGINE
// ==========================================================================

const AVATAR_COLORS = [
    '#6366f1','#8b5cf6','#ec4899','#f97316','#eab308',
    '#10b981','#06b6d4','#3b82f6','#14b8a6','#f43f5e'
];

// Mock users list (in production: fetched from /api/users)
const BIZ_USERS = [
    { id: 'u1', name: 'Ahmadjon Toshmatov',   phone: '+998 93 456 78 90', district: "Marg'ilon shahri",  isOnline: true,  lastSeen: 'online' },
    { id: 'u2', name: 'Samarqand Ishchilar',   phone: '+998 90 123 45 67', district: 'Samarqand shahri',  isOnline: false, lastSeen: '10 daqiqa oldin' },
    { id: 'u3', name: 'Namangan Agro Texnika', phone: '+998 94 567 89 01', district: 'Chust tumani',       isOnline: true,  lastSeen: 'online' },
    { id: 'u4', name: "G'ijduvon Chorvador",   phone: '+998 97 654 32 10', district: "G'ijduvon tumani",  isOnline: false, lastSeen: '1 soat oldin' },
    { id: 'u5', name: 'Urganch Ekspress',       phone: '+998 99 876 54 32', district: 'Urganch shahri',    isOnline: false, lastSeen: 'kecha' },
    { id: 'u6', name: 'Dilmurod Usta',          phone: '+998 88 979 98 89', district: 'Yunusobod',         isOnline: true,  lastSeen: 'online' },
    { id: 'u7', name: 'Qarshi Texnika Ijara',   phone: '+998 95 111 22 33', district: 'Qarshi shahri',     isOnline: false, lastSeen: '2 soat oldin' },
    { id: 'u8', name: 'Dehqon Bozor Andijon',   phone: '+998 91 234 56 78', district: 'Asaka tumani',      isOnline: true,  lastSeen: 'online' },
];

// Chat state
let tgConversations = JSON.parse(localStorage.getItem('biz_tg_convs') || '[]');
let tgActivePeerId  = null;
let tgActiveListing = null;

// Helper: get user by id
const getBizUser = (id) => BIZ_USERS.find(u => u.id === id);

// Helper: avatar color by id
const avatarColor = (id) => AVATAR_COLORS[Math.abs(id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % AVATAR_COLORS.length];

// Helper: time format
function tgFormatTime(ts) {
    const d = new Date(ts);
    const now = new Date();
    const diff = (now - d) / 1000;
    if (diff < 60)    return 'Hozir';
    if (diff < 3600)  return `${Math.floor(diff/60)} daq`;
    if (diff < 86400) return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' });
}

function tgMsgTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
}

// Helper: short date label
function tgDateLabel(ts) {
    const d = new Date(ts);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) return 'Bugun';
    const yest = new Date(now); yest.setDate(now.getDate() - 1);
    if (d.toDateString() === yest.toDateString()) return 'Kecha';
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'long' });
}

// Save conversations to localStorage
function tgSaveConvs() {
    localStorage.setItem('biz_tg_convs', JSON.stringify(tgConversations));
}

// Get or create conversation with peer
function tgGetOrCreateConv(peerId, listing = null) {
    let conv = tgConversations.find(c => c.peerId === peerId);
    if (!conv) {
        const peer = getBizUser(peerId);
        conv = {
            id: 'conv_' + peerId,
            peerId,
            peerName: peer ? peer.name : 'Noma\'lum',
            messages: [],
            listingId: listing ? listing.id : null,
            listingSnapshot: listing || null,
            unread: 0,
            updatedAt: Date.now()
        };
        tgConversations.unshift(conv);
        tgSaveConvs();
    }
    return conv;
}

// Open main chat modal
function openChatModal(peerId = null, listing = null) {
    openModal('chatModal');
    tgRenderConversations();
    tgRenderUserPicker();
    lucide.createIcons();

    if (peerId) {
        tgActiveListing = listing;
        setTimeout(() => tgOpenConversation(peerId, listing), 80);
    }
}

// Render conversations list
function tgRenderConversations(filter = '') {
    const container = document.getElementById('tgConvList');
    if (!container) return;

    let convs = tgConversations;
    if (filter) {
        convs = convs.filter(c => c.peerName.toLowerCase().includes(filter.toLowerCase()));
    }

    if (convs.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding: 40px 20px; color: var(--text-muted);">
                <div style="font-size:40px; margin-bottom:12px;">💬</div>
                <p style="font-size:14px;">Hali suhbat yo'q.<br>+ tugmasini bosib yangi suhbat boshlang.</p>
            </div>`;
        return;
    }

    container.innerHTML = convs.map(conv => {
        const peer = getBizUser(conv.peerId);
        const lastMsg = conv.messages[conv.messages.length - 1];
        const color   = avatarColor(conv.peerId);
        const initial = conv.peerName.charAt(0).toUpperCase();
        const isActive = tgActivePeerId === conv.peerId;
        const isOnline = peer && peer.isOnline;

        return `
        <div class="tg-conv-item ${isActive ? 'active' : ''}" onclick="tgOpenConversation('${conv.peerId}')">
            <div class="tg-conv-avatar" style="background:${color};">
                ${initial}
                ${isOnline ? '<div class="tg-online-dot"></div>' : ''}
            </div>
            <div class="tg-conv-body">
                <div class="tg-conv-top">
                    <span class="tg-conv-name">${conv.peerName}</span>
                    <span class="tg-conv-time">${lastMsg ? tgFormatTime(lastMsg.ts) : ''}</span>
                </div>
                <div class="tg-conv-bottom">
                    <span class="tg-conv-preview">${lastMsg ? (lastMsg.mine ? 'Siz: ' : '') + lastMsg.text : 'Suhbat boshlash uchun bosing'}</span>
                    ${conv.unread > 0 ? `<span class="tg-unread-badge">${conv.unread}</span>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
}

// Open a specific conversation
function tgOpenConversation(peerId, listing = null) {
    tgActivePeerId = peerId;
    tgActiveListing = listing;

    const peer = getBizUser(peerId);
    const conv = tgGetOrCreateConv(peerId, listing);
    conv.unread = 0;
    tgSaveConvs();

    const color   = avatarColor(peerId);
    const initial = conv.peerName.charAt(0).toUpperCase();

    // Update header
    const header = document.getElementById('tgChatHeader');
    const area   = document.getElementById('tgMessagesArea');
    const input  = document.getElementById('tgInputArea');
    const empty  = document.getElementById('tgEmptyState');
    const panel  = document.getElementById('tgChatPanel');

    header.style.display = 'flex';
    area.style.display   = 'flex';
    input.style.display  = 'flex';
    empty.style.display  = 'none';
    panel.classList.add('open'); // mobile

    document.getElementById('tgPeerAvatar').style.background = color;
    document.getElementById('tgPeerAvatar').textContent = initial;
    document.getElementById('tgPeerName').textContent = conv.peerName;
    document.getElementById('tgPeerStatus').textContent = peer ? peer.lastSeen : 'offline';

    // Show listing button if attached
    const listingBtn = document.getElementById('tgListingBtn');
    if (conv.listingSnapshot || listing) {
        listingBtn.style.display = 'flex';
        tgActiveListing = conv.listingSnapshot || listing;
    } else {
        listingBtn.style.display = 'none';
    }

    // If new conversation with listing, auto-send greeting
    if (listing && conv.messages.length === 0) {
        const greet = `Salom! "${listing.title}" e'loningizga qiziqib qoldim. Yana ma'lumot bera olasizmi?`;
        setTimeout(() => {
            tgAddMessage(conv, greet, true, listing);
            tgRenderMessages(conv);
            tgRenderConversations();
        }, 300);
    } else {
        tgRenderMessages(conv);
    }

    // Mark active in sidebar
    document.querySelectorAll('.tg-conv-item').forEach(el => el.classList.remove('active'));
    const activeItem = document.querySelector(`.tg-conv-item[onclick*="'${peerId}'"]`);
    if (activeItem) activeItem.classList.add('active');

    // Focus input
    setTimeout(() => document.getElementById('tgMessageInput')?.focus(), 100);
    lucide.createIcons();
}

// Render messages inside scroll area
function tgRenderMessages(conv) {
    const scroll = document.getElementById('tgMessagesScroll');
    if (!scroll) return;

    if (conv.messages.length === 0) {
        const peer = getBizUser(conv.peerId);
        scroll.innerHTML = `
            <div class="tg-date-divider"><span>Bugun</span></div>
            <div style="text-align:center; padding:30px 20px; color:var(--text-muted); font-size:13px;">
                ${peer ? peer.name : conv.peerName} bilan suhbat boshlang!
            </div>`;
        return;
    }

    let lastDate = null;
    const peer   = getBizUser(conv.peerId);
    const color  = avatarColor(conv.peerId);
    const pInit  = conv.peerName.charAt(0).toUpperCase();

    scroll.innerHTML = conv.messages.map(msg => {
        const msgDate  = tgDateLabel(msg.ts);
        let dateDivider = '';
        if (msgDate !== lastDate) {
            lastDate = msgDate;
            dateDivider = `<div class="tg-date-divider"><span>${msgDate}</span></div>`;
        }

        if (msg.mine) {
            // Listing card preview if first message has listing
            const listingHtml = msg.listing ? `
                <div class="tg-listing-card" onclick="openDetailModal('${msg.listing.id}')">
                    <img src="${msg.listing.image}" alt="${msg.listing.title}" loading="lazy">
                    <div class="tg-listing-card-body">
                        <div class="tg-listing-card-title">${msg.listing.title}</div>
                        <div class="tg-listing-card-price">${formatPriceDisplay(msg.listing.priceUsd)}</div>
                    </div>
                </div>` : '';

            let attachHtml = '';
            if (msg.attachment) {
                const isImage = msg.attachment.mimetype.startsWith('image/');
                if (isImage) {
                    attachHtml = `<a href="${msg.attachment.url}" target="_blank" style="display:block; margin-bottom:4px;"><img src="${msg.attachment.url}" style="max-width:100%; max-height:220px; border-radius:8px; object-fit:cover;"></a>`;
                } else {
                    attachHtml = `<a href="${msg.attachment.url}" target="_blank" style="display:flex; align-items:center; gap:8px; padding:8px 12px; background:var(--bg-card); border-radius:8px; text-decoration:none; color:var(--text-dark); border:1px solid var(--border-color); margin-bottom:4px; font-weight:600; font-size:13px;">📎 ${msg.attachment.name}</a>`;
                }
            }

            return `${dateDivider}
                <div class="tg-msg mine">
                    ${listingHtml}
                    <div class="tg-msg-bubble-wrap">
                        ${attachHtml}
                        ${msg.text ? `<div class="tg-msg-bubble">${escapeHtml(msg.text)}</div>` : (msg.attachment ? '' : `<div class="tg-msg-bubble" style="padding:4px 8px; font-size:12px; opacity:0.8;">Fayl yuborildi</div>`)}
                        <div class="tg-msg-meta">
                            <span class="tg-msg-time">${tgMsgTime(msg.ts)}</span>
                            <span class="tg-msg-ticks ${msg.read ? 'read' : 'sent'}">✓✓</span>
                        </div>
                    </div>
                </div>`;
        } else {
            let attachHtml = '';
            if (msg.attachment) {
                const isImage = msg.attachment.mimetype.startsWith('image/');
                if (isImage) {
                    attachHtml = `<a href="${msg.attachment.url}" target="_blank" style="display:block; margin-bottom:4px;"><img src="${msg.attachment.url}" style="max-width:100%; max-height:220px; border-radius:8px; object-fit:cover;"></a>`;
                } else {
                    attachHtml = `<a href="${msg.attachment.url}" target="_blank" style="display:flex; align-items:center; gap:8px; padding:8px 12px; background:rgba(0,0,0,0.05); border-radius:8px; text-decoration:none; color:inherit; border:1px solid rgba(0,0,0,0.1); margin-bottom:4px; font-weight:600; font-size:13px;">📎 ${msg.attachment.name}</a>`;
                }
            }

            return `${dateDivider}
                <div class="tg-msg theirs">
                    <div class="tg-msg-sender-avatar" style="background:${color};">${pInit}</div>
                    <div class="tg-msg-bubble-wrap">
                        ${attachHtml}
                        ${msg.text ? `<div class="tg-msg-bubble">${escapeHtml(msg.text)}</div>` : (msg.attachment ? '' : `<div class="tg-msg-bubble" style="padding:4px 8px; font-size:12px; opacity:0.8;">Fayl qabul qilindi</div>`)}
                        <div class="tg-msg-meta">
                            <span class="tg-msg-time">${tgMsgTime(msg.ts)}</span>
                        </div>
                    </div>
                </div>`;
        }
    }).join('');

    // Scroll to bottom
    requestAnimationFrame(() => { scroll.scrollTop = scroll.scrollHeight; });
}

// Add a message to conversation
function tgAddMessage(conv, text, isMine, listing = null, attachment = null) {
    conv.messages.push({
        id: Date.now(),
        text,
        mine: isMine,
        read: false,
        ts: Date.now(),
        listing: isMine && listing ? { id: listing.id, title: listing.title, image: listing.image, priceUsd: listing.priceUsd } : null,
        attachment
    });
    conv.updatedAt = Date.now();
    // Re-sort by latest
    tgConversations.sort((a, b) => b.updatedAt - a.updatedAt);
    tgSaveConvs();
}

// Send message
function sendTgMessage() {
    const input = document.getElementById('tgMessageInput');
    const text  = input.value.trim();
    if (!text || !tgActivePeerId) return;

    const conv = tgGetOrCreateConv(tgActivePeerId, tgActiveListing);
    tgAddMessage(conv, text, true);
    tgActiveListing = null; // only send listing on first message

    input.value = '';
    input.style.height = 'auto';

    tgRenderMessages(conv);
    tgRenderConversations();

    // Simulate reply after 1-3 seconds
    const delay = 1200 + Math.random() * 1800;
    const replies = [
        "Yaxshi, tushundim. Keling gaplashaylik!",
        "Ha, albatta! Qachon qulay bo'ladi?",
        "Qo'ng'iroq qiling, tafsilot beray.",
        "Narx bo'yicha kelishib olsak bo'ladi.",
        "Bugun mavjud. Manzilni yuboring.",
        "Xizmat hali ham mavjud, marhamat!",
        "Bir oz kuting, hozir qarayman...",
        "Rahmat! Tez orada javob beraman."
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];

    setTimeout(() => {
        // Mark as read
        conv.messages.forEach(m => { if (m.mine) m.read = true; });
        tgAddMessage(conv, reply, false);
        conv.unread = 0;
        tgSaveConvs();

        if (tgActivePeerId === conv.peerId) {
            tgRenderMessages(conv);
        } else {
            conv.unread++;
        }
        tgRenderConversations();
    }, delay);
}

// Attach and send file via backend Multer
async function handleTgAttachment(event) {
    const file = event.target.files[0];
    if (!file || !tgActivePeerId) return;

    const conv = tgGetOrCreateConv(tgActivePeerId, tgActiveListing);
    tgActiveListing = null;

    const formData = new FormData();
    formData.append('file', file);

    const tempId = Date.now();
    conv.messages.push({
        id: tempId,
        text: 'Fayl yuklanmoqda... ⏳',
        mine: true,
        read: false,
        ts: Date.now(),
        listing: null,
        attachment: null
    });
    tgRenderMessages(conv);
    
    try {
        const response = await fetch('http://localhost:4000/api/upload', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();
        
        // Remove temp message
        conv.messages = conv.messages.filter(m => m.id !== tempId);
        
        if (result.success) {
            tgAddMessage(conv, '', true, null, {
                url: result.url,
                mimetype: result.mimetype,
                name: result.name
            });
            tgRenderMessages(conv);
            tgRenderConversations();
        } else {
            alert("Fayl yuklashda xatolik: " + result.error);
            tgRenderMessages(conv);
        }
    } catch (err) {
        console.error('Upload error:', err);
        alert("Server bilan aloqa yo'q!");
        conv.messages = conv.messages.filter(m => m.id !== tempId);
        tgRenderMessages(conv);
    }
    
    event.target.value = '';
}

// Enter key to send (Shift+Enter = new line)
function handleChatKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendTgMessage();
    }
}

// Auto-resize textarea
function autoResizeTextarea(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// Filter conversations by search
function filterConversations(val) {
    tgRenderConversations(val);
}

// Close chat panel (mobile back button)
function closeChatPanel() {
    tgActivePeerId = null;
    const panel = document.getElementById('tgChatPanel');
    panel.classList.remove('open');
    document.getElementById('tgChatHeader').style.display   = 'none';
    document.getElementById('tgMessagesArea').style.display = 'none';
    document.getElementById('tgInputArea').style.display    = 'none';
    document.getElementById('tgEmptyState').style.display   = 'flex';
    document.querySelectorAll('.tg-conv-item').forEach(el => el.classList.remove('active'));
}

// Open new chat picker overlay
function openNewChatPanel() {
    const overlay = document.getElementById('tgNewChatOverlay');
    overlay.style.display = 'flex';
    tgRenderUserPicker();
    lucide.createIcons();
}

function closeNewChatPanel() {
    document.getElementById('tgNewChatOverlay').style.display = 'none';
}

// Render all users in picker
function tgRenderUserPicker(filter = '') {
    const container = document.getElementById('tgUserPickerList');
    if (!container) return;

    const users = BIZ_USERS.filter(u =>
        !filter || u.name.toLowerCase().includes(filter.toLowerCase()) ||
        u.phone.includes(filter)
    );

    container.innerHTML = users.map(u => {
        const color = avatarColor(u.id);
        return `
            <div class="tg-user-item" onclick="tgStartNewChat('${u.id}')">
                <div class="tg-user-item-avatar" style="background:${color};">${u.name.charAt(0)}</div>
                <div class="tg-user-item-info">
                    <div class="tg-user-item-name">${u.name}</div>
                    <div class="tg-user-item-sub">${u.phone} • ${u.district} ${u.isOnline ? '🟢 online' : ''}</div>
                </div>
            </div>`;
    }).join('');
}

function filterUsers(val) {
    tgRenderUserPicker(val);
}

// Start new chat with selected user
function tgStartNewChat(userId) {
    closeNewChatPanel();
    tgGetOrCreateConv(userId);
    tgRenderConversations();
    tgOpenConversation(userId);
    lucide.createIcons();
}

// Call peer phone
function callPeer() {
    const peer = getBizUser(tgActivePeerId);
    if (peer) window.location.href = `tel:${peer.phone.replace(/\s/g, '')}`;
}

// View listing from chat header
function viewPeerListing() {
    if (tgActiveListing) {
        closeModal('chatModal');
        openDetailModal(tgActiveListing.id);
    }
}

// Escape HTML to prevent XSS
function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/\n/g, '<br>');
}

// Legacy function compatibility (keep old name working)
function handleSendChatMessage(e) { if (e) e.preventDefault(); sendTgMessage(); }

function toggleSearchDrawer() { document.getElementById('searchDrawer').classList.toggle('active'); }
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
}

function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

let currentReelIndex = 0;

function openUtvReelsModal(index = 0) {
    currentReelIndex = index;
    renderCurrentReel();
    openModal('utvReelsModal');
    lucide.createIcons();
}

function renderCurrentReel() {
    const utv = BIZ_VIDEO_SHORTS[currentReelIndex];
    if (!utv) return;

    const card = document.getElementById('reelsPlayerCard');
    if (!card) return;

    const isRealVideo = !!utv.videoUrl;

    card.innerHTML = `
        <div class="reels-card-frame">
            <div class="reels-media-container" ondblclick="handleReelDoubleTap(${currentReelIndex})">
                ${isRealVideo ? `
                    <video src="${utv.videoUrl}" id="reelActiveVideo" autoplay loop muted playsinline class="reels-media-bg" style="width: 100%; height: 100%; object-fit: cover;"></video>
                ` : `
                    <img src="${utv.image}" class="reels-media-bg" alt="${utv.title}">
                `}
                <div class="reels-gradient-overlay"></div>

                <!-- RIGHT ACTION SIDEBAR (INSTAGRAM REELS) -->
                <div class="reels-actions-sidebar">
                    <button type="button" class="reels-action-item ${utv.isLiked ? 'liked' : ''}" onclick="toggleReelLike(${currentReelIndex})">
                        <div class="reels-action-btn">
                            ${utv.isLiked ? '❤️' : '🤍'}
                        </div>
                        <span class="reels-action-count">${utv.likesCount.toLocaleString()}</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="openReelComments(${currentReelIndex})">
                        <div class="reels-action-btn">
                            💬
                        </div>
                        <span class="reels-action-count">${utv.comments ? utv.comments.length : 0}</span>
                    </button>

                    ${isRealVideo ? `
                    <button type="button" class="reels-action-item" onclick="toggleReelSound()" title="Ovozni yoqish/o'chirish">
                        <div class="reels-action-btn" id="reelSoundBtn">
                            🔇
                        </div>
                        <span class="reels-action-count" id="reelSoundText">Ovoz</span>
                    </button>
                    ` : ''}

                    <button type="button" class="reels-action-item" onclick="shareReel(${currentReelIndex})">
                        <div class="reels-action-btn">
                            🚀
                        </div>
                        <span class="reels-action-count">Ulashish</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="toggleReelSave(${currentReelIndex})">
                        <div class="reels-action-btn">
                            ${utv.isSaved ? '🔖' : '📑'}
                        </div>
                        <span class="reels-action-count">${utv.isSaved ? 'Saqlandi' : 'Saqlash'}</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="window.location.href='tel:${utv.phone}'">
                        <div class="reels-action-btn" style="background: linear-gradient(135deg, var(--primary-emerald), #059669);">
                            📞
                        </div>
                        <span class="reels-action-count">Qo'ng'iroq</span>
                    </button>
                </div>

                <!-- BOTTOM CREATOR & CAPTION OVERLAY -->
                <div class="reels-bottom-meta">
                    <div class="reels-creator-row">
                        <img src="${utv.sellerAvatar}" class="reels-avatar" alt="${utv.seller}">
                        <span class="reels-username">${utv.seller}</span>
                        <button type="button" class="reels-btn-follow ${utv.isFollowing ? 'following' : ''}" onclick="toggleReelFollow(${currentReelIndex})">
                            ${utv.isFollowing ? 'Obuna bo\'lingan ✓' : '+ Obuna bo\'lish'}
                        </button>
                    </div>

                    <div class="reels-caption">${utv.title}</div>
                    
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
                        <span class="reels-price-badge">💰 $${utv.priceUsd.toLocaleString()}</span>
                        ${utv.location ? `
                            <span onclick="openReelMapModal(${currentReelIndex})" title="Xaritada ko'rish" style="cursor: pointer; font-size: 12px; background: rgba(0,0,0,0.65); padding: 4px 10px; border-radius: 12px; backdrop-filter: blur(4px); border: 1px solid rgba(255,255,255,0.3); font-weight: 700; color: #fff; transition: transform 0.2s ease;">
                                📍 ${utv.location} (Xaritada)
                            </span>
                        ` : ''}
                    </div>

                    <div class="reels-music-ticker">
                        <div class="disc-icon"></div>
                        <span>${utv.musicTrack || '🎵 Original Audio - BIZ Reels'}</span>
                    </div>
                </div>

                <!-- FLOATING NAV CONTROLS -->
                <div class="reels-nav-controls">
                    <button type="button" class="reels-nav-btn" onclick="navigateReel(-1)" title="Oldingi Reel">⬆️</button>
                    <button type="button" class="reels-nav-btn" onclick="navigateReel(1)" title="Keyingi Reel">⬇️</button>
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}

function navigateReel(dir) {
    const newIdx = currentReelIndex + dir;
    if (newIdx >= 0 && newIdx < BIZ_VIDEO_SHORTS.length) {
        currentReelIndex = newIdx;
        renderCurrentReel();
    } else {
        alert(dir > 0 ? "🎉 Barcha Reel videolarni ko'rib bo'ldingiz!" : "Ushbu video birinchi Reel hisoblanadi.");
    }
}

function toggleReelLike(index) {
    const utv = BIZ_VIDEO_SHORTS[index];
    if (!utv) return;

    utv.isLiked = !utv.isLiked;
    utv.likesCount += utv.isLiked ? 1 : -1;
    renderCurrentReel();
    renderUtvVideos();
}

function handleReelDoubleTap(index) {
    const utv = BIZ_VIDEO_SHORTS[index];
    if (!utv) return;

    if (!utv.isLiked) {
        utv.isLiked = true;
        utv.likesCount += 1;
        renderCurrentReel();
        renderUtvVideos();
    }
}

function toggleReelFollow(index) {
    const utv = BIZ_VIDEO_SHORTS[index];
    if (!utv) return;

    utv.isFollowing = !utv.isFollowing;
    renderCurrentReel();
    alert(utv.isFollowing ? `✅ ${utv.seller} ga obuna bo'ldingiz!` : `Obuna bekor qilindi.`);
}

function toggleReelSave(index) {
    const utv = BIZ_VIDEO_SHORTS[index];
    if (!utv) return;

    utv.isSaved = !utv.isSaved;
    renderCurrentReel();
    alert(utv.isSaved ? "🔖 Reel saqlanganlarga qo'shildi!" : "Saqlanganlardan olib tashlandi.");
}

function shareReel(index) {
    const utv = BIZ_VIDEO_SHORTS[index];
    if (!utv) return;

    navigator.clipboard.writeText(window.location.href);
    alert(`🚀 "${utv.title.slice(0, 30)}..." Reel havolasi nusxalandi! Do'stlaringizga yuborishingiz mumkin.`);
}

function openReelComments(index) {
    currentReelIndex = index;
    renderReelComments();
    openModal('reelCommentsModal');
}

function handleReelCommentInput(val) {
    const btn = document.getElementById('reelCommentSubmitBtn');
    if (btn) {
        btn.disabled = !val.trim();
    }
}

function insertReelEmoji(emoji) {
    const input = document.getElementById('reelCommentInput');
    if (!input) return;
    input.value += emoji;
    handleReelCommentInput(input.value);
    input.focus();
}

function replyToComment(username) {
    const input = document.getElementById('reelCommentInput');
    if (!input) return;
    input.value = `@${username} `;
    handleReelCommentInput(input.value);
    input.focus();
}

function toggleCommentLike(commentIndex) {
    const utv = BIZ_VIDEO_SHORTS[currentReelIndex];
    if (!utv || !utv.comments || !utv.comments[commentIndex]) return;

    const c = utv.comments[commentIndex];
    c.isLiked = !c.isLiked;
    c.likesCount = (c.likesCount || 0) + (c.isLiked ? 1 : -1);
    if (c.likesCount < 0) c.likesCount = 0;

    renderReelComments();
}

function renderReelComments() {
    const utv = BIZ_VIDEO_SHORTS[currentReelIndex];
    if (!utv) return;

    document.getElementById('reelCommentCount').innerText = utv.comments ? utv.comments.length : 0;
    const list = document.getElementById('reelCommentsList');

    if (!utv.comments || utv.comments.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 24px 12px;">
            <div style="font-size: 32px; margin-bottom: 8px;">💬</div>
            <div style="font-size: 14px; font-weight: 700; color: var(--text-dark);">Hali izohlar yo'q</div>
            <div style="font-size: 12px; margin-top: 4px;">Birinchi bo'lib o'z fikringizni qoldiring!</div>
        </div>`;
        return;
    }

    list.innerHTML = utv.comments.map((c, idx) => {
        const userAvatar = c.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100";
        const isLiked = c.isLiked || false;
        const likesCount = c.likesCount || 0;
        const timeAgo = c.timeAgo || "2 soat oldin";

        return `
            <div class="ig-comment-item">
                <img src="${userAvatar}" class="ig-comment-avatar" alt="${c.user}">
                <div class="ig-comment-content">
                    <div class="ig-comment-user">
                        <span>${c.user}</span>
                        <span class="ig-comment-time">${timeAgo}</span>
                    </div>
                    <div class="ig-comment-text">${c.text}</div>
                    <div class="ig-comment-actions">
                        <button type="button" class="ig-comment-action-btn" onclick="replyToComment('${c.user.replace(/'/g, "\\'")}')">Javob berish</button>
                    </div>
                </div>
                <button type="button" class="ig-comment-like-btn ${isLiked ? 'liked' : ''}" onclick="toggleCommentLike(${idx})" title="Yoqdi">
                    ${isLiked ? '❤️' : '🤍'}
                    ${likesCount > 0 ? `<span class="ig-comment-like-count">${likesCount}</span>` : ''}
                </button>
            </div>
        `;
    }).join('');
}

function handleAddReelComment(e) {
    e.preventDefault();
    const input = document.getElementById('reelCommentInput');
    const text = input.value.trim();
    if (!text) return;

    const utv = BIZ_VIDEO_SHORTS[currentReelIndex];
    if (!utv.comments) utv.comments = [];

    utv.comments.push({
        id: "c_" + Date.now(),
        user: "Mamarajabov (Siz)",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
        timeAgo: "Hozirgina",
        text: text,
        likesCount: 0,
        isLiked: false
    });

    input.value = '';
    handleReelCommentInput('');
    renderReelComments();
    renderCurrentReel();

    // Auto scroll comment list to bottom
    const list = document.getElementById('reelCommentsList');
    if (list) {
        list.scrollTop = list.scrollHeight;
    }
}

let uploadedReelVideoUrl = '';
let uploadedReelImageUrl = '';
let reelMapInstance = null;
let reelMapMarker = null;

function handleReelFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const isVideo = file.type.startsWith('video/');

    reader.onload = function (evt) {
        const resultUrl = evt.target.result;
        const previewBox = document.getElementById('reelMediaPreviewBox');
        const fileNameText = document.getElementById('reelFileNameText');
        const urlInput = document.getElementById('reelImageInput');

        if (isVideo) {
            uploadedReelVideoUrl = resultUrl;
            uploadedReelImageUrl = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800'; // thumbnail fallback
            if (previewBox) {
                previewBox.style.display = 'block';
                previewBox.innerHTML = `<video src="${resultUrl}" controls style="width:100%; height:180px; object-fit:cover; border-radius:12px;"></video>`;
            }
        } else {
            uploadedReelImageUrl = resultUrl;
            uploadedReelVideoUrl = '';
            if (previewBox) {
                previewBox.style.display = 'block';
                previewBox.innerHTML = `<img src="${resultUrl}" style="width:100%; height:180px; object-fit:cover; border-radius:12px;">`;
            }
        }

        if (urlInput) urlInput.value = resultUrl.slice(0, 80) + '...';
        if (fileNameText) fileNameText.innerText = `✅ Yuklandi: ${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} MB)`;
    };

    reader.readAsDataURL(file);
}

function detectReelGeoLocation() {
    if (!navigator.geolocation) {
        alert("⚠️ Brauzeringiz GPS lokatsiyani qo'llab-quvvatlamaydi.");
        return;
    }

    const locInput = document.getElementById('reelLocationInput');
    if (locInput) locInput.value = "📍 Lokatsiya aniqlanmoqda...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            document.getElementById('reelLatInput').value = lat;
            document.getElementById('reelLngInput').value = lng;

            if (locInput) locInput.value = `📍 Toshkent, Joriy GPS (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
            alert("📍 Joriy lokatsiyangiz muvaffaqiyatli aniqlandi!");
        },
        (error) => {
            console.warn("GPS error:", error);
            // Default fallback coords for Tashkent
            document.getElementById('reelLatInput').value = 41.2995;
            document.getElementById('reelLngInput').value = 69.2401;
            if (locInput) locInput.value = "Toshkent shahri (Markaz)";
            alert("📍 Standard Toshkent shahri lokatsiyasi belgilandi.");
        },
        { timeout: 8000 }
    );
}

function toggleReelSound() {
    const video = document.getElementById('reelActiveVideo');
    const soundBtn = document.getElementById('reelSoundBtn');
    const soundText = document.getElementById('reelSoundText');

    if (!video) return;

    video.muted = !video.muted;
    if (soundBtn) soundBtn.innerText = video.muted ? '🔇' : '🔊';
    if (soundText) soundText.innerText = video.muted ? 'Ovoz' : 'Ovozli';
}

function openReelMapModal(index) {
    const utv = BIZ_VIDEO_SHORTS[index !== undefined ? index : currentReelIndex];
    if (!utv) return;

    openModal('reelMapModal');

    const locationName = utv.location || "Noma'lum hudud";
    const subtitle = document.getElementById('reelMapSubtitle');
    const addressInfo = document.getElementById('reelMapAddressInfo');

    if (subtitle) subtitle.innerText = `"${utv.title.slice(0, 45)}..." e'lonining xaridadagi o'rni`;
    if (addressInfo) addressInfo.innerHTML = `📍 <b>Manzil:</b> ${locationName}`;

    const lat = utv.lat || 41.2995;
    const lng = utv.lng || 69.2401;

    setTimeout(() => {
        if (!reelMapInstance && window.L) {
            reelMapInstance = L.map('reelLocationMap').setView([lat, lng], 14);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; BIZ Platform'
            }).addTo(reelMapInstance);
        } else if (reelMapInstance) {
            reelMapInstance.setView([lat, lng], 14);
            reelMapInstance.invalidateSize();
        }

        if (reelMapMarker && reelMapInstance) reelMapInstance.removeLayer(reelMapMarker);
        if (reelMapInstance && window.L) {
            reelMapMarker = L.marker([lat, lng]).addTo(reelMapInstance)
                .bindPopup(`<b>${utv.seller}</b><br>${locationName}<br><span style="color:#e1306c;font-weight:bold;">💰 $${utv.priceUsd}</span>`)
                .openPopup();
        }
    }, 250);
}

function openReelGoogleMapsRoute() {
    const utv = BIZ_VIDEO_SHORTS[currentReelIndex];
    if (!utv) return;
    const lat = utv.lat || 41.2995;
    const lng = utv.lng || 69.2401;
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
}

function openAddReelModal() {
    openModal('addReelModal');
}

function handleCreateReel(e) {
    e.preventDefault();
    const title = document.getElementById('reelTitleInput').value.trim();
    const category = document.getElementById('reelCategoryInput') ? document.getElementById('reelCategoryInput').value : "Ustalar";
    const location = document.getElementById('reelLocationInput').value.trim();
    const priceUsd = parseFloat(document.getElementById('reelPriceInput').value) || 0;
    const phone = document.getElementById('reelPhoneInput').value.trim();
    const urlImage = document.getElementById('reelImageInput').value.trim();
    const lat = parseFloat(document.getElementById('reelLatInput').value) || 41.2995;
    const lng = parseFloat(document.getElementById('reelLngInput').value) || 69.2401;

    const finalImage = uploadedReelImageUrl || urlImage || "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800";
    const finalVideo = uploadedReelVideoUrl || (urlImage.endsWith('.mp4') ? urlImage : '');

    BIZ_VIDEO_SHORTS.unshift({
        id: "vid_" + Date.now(),
        title: title,
        category: category,
        location: location || "Toshkent shahri",
        lat: lat,
        lng: lng,
        priceUsd: priceUsd,
        phone: phone,
        seller: "Mamarajabov Dilmurod",
        sellerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        image: finalImage,
        videoUrl: finalVideo,
        likesCount: 1,
        isLiked: true,
        isFollowing: true,
        isSaved: false,
        musicTrack: "🎵 BIZ Studio - Original Reel",
        comments: []
    });

    // Reset upload state
    uploadedReelVideoUrl = '';
    uploadedReelImageUrl = '';
    const previewBox = document.getElementById('reelMediaPreviewBox');
    if (previewBox) previewBox.style.display = 'none';

    closeModal('addReelModal');
    renderUtvVideos();
    alert("🎉 Yangi BIZ Reel muvaffaqiyatli joylashtirildi!");
}

// Keydown listener for Reels navigation (ArrowUp & ArrowDown)
document.addEventListener('keydown', (e) => {
    const reelsModal = document.getElementById('utvReelsModal');
    if (reelsModal && reelsModal.classList.contains('active')) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            navigateReel(1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            navigateReel(-1);
        }
    }
});

function openProfileModal() {
    renderMyListings();
    renderSecurityData();
    openModal('profileModal');
    lucide.createIcons();
}

function switchProfileTab(tabName, btn) {
    document.querySelectorAll('.profile-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    if (tabName === 'myListings') document.getElementById('tabMyListings').classList.add('active');
    else if (tabName === 'settings') document.getElementById('tabSettings').classList.add('active');
    else if (tabName === 'security') {
        document.getElementById('tabSecurity').classList.add('active');
        renderSecurityData();
    }
}

// SECURITY & PRIVACY STATE & ENGINE
let activeSessions = [
    { id: 1, device: "Linux Chrome (Ushbu qurilma)", ip: "195.158.2.14", location: "Toshkent", isCurrent: true, time: "Bugun, 23:10" },
    { id: 2, device: "Telegram Web / iPhone 15 Pro", ip: "213.230.8.90", location: "Samarqand", isCurrent: false, time: "Kecha, 18:45" }
];

let blockedUsers = [
    { id: 101, name: "Shubhali Xaridor", phone: "+998 90 123 45 67", reason: "Spam / Firibgarlik gumoni" }
];

let is2FAEnabled = true;
let user2FAPin = "1234";

function renderSecurityData() {
    renderSessions();
    renderBlockedUsers();
    update2FABadge();
}

function renderSessions() {
    const container = document.getElementById('secSessionsList');
    if (!container) return;

    container.innerHTML = activeSessions.map(s => `
        <div class="sec-session-item">
            <div class="sec-session-info">
                <h5>${s.device} ${s.isCurrent ? '<span class="sec-badge success">Hozirgi</span>' : ''}</h5>
                <p>📍 ${s.location} (${s.ip}) • ${s.time}</p>
            </div>
            ${!s.isCurrent ? `
                <button type="button" class="btn-sm-action btn-sm-delete" onclick="terminateSession(${s.id})" title="Sessiyani uzish">
                    Chiqarish
                </button>
            ` : ''}
        </div>
    `).join('');
}

function terminateSession(id) {
    if (confirm("Ushbu qurilmadagi kirish sessiyasini uzmoqchimisiz?")) {
        activeSessions = activeSessions.filter(s => s.id !== id);
        renderSessions();
        alert("✅ Sessiya muvaffaqiyatli yakunlandi!");
    }
}

function terminateAllOtherSessions() {
    if (confirm("Barcha boshqa qurilmalardan chiqib ketmoqchimisiz? Faqat joriy brauzer faol qoladi.")) {
        activeSessions = activeSessions.filter(s => s.isCurrent);
        renderSessions();
        alert("🎉 Barcha boshqa sessiyalar uzildi! Akautingiz to'liq xavfsiz.");
    }
}

function update2FABadge() {
    const badge = document.getElementById('2faStatusBadge');
    if (!badge) return;
    if (is2FAEnabled) {
        badge.className = "sec-badge success";
        badge.innerText = "Yoqilgan ✅ (PIN: ••••)";
    } else {
        badge.className = "sec-badge danger";
        badge.innerText = "O'chirilgan ⚠️";
    }
}

function open2FAModal() {
    document.getElementById('twoFactorPinInput').value = '';
    document.getElementById('twoFactorPinConfirm').value = '';
    openModal('twoFactorModal');
    lucide.createIcons();
}

function handleSave2FAPin(e) {
    e.preventDefault();
    const pin1 = document.getElementById('twoFactorPinInput').value;
    const pin2 = document.getElementById('twoFactorPinConfirm').value;

    if (pin1.length !== 4) {
        alert("⚠️ PIN-kod rosa 4 ta raqamdan iborat bo'lishi kerak!");
        return;
    }

    if (pin1 !== pin2) {
        alert("⚠️ Kiritilgan PIN-kodlar mos kelmadi!");
        return;
    }

    user2FAPin = pin1;
    is2FAEnabled = true;
    update2FABadge();
    closeModal('twoFactorModal');
    alert("🔒 2FA Ikki bosqichli tasdiqlash muvaffaqiyatli saqlandi va faollashtirildi!");
}

function disable2FA() {
    if (confirm("Ikki bosqichli tasdiqlashni o'chirmoqchimisiz? Bu hisobingiz xavfsizligini kamaytiradi.")) {
        is2FAEnabled = false;
        update2FABadge();
        closeModal('twoFactorModal');
        alert("⚠️ 2FA tasdiqlash o'chirildi.");
    }
}

function handleSavePrivacySettings(e) {
    e.preventDefault();
    const phoneAccess = document.getElementById('privPhoneAccess').value;
    const lastSeen = document.getElementById('privLastSeen').value;
    const messaging = document.getElementById('privMessaging').value;

    alert("✅ Maxfiylik sozlamalaringiz muvaffaqiyatli saqlandi!");
}

function renderBlockedUsers() {
    const container = document.getElementById('secBlockedList');
    if (!container) return;

    if (blockedUsers.length === 0) {
        container.innerHTML = `<div style="font-size: 12px; color: var(--text-muted); padding: 6px 0;">Bloklangan foydalanuvchilar yo'q.</div>`;
        return;
    }

    container.innerHTML = blockedUsers.map(u => `
        <div class="sec-blocked-item">
            <div class="sec-blocked-info">
                <h5>🚫 ${u.name} (${u.phone})</h5>
                <p>Sabab: ${u.reason}</p>
            </div>
            <button type="button" class="btn-sm-action btn-sm-edit" onclick="unblockUser(${u.id})">
                Blokdan Chiqarish
            </button>
        </div>
    `).join('');
}

function unblockUser(id) {
    if (confirm("Ushbu foydalanuvchini blokdan chiqarmoqchimisiz?")) {
        blockedUsers = blockedUsers.filter(u => u.id !== id);
        renderBlockedUsers();
        alert("✅ Foydalanuvchi qora ro'yxatdan chiqarildi.");
    }
}

function promptBlockUser() {
    const phone = prompt("Bloklamoqchi bo'lgan foydalanuvchi telefon raqami:");
    if (!phone) return;
    const reason = prompt("Bloklash sababi (ixtiyoriy):", "Bezovta qilish / Spam");

    blockedUsers.push({
        id: Date.now(),
        name: "Foydalanuvchi",
        phone: phone,
        reason: reason || "Spam"
    });

    renderBlockedUsers();
    alert(`✅ ${phone} raqamli foydalanuvchi bloklandi.`);
}

function toggleSmsNotify(enabled) {
    if (enabled) {
        alert("🔔 Yangi qurilmalardan kirilganda SMS ogohlantirish faollashtirildi.");
    } else {
        alert("🔕 SMS ogohlantirish o'chirildi.");
    }
}


function renderMyListings() {
    const container = document.getElementById('myListingsContainer');
    const myItems = BIZ_LISTINGS.filter(i => 
        (i.phone && i.phone.includes("88 979 98 89")) || 
        (i.seller && (i.seller.includes("Dilmurod") || i.seller.includes("Mamarajabov")))
    );
    
    document.getElementById('profileActiveCount').innerText = myItems.length;

    if (myItems.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px;">Sizda hali faol e'lonlar mavjud emas.</div>`;
        return;
    }

    container.innerHTML = myItems.map(item => `
        <div class="my-listing-row">
            <div class="my-listing-left">
                <img src="${item.image}" alt="${item.title}" class="my-listing-thumb">
                <div>
                    <div class="my-listing-title">${item.title}</div>
                    <div class="my-listing-sub">${item.category} • ${item.region}, ${item.district} tumani</div>
                </div>
            </div>
            <div class="my-listing-actions">
                <button type="button" class="btn-sm-action btn-sm-edit" onclick="openEditListingModal('${item.id}')">✏️ Tahrirlash</button>
                <button type="button" class="btn-sm-action btn-sm-edit" style="background: rgba(16, 185, 129, 0.15); color: var(--primary-emerald-dark);" onclick="openDetailModal('${item.id}')">Ko'rish</button>
                <button type="button" class="btn-sm-action btn-sm-delete" onclick="deleteMyListing('${item.id}')">O'chirish</button>
            </div>
        </div>
    `).join('');
}

function openEditListingModal(id) {
    const item = BIZ_LISTINGS.find(i => String(i.id) === String(id));
    if (!item) return;

    closeModal('profileModal');

    document.getElementById('editListingId').value = item.id;
    document.getElementById('editTitle').value = item.title;
    document.getElementById('editCategory').value = item.category;
    document.getElementById('editDistrict').value = item.district;
    document.getElementById('editPrice').value = item.priceUsd;
    document.getElementById('editPhone').value = item.phone;
    document.getElementById('editImageUrl').value = item.image || '';
    document.getElementById('editDescription').value = item.description || '';

    openModal('editModal');
    lucide.createIcons();
}

function handleSaveEditedListing(e) {
    e.preventDefault();

    const id = document.getElementById('editListingId').value;
    const item = BIZ_LISTINGS.find(i => String(i.id) === String(id));
    if (!item) return;

    item.title = document.getElementById('editTitle').value;
    item.category = document.getElementById('editCategory').value;
    item.district = document.getElementById('editDistrict').value;
    item.priceUsd = parseFloat(document.getElementById('editPrice').value) || 0;
    item.phone = document.getElementById('editPhone').value;
    item.image = document.getElementById('editImageUrl').value || item.image;
    item.description = document.getElementById('editDescription').value;

    closeModal('editModal');
    renderMyListings();
    renderAllListings();
    renderTopListings();

    alert("✅ E'loningiz muvaffaqiyatli tahrirlandi va yangilandi!");
}

function deleteMyListing(id) {
    if (confirm("Ushbu e'lonni o'chirishga ishonchingiz komilmi?")) {
        const idx = BIZ_LISTINGS.findIndex(i => i.id === id);
        if (idx !== -1) {
            BIZ_LISTINGS.splice(idx, 1);
            renderMyListings();
            renderAllListings();
            renderTopListings();
            alert("✅ E'lon muvaffaqiyatli o'chirildi!");
        }
    }
}

function handleSaveProfileSettings(e) {
    e.preventDefault();
    const fullName = document.getElementById('profFullName').value;
    const phoneDisplay = document.getElementById('profPhoneDisplay');
    const phone = phoneDisplay ? phoneDisplay.innerText : "+998 88 979 98 89";
    
    // Update Header Profile Badge Info
    document.querySelectorAll('.user-fullname').forEach(el => el.innerText = fullName);
    document.querySelectorAll('.user-phone-num').forEach(el => el.innerText = phone);
    
    alert("✅ Hisob sozlamalari va shaxsiy ma'lumotlar saqlandi!");
}

// TELEGRAM-STYLE PHONE CHANGE ENGINE
let pendingNewPhone = '';

function openChangePhoneModal() {
    const currentPhone = document.getElementById('profPhoneDisplay')?.innerText || '+998 88 979 98 89';
    document.getElementById('cpCurrentPhone').value = currentPhone;
    document.getElementById('cpNewPhone').value = '';
    document.getElementById('cpOtpCode').value = '';
    
    document.getElementById('changePhoneStep1').style.display = 'block';
    document.getElementById('changePhoneStep2').style.display = 'none';
    
    openModal('changePhoneModal');
    lucide.createIcons();
}

function resetChangePhoneModal() {
    document.getElementById('changePhoneStep1').style.display = 'block';
    document.getElementById('changePhoneStep2').style.display = 'none';
}

function handleSendChangePhoneOTP(e) {
    e.preventDefault();
    const newPhone = document.getElementById('cpNewPhone').value.trim();
    if (!newPhone) return;

    pendingNewPhone = newPhone;
    document.getElementById('cpTargetPhoneDisplay').innerText = newPhone;

    document.getElementById('changePhoneStep1').style.display = 'none';
    document.getElementById('changePhoneStep2').style.display = 'block';
    
    setTimeout(() => document.getElementById('cpOtpCode').focus(), 100);
    lucide.createIcons();
}

function handleVerifyChangePhoneOTP(e) {
    e.preventDefault();
    const code = document.getElementById('cpOtpCode').value.trim();
    if (!code || code.length < 4) {
        alert("⚠️ Iltimos, 6 xonali tasdiqlash kodini kiriting!");
        return;
    }

    const oldPhone = document.getElementById('profPhoneDisplay').innerText;
    const newPhone = pendingNewPhone;

    // Update state everywhere
    document.getElementById('profPhoneDisplay').innerText = newPhone;
    document.querySelectorAll('.user-phone-num').forEach(el => el.innerText = newPhone);

    // Update phone in BIZ_LISTINGS owned by this user
    BIZ_LISTINGS.forEach(item => {
        if (item.phone === oldPhone || item.phone.includes("88 979 98 89")) {
            item.phone = newPhone;
        }
    });

    closeModal('changePhoneModal');
    renderMyListings();
    
    alert(`🎉 Telefon raqamingiz muvaffaqiyatli almashtirildi!\nEski raqam: ${oldPhone}\nYangi raqam: ${newPhone}\nBarcha e'lonlaringiz yangi raqamga o'tkazildi.`);
}

// AUTH MODAL ENGINE (LOGIN / REGISTER VIA PHONE)
let authPendingPhone = '';

function openAuthModal() {
    document.getElementById('authPhoneInput').value = '';
    document.getElementById('authOtpInput').value = '';
    document.getElementById('authStep1').style.display = 'block';
    document.getElementById('authStep2').style.display = 'none';
    openModal('authModal');
    lucide.createIcons();
}

function handleSendAuthOTP(e) {
    e.preventDefault();
    const phone = document.getElementById('authPhoneInput').value.trim();
    if (!phone) return;

    authPendingPhone = phone;
    document.getElementById('authTargetPhone').innerText = phone;
    document.getElementById('authStep1').style.display = 'none';
    document.getElementById('authStep2').style.display = 'block';
    setTimeout(() => document.getElementById('authOtpInput').focus(), 100);
    lucide.createIcons();
}

function handleVerifyAuthOTP(e) {
    e.preventDefault();
    const code = document.getElementById('authOtpInput').value.trim();
    if (!code || code.length < 4) {
        alert("⚠️ Iltimos, tasdiqlash kodini kiriting!");
        return;
    }

    const phone = authPendingPhone;
    document.querySelectorAll('.user-phone-num').forEach(el => el.innerText = phone);
    document.getElementById('profPhoneDisplay').innerText = phone;

    closeModal('authModal');
    alert(`✅ Xush kelibsiz! ${phone} raqami bo'yicha tizimga muvaffaqiyatli kirdingiz.`);

    // Tizimga kirgandan so'ng kontaktlarni tekshirish (Tanishlarni topish)
    setTimeout(() => {
        syncContacts();
    }, 1500);
}

function handleUpdatePassword(e) {
    e.preventDefault();
    alert("🔒 Parolingiz muvaffaqiyatli yangilandi!");
}

function handleLogout() {
    if (confirm("Tizimdan chiqishni xohlaysizmi?")) {
        closeModal('profileModal');
        openAuthModal();
    }
}

// ============================================================================
// KONTAKTLARNI SINXRONLASH (CONTACT SYNC)
// ============================================================================
async function syncContacts() {
    let contacts = [];
    
    // Brauzer "Contact Picker API" ni qo'llab quvvatlasa (masalan Android Chrome)
    if ('contacts' in navigator && 'ContactsManager' in window) {
        try {
            const props = ['name', 'tel'];
            const opts = { multiple: true };
            const rawContacts = await navigator.contacts.select(props, opts);
            
            rawContacts.forEach(c => {
                if (c.tel && c.tel.length > 0) {
                    contacts.push({
                        name: c.name ? c.name[0] : 'Noma\'lum',
                        phone: c.tel[0]
                    });
                }
            });
        } catch (err) {
            console.log('Contacts API ruxsat berilmadi yoki bekor qilindi:', err);
            contacts = _getMockContacts();
        }
    } else {
        // Desktop brauzerlar va qo'llab-quvvatlamaydiganlar uchun simulyatsiya qilingan kontaktlar
        console.log('Contacts API qo\'llab quvvatlanmaydi. Simulyatsiya qilinmoqda.');
        contacts = _getMockContacts();
    }

    if (contacts.length === 0) return;

    try {
        const res = await fetch('http://localhost:4000/api/contacts/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contacts })
        });
        
        const data = await res.json();
        
        if (data.success && data.registered && data.registered.length > 0) {
            // Tanishlarni ro'yxatini shakllantirish
            const names = data.registered.map(r => r.name || r.platform_name).join(', ');
            alert(`🎉 Ajoyib yangilik!\nSizning ${data.registered.length} ta kontaktingiz BIZ platformasida bor: \n\n${names}`);
        } else if (data.success) {
            console.log('Kontaktlar sinxronlandi, lekin ularning hech biri ro\'yxatdan o\'tmagan.');
        }
    } catch (err) {
        console.error('Sinxronlashda server xatosi:', err);
    }
}

function _getMockContacts() {
    return [
        { name: 'Sardor Dasturchi', phone: '+998 90 123 45 67' },
        { name: 'Onam', phone: '+998934567890' }, // "Ahmadjon Toshmatov" raqamiga to'g'ri kelishi mumkin (BIZ_USERS)
        { name: 'Usta Dilmurod', phone: '+998 88 979 98 89' },
        { name: 'Taxi Asaka', phone: '+998 91 234 56 78' },
        { name: 'Xolam', phone: '+998991112233' }
    ];
}

// USER & SELLER SUBSCRIPTION REGISTRY
let BIZ_PROFILES = {
    "usr_dilmurod": {
        id: "usr_dilmurod",
        name: "Dilmurod Usta",
        role: "Malakali Elektrik & Santehnik Usta",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        cover: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
        phone: "+998 88 979 98 89",
        location: "Yunusobod tumani, Toshkent",
        bio: "⚡ 10 yillik tajribaga ega usta. Elektr montaj va santexnika xizmatlari kafolati bilan!",
        followersCount: 1420,
        followingCount: 38,
        isFollowing: false,
        verified: true
    },
    "usr_qishloq": {
        id: "usr_qishloq",
        name: "Qishloq Texnika Jamoasi",
        role: "Traktor va Xizmatlar",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        cover: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800",
        phone: "+998 90 123 45 67",
        location: "Qibray tumani, Toshkent viloyati",
        bio: "🚜 Yer haydash, shudgorlash va ekin maydonlarini sifatli tayyorlash xizmati.",
        followersCount: 890,
        followingCount: 12,
        isFollowing: true,
        verified: true
    },
    "usr_samarqand": {
        id: "usr_samarqand",
        name: "Samarqand Real Estate",
        role: "Uy & Rieltorlik Agentligi",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        phone: "+998 91 999 88 77",
        location: "Samarqand shahri",
        bio: "🏠 Samarqand bo'ylab eng shinam xonadonlar va tijorat mulklari sotuvi va ijarasi.",
        followersCount: 2310,
        followingCount: 45,
        isFollowing: false,
        verified: true
    },
    "usr_alisher": {
        id: "usr_alisher",
        name: "Alisher Labo",
        role: "Yuk Tashish Xizmati",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",
        cover: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
        phone: "+998 97 777 66 55",
        location: "Chilonzor tumani, Toshkent",
        bio: "🚚 Labo va Changan avtomobillarida shaharlararo tezkor yuk tashish.",
        followersCount: 540,
        followingCount: 19,
        isFollowing: false,
        verified: false
    }
};

function toggleFollowUser(userId, event) {
    if (event) event.stopPropagation();

    let user = BIZ_PROFILES[userId];
    if (!user) {
        user = Object.values(BIZ_PROFILES).find(u => u.name.toLowerCase().includes(String(userId).toLowerCase()) || String(userId).toLowerCase().includes(u.name.toLowerCase()));
    }

    if (!user) {
        const dynamicId = "usr_" + Date.now();
        BIZ_PROFILES[dynamicId] = {
            id: dynamicId,
            name: userId,
            role: "BIZ Sotuvchi / Usta",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
            cover: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
            phone: "+998 88 979 98 89",
            location: "Toshkent shahri",
            bio: "BIZ platformasidagi rasmiy usta va sotuvchi.",
            followersCount: 1,
            followingCount: 5,
            isFollowing: true,
            verified: true
        };
        user = BIZ_PROFILES[dynamicId];
        alert(`✅ ${user.name} ga obuna bo'ldingiz!`);
        renderSellerProfileCard(user.id);
        return;
    }

    user.isFollowing = !user.isFollowing;
    user.followersCount += user.isFollowing ? 1 : -1;

    // Sync with Reels
    BIZ_VIDEO_SHORTS.forEach(v => {
        if (v.seller && v.seller.includes(user.name)) {
            v.isFollowing = user.isFollowing;
        }
    });

    renderSellerProfileCard(user.id);
    renderCurrentReel();
    renderUtvVideos();

    alert(user.isFollowing ? `✅ ${user.name} ga obuna bo'ldingiz!` : `${user.name} obunasi bekor qilindi.`);
}

function openSellerProfileModal(sellerNameOrId) {
    let user = BIZ_PROFILES[sellerNameOrId];
    if (!user) {
        user = Object.values(BIZ_PROFILES).find(u => u.name.toLowerCase().includes(String(sellerNameOrId).toLowerCase()));
    }

    if (!user) {
        const dynamicId = "usr_" + Date.now();
        BIZ_PROFILES[dynamicId] = {
            id: dynamicId,
            name: sellerNameOrId,
            role: "BIZ Foydalanuvchi & Usta",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
            cover: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
            phone: "+998 88 979 98 89",
            location: "Toshkent shahri",
            bio: "BIZ platformasining faol a'zosi va xizmat ko'rsatuvchisi.",
            followersCount: 128,
            followingCount: 14,
            isFollowing: false,
            verified: true
        };
        user = BIZ_PROFILES[dynamicId];
    }

    renderSellerProfileCard(user.id);
    openModal('sellerProfileModal');
}

function renderSellerProfileCard(userId) {
    const user = BIZ_PROFILES[userId];
    if (!user) return;

    const container = document.getElementById('sellerProfileContainer');
    if (!container) return;

    const sellerListings = BIZ_LISTINGS.filter(l => l.seller && (l.seller.includes(user.name) || user.name.includes(l.seller)));
    const sellerReels = BIZ_VIDEO_SHORTS.filter(v => v.seller && (v.seller.includes(user.name) || user.name.includes(v.seller)));

    container.innerHTML = `
        <div style="position: relative;">
            <img src="${user.cover}" style="width: 100%; height: 160px; object-fit: cover;">
            <div style="padding: 20px 24px; position: relative;">
                <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: -60px; margin-bottom: 16px;">
                    <img src="${user.avatar}" style="width: 96px; height: 96px; border-radius: 50%; object-fit: cover; border: 4px solid var(--bg-modal); box-shadow: 0 8px 24px rgba(0,0,0,0.3);">
                    
                    <div style="display: flex; gap: 10px;">
                        <button type="button" class="btn-submit" onclick="toggleFollowUser('${user.id}', event)" style="background: ${user.isFollowing ? 'rgba(16,185,129,0.15)' : 'linear-gradient(135deg, #e1306c, #fd1d1d)'}; color: ${user.isFollowing ? 'var(--primary-emerald)' : '#fff'}; border: ${user.isFollowing ? '1px solid var(--primary-emerald)' : 'none'}; font-size: 14px; padding: 10px 20px; border-radius: 20px; font-weight: 800;">
                            ${user.isFollowing ? '✓ Obunadasiz' : '+ Obuna Bo\'lish'}
                        </button>
                        <a href="tel:${user.phone}" class="btn-submit" style="background: var(--primary-emerald); color: #fff; text-decoration: none; font-size: 14px; padding: 10px 18px; border-radius: 20px; font-weight: 800;">
                            📞 Bog'lanish
                        </a>
                    </div>
                </div>

                <div style="margin-bottom: 16px;">
                    <h2 style="font-size: 22px; font-weight: 900; color: var(--text-dark); display: flex; align-items: center; gap: 6px;">
                        ${user.name} ${user.verified ? '<span style="color:#38bdf8; font-size: 16px;">✅</span>' : ''}
                    </h2>
                    <div style="font-size: 13px; color: var(--text-muted); margin-top: 2px;">${user.role} • 📍 ${user.location}</div>
                    <p style="font-size: 14px; color: var(--text-dark); margin-top: 10px; line-height: 1.5;">${user.bio}</p>
                </div>

                <!-- STATS COUNTER -->
                <div style="display: flex; gap: 24px; padding: 14px; background: var(--bg-input); border-radius: 16px; margin-bottom: 20px;">
                    <div style="cursor: pointer;" onclick="openFollowersListModal('followers', '${user.id}')">
                        <span style="font-size: 18px; font-weight: 900; color: var(--text-dark); display: block;">${user.followersCount.toLocaleString()}</span>
                        <span style="font-size: 12px; color: var(--text-muted);">Obunachilar</span>
                    </div>
                    <div style="cursor: pointer;" onclick="openFollowersListModal('following', '${user.id}')">
                        <span style="font-size: 18px; font-weight: 900; color: var(--text-dark); display: block;">${user.followingCount.toLocaleString()}</span>
                        <span style="font-size: 12px; color: var(--text-muted);">Obunalar</span>
                    </div>
                    <div>
                        <span style="font-size: 18px; font-weight: 900; color: var(--text-dark); display: block;">${sellerListings.length + sellerReels.length}</span>
                        <span style="font-size: 12px; color: var(--text-muted);">E'lonlar & Reels</span>
                    </div>
                </div>

                <!-- TAB HEADERS -->
                <h4 style="font-size: 15px; font-weight: 800; color: var(--text-dark); margin-bottom: 12px;">📌 Sotuvchining E'lonlari va Reels Obzorlari</h4>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; max-height: 260px; overflow-y: auto;">
                    ${sellerListings.map(item => `
                        <div onclick="closeModal('sellerProfileModal'); openListingModal(${item.id});" style="border: 1px solid var(--border-color); border-radius: 14px; overflow: hidden; background: var(--bg-card); cursor: pointer;">
                            <img src="${item.image}" style="width: 100%; height: 110px; object-fit: cover;">
                            <div style="padding: 10px;">
                                <div style="font-size: 13px; font-weight: 700; color: var(--text-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.title}</div>
                                <div style="font-size: 14px; font-weight: 900; color: var(--primary-gold); margin-top: 4px;">$${item.priceUsd}</div>
                            </div>
                        </div>
                    `).join('')}
                    ${sellerReels.map(utv => `
                        <div onclick="closeModal('sellerProfileModal'); openUtvReelsModal(0);" style="border: 1px solid #e1306c; border-radius: 14px; overflow: hidden; background: var(--bg-card); cursor: pointer; position: relative;">
                            <img src="${utv.image}" style="width: 100%; height: 110px; object-fit: cover;">
                            <div style="position: absolute; top: 6px; right: 6px; background: #e1306c; color: #fff; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 8px;">🎬 REEL</div>
                            <div style="padding: 10px;">
                                <div style="font-size: 13px; font-weight: 700; color: var(--text-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${utv.title}</div>
                                <div style="font-size: 14px; font-weight: 900; color: var(--primary-gold); margin-top: 4px;">$${utv.priceUsd}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}

function openFollowersListModal(type = 'followers', userId = 'usr_dilmurod') {
    const titleEl = document.getElementById('followersModalTitle');
    const listEl = document.getElementById('followersModalList');
    if (!titleEl || !listEl) return;

    titleEl.innerText = type === 'followers' ? "👥 Obunachilar Ro'yxati" : "👤 Obunalarim Ro'yxati";

    const allUsers = Object.values(BIZ_PROFILES);

    listEl.innerHTML = allUsers.map(u => `
        <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-input); padding: 12px; border-radius: 14px;">
            <div style="display: flex; align-items: center; gap: 12px; cursor: pointer;" onclick="closeModal('followersListModal'); openSellerProfileModal('${u.id}');">
                <img src="${u.avatar}" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary-emerald);">
                <div>
                    <div style="font-size: 14px; font-weight: 800; color: var(--text-dark);">${u.name} ${u.verified ? '✅' : ''}</div>
                    <div style="font-size: 12px; color: var(--text-muted);">${u.role}</div>
                </div>
            </div>
            <button type="button" class="btn-submit" onclick="toggleFollowUser('${u.id}', event)" style="background: ${u.isFollowing ? 'rgba(16,185,129,0.15)' : 'var(--primary-emerald)'}; color: ${u.isFollowing ? 'var(--primary-emerald)' : '#fff'}; border: ${u.isFollowing ? '1px solid var(--primary-emerald)' : 'none'}; font-size: 12px; padding: 6px 14px; border-radius: 16px; font-weight: 800;">
                ${u.isFollowing ? 'Obunadasiz ✓' : '+ Obuna'}
            </button>
        </div>
    `).join('');

    openModal('followersListModal');
}

/* ==========================================================================
   20 ALL CATEGORIES MODAL & FILTERING LOGIC
   ========================================================================== */
function openAllCategoriesModal() {
    renderAllCategoriesModal(BIZ_20_CATEGORIES);
    const searchInput = document.getElementById('modalCategorySearch');
    if (searchInput) searchInput.value = '';
    openModal('allCategoriesModal');
    lucide.createIcons();
}

function renderAllCategoriesModal(categoriesList) {
    const grid = document.getElementById('modalCategoriesGrid');
    if (!grid) return;

    if (!categoriesList || categoriesList.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i data-lucide="search-x" style="width: 44px; height: 44px; margin-bottom: 8px; opacity: 0.5;"></i>
                <div style="font-size: 15px; font-weight: 700;">Mos kategoriya topilmadi</div>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    grid.innerHTML = categoriesList.map(cat => `
        <div class="category-card" onclick="selectCategoryFromModal('${cat.id}')" style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 18px 12px; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); cursor: pointer; transition: all 0.2s ease;">
            <div class="category-icon-bg ${cat.color}" style="width: 52px; height: 52px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin-bottom: 10px;">
                <i data-lucide="${cat.icon}"></i>
            </div>
            <span style="font-size: 13.5px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px; line-height: 1.2;">${cat.name}</span>
            <span style="font-size: 11px; color: var(--text-muted); line-height: 1.25;">${cat.desc}</span>
        </div>
    `).join('');

    lucide.createIcons();
}

function filterModalCategories() {
    const query = (document.getElementById('modalCategorySearch')?.value || '').toLowerCase().trim();
    if (!query) {
        renderAllCategoriesModal(BIZ_20_CATEGORIES);
        return;
    }

    const filtered = BIZ_20_CATEGORIES.filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.desc.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query)
    );

    renderAllCategoriesModal(filtered);
}

function selectCategoryFromModal(catId) {
    closeModal('allCategoriesModal');
    filterByCategory(catId);
}


